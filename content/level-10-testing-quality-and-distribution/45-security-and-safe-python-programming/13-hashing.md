---
title: "Hashing"
type: python-concept
level: 10
topic: 45
tags: []
---

## 1. What is it?
**A hash function turns data into a fixed-size fingerprint; the same input always gives the same output, and you can't reverse it.**

```python
import hashlib
print(hashlib.sha256(b"hello").hexdigest())
print(hashlib.sha256(b"hello!").hexdigest()[:16], "...")
print(hashlib.sha256(b"hello").hexdigest() == hashlib.sha256(b"hello").hexdigest())
```

```text
2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824
ce06092fb948d9ff ...
True
```

---

## 2. Why does it exist?
Use cases: file integrity checks, deduplication, digital signatures. A tiny change in input completely changes the hash.

---

## 4. How does it work?
MD5 and SHA-1 are broken for security. Use SHA-256 or SHA-3. For **passwords** use a slow, salted algorithm: `hashlib.scrypt`, `bcrypt` or `argon2`, never plain SHA-256.
> ⚠️ **Watch out:** fast hashes are bad for passwords because attackers can try billions per second.

---

## 8. Common mistakes
### Mistake 1: Storing passwords with plain SHA-256
Use a password hashing function with a salt.

---

## 10. Related concepts
- hashlib
- HMAC
- Cryptographic Concepts

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
