import type { Connector } from 'wagmi'

/** The reverse-DNS id MetaMask announces itself under via EIP-6963, which wagmi uses as the id. */
export const METAMASK_RDNS = 'io.metamask'

/**
 * The connector to connect MetaMask with: the one MetaMask announced via EIP-6963 if there is
 * one, else the configured `injected({ target: 'metaMask' })`.
 *
 * The configured connector only looks at `window.ethereum`. In Brave with its built-in wallet as
 * the default, `window.ethereum` is Brave Wallet — which sets `isMetaMask` — so wagmi rightly
 * refuses it, connect throws, and the MetaMask extension is reachable only through its EIP-6963
 * announcement. Preferring that announcement reaches MetaMask whichever provider owns
 * `window.ethereum`; the fallback still covers a MetaMask that does not announce.
 */
export function metaMaskConnector<C extends Pick<Connector, 'id'>>(
  connectors: readonly C[],
): C | undefined {
  return connectors.find((connector) => connector.id === METAMASK_RDNS) ?? connectors[0]
}
