import { useState } from 'react'
import { Link } from 'react-router'
const topics = [
  {
    name: 'Authentication',
    severity: 'Belum dinilai',
    event: 'Login gagal',
    detail:
      'Dalam skenario latihan, periksa waktu, sumber, akun, dan pola pengulangan sebelum menyimpulkan sebuah insiden.',
    steps: [
      'Log autentikasi endpoint',
      'Event dikirim oleh Wazuh Agent',
      'Tinjau alert di Wazuh Manager',
      'Korelasikan konteks dan catat temuan',
    ],
  },
  {
    name: 'Endpoint',
    severity: 'Tidak berlaku',
    event: 'Status agent',
    detail:
      'Status konektivitas agent membantu memahami apakah data endpoint tersedia. Tidak ada agent nyata yang terhubung ke ilustrasi ini.',
    steps: [
      'Periksa status Wazuh Agent',
      'Tinjau konektivitas endpoint',
      'Periksa log service agent',
      'Dokumentasikan hasil pemeriksaan',
    ],
  },
  {
    name: 'MITRE ATT&CK',
    severity: 'Belum dinilai',
    event: 'Konteks teknik',
    detail:
      'Pemetaan teknik menjadi bahan belajar untuk memahami alert. Label MITRE bukan bukti bahwa serangan telah terjadi.',
    steps: [
      'Baca event dan rule terkait',
      'Pelajari konteks teknik',
      'Bandingkan dengan aktivitas yang diharapkan',
      'Tentukan kebutuhan pemeriksaan lanjutan',
    ],
  },
]
export default function WazuhSection() {
  const [selected, setSelected] = useState(0)
  const topic = topics[selected]
  return (
    <section
      className="section-padding soc-section"
      aria-labelledby="wazuh-heading"
    >
      <div className="container-shell workspace-grid">
        <div>
          <p className="lab-eyebrow">04 / The SOC desk</p>
          <h2 id="wazuh-heading" className="lab-title">
            Wazuh SIEM
            <span className="block text-cyan-200">
              Security Monitoring & Threat Detection
            </span>
          </h2>
          <p className="mt-6 leading-7 text-slate-400">
            Di kegiatan PKL, saya belajar meninjau event dan alert Wazuh,
            membaca log, dan memahami konteks sebelum menarik kesimpulan.
          </p>
          <p className="mt-4 leading-7 text-slate-400">
            Panel ini menjelaskan alur belajar Security Event Monitoring,
            Authentication Monitoring, Endpoint Monitoring, dan Log Analysis.
          </p>
          <Link className="lab-link" to="/#experience">
            Pengalaman PKL ↗
          </Link>
        </div>
        <div className="soc-console">
          <div className="lab-windowbar">
            <span>WAZUH / STUDY CONSOLE</span>
            <span className="text-amber-200">ILUSTRASI</span>
          </div>
          <p className="soc-disclaimer">
            Simulasi desain untuk pembelajaran. Bukan dashboard, event, atau
            hasil deteksi sistem nyata.
          </p>
          <div className="lab-filters px-5">
            {topics.map((t, i) => (
              <button
                type="button"
                key={t.name}
                aria-pressed={i === selected}
                onClick={() => setSelected(i)}
                className="focus-ring"
              >
                {t.name}
              </button>
            ))}
          </div>
          <div className="p-6" aria-live="polite">
            <dl className="soc-status-grid">
              <div><dt>Agent status</dt><dd><span className="status-offline" aria-hidden="true"/>Demo · offline</dd></div>
              <div><dt>Severity</dt><dd>{topic.severity}</dd></div>
            </dl>
            <h3 className="mt-6 text-2xl">{topic.event}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-400">
              {topic.detail}
            </p>
            <ol className="soc-timeline">
              {topic.steps.map((step, i) => (
                <li key={step}>
                  <span>0{i + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
            <p className="text-xs text-slate-400 border-t border-white/10 pt-4">
              Alur konseptual: Endpoint → Wazuh Agent → Wazuh Manager → Tinjauan
              analis
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
