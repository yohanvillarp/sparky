import os from 'node:os'
import type { NetworkCandidate } from './types.ts'

const VIRTUAL_INTERFACE_PATTERNS = [
  /vethernet/i,
  /wsl/i,
  /hyper-v/i,
  /virtualbox/i,
  /vmware/i,
  /docker/i,
  /vbox/i,
  /loopback/i,
  /tailscale/i,
  /zerotier/i,
  /hamachi/i,
  /wireguard/i,
  /nordlynx/i,
  /bluetooth/i,
]

const PREFERRED_INTERFACE_PATTERNS = [/wi-?fi/i, /wlan/i, /wireless/i, /ethernet/i, /en0/i, /eth0/i]

function isPrivateLanIpv4(address: string): boolean {
  if (address.startsWith('192.168.')) return true
  if (address.startsWith('10.')) return true
  const parts = address.split('.').map(Number)
  if (parts.length !== 4 || parts.some((n) => Number.isNaN(n))) return false
  return parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31
}

function isLinkLocalIpv4(address: string): boolean {
  return address.startsWith('169.254.')
}

function isVirtualInterface(name: string): boolean {
  return VIRTUAL_INTERFACE_PATTERNS.some((pattern) => pattern.test(name))
}

function computePriority(name: string, address: string, isVirtual: boolean): number {
  let score = 0

  if (!isVirtual) score += 100
  if (isPrivateLanIpv4(address)) score += 50
  if (address.startsWith('192.168.')) score += 20
  if (/wi-?fi|wlan|wireless/i.test(name)) score += 30
  else if (PREFERRED_INTERFACE_PATTERNS.some((pattern) => pattern.test(name))) {
    score += 15
  }

  return score
}

export function getLocalNetworkCandidates(): {
  interfaces: NetworkCandidate[]
  recommendedIp: string | null
} {
  const nets = os.networkInterfaces()
  const candidates: NetworkCandidate[] = []
  const seen = new Set<string>()

  for (const [interfaceName, entries] of Object.entries(nets)) {
    if (!entries) continue
    for (const entry of entries) {
      if (entry.family !== 'IPv4' || entry.internal) continue
      if (entry.address === '127.0.0.1' || isLinkLocalIpv4(entry.address)) {
        continue
      }
      if (seen.has(entry.address)) continue
      seen.add(entry.address)

      const isVirtual = isVirtualInterface(interfaceName)
      candidates.push({
        address: entry.address,
        interfaceName,
        isVirtual,
        priority: computePriority(interfaceName, entry.address, isVirtual),
      })
    }
  }

  candidates.sort((a, b) => b.priority - a.priority)

  return {
    interfaces: candidates,
    recommendedIp: candidates[0]?.address ?? null,
  }
}
