import { describe, it, expect, beforeEach } from "vitest"

type DID = {
  owner: string
  pubkey: string
  active: boolean
  metadata: string
}

const mockRegistry = {
  admin: "ST1ADMIN00000000000000000000000000000000",
  dids: new Map<string, DID>(),

  createDID(caller: string, did: string, pubkey: string, metadata: string) {
    if (this.dids.has(did)) return { error: 101 }
    this.dids.set(did, { owner: caller, pubkey, active: true, metadata })
    return { value: true }
  },

  rotatePubkey(caller: string, did: string, newPubkey: string) {
    const entry = this.dids.get(did)
    if (!entry) return { error: 102 }
    if (entry.owner !== caller) return { error: 100 }
    entry.pubkey = newPubkey
    return { value: true }
  },

  deactivateDID(caller: string, did: string) {
    const entry = this.dids.get(did)
    if (!entry) return { error: 102 }
    if (entry.owner !== caller) return { error: 100 }
    entry.active = false
    return { value: true }
  },

  updateMetadata(caller: string, did: string, metadata: string) {
    const entry = this.dids.get(did)
    if (!entry) return { error: 102 }
    if (entry.owner !== caller) return { error: 100 }
    entry.metadata = metadata
    return { value: true }
  },

  transferDID(caller: string, did: string, newOwner: string) {
    const entry = this.dids.get(did)
    if (!entry) return { error: 102 }
    if (entry.owner !== caller) return { error: 100 }
    entry.owner = newOwner
    return { value: true }
  },

  adminRemoveDID(caller: string, did: string) {
    if (caller !== this.admin) return { error: 100 }
    this.dids.delete(did)
    return { value: true }
  }
}

describe("Quantum DID Registry", () => {
  const userA = "STUSER000000000000000000000000000000000"
  const userB = "STUSER111111111111111111111111111111111"
  const did = "did:qsid:userA"
  const pubkey = "pq-pubkey-A"
  const metadata = "user A profile"

  beforeEach(() => {
    mockRegistry.dids.clear()
  })

  it("should create a new DID", () => {
    const result = mockRegistry.createDID(userA, did, pubkey, metadata)
    expect(result).toEqual({ value: true })
    expect(mockRegistry.dids.get(did)?.owner).toBe(userA)
  })

  it("should prevent duplicate DID creation", () => {
    mockRegistry.createDID(userA, did, pubkey, metadata)
    const result = mockRegistry.createDID(userA, did, pubkey, metadata)
    expect(result).toEqual({ error: 101 })
  })

  it("should rotate pubkey if owner", () => {
    mockRegistry.createDID(userA, did, pubkey, metadata)
    const result = mockRegistry.rotatePubkey(userA, did, "new-pq-key")
    expect(result).toEqual({ value: true })
    expect(mockRegistry.dids.get(did)?.pubkey).toBe("new-pq-key")
  })

  it("should not allow unauthorized pubkey rotation", () => {
    mockRegistry.createDID(userA, did, pubkey, metadata)
    const result = mockRegistry.rotatePubkey(userB, did, "new-key")
    expect(result).toEqual({ error: 100 })
  })

  it("should deactivate a DID", () => {
    mockRegistry.createDID(userA, did, pubkey, metadata)
    const result = mockRegistry.deactivateDID(userA, did)
    expect(result).toEqual({ value: true })
    expect(mockRegistry.dids.get(did)?.active).toBe(false)
  })

  it("should update metadata", () => {
    mockRegistry.createDID(userA, did, pubkey, metadata)
    const result = mockRegistry.updateMetadata(userA, did, "updated")
    expect(result).toEqual({ value: true })
    expect(mockRegistry.dids.get(did)?.metadata).toBe("updated")
  })

  it("should transfer DID ownership", () => {
    mockRegistry.createDID(userA, did, pubkey, metadata)
    const result = mockRegistry.transferDID(userA, did, userB)
    expect(result).toEqual({ value: true })
    expect(mockRegistry.dids.get(did)?.owner).toBe(userB)
  })

  it("admin can remove DID", () => {
    mockRegistry.createDID(userA, did, pubkey, metadata)
    const result = mockRegistry.adminRemoveDID(mockRegistry.admin, did)
    expect(result).toEqual({ value: true })
    expect(mockRegistry.dids.has(did)).toBe(false)
  })

  it("non-admin cannot remove DID", () => {
    mockRegistry.createDID(userA, did, pubkey, metadata)
    const result = mockRegistry.adminRemoveDID(userA, did)
    expect(result).toEqual({ error: 100 })
  })
})
