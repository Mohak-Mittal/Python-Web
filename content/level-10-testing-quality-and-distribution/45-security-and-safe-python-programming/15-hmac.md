---
title: "HMAC"
type: python-concept
level: 10
topic: 45
tags: []
---

## 1. What is it?
**HMAC combines a hash with a secret key to prove a message is authentic and unmodified.**

```python
import hmac, hashlib
key = b"shared-secret"
msg = b"amount=100&to=bob"
tag = hmac.new(key, msg, hashlib.sha256).hexdigest()
print(len(tag))
check = hmac.new(key, msg, hashlib.sha256).hexdigest()
print(hmac.compare_digest(tag, check))
tampered = hmac.new(key, b"amount=900&to=bob", hashlib.sha256).hexdigest()
print(hmac.compare_digest(tag, tampered))
```

```text
64
True
False
```

---

## 2. Why does it exist?
Only someone with the key can create a valid tag. It's used to sign cookies, webhooks and API requests.

---

## 4. How does it work?
Always compare tags with `hmac.compare_digest`, which takes constant time and prevents timing attacks. A plain `hash(key + msg)` is not secure.
> ⚠️ **Watch out:** never compare tags with `==`.

---

## 8. Common mistakes
### Mistake 1: Building your own `sha256(key + message)`
Use the `hmac` module.

---

## 10. Related concepts
- hmac
- Hashing
- Cryptographic Concepts

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
