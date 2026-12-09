---
title: "Pickle Security"
type: python-concept
level: 10
topic: 45
tags: []
---

## 1. What is it?
**Unpickling untrusted data can run arbitrary code, because pickle can call any function during loading.**

```python
import pickle, hmac, hashlib

secret = b"server-only-key"
blob = pickle.dumps({"user": "ada"})
tag = hmac.new(secret, blob, hashlib.sha256).digest()

def load_trusted(blob, tag):
    expected = hmac.new(secret, blob, hashlib.sha256).digest()
    if not hmac.compare_digest(tag, expected):
        raise ValueError("tampered or untrusted")
    return pickle.loads(blob)

print(load_trusted(blob, tag))
```

```text
{'user': 'ada'}
```

---

## 2. Why does it exist?
Signing with a secret key (HMAC) proves *you* created the bytes, which makes loading them safe. For data from users or the network, use JSON instead.

---

## 4. How does it work?
Pickle files can come from downloads (machine learning models, caches). Treat every `.pkl` like an executable.
> ⚠️ **Watch out:** a pickle is a program, not data.

---

## 8. Common mistakes
### Mistake 1: Accepting pickles from users or the network
Use a data-only format.

---

## 10. Related concepts
- Unsafe Deserialization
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
