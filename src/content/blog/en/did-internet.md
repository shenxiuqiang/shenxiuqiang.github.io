---
title: 'No IP, No DNS — Just DID: How ArcBlock Is Rewriting How the Internet Connects'
description: 'Most people understand the internet in terms of IP addresses, DNS, and HTTPS certificates. ArcBlock’s DID Mesh proposes replacing domains and centralized CAs with DIDs: DID Names as an on-chain naming trust root, DID-TLS for mutual authentication in 1-RTT, and afs-mesh so devices and friends can network without public IPs. This article explains, for newcomers, why this architecture deserves to be called a foundational breakthrough.'
pubDate: '2026-12-18'
category: 'insight'
tags: ['DID', 'DID Mesh', 'AFS', 'ARC', 'TLS']
cover: '/images/covers/did-internet-en.jpg'
---

Deploy any serious service on the internet today and you hit the same wall:

To run a personal AI agent on the Mac mini at home so your phone can call it, or to sync a directory between two devices, you normally need a public IP, a domain name, and an HTTPS certificate. Phones switch between 5G and Wi-Fi, laptops sleep when closed, home nodes sit behind carrier NAT, and AI agents start and stop on demand — none of these easily obtain a certificate from a public CA.

The more fundamental problem is this: **traditional HTTPS verifies that you control the server behind a domain, not who you actually are.**

ArcBlock's recently published DID Mesh architecture starts exactly there. It does not reinvent cryptography. It keeps the mature TLS 1.3 stack and replaces the internet's trust root with DID:

**DID-TLS replaces centralized CAs, on-chain DID Names replace DNS, and the symmetric afs-mesh lets devices, applications, personal spaces, and AI agents connect directly by identity.**

This article is for readers encountering the architecture for the first time. It explains why the old internet is not enough, walks through four key breakthroughs, and is clear about the current boundaries of the design.

> In one sentence: **the traditional internet first connects to a machine and then proves it controls a domain; DID Mesh first confirms who the other party is and then decides how to connect.**

## Five concepts to get straight first

| Concept | Plain-language explanation | What it corresponds to in the old internet |
| --- | --- | --- |
| IP address | The machine's "street address" — where it is | Server address |
| DNS | The "phone book" that turns a domain into an IP | Domain name system |
| Public CA | A "certificate issuer" that proves you control a domain | Certificate authority |
| TLS | An encrypted channel that also verifies the server's identity | The foundation of HTTPS |
| DID | An identity defined by cryptographic keys, answering "who are you" | An alternative to platform accounts |

Then remember three names from ArcBlock's architecture:

- **DID Document**: an "identity + service list" saying which public keys the identity holds, which services it offers, and where those services live.
- **DID-TLS**: a TLS handshake that verifies the peer's identity using DID keys.
- **afs-mesh**: the network layer where nodes discover each other, traverse NAT, connect, and access resources using DIDs as their entry point.

## 1. Why Does the Old Internet Struggle in the AI Era?

Certificates issued by public CAs typically verify that "you currently control the public server to which some DNS domain points." This mechanism has three limitations that are often overlooked.

**First, it verifies a street address, not who is in the room.** A DNS domain is essentially an address rented from a registry. If a domain expires and is taken over, DNS is hijacked, or routing is poisoned, an attacker may obtain a valid new certificate within minutes. Conversely, two nodes that already know each other's DIDs may be unable to establish a standard TLS connection because they lack a public domain.

**Second, edge nodes and private devices cannot get public certificates.** A public CA cannot run HTTP validation against a home node behind carrier NAT, and it cannot issue certificates to billions of personal agent nodes that start and stop on demand.

**Third, trust is one-way rather than mutual.** Traditional HTTPS usually verifies the server, not the client. But in a network of node-to-node, device-to-device, and agent-to-agent connections, every party is both client and server, and both must authenticate during the handshake.

If identity is already established by DID keys, why go through a third-party CA that knows nothing about either party? ArcBlock's answer: keep TLS, replace its identity verifier.

## 2. DID: Not Just Another Platform Account

DID stands for Decentralized Identifier, a W3C standard. A string such as `did:abt:...` can identify a person, a device, an application, an organization, or an AI agent.

The main difference from an ordinary account is that **a DID does not belong to a platform.** WeChat, Google, and GitHub accounts are managed by those platforms; a DID is controlled by whoever holds the private key, and other applications only need to verify signatures.

A DID itself is just an identifier. The information lives in a **DID Document**, which usually contains:

- **verificationMethod**: the public keys needed to verify the identity;
- **authentication**: which keys can prove control of the identity;
- **service**: which services the identity offers and where to reach them.

