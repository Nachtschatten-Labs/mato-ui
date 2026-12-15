import { ArrowDown, ArrowRight, BookOpen } from 'lucide-react'
import { useEffect } from 'react'
import { APP_URL, SiteFooter, SiteHeader } from './site-chrome'

function SolanaMark() {
  return (
    <svg aria-hidden="true" width="21" height="18" viewBox="0 0 24 20">
      <defs>
        <linearGradient id="solana" x1="0.8" x2="0.2" y1="0" y2="1">
          <stop stopColor="#14F195" />
          <stop offset="1" stopColor="#9945FF" />
        </linearGradient>
      </defs>
      <path
        d="M4.5 0H24l-4.5 4.5H0zM0 7.75h19.5l4.5 4.5H4.5zm4.5 7.75H24L19.5 20H0z"
        fill="url(#solana)"
      />
    </svg>
  )
}

function LandingHero() {
  return (
    <section className="landing-scene" aria-labelledby="hero-title">
      <div className="landing-art" aria-hidden="true">
        <picture>
          <source
            media="(max-width: 520px)"
            srcSet="/brand/mato-drip-portrait.webp"
          />
          <img src="/brand/mato-drip.webp" alt="" fetchPriority="high" />
        </picture>
        <div
          className="lake-ripples"
          onPointerEnter={(event) => {
            // A new ripple when the pointer or a fingertip touches the drop.
            for (const animation of event.currentTarget.getAnimations({
              subtree: true,
            })) {
              if (animation.playState === 'finished') animation.play()
            }
          }}
        >
          <span />
          <span />
          <span />
        </div>
      </div>
      <div className="landing-hero landing-container">
        <div className="hero-copy">
          <p className="hero-network">
            <SolanaMark /> Continuous DCA on Solana
          </p>
          <h1 id="hero-title">
            Buy the <em>drip.</em>
          </h1>
          <p className="hero-description">
            Buy or sell tokens, a little at a time.{' '}
            <span>You choose how much and for how long.</span>
          </p>
          <div className="hero-actions">
            <a className="landing-button" href={APP_URL}>
              Start DCA <ArrowRight size={20} aria-hidden="true" />
            </a>
            <a className="landing-text-link" href="/docs">
              <BookOpen size={19} aria-hidden="true" />
              How it works
            </a>
          </div>
        </div>
      </div>
      <a className="hero-explore" href="#why-mato">
        Why Mato <ArrowDown size={16} aria-hidden="true" />
      </a>
    </section>
  )
}

function TradingBenefits() {
  return (
    <div id="why-mato">
      <section className="landing-benefit" aria-labelledby="pricing-title">
        <img
          alt=""
          src="/brand/mato-shield.webp"
          width="1448"
          height="1086"
          loading="lazy"
        />
        <div className="benefit-copy">
          <h2 id="pricing-title">
            No need to <em>race the bots.</em>
          </h2>
          <p>
            Bots can jump ahead of scheduled swaps and leave you with fewer
            tokens. In each Mato auction, you and the bots get the same price
            before fees.
          </p>
          <a className="landing-text-link" href="/docs#how-it-works">
            See how pricing works <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>
      </section>
      <section
        className="landing-benefit benefit-pace"
        aria-labelledby="pace-title"
      >
        <img
          alt=""
          src="/brand/mato-pace.webp"
          width="1448"
          height="1086"
          loading="lazy"
        />
        <div className="benefit-copy">
          <h2 id="pace-title">
            Make a <em>smaller splash.</em>
          </h2>
          <p>
            Mato splits your trade into tiny slices to help reduce price impact.
            You pay no network fee per slice. An uninterrupted stream takes just
            two wallet transactions, one to start and one to close.
          </p>
          <a className="landing-button" href={APP_URL}>
            Set up a stream <ArrowRight size={20} aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  )
}

export function LandingPage() {
  // Browsers don't send fragments to the server. Keep old section links useful.
  useEffect(() => {
    const { hash } = window.location
    if (['#how-it-works', '#questions'].includes(hash)) {
      window.location.replace(`/docs${hash}`)
    }
  }, [])

  return (
    <div className="mato-landing mato-home">
      <SiteHeader />
      <main id="main">
        <LandingHero />
        <TradingBenefits />
      </main>
      <SiteFooter />
    </div>
  )
}
