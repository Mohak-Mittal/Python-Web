---
title: "hmac"
type: python-concept
level: 10
topic: 45
tags: []
---

## 1. What is it?
**The `hmac` module computes and verifies HMAC tags.**

```python
import hmac, hashlib
tag = hmac.digest(b"key", b"message", "sha256")
print(len(tag), tag.hex()[:12])
h = hmac.new(b"key", digestmod=hashlib.sha256)
h.update(b"mess"); h.update(b"age")
print(h.digest() == tag)
print(hmac.compare_digest(h.digest(), tag))
```

```text
32 6e9ef29b75ff
True
True
```

---

## 2. Why does it exist?
`hmac.new(key, msg, digestmod)` supports incremental updates, and `hmac.digest` is a quick one-shot call. `digestmod` is required (SHA-256 is a good choice).

---

## 4. How does it work?
Use a long random key from `secrets.token_bytes(32)`. Rotate keys and include timestamps in signed messages to prevent replay.
> 💡 **Tip:** `compare_digest` accepts `bytes` or ASCII `str`.

---

## 8. Common mistakes
### Mistake 1: A short guessable key
Use at least 32 random bytes.

---

## 10. Related concepts
- HMAC
- Hashing
- secrets

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
