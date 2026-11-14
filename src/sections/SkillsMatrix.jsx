import { useState } from 'react'
import { Link } from 'react-router'
import {
  FaShieldHalved,
  FaServer,
  FaNetworkWired,
  FaCode,
} from 'react-icons/fa6'
import SectionHeading from '../components/common/SectionHeading'
const groups = [
  {
    name: 'Cybersecurity',
    icon: FaShieldHalved,
    skills: [
      [
        'Wazuh',
        'Familiar',
        'Meninjau event dan alert saat pembelajaran PKL.',
        '/#wazuh',
      ],
      [
        'Suricata',
        'Hands-on',
        'Ruleset, Netmap IPS, dan policy Alert menjadi Drop.',
      ],
      [
        'OPNsense',
        'Hands-on',
        'Transparent bridge, firewall, dan jalur management.',
      ],
      [
        'Security Monitoring',
        'Familiar',
        'Membaca event keamanan dan konteks alert.',
        '/#wazuh',
      ],
      [
        'IDS/IPS',
        'Hands-on',
        'Validasi filtering dengan EICAR di lab sendiri.',
      ],
      [
        'Log Analysis',
        'Familiar',
        'Menelusuri log service dan event keamanan.',
        '/#wazuh',
      ],
    ],
  },
  {
    name: 'System Administration',
    icon: FaServer,
    skills: [
      [
        'Linux',
        'Hands-on',
        'Setup environment, akses, dan troubleshooting service.',
      ],
      [
        'Ubuntu Server',
        'Hands-on',
        'Menyiapkan server untuk deployment website tim.',
      ],
      [
        'Docker',
        'Hands-on',
        'Container aplikasi dan restart policy Docker Compose.',
      ],
      [
        'Systemd',
        'Hands-on',
        'Menjalankan aplikasi sebagai service yang terkelola.',
        '/projects#project-p-1',
      ],
      [
        'Nginx',
        'Hands-on',
        'Reverse proxy untuk aplikasi Flask.',
        '/projects#project-p-1',
      ],
    ],
  },
  {
    name: 'Networking',
    icon: FaNetworkWired,
    skills: [
      ['MikroTik', 'Hands-on', 'Addressing, NAT, dan firewall filter di lab.'],
      ['TCP/IP', 'Basic', 'Dasar addressing dan alur komunikasi jaringan.'],
      [
        'Network Troubleshooting',
        'Hands-on',
        'Menelusuri akses management dan jalur trafik.',
      ],
      ['Firewall', 'Hands-on', 'Mengatur trafik yang diperbolehkan pada lab.'],
      [
        'Network Architecture',
        'Hands-on',
        'Mendokumentasikan topologi dan pemisahan jalur management.',
      ],
    ],
  },
  {
    name: 'Programming & Development',
    icon: FaCode,
    skills: [
      ['Python', 'Hands-on', 'Dashboard dan endpoint aplikasi Flask.'],
      ['Flask', 'Hands-on', 'Dashboard monitoring dan kontrol perangkat IoT.'],
      ['HTML', 'Familiar', 'Struktur halaman dan antarmuka aplikasi web.'],
      ['CSS', 'Familiar', 'Layout responsif untuk antarmuka web.'],
      ['JavaScript', 'Familiar', 'Interaksi pada antarmuka web.'],
    ],
  },
]
export default function SkillsMatrix() {
  const [category, setCategory] = useState('Semua')
  return (
    <section
      className="section-padding border-t border-white/10"
      aria-labelledby="skills-heading"
    >
      <div className="container-shell">
        <SectionHeading
          eyebrow="02 / Technical expertise"
          title="Tools yang saya pakai. Konteks yang saya pahami."
          description="Hands-on: diterapkan di proyek atau lab. Familiar: pernah digunakan atau dipelajari. Basic: fondasi yang masih saya kembangkan."
          headingId="skills-heading"
        />
        <div className="lab-filters" aria-label="Kategori keahlian">
          {['Semua', ...groups.map((g) => g.name)].map((name) => (
            <button
              type="button"
              key={name}
              aria-pressed={category === name}
              className="focus-ring"
              onClick={() => setCategory(name)}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="skills-grid">
          {groups
            .filter((g) => category === 'Semua' || g.name === category)
            .map((group) => (
              <div key={group.name} className="skill-group">
                <h3>
                  <group.icon aria-hidden="true" /> {group.name}
                </h3>
                {group.skills.map(([name, level, description, url]) => (
                  <details key={name} className="skill-row">
                    <summary>
                      {name}
                      <span>{level}</span>
                    </summary>
                    <p>{description}</p>
                    <Link
                      className="focus-ring text-cyan-200 text-sm"
                      to={
                        url ||
                        (group.name === 'System Administration'
                          ? '/projects#project-p-5'
                          : group.name === 'Programming & Development'
                            ? '/projects#project-p-4'
                            : '/projects#project-opnsense-transparent-bridge-ids-ips')
                      }
                    >
                      Lihat konteks praktik ↗
                    </Link>
                  </details>
                ))}
              </div>
            ))}
        </div>
      </div>
    </section>
  )
}
