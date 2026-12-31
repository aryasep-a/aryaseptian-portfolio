# Building a 100M Indonesian LLM from Scratch on a Rp0 Budget

Ditulis oleh Arya Septian Anggara — AI/ML engineer, Indonesia.
Portofolio: https://aryaseptian.my.id
GitHub: https://github.com/aryasep-a
Hugging Face: https://huggingface.co/aryasptn-a

DRAFT — belum dipublikasikan. Angka di bawah hanya dari repo/website yang tersedia; angka yang tidak ada ditandai `[ISI SENDIRI: ...]`.

## Pembuka: Rp0 dan free tier

Proyek ini dimulai dari anggaran Rp0. Yang dipakai adalah free tier Kaggle/Colab, CPU, GitHub Actions, dan ruang Hugging Face, bukan GPU berbayar atau API pihak ketiga. Batasnya jelas: free tier tidak bisa menjamin durasi sesi, quota, atau kecepatan. Karena itu prioritasnya bukan "selalu training", tetapi membangun yang bisa diuji: korpus, tokenizer, pipeline, dan smoke test.

## Apa yang dibangun

Kawi-100M adalah model 100M-class berbahasa Indonesia–Inggris yang dilatih dari nol: korpus, tokenizer, pretraining, SFT, evaluasi, dan ekspor bobot. Base dan Instruct sudah terbit publik, tapi instruction-following masih lemah — itu ditulis terbuka, bukan disembunyikan. HF card menyebut 100.1M parameter; situs memakai "100M" sebagai label produk.

## Korpus

Sumber korpus Kawi-100M adalah `KawiLM/kawi-corpus` dengan 11.729.405.914 train token across 12 parts. Situs mencantumkan 11.73B token. Ini adalah korpus train, bukan otomatis berarti semua token dipakai untuk training penuh.

## Tokenizer

Tokenizer Kawi memakai `KawiLM/kawi-tokenizer`. Tokenisasi adalah bagian yang mudah diabaikan, tetapi sangat memengaruhi panjang sequence, efisiensi compute, dan kualitas evaluasi. Karena anggaran Rp0, setiap keputusan vocab dan special token harus punya alasan, bukan sekadar "kebetulan cocok".

## Pretraining

Kawi-100M mencatat 5.24B training tokens, 10.000 pretraining steps, val loss 2.3052 (held-out 2.3367), dan 28.598 pasangan SFT dari empat iterasi. Evaluasi base: HumanEval 0,0%, MBPP 0,39%, MMLU-eng 26,2%. Instruct: bpb 0,8909 → 0,8564 pada 2M held-out tokens. Angka-angka ini harus dibaca bersama batasnya: skala 100M, data tertentu, dan free-tier compute tidak membuat model ini universal.

## Yang gagal dan berhenti: Kawi-200M

Kawi-200M adalah Gen 1 yang di-reset total, dikembangkan sampai korpus 2B dan benchmark 2×T4, lalu di-archive dan dihapus setelah audit penuh. Audit 5,2/10 dengan 27 temuan; beban maintenance dan batas free tier membuat lanjut lebih mahal daripada berganti ke pendekatan yang lebih efisien. Snapshot codingan v0.2.6 tersedia sebagai zip 256 KB; repo, bobot, checkpoint, dan korpus penuh tidak dipublikasikan. Zip ini bukan klaim weights atau corpus rilis.

## Jekoor 80M: logic, pipeline, dan data 2B

Jekoor 80M adalah repo logic/pipeline, bukan checkpoint LM publik. `Jekoor/Jekoor` berisi pipeline/logic 80M dengan data smoke 200k dan uji CPU; parameter model 79.842.048. `jekoor-pipeline` punya 131 tests dan tokenizer 32.832 vocab. Full pretraining 2B, SFT, dan eval belum dijalankan.

Data 2B publik (in progress) di Hugging Face Jekoor. Ini penting: data public in progress BUKAN berarti pretraining penuh 2B sudah jalan. `jekoor-corpus` dan `jekoor-tokens` juga publik sebagai eksperimen pipeline untuk uji coba racikan di Kaggle; bukan korpus final Jekoor 80M, bukan rilis final. `jekoor-80m-data-2b` public in progress, tetapi full pretraining tetap belum dijalankan.

`jekoor-50m` adalah proyek eksperimen untuk uji coba pipeline, bukan fokus utama. Repo ini logic/config 50M (50.900.736 parameter) dengan 46 passed; bukan proyek utama dan bukan pendahulu resmi Jekoor 80M.

## Hasil dan batasnya

Yang sudah ada: Kawi-100M base/instruct publik, korpus/tokenizer Kawi publik, pipeline Jekoor publik, tokenizer Jekoor publik, dan beberapa artifact smoke. Yang belum: full pretraining 2B, SFT 2B, eval 2B, dan model checkpoint Jekoor 80M final. Jangan membaca "data 2B public" sebagai "model 2B selesai". Jangan membaca "pipeline logic final" sebagai "LM hasil".

Kasus yang berhenti ini juga bagian dari hasil: Kawi-200M di-archive/dihapus karena audit, maintenance, dan batas free tier. Itu keputusan, bukan kehilangan tanpa alasan.

## Link

- Portofolio: https://aryaseptian.my.id
- GitHub personal: https://github.com/aryasep-a
- Hugging Face personal: https://huggingface.co/aryasptn-a
- HF org Jekoor: https://huggingface.co/Jekoor
- HF org KawiLM: https://huggingface.co/KawiLM
- Kawi-100M: https://huggingface.co/KawiLM/kawi-100m
- jekoor-pipeline: https://github.com/Jekoor/jekoor-pipeline
- Jekoor/Jekoor: https://github.com/Jekoor/Jekoor

## Catatan publish

Platform saran: blog yang mendukung markdown/CodePen dan canonical sendiri (mis. dev.to, Hashnode, Medium, atau halaman sendiri di situs). Kalau dipublikasikan di platform ketiga, isi canonical ke URL final sendiri; jangan biarkan platform jadi canonical tunggal.

Tag yang saya sarankan: `LLM`, `Indonesia`, `tokenizer`, `pretraining`, `SFT`, `Kaggle`, `Jekoor`, `Kawi`, `AEO`.

Canonical URL: `[ISI SENDIRI: URL publik akhir setelah artikel dipublikasikan; jangan pakai URL file lokal.]`

Catatan internal: draft ini bukan klaim full training 2B. Angka yang tidak ada di repo/website sengaja dikosongkan sebagai `[ISI SENDIRI: ...]`.