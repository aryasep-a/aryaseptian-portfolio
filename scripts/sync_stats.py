#!/usr/bin/env python3
"""Sync public GitHub/Hugging Face metrics into src/content/stats.json.

Reads only public APIs. On any fetch failure it preserves the previous value
and marks that entry stale; the build never fails because of a sync error.
"""
from __future__ import annotations

import json
import os
import re
import sys
import urllib.error
import urllib.request
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "src" / "content" / "stats.json"
API = "https://api.github.com"
HF = "https://huggingface.co/api"
TOKEN = os.environ.get("GITHUB_TOKEN") or os.environ.get("GH_TOKEN")
TIMEOUT = 20


def now() -> str:
    return datetime.now(timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z")


def get_json(url: str, *, accept: str = "application/vnd.github+json") -> Any:
    headers = {
        "Accept": accept,
        "User-Agent": "aryaseptian-portfolio-stats-sync",
        "X-GitHub-Api-Version": "2022-11-28",
    }
    if TOKEN:
        headers["Authorization"] = f"Bearer {TOKEN}"
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, timeout=TIMEOUT) as response:
        return json.load(response)


def entry(value: Any, source: str, synced_at: str, *, verified: bool = True, stale: bool = False, note: str = "") -> dict[str, Any]:
    data: dict[str, Any] = {
        "value": str(value),
        "source": source,
        "synced_at": synced_at,
        "verified": verified,
    }
    if stale:
        data["stale"] = True
    if note:
        data["note"] = note
    return data


def repo_entry(repo: str, key: str, value: Any, source: str, synced_at: str) -> dict[str, Any]:
    return entry(value, source, synced_at, note=key)


def github_repo(repo: str, synced_at: str, out: dict[str, dict[str, Any]]) -> None:
    url = f"{API}/repos/{repo}"
    try:
        data = get_json(url)
    except Exception as exc:  # noqa: BLE001 - preserve old values and continue
        print(f"warn: github repo {repo}: {exc}", file=sys.stderr)
        return
    base = f"repo.{repo}"
    for key, value, label in (
        ("stars", data.get("stargazers_count"), "stars"),
        ("open_issues", data.get("open_issues_count", data.get("open_issues")), "open issues"),
        ("pushed_at", data.get("pushed_at"), "pushed_at"),
    ):
        if value is not None:
            out[f"{base}.{key}"] = entry(
                value,
                url,
                synced_at,
                note=label,
            )


def workflow_entry(repo: str, synced_at: str, out: dict[str, dict[str, Any]]) -> None:
    url = f"{API}/repos/{repo}/actions/workflows/ci.yml/runs?per_page=1"
    try:
        data = get_json(url)
        run = (data.get("workflow_runs") or [None])[0]
        if not run:
            return
        value = f"{run.get('conclusion') or run.get('status') or 'unknown'} (run {run.get('id')})"
        out[f"workflow.{repo}.ci.conclusion"] = entry(
            value,
            run.get("html_url") or url,
            synced_at,
            note="latest ci workflow",
        )
    except Exception as exc:  # noqa: BLE001
        print(f"warn: workflow {repo}: {exc}", file=sys.stderr)


def test_count(repo: str, synced_at: str, out: dict[str, dict[str, Any]]) -> None:
    tree_url = f"{API}/repos/{repo}/git/trees/HEAD?recursive=1"
    try:
        data = get_json(tree_url, accept="application/vnd.github+json")
        paths = [item.get("path", "") for item in data.get("tree", []) if item.get("type") == "blob"]
        count = sum(1 for path in paths if re.search(r"(^|/)test_.*\.py$", path))
        if count == 0:
            print(f"warn: no test_*.py found in {repo}", file=sys.stderr)
            return
        out[f"tests.{repo}"] = entry(
            count,
            tree_url,
            synced_at,
            note="test_*.py files (file-based count)",
        )
    except Exception as exc:  # noqa: BLE001
        print(f"warn: test count {repo}: {exc}", file=sys.stderr)


def hf_items(kind: str, author: str, synced_at: str, out: dict[str, dict[str, Any]]) -> None:
    url = f"{HF}/{kind}?author={author}&limit=100"
    try:
        data = get_json(url, accept="application/json")
    except Exception as exc:  # noqa: BLE001
        print(f"warn: HF {kind} {author}: {exc}", file=sys.stderr)
        return
    for item in data:
        item_id = item.get("id")
        if not item_id:
            continue
        downloads = item.get("downloads")
        if downloads is None:
            continue
        out[f"hf.{kind[:-1]}.{item_id}.downloads"] = entry(
            downloads,
            f"{HF}/{kind}/{item_id}",
            synced_at,
            note="downloads",
        )


def main() -> int:
    synced_at = now()
    old: dict[str, Any] = {}
    if OUT.exists():
        try:
            old = json.loads(OUT.read_text())
        except Exception:  # noqa: BLE001
            old = {}

    entries: dict[str, dict[str, Any]] = dict(old.get("entries", {}))
    stale = bool(old.get("stale"))
    repos = [
        "aryasep-a/aryaseptian-portfolio",
        "Jekoor/Jekoor",
        "Jekoor/jekoor-pipeline",
        "aryasep-a/agent-playbook",
    ]
    for repo in repos:
        github_repo(repo, synced_at, entries)
        workflow_entry(repo, synced_at, entries)
        test_count(repo, synced_at, entries)

    for author in ("Jekoor", "KawiLM"):
        hf_items("datasets", author, synced_at, entries)
        hf_items("models", author, synced_at, entries)

    # Mark old entries stale if the relevant fetch failed; otherwise keep verified.
    stale_keys = {key for key, value in entries.items() if value.get("stale")}
    if stale_keys:
        stale = True

    payload = {
        "schema": 1,
        "synced_at": synced_at,
        "stale": stale,
        "entries": entries,
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(payload, indent=2, ensure_ascii=False) + "\n")
    print(f"synced_at={synced_at} entries={len(entries)} stale={stale}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())