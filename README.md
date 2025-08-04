# QuantumSafe ID

A quantum-resistant, decentralized identity and credential verification platform that enables secure, censorship-proof, and future-ready digital identity management using Clarity smart contracts.

---

## Overview

QuantumSafe ID is composed of ten Clarity smart contracts that form a trustless, modular ecosystem for digital identity, credential issuance, and zero-knowledge verification — all designed to resist quantum computing threats.

1. **Quantum DID Registry** – Manages creation and updates of decentralized, post-quantum secure identities.  
2. **Credential Issuer Contract** – Allows institutions to issue verifiable credentials on-chain.  
3. **Credential Revoker Contract** – Handles revocation of compromised or outdated credentials.  
4. **Quantum ZK Verifier Contract** – Verifies zero-knowledge proofs without revealing sensitive data.  
5. **Institution Registry Contract** – Registers and authenticates credential-issuing institutions.  
6. **Access Control Contract** – Manages roles and permissions across the platform.  
7. **Social Recovery Contract** – Enables trusted contacts to help users recover lost identity access.  
8. **Quantum Key Manager** – Manages quantum-safe key rotations and secure signature schemes.  
9. **Audit Trail Contract** – Provides immutable logging of identity and credential actions.  
10. **Reputation Score Contract** – Calculates and updates identity-linked reputation scores based on actions.

---

## Features

- **Post-quantum resistant identity keys** using hash-based and lattice-based algorithms  
- **Verifiable credential issuance** with optional ZK proof validation  
- **Social recovery framework** for lost identity access  
- **Institution and issuer registry** with role-based access  
- **Quantum-safe key rotation and revocation mechanisms**  
- **Privacy-first design** with zero-knowledge claim proofs  
- **Modular, composable contracts** for decentralized ID flows  
- **Auditability and traceability** of all verified identity actions  
- **User-owned, censorship-resistant identities**  
- **Optional decentralized reputation scoring**

---

## Smart Contracts

### Quantum DID Registry
- Create and manage decentralized IDs with quantum-safe public keys
- Link to credential proofs and audit trails
- Update identity metadata securely

### Credential Issuer Contract
- Issue cryptographically signed credentials
- Attach metadata and expiration timestamps
- Validate against approved institutions list

### Credential Revoker Contract
- Revoke previously issued credentials
- Link revocations to audit trail
- Permissioned by issuer or admin

### Quantum ZK Verifier Contract
- Verify ZK-SNARK/STARK proofs
- No need to reveal sensitive user data
- Enable privacy-preserving proof of credential or reputation

### Institution Registry Contract
- Approve trusted institutions (schools, orgs, govs)
- Manage institution keys and roles
- Linked with Access Control

### Access Control Contract
- Role-based access for issuers, auditors, and guardians
- Enforce permission checks across other contracts

### Social Recovery Contract
- Users set guardian list on identity creation
- Guardians can vote to recover or rotate keys
- On-chain consensus mechanism for safety

### Quantum Key Manager
- Register, rotate, and revoke quantum-safe key pairs
- Supports post-quantum cryptographic schemes (e.g., Dilithium, SPHINCS+)
- Key validation functions

### Audit Trail Contract
- Log every credential action (issue, update, revoke)
- Immutable, append-only storage
- Queryable by DID or credential ID

### Reputation Score Contract
- Community or system-driven scoring model
- Aggregate scores from verified actions
- Used in access checks or trust indicators

---

## Installation

1. Install [Clarinet CLI](https://docs.hiro.so/clarinet/getting-started)
2. Clone this repository:
   ```bash
   git clone https://github.com/yourusername/quantumsafe-id.git
   ```
3. Run tests:
    ```bash
    npm test
    ```
4. Deploy contracts:
    ```bash
    clarinet deploy
    ```

---

## Usage

- Each smart contract in QuantumSafe ID can operate independently but works together to form a secure and composable digital identity stack.
- Use QuantumDIDRegistry to create identities.
- Institutions register via InstitutionRegistry and issue credentials using CredentialIssuer.
- Zero-knowledge proof validation can be done through QuantumZKVerifier.
- Reputation and trust scores can be checked via ReputationScore.

Refer to the /contracts and /tests folders for contract-specific documentation and test examples.

---

## License

MIT License