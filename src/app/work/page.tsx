import type { Metadata } from "next";
import { projects } from "@/content/projects";
import { ProjectFilters } from "@/components/project-filters";

export const metadata: Metadata = {
  title: "Karya",
  description:
    "Empat proyek: Kawi-100M, Kawi-200M yang di-archive, agent-playbook, dan Jekoor privat. Filter publik, arsip, dan privat.",
};

export default function WorkPage() {
  return (
    <section className="section section--page">
      <div className="wrap">
        <div className="page-head">
          <p className="eyebrow">Karya / index</p>
          <h1>Empat proyek,<br />satu keputusan berhenti.</h1>
          <p className="page-lede">
            Publik bisa ditelusuri, arsip jujur ditampilkan, dan yang privat
            tidak diceritakan detailnya. Filter di bawah ini hanya mengubah
            tampilan, bukan isi.
          </p>
        </div>

        <ProjectFilters projects={projects} />

        <div className="confidence-key" aria-label="Keterangan kepastian">
          <div>
            <span className="key-dot key-dot--verified" aria-hidden="true" />
            <strong>VERIFIED</strong>
            <span>ada bukti publik / data internal terdokumentasi</span>
          </div>
          <div>
            <span className="key-dot key-dot--estimated" aria-hidden="true" />
            <strong>ESTIMATED</strong>
            <span>perkiraan dari data terukur</span>
          </div>
          <div>
            <span className="key-dot key-dot--private" aria-hidden="true" />
            <strong>PRIVATE</strong>
            <span>detail disengaja tidak dipublikasikan</span>
          </div>
          <div>
            <span className="key-dot key-dot--archived" aria-hidden="true" />
            <strong>ARCHIVED</strong>
            <span>proyek berhenti / dihapus</span>
          </div>
        </div>

        <div className="work-note">
          <p>
            <strong>Catatan:</strong> Kawi-200M tidak punya link publik karena
            repo-nya dihapus; halaman case study-nya tetap menuliskan keputusan
            dan temuan. Jekoor tetap privat; yang publik hanyalah organisasi dan
            tokenizer 32k.
          </p>
        </div>
      </div>
    </section>
  );
}