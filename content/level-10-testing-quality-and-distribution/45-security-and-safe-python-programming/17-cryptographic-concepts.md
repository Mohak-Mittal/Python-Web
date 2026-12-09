---
title: "Cryptographic Concepts"
type: python-concept
level: 10
topic: 45
tags: []
---

## 1. What is it?
**Cryptography basics: hashing (fingerprints), symmetric encryption (one key), asymmetric encryption (key pair) and signatures (proof of origin).**

```python
import hashlib, hmac, os
# Hash: integrity
print(hashlib.sha256(b"data").hexdigest()[:10])
# MAC: integrity + authenticity with a shared key
print(hmac.new(b"k", b"data", hashlib.sha256).hexdigest()[:10])
# Randomness: keys, salts, nonces
print(len(os.urandom(16)))
```

```text
3a6eb0790f
98755ce7a0
16
```

---

## 2. Why does it exist?
Python's standard library has hashing, HMAC and randomness but **not** encryption. Use a well-reviewed library such as `cryptography` (`Fernet`, AES-GCM) and never invent your own algorithm.

---

## 4. How does it work?
Rules of thumb: use authenticated encryption (AES-GCM, ChaCha20-Poly1305), never reuse a nonce, keep keys out of code, use TLS for network traffic, and prefer high-level recipes.
> ⚠️ **Watch out:** "I'll write my own cipher" is the oldest mistake in security.

---

## 8. Common mistakes
### Mistake 1: Using ECB mode or a fixed nonce
Use a high-level library recipe.

---

## 10. Related concepts
- Hashing
- TLS/SSL
- Secure Random Generation

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
