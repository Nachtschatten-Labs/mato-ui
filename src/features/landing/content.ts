export const MATO_X_URL = 'https://x.com/MatoMarkets'
export const MATO_TELEGRAM_URL = 'https://t.me/+MIhTBMAU_q1lZmNi'
export const MATO_GITHUB_URL = 'https://github.com/Nachtschatten-Labs/mato-ui'
export const MATO_EXPLAINER_URL =
  'https://x.com/MatoMarkets/status/2121914380585422848'

export const faqs = [
  {
    question: 'What does a stream cost?',
    answer:
      'The app shows the current market fee and estimated price impact before you approve a stream. Mato deducts the fee from the tokens you receive. Solana network fees and account rent can also apply.',
  },
  {
    question: 'What are the risks?',
    answer:
      'Mato is experimental, has limited liquidity and has not been fully audited. You can lose funds if prices move against you, the network fails or a smart contract has a bug. Spreading out a trade offers no guarantee of a better average price.',
  },
  {
    question: 'What happens if there are too few buyers or sellers?',
    answer:
      'With less liquidity, your stream can move the price more. Spreading the same amount over a longer time can reduce this effect. If nobody trades on the other side, no exchange takes place during that time. The unspent amount remains refundable.',
  },
  {
    question: 'Where are my funds while a stream runs?',
    answer:
      'When you start a stream, your wallet transfers the full amount to the Mato program on Solana. The program holds the tokens you receive until you withdraw them. Use Send to wallet to withdraw available proceeds while the stream runs.',
  },
  {
    question: 'Can I pause or stop early?',
    answer:
      'Yes. Pause your stream and resume it later, or close it to collect the tokens already exchanged and any refundable balance. Pausing, resuming, withdrawing and closing each require a wallet transaction and a network fee.',
  },
  {
    question: 'Does everyone get the same price?',
    answer:
      'Buyers and sellers in the same slot trade at one price before fees. This removes the bid–ask spread within that slot. Streams can start and end at different times, so their average prices can still differ.',
  },
]