For example, a shop's DID Document can declare a product catalog service, an order service, and an MCP service. Any application that knows the DID can resolve the publicly described service endpoints.

An important property follows: **identity is separated from location.** A shop can change servers or migrate infrastructure and only update the service endpoints in its DID Document; applications that know its DID get the new address on their next resolution.

But distinctions matter: a DID is not a login session, and it does not equal authorization, reputation, or availability. Knowing a DID only lets you confirm who controls the identity. It does not give you the right to access its files, databases, or payment services.

## 3. Breakthrough One: DID-TLS — No CA, Mutual Authentication in 1-RTT

When people hear "no public CA," their first reaction is often: does that mean reinventing an encryption protocol?

ArcBlock's choice is the opposite: **reuse the mature TLS 1.3 and QUIC stacks** and replace only the certificate verification callback with its own DID verification logic. Operating system kernels, OpenSSL/Rustls, and hardware acceleration all keep working.

A few implementation details stand out:

1. **Certificates are self-signed in memory.** When an ARC node starts, it generates a short-lived X.509v3 certificate directly in memory, valid for 24 to 72 hours by default, with no `.pem` file on disk and no network call to a CA.
2. **The certificate names the DID.** The Subject and SAN (Subject Alternative Name) contain the node's `did:abt:<node_did>`.
3. **A dedicated protocol and a critical extension.** Connections use the dedicated ALPN identifier `arc-did-tls/1`. The certificate carries an ArcBlock-specific extension marked `Critical = TRUE`, containing the node DID, role scope, chain ID, and a delegation proof signed by the cold wallet. Under RFC 5280, any generic TLS component that does not implement this extension must reject the handshake, preventing cross-protocol attacks that mix internal node certificates with ordinary domain certificates.
4. **Three things are verified in 1-RTT.** In one standard TLS 1.3 round trip, both sides exchange short-lived certificates and delegation proofs and can verify locally:
   - the peer actually holds the private key for `Node DID` (proven by the TLS 1.3 `CertificateVerify`);
   - `Node DID` has a valid delegation from `User DID`;
   - the delegation has not expired and is within its allowed role scope.

**None of this verification requires querying an external system.** Who the peer is, who authorized it, and what it may do are all confirmed during the handshake.

## 4. Breakthrough Two: Cold/Hot Separation — Servers Should Never Hold Your Master Key

In real deployments, putting a user's master private key on a server that is online 24/7 is an unacceptable risk.

The design splits identity into two layers:

- **User DID (cold master identity)**: kept in a cold wallet, used for authorization, not for daily service operation.
- **Node DID (hot node identity)**: each machine generates its own key pair locally and uses it for daily operation and self-signed certificates.

The cold wallet does not have to become a heavyweight X.509 root CA. It only signs an offline **delegation credential** for the machine, stating: "For the next 30 days, this Node DID may act on behalf of my User DID to serve the specified scope. It may not move funds or re-delegate."

The node embeds this proof in its short-lived certificate. During connection, the peer verifies both the node identity and the master identity's authorization in 1-RTT.

This solves a core security problem for edge devices and AI agents: **even if a server or Raspberry Pi is compromised, the attacker gets only a scoped node identity, not the master identity.** The master wallet can revoke authorization in one step, and the impact is limited to that role scope.

## 5. Breakthrough Three: DID Names — Replacing DNS as the Trust Root With On-Chain Names

DIDs are long and hard to remember; domains are easy but their CA system is centralized. ArcBlock's middle path is **DID Names**:

- The mapping from a human-readable name (for example `arc://rob-studio.abt/`) to the target DID is recorded on ArcBlock Chain.
- The name is linked to the DID's control and delegation state, making it an on-chain trust root.
- In an environment with AFS/ARC installed, the local resolver recognizes `arc://<name>.abt/` and `https://<did>.did/`, looks up the target DID through DID Names, and establishes a direct DID-TLS connection.

This is effectively a fully decentralized "on-chain DANE trust root": **a name is not tied to a particular server's IP, and during a service migration the identity can remain while only the service location changes.**

### Why not mint certificates as on-chain NFTs?

It is a natural idea: since there is a blockchain, why not put SSL certificates on-chain too?

ArcBlock explicitly rejects this for three reasons:

1. **Certificates rotate too often.** They update every 24 to 72 hours. Publishing a transaction for each renewal would create enormous junk state and slow node startup on block confirmations.
2. **The public key is already in the DID.** An ABT DID is derived from a public key, or an on-chain transaction records the current rotated key. Knowing the DID already gives you the anchor to verify signatures; you don't need to download an ASN.1 certificate.
3. **DID Names breaks the `.well-known` circular dependency.** Some schemes put the identity document at `https://example.com/.well-known/did.json`, but reading that file already requires trusting DNS and CAs. On-chain DID Names cuts that loop.

