import type { Chain } from 'viem'
import { type Config, createConfig, http } from 'wagmi'
import { injected } from 'wagmi/connectors'
import { SUPPORTED_CHAINS } from './config'

/** Chains this app offers, keyed by chain ID. */
const CHAINS: Record<number, Chain> = Object.fromEntries(
  SUPPORTED_CHAINS.map((chain) => [chain.id, chain]),
)

/** Looks up a supported chain by ID. Throws for anything not in `SUPPORTED_CHAINS`. */
export function chainById(chainId: number): Chain {
  const chain = CHAINS[chainId]
  if (!chain) throw new Error(`Chain ${chainId} is not supported.`)
  return chain
}

export interface ChainExplorer {
  /** The explorer's own name, so a link can say where it goes: "on Etherscan". */
  name: string
  tx: (hash: string) => string
  address: (address: string) => string
}

/**
 * Where to look a transaction or an address up, for the chain a Safe is being deployed on.
 *
 * Read off viem's own chain definition rather than from a table here: all seven supported chains
 * carry one, and a hand-maintained list of explorer hosts is a list that goes stale silently. It is
 * also why these links go to a block explorer: lib/safe-app builds the app.safe.global link.
 *
 * Undefined when a chain has no explorer, so a caller degrades to plain text rather than to a
 * link that goes nowhere.
 */
export function explorerFor(chainId: number): ChainExplorer | undefined {
  const explorer = chainById(chainId).blockExplorers?.default
  if (!explorer) return undefined
  const base = explorer.url.replace(/\/$/, '')
  return {
    name: explorer.name,
    tx: (hash) => `${base}/tx/${hash}`,
    address: (address) => `${base}/address/${address}`,
  }
}

/**
 * Wagmi config for MetaMask only. `target: 'metaMask'` pins the configured connector to that one
 * wallet rather than accepting whatever `window.ethereum` happens to be. Wagmi's EIP-6963
 * discovery stays on and appends a connector per wallet the browser announces; the app never
 * offers those as choices, but lib/metamask-connector uses MetaMask's own announcement when there is
 * one. One wallet means one connect control everywhere, and no screen has to ask the user to
 * choose between providers before it can do anything.
 *
 * Deliberately not WalletConnect: it would require a Reown/WalletConnect Cloud project id, which
 * would become a required secret for anyone running this app.
 *
 * Transports use each chain's default public RPC (no API key) — mining reads it before any
 * wallet connects, so it must work unauthenticated.
 *
 * `ssr: true` is not optional here, because the header is rendered on the server. Wagmi restores
 * the previous connection from localStorage, which only the browser has; left at the default it
 * does so while this module loads, so React's first client render already knows about an account
 * the server's HTML could not — the header comes back as a wallet chip where the server sent a
 * "Connect MetaMask" button, and React discards and re-renders the whole tree with a hydration
 * error. This defers the restore to a mount effect, so the first client render matches the server
 * and the chip appears a frame later. Same deferral applies to the EIP-6963 connectors wagmi
 * discovers from the browser, which are added on mount rather than at config creation.
 */
export const wagmiConfig: Config<typeof SUPPORTED_CHAINS> = createConfig({
  chains: SUPPORTED_CHAINS,
  connectors: [injected({ target: 'metaMask' })],
  transports: Object.fromEntries(SUPPORTED_CHAINS.map((chain) => [chain.id, http()])) as never,
  ssr: true,
})
