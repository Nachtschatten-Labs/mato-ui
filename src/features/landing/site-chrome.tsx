import { ArrowUpRight } from 'lucide-react'
import { MATO_GITHUB_URL, MATO_TELEGRAM_URL, MATO_X_URL } from './content'

export const APP_URL = '/trade?market=1'

export function SiteHeader({ docs = false }: { docs?: boolean }) {
  return (
    <>
      <a className="landing-skip" href="#main">
        Skip to content
      </a>
      <header className="landing-header landing-container">
        <a href="/" aria-label="Mato home" className="landing-logo">
          <img
            src="/brand/mato-logo-mint-ui.svg"
            width="174"
            height="59"
            alt="mato"
          />
        </a>
        <nav aria-label="Main navigation">
          <a href={docs ? '/' : '/docs'}>{docs ? 'Home' : 'Docs'}</a>
          <a className="landing-button landing-launch" href={APP_URL}>
            Launch app <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </nav>
      </header>
    </>
  )
}

export function SiteFooter() {
  return (
    <footer className="landing-footer landing-container">
      <nav className="footer-links" aria-label="Mato links">
        <a href={MATO_X_URL}>X</a>
        <a href={MATO_TELEGRAM_URL}>Telegram</a>
        <a href={MATO_GITHUB_URL}>GitHub</a>
        <a href="/terms">Terms of Service</a>
        <a href="/privacy">Privacy</a>
      </nav>
      <p>
        Mato is experimental, has limited liquidity and has not been fully
        audited. Trading involves risk, including loss of funds.
      </p>
    </footer>
  )
}