### What about ordinary browsers?

ArcBlock designed a two-track compatibility gateway:

- Internal nodes connect natively through `arc://` without public DNS or a public CA.
- When you share a link with a normal browser user who has no client installed, the link uses a public gateway such as `https://<did>.did.arcblock.io/`.
- The gateway terminates ordinary browser HTTPS and forwards to the target node over DID-TLS.
- If the visitor does have an AFS environment, the client reads the `Alt-Svc` header and DID declaration from the gateway response and upgrades back to a direct native DID-TLS connection.

**The new architecture does not have to overthrow the existing browser ecosystem to gradually take over traffic.**

## 6. Breakthrough Four: afs-mesh — No IP or Domain Setup, Devices Form Their Own Network

With identity, authentication, and naming in place, the network layer can become: **DID as the single addressing, routing, and mounting identifier for the whole network.**

ArcBlock calls this direction **Everything-over-DID**. In afs-mesh, cloud servers, MacBooks, iPhones, and an ArcSpace at home are all peer nodes with equal standing.

### One person's device circle

As long as your phone, laptop, studio machine, and personal space sign in with the same master DID, node delegation certificates they issue carry a discovery tag derived from that master identity.

- On the same LAN, devices discover each other through encrypted mDNS broadcasts and connect directly.
- Across networks, distributed blinded Rendezvous beacons exchange candidate addresses, and ICE/STUN attempts NAT traversal.
- DID-TLS then authenticates both sides.

You do not need to know your home Mac's current public IP or set up port forwarding. Just run `arc afs ls did:abt:<myMac>/work` and access it.

### Friends and collaboration circles

If two parties exchange DIDs and establish a friendship, three capabilities unlock:

- **Service discovery**: `arc afs ls` / `arc afs explain` shows which Blocklet services, APIs, or knowledge bases a friend's node exposes to friends. You do not have to wait for up-to-date API docs; the node returns a live capability list and interface description based on your permissions.
- **Remote mounting**: `arc afs mount` mounts a directory or service a friend has authorized into your local tree. It follows the Unix and Plan 9 "everything is a file" philosophy.
- **Peer-to-peer delivery**: writing to `did:abt:<friend_did>/inbox` sends encrypted messages, collaboration tasks, or signed credentials much like sending a local file — with no centralized chat server in the middle.

From a developer's point of view, the whole world reduces to one coordinate: **`did:abt:<who>/<path>`**.

### A boundary worth stating clearly

afs-mesh does not make TCP/IP physically disappear. It still relies on network interfaces, IP routing, TCP/UDP, TLS, NAT traversal, and relays where necessary.

More precisely: **the application layer uses DID as the unified identity and addressing entry point, while underlying IP addresses become replaceable details of how connections are implemented.** That is different from "eliminating IP."

## 7. Security Is Not an Add-On: Five Lines of Defense

Connecting devices, friends, and agents into one network also amplifies security risks. ArcBlock builds five defenses into the protocol:

1. **Role-scoped delegation.** Each device holds only a limited node delegation, never the master private key; if a device is compromised, the master wallet can revoke it, limiting the damage.
2. **Three-circle blinded discovery.** Personal devices, mutually recognized friends, and public services are separated. Discovery keys for the first two circles are one-way encrypted with the parties' shared secret and a time window, so observers see only hashes that change every hour, not who has which devices, when they are online, or who their friends are.
3. **200ms transparent blind relay.** NAT traversal across carrier networks sometimes fails. After a direct connection times out, traffic switches to an edge relay. The relay forwards only end-to-end encrypted ciphertext and cannot see which path you are accessing or forge the target's public key.
4. **Knock Guard.** Private nodes require a token derived from the target DID in the first QUIC packet or the TLS ClientHello; otherwise they return nothing. Public scanners cannot probe node identities.
5. **ArcSpace asynchronous inbox.** When your laptop is closed or your phone is offline, messages sent to `/inbox` are temporarily stored by the always-online ArcSpace under the same master DID and synchronized when the device comes back.

The mesh and relay are also explicitly limited to protocol communication between DID-TLS nodes. **They do not offer an open exit VPN for arbitrary internet traffic**, avoiding the legal and abuse risks of exiting traffic.

## 8. How Is This Different From IPFS and Tailscale?

These projects all tackle decentralized addressing or peer-to-peer networking, but they focus on different things:

