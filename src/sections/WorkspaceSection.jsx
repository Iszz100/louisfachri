import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { profile } from '../data/profile'
import { projects } from '../data/projects'
import { certifications } from '../data/certifications'

const commands = {
  whoami: `${profile.name}\nCybersecurity Enthusiast & Junior System Administrator\n${profile.location}`,
  'cat about.txt': profile.manifesto,
  'ls projects/': projects.map((p) => p.displayTitle || p.title).join('\n'),
  'cat skills.txt':
    'Blue Team / SOC learning\nWazuh · OPNsense · Suricata\nLinux · Docker · Nginx · MikroTik\nPython · Flask · networking',
  help: 'whoami · cat about.txt · ls projects/ · cat skills.txt · help · clear\nTerminal demo lokal — command tidak dijalankan di server.',
}
export default function WorkspaceSection() {
  const outputRef = useRef(null)
  const [input, setInput] = useState('')
  const [history, setHistory] = useState([
    { command: 'whoami', output: commands.whoami },
  ])
  useEffect(() => {
    if (outputRef.current)
      outputRef.current.scrollTop = outputRef.current.scrollHeight
  }, [history])
  function run(command) {
    const value = command.trim()
    if (!value) return
    if (value === 'clear') setHistory([])
    else
      setHistory((items) => [
        ...items.slice(-9),
        {
          command: value,
          output:
            Object.hasOwn(commands, value)
              ? commands[value]
              : `Command tidak dikenal: ${value}. Ketik help untuk daftar command.`,
        },
      ])
    setInput('')
  }
  return (
    <section
      className="section-padding workspace-section"
      aria-labelledby="workspace-heading"
    >
      <div className="container-shell">
        <div className="workspace-grid">
          <div>
            <p className="lab-eyebrow">01 / Identity console</p>
            <h2 id="workspace-heading" className="lab-title">
              Di balik sistem,
              <br />
              <span className="text-emerald-300">ada rasa ingin tahu.</span>
            </h2>
            <p className="mt-6 text-slate-400 leading-7">
              {profile.shortPitch}
            </p>
            <dl className="lab-stats">
              <div>
                <dt>Proyek terdokumentasi</dt>
                <dd>{projects.length.toString().padStart(2, '0')}</dd>
              </div>
              <div>
                <dt>Sertifikat & pencapaian</dt>
                <dd>{certifications.length}</dd>
              </div>
            </dl>
            <nav
              aria-label="Jelajahi security workspace"
              className="workspace-map"
            >
              {[
                ['capabilities', '01 / Expertise'],
                ['featured-project', '02 / Workbench'],
                ['wazuh', '03 / SOC desk'],
                ['network-lab', '04 / Network lab'],
                ['achievements', '05 / Trophy shelf'],
                ['experience', '06 / Journey'],
              ].map(([id, label]) => (
                <Link key={id} to={`/#${id}`} className="focus-ring">
                  {label}
                  <span aria-hidden="true">↗</span>
                </Link>
              ))}
            </nav>
          </div>
          <div className="lab-terminal">
            <div className="lab-windowbar">
              <span>
                <i /> louis@security-lab: ~
              </span>
              <span>LOCAL DEMO</span>
            </div>
            <div
              ref={outputRef}
              className="terminal-output"
              role="log"
              tabIndex={0}
              aria-label="Riwayat terminal"
              aria-live="polite"
              aria-relevant="additions"
            >
              {history.map((entry, i) => (
                <div key={`${i}-${entry.command}`} className="mb-5">
                  <p
                    className={
                      i === 0
                        ? 'terminal-intro text-emerald-300'
                        : 'text-emerald-300'
                    }
                  >
                    ❯ {entry.command}
                  </p>
                  <pre className="mt-2 whitespace-pre-wrap break-words text-slate-300 font-mono text-xs leading-6">
                    {entry.output}
                  </pre>
                </div>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                run(input)
              }}
              className="terminal-form"
            >
              <label htmlFor="terminal-command" className="text-emerald-300">
                <span aria-hidden="true">❯</span>
                <span className="sr-only">Command terminal</span>
              </label>
              <input
                id="terminal-command"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                autoComplete="off"
                spellCheck="false"
                placeholder="Ketik help…"
                maxLength={180}
              />
              <button className="focus-ring" type="submit">
                Run ↵
              </button>
            </form>
            <div className="terminal-shortcuts">
              {Object.keys(commands).map((command) => (
                <button
                  key={command}
                  type="button"
                  onClick={() => run(command)}
                  className="focus-ring"
                >
                  {command}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
