import { describe, expect, it } from 'vitest'
import { METAMASK_RDNS, metaMaskConnector } from '../lib/metamask-connector'

// wagmi lists the configured injected({ target: 'metaMask' }) first, then one connector per wallet
// the browser announces via EIP-6963, with the wallet's rdns as its id.
const configured = { id: 'metaMask' }
const announcedMetaMask = { id: METAMASK_RDNS }
const announcedRabby = { id: 'io.rabby' }

describe('metaMaskConnector', () => {
  // Brave with its built-in wallet as default: window.ethereum is Brave Wallet, which the configured
  // connector refuses, so the click did nothing. MetaMask's own announcement still reaches it.
  it("prefers MetaMask's EIP-6963 announcement over the window.ethereum connector", () => {
    expect(metaMaskConnector([configured, announcedRabby, announcedMetaMask])).toBe(
      announcedMetaMask,
    )
  })

  it('falls back to the configured connector when MetaMask has not announced itself', () => {
    expect(metaMaskConnector([configured, announcedRabby])).toBe(configured)
  })

  it('never picks another announced wallet', () => {
    expect(metaMaskConnector([configured, announcedRabby])).not.toBe(announcedRabby)
  })

  it('returns undefined when there are no connectors', () => {
    expect(metaMaskConnector([])).toBeUndefined()
  })
})
