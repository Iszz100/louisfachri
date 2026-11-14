import { useState } from 'react'
import { Link } from 'react-router'
import topology from '../assets/projects/opnsense-security-lab/01-network-topology.webp'
const nodes = [
  [
    'router',
    'MikroTik RouterOS',
    'Routing / NAT',
    'Addressing, NAT, dan firewall filter mendukung trafik lab serta akses management.',
  ],
  [
    'wan',
    'WAN Interface',
    'Masuk ke bridge',
    'WAN menjadi salah satu member bridge bersama CLIENT.',
  ],
  [
    'bridge',
    'OPNsense Firewall',
    'LAN / bridge0',
    'LAN menggunakan bridge0. Firewall rules mengatur akses dan trafik bridge.',
  ],
  [
    'ips',
    'Suricata IDS/IPS',
    'Inspeksi trafik',
    'Netmap IPS, ruleset, dan policy Alert menjadi Drop diuji dengan EICAR safe test.',
  ],
  [
    'client-interface',
    'CLIENT Interface',
    'Keluar dari bridge',
    'Member bridge yang menghubungkan jalur trafik ke sisi client.',
  ],
  [
    'clients',
    'Client Network',
    'Access point / client',
    'Sisi pengguna pada topologi asli berada di belakang jalur filtering dan access point.',
  ],
  [
    'management',
    'Management Interface',
    'Jalur administrasi',
    'Akses WebGUI dikelola terpisah dari jalur trafik; konfigurasi didukung routing/NAT MikroTik.',
  ],
]
export default function NetworkLabSection() {
  const [active, setActive] = useState('bridge')
  const selected = nodes.find((n) => n[0] === active)
  function renderNode([id, name, label], connected = false) {
    return <div key={id} className={id === 'management' ? 'management-node' : 'traffic-node'}>
      {connected && <div className={`network-wire ${active === id || active === 'bridge' ? 'selected' : ''}`} aria-hidden="true" />}
      <button type="button" className="network-node focus-ring" aria-pressed={active === id} onClick={() => setActive(id)}>
        <span>{label}</span><strong>{name}</strong>
      </button>
      {active === id && <p className="mt-3 text-sm leading-6 text-slate-300 md:hidden" aria-live="polite">{selected[3]}</p>}
    </div>
  }
  return (
    <section className="section-padding" aria-labelledby="network-heading">
      <div className="container-shell">
        <p className="lab-eyebrow">05 / Interactive network lab</p>
        <div className="flex flex-wrap justify-between gap-5 items-end mb-10">
          <h2 id="network-heading" className="lab-title">
            Ikuti trafiknya.
            <br />
            Pahami pertahanannya.
          </h2>
          <Link
            className="lab-link"
            to="/projects#project-opnsense-transparent-bridge-ids-ips"
          >
            Buka dokumentasi lab ↗
          </Link>
        </div>
        <div className="network-layout">
          <div className="network-board">
            <p className="text-sm text-slate-400 mb-6">
              OPNsense Transparent Filtering Bridge & IDS/IPS
              <br />
              Trafik melewati firewall sebelum menuju pengguna. Pilih node untuk melihat fungsi dan konteks konfigurasinya; Tab lalu Enter juga dapat digunakan.
            </p>
            <div className="network-flow">
              {renderNode(nodes[0])}
              <div className="network-wire" aria-hidden="true" />
              <fieldset className="opnsense-boundary">
                <legend>OPNsense · fungsi internal</legend>
                {nodes.slice(1, 5).map((node, index) => renderNode(node, index > 0))}
              </fieldset>
              <div className="network-wire" aria-hidden="true" />
              {renderNode(nodes[5])}
              {renderNode(nodes[6])}
            </div>
            <p className="mt-6 text-xs leading-6 text-slate-400">
              Legenda: garis solid = urutan trafik konseptual · garis
              putus-putus = administrasi. Suricata berjalan di OPNsense, bukan
              perangkat terpisah. Diagram disederhanakan dari dokumentasi lab.
            </p>
          </div>
          <div className="network-detail">
            <div className="network-inspector" aria-live="polite">
              <p className="lab-eyebrow">Node inspector</p>
              <h3 className="mt-4 text-2xl">{selected[1]}</h3>
              <p className="mt-4 leading-7 text-slate-400">{selected[3]}</p>
              <p className="mt-5 text-xs text-slate-400">
                Lingkungan praktik PKL. Alamat IP dan subnet tidak ditampilkan.
              </p>
            </div>
            <details className="mt-6 rounded-xl border border-white/10 p-5">
              <summary className="cursor-pointer text-sm text-cyan-200">
                Lihat topologi asli
              </summary>
              <img
                src={topology}
                width="574"
                height="800"
                loading="lazy"
                alt="Topologi asli lab OPNsense: routing, firewall, access point, dan client"
                className="mt-4 mx-auto max-h-[600px] object-contain"
              />
            </details>
          </div>
        </div>
      </div>
    </section>
  )
}
