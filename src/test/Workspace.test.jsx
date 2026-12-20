import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { describe, it, expect } from 'vitest'
import WorkspaceSection from '../sections/WorkspaceSection'
import SkillsMatrix from '../sections/SkillsMatrix'
import WazuhSection from '../sections/WazuhSection'
import NetworkLabSection from '../sections/NetworkLabSection'
import AchievementsSection from '../sections/AchievementsSection'
const mount = (element) => render(<MemoryRouter>{element}</MemoryRouter>)
describe('security workspace interactions', () => {
  it('executes demo commands, handles unknown input safely, and clears history', async () => {
    const user = userEvent.setup()
    mount(<WorkspaceSection />)
    const input = screen.getByRole('textbox', { name: 'Command terminal' })
    await user.type(input, 'help{Enter}')
    expect(
      within(screen.getByRole('log')).getByText(/Terminal demo lokal/),
    ).toBeInTheDocument()
    await user.type(input, '<script>alert(1)</script>{Enter}')
    expect(
      within(screen.getByRole('log')).getByText(/Command tidak dikenal/),
    ).toBeInTheDocument()
    expect(document.querySelector('script')).toBeNull()
    await user.type(input, 'constructor{Enter}')
    expect(within(screen.getByRole('log')).getByText(
      'Command tidak dikenal: constructor. Ketik help untuk daftar command.',
    )).toBeInTheDocument()
    await user.type(input, 'clear{Enter}')
    expect(screen.getByRole('log')).toBeEmptyDOMElement()
  })
  it('filters skills and retains links to supporting projects', async () => {
    const user = userEvent.setup()
    mount(<SkillsMatrix />)
    await user.click(
      screen.getByRole('button', { name: 'System Administration' }),
    )
    expect(screen.getByText('Docker')).toBeInTheDocument()
    expect(screen.queryByText('MikroTik')).not.toBeInTheDocument()
    await user.click(screen.getByText('Nginx'))
    expect(
      screen.getByText('Reverse proxy untuk aplikasi Flask.'),
    ).toBeVisible()
  })
  it('changes study scenarios while preserving the simulation disclosure', async () => {
    const user = userEvent.setup()
    mount(<WazuhSection />)
    await user.click(screen.getByRole('button', { name: 'Endpoint' }))
    expect(
      screen.getByRole('heading', { name: 'Status agent' }),
    ).toBeInTheDocument()
    expect(screen.getByText(/Bukan dashboard, event/)).toBeInTheDocument()
  })
  it('selects network nodes with keyboard', async () => {
    const user = userEvent.setup()
    mount(<NetworkLabSection />)
    const node = screen.getByRole('button', { name: /Management Interface/ })
    node.focus()
    await user.keyboard('{Enter}')
    expect(node).toHaveAttribute('aria-pressed', 'true')
    expect(
      screen.getByRole('heading', { name: 'Management Interface' }),
    ).toBeInTheDocument()
  })
  it('links all eight documented achievements to the archive', () => {
    mount(<AchievementsSection />)
    expect(screen.getAllByRole('article')).toHaveLength(8)
    expect(
      screen.getAllByRole('link', { name: 'Detail pencapaian ↗' })[0],
    ).toHaveAttribute('href', '/sertifikasi#cert-23')
  })
})
