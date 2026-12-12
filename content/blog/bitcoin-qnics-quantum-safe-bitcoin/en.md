---
title: "Bitcoin Qnics: Quantum-Safe Electronic Cash, Mined by Ordinary Computers"
description: Bitcoin Qnics (BQN) keeps every Bitcoin balance 1:1, adds outputs spent with NIST FIPS 204 (ML-DSA) post-quantum signatures, and returns proof-of-work to ordinary CPUs with RandomX. Closed preview.
date: 2026-12-12
image: /blog/bitcoin-qnics/first-quantum-transfer-979646.png
service: https://explorer.aibyteconsult.com/
cta: Every block and transaction described here can be checked in the public BQN Explorer.
ctaButton: Open the BQN Explorer
---

*AI Byte Consult Ltd · NICS AI Ecosystem · 12 December 2026 · Preview*

**Abstract.** Bitcoin solved double spending without a trusted party, but two of its assumptions are weakening. Its signatures can be forged by a sufficiently large quantum computer, and its proof-of-work has drifted from ordinary processors to specialised hardware owned by a few. We propose a continuation of the Bitcoin ledger that keeps every existing balance, adds an output type spent with post-quantum signatures, and returns proof-of-work to general-purpose CPUs. The network described here runs today in a closed preview.

## 1. Introduction

The Bitcoin paper describes proof-of-work as "essentially one-CPU-one-vote". That property held while anyone's computer could compete. It no longer holds when mining requires purpose-built machines. Separately, the security of every coin rests on elliptic-curve signatures, which Shor's algorithm breaks on a large quantum computer. Neither problem requires a new currency; both can be addressed while keeping the ledger people already own.

## 2. Ledger

Bitcoin Qnics forks from Bitcoin after block 979,499. Every unspent output at that block exists unchanged, so every Bitcoin balance exists 1:1, on the same addresses, spendable with the same keys. The first Bitcoin Qnics block is 979,500. Checkpoints at the fork protect this history from being rewritten.

## 3. Signatures

We add a new output type, witness version 2, shown as addresses beginning with bc1z. The output commits to the SHA-256 hash of an ML-DSA-44 public key; spending it requires an ML-DSA signature, the NIST standard FIPS 204, designed to withstand quantum computers. Old output types are not changed. The first transfer between two such addresses was confirmed in block 979,646.

[![The first transfer between two quantum-safe addresses, confirmed in block 979,646](/blog/bitcoin-qnics/first-quantum-transfer-979646.png)](https://explorer.aibyteconsult.com/tx/cf83cfb948212ee1cde2bcea5b6348ca27bd8a3d738dba176fee79b1117f70b7)

## 4. Proof-of-Work

From block 979,650 blocks are mined with RandomX, a proof-of-work that executes random programs and needs about 2 GB of memory, which suits a general-purpose processor. Specialised chips and graphics cards gain little over an ordinary computer, so each computer counts roughly as one vote again.

## 5. Migration

Moving coins to a quantum-safe address is a normal transaction, made when the owner chooses. There is no deadline, and no address is ever frozen: the owner of a key decides, not the protocol.

## 6. Status

The network is running, with a public explorer at [explorer.aibyteconsult.com](https://explorer.aibyteconsult.com/). The files of the cryptographic libraries we use are byte-for-byte identical to their authors' published releases. The network is still closed: blocks are produced by our own node, and there has been no independent audit. Do not enter Bitcoin private keys or seed phrases anywhere until the network is announced open. Bitcoin Qnics is not traded anywhere, and this is not an investment offer.

## 7. Conclusion

We have kept the Bitcoin ledger and changed two things: how coins can be signed, and who can mine them. The result is electronic cash that an ordinary computer can secure, with signatures meant to outlast the arrival of quantum computers.
