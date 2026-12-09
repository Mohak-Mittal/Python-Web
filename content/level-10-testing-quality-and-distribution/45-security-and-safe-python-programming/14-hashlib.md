---
title: "hashlib"
type: python-concept
level: 10
topic: 45
tags: []
---

## 1. What is it?
**`hashlib` provides secure hash functions and password-based key derivation.**

```python
import hashlib, os
print(hashlib.md5(b"x").hexdigest()[:8], "(not for security)")
h = hashlib.sha256()
for chunk in (b"part1", b"part2"):
    h.update(chunk)
print(h.hexdigest() == hashlib.sha256(b"part1part2").hexdigest())
salt = os.urandom(16)
key = hashlib.scrypt(b"correct horse", salt=salt, n=2**14, r=8, p=1)
print(len(key))
print(sorted(hashlib.algorithms_guaranteed)[:4])
```

```text
9dd4e461 (not for security)
True
64
['blake2b', 'blake2s', 'md5', 'sha1']
```

---

## 2. Why does it exist?
`update()` lets you hash big files in chunks. `scrypt` and `pbkdf2_hmac` are deliberately slow, which protects stored passwords.

---

## 4. How does it work?
Store the salt and the derived key; verify by recomputing and comparing with `hmac.compare_digest`.
> 💡 **Tip:** hash files in 64 KB chunks to keep memory low.

---

## 8. Common mistakes
### Mistake 1: Reusing one salt for everyone
Generate a new random salt per user.

---

## 10. Related concepts
- Hashing
- HMAC
- secrets

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