| Approach | Core addressing | Good at | Main limitation |
| --- | --- | --- | --- |
| dat:// | File-set public key | P2P sync of static directories | Files only; no dynamic service calls or fine-grained auth |
| IPFS / IPNS | Content hash / mutable pointer | Global public static file distribution | Public DHT exposes privacy; IPNS can be slow |
| Tailscale | Central account assigns virtual IPs | Personal multi-device networking | Trust root depends on a centralized control plane |
| ArcBlock DID Mesh | DID + on-chain DID Names | Dynamic Blocklet services, agent collaboration, private spaces, cross-friend mounts | A new architecture that still needs ecosystem validation |

A simple way to distinguish them:

- **IPFS cares about where content is.**
- **Tailscale cares about how my devices connect.**
- **DID Mesh cares about who provides a service, who authorized them, and how to establish a service connection protected by identity.**

They are not mutually exclusive. A DID Mesh node can also provide IPFS content services.

## 9. Why Call This a Foundational Breakthrough?

The point is not any single technology but what happens when they fit together:

| Old internet | DID Mesh | What changes |
| --- | --- | --- |
| DNS domains | On-chain DID Names | Names no longer tied to a single public server |
| Public CAs | DID-TLS mutual authentication | Certificates self-signed in memory, no external CA |
| One-way HTTPS | 1-RTT mutual trust | Both sides verify identity and authorization |
| VPN / NAT traversal | Symmetric afs-mesh | Devices and friends discover, connect, and mount automatically |
| User accounts tied to centralized platforms | DID + delegation credentials | Identity, services, and authorization compose across platforms |

More importantly, **the architecture treats AI agents as first-class network citizens by design.**

An AI agent can have its own DID, publish its service capabilities, accept connections from other nodes, prove permissions with delegation credentials, access authorized resources, provide and call tools via MCP, and transact within user-authorized limits.

The traditional internet connects servers and websites. DID Mesh wants to connect **nodes that have their own identity, service capabilities, and authorization relationships** — people, devices, applications, organizations, and agents.

That is what "foundational breakthrough" means here: what changes is not the application interface but how applications establish trust and connections with each other.

## 10. The Bigger the Breakthrough, the Clearer the Boundaries Must Be

New technology is exciting, but understanding its limits matters just as much:

- **Successful DID resolution does not mean the service is online.** Resolving an identity document only means the service entry point can be obtained; availability still requires connection probes and health checks.
- **Discovering unknown nodes across the whole network still needs mechanisms.** A DID can describe what services a known DID offers, but finding "photography stores in Beijing" among many shops needs directories, indexes, search, and recommendations. DID Mesh solves "can connect and can trust," not automatically "can find."
- **The architecture document describes design goals.** Specific SDK signatures, CLI arguments, certificate extension formats, and current product implementations should be checked against ArcBlock's official documentation and actual releases.
- **DID does not equal reputation.** A merchant having a DID only proves it controls that identity, not that it is trustworthy. Reputation still needs credentials, reviews, and governance.

Stating these boundaries makes the value clearer: this is not another centralized service layered on the existing internet. It redesigns four foundational primitives: **identity, naming, authentication, and connection.**

## Conclusion: Give the Network Back to Identity, Keep It Simple for Users

Looking back at thirty years of internet evolution, we have spent enormous engineering effort on buying domains, renewing certificates, setting up NAT traversal, and writing API gateways because early protocols defined only "how to reach a machine's network card (IP)" and never defined "how to reach a verifiable person, application, or agent (Identity)."

ArcBlock's DID Mesh joins three things tightly together:

- **DID-TLS**: self-signed in-memory certificates and 1-RTT mutual authentication;
- **DID Names**: an on-chain naming service replacing DNS as the trust root;
- **afs-mesh**: a symmetric mesh that connects devices, friends, and agents automatically.

For ordinary users, the future may feel like the Apple ecosystem: sign in with one DID, and your phone, computer, cloud space, and friends' services connect automatically and securely without knowing about public IPs, port mapping, or SSL certificates.

For developers and AI agents, the world reduces to one uniform, elegant resource coordinate with built-in mutual cryptographic authentication: `did:abt:<who>/<path>`.

When identity itself is enough to prove, encrypt, and connect everything, the cumbersome plumbing that once stood in front of developers will finally disappear into the air.

---

**Further reading**

- [Goodbye IP, DNS, and Centralized CAs: Rebuilding Point-to-Point Secure Interconnection with DID-TLS and a Symmetric Mesh](https://www.arcblock.io/zh/articles/did-tls-mesh-and-zero-ip-dns-addressing/) — Robert Mao, November 20, 2026
- [W3C DID Core 1.0](https://www.w3.org/TR/did/)
- [ArcBlock: DID](https://www.arcblock.io/en/did/)
