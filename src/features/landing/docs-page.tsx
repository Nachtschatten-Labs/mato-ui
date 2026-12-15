import { ChevronDown } from 'lucide-react'
import { faqs } from './content'
import { APP_URL, SiteFooter, SiteHeader } from './site-chrome'
import { StreamExplorer } from './stream-explorer'

export function DocsPage() {
  return (
    <div className="mato-landing">
      <SiteHeader docs />
      <main id="main" className="docs-layout">
        <nav className="docs-index" aria-label="On this page">
          <a href="#why-mato">Continuous DCA</a>
          <a href="#getting-started">Your first stream</a>
          <a href="#how-it-works">Auctions and pricing</a>
          <a href="#questions">Fees, risks and FAQ</a>
        </nav>

        <article className="docs-guide">
          <section id="why-mato">
            <h1>How Mato works</h1>
            <p className="docs-intro">
              Mato is a decentralized exchange on Solana. You can buy or sell
              tokens over time in one continuous trade called a stream.
            </p>
            <p>
              For example, set aside <strong>432,000 USDC</strong> to buy SOL
              over one day. Mato buys SOL continuously, spending about{' '}
              <strong>1 USDC per slot</strong>. Each USDC buys more SOL when the
              price is low and less when it's high. That's dollar-cost averaging
              (DCA).
            </p>
            <p>
              You can also stream in the other direction, selling SOL for USDC.
              More markets are planned.
            </p>
          </section>

          <section id="getting-started">
            <h2>Your first stream</h2>
            <ol>
              <li>
                <a href={APP_URL}>Open the app</a> and connect your Solana
                wallet. Choose whether to buy or sell SOL and enter the total
                amount you want to spend.
              </li>
              <li>
                Use the suggested duration or choose your own. Review the fee,
                estimated price impact and amount you might receive. Approve the
                stream in your wallet to fund it.
              </li>
              <li>
                Track the stream in the app. When it ends, select{' '}
                <strong>Close stream</strong> to send the proceeds and any
                refundable balance to your wallet.
              </li>
            </ol>
          </section>

          <section id="how-it-works">
            <h2>Auctions and pricing</h2>
            <p>
              A typical DCA plan schedules separate swaps. Mato runs a
              continuous auction where buy and sell streams trade together.
              Automated traders called solvers can compete to improve prices by
              adjusting how much they buy or sell. The auction cannot guarantee
              the best price across exchanges.
            </p>
            <p>
              For each short interval on Solana, called a slot, Mato divides the
              total USDC from buyers by the total SOL from sellers. If buyers
              put in 9,000 USDC and sellers put in 60 SOL, both sides trade at{' '}
              <strong>150 USDC per SOL</strong> before fees. The price can
              change in the next slot.
            </p>
            <StreamExplorer />
          </section>

          <section id="questions">
            <h2>Fees, risks and FAQ</h2>
            <div className="faq-list">
              {faqs.map(({ question, answer }) => (
                <details key={question}>
                  <summary>
                    {question}
                    <ChevronDown size={18} aria-hidden="true" />
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </section>
        </article>
      </main>
      <SiteFooter />
    </div>
  )
}
