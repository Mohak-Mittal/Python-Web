---
title: "Secure Random Generation"
type: python-concept
level: 10
topic: 45
tags: []
---

## 1. What is it?
**Use `secrets` or `os.urandom` for anything an attacker must not guess: keys, tokens, salts, nonces.**

```python
import secrets, os, random
key = secrets.token_bytes(32)
print(len(key), len(os.urandom(8)))
random.seed(1)
print([random.randint(0, 9) for _ in range(5)])
random.seed(1)
print([random.randint(0, 9) for _ in range(5)])   # identical: predictable!
```

```text
32 8
[2, 9, 1, 4, 1]
[2, 9, 1, 4, 1]
```

---

## 2. Why does it exist?
`random` is a pseudo-random generator: anyone who learns a few outputs (or the seed) can predict the rest. `secrets` draws from the operating system's secure source.

---

## 4. How does it work?
`random.SystemRandom()` is a secure drop-in for the `random` API. Never seed a security-sensitive generator with the time.
> ⚠️ **Watch out:** the same seed always gives the same "random" numbers.

---

## 8. Common mistakes
### Mistake 1: Seeding with `time.time()`
Predictable by anyone who guesses when you started.

---

## 10. Related concepts
- secrets
- Cryptographic Concepts
- Hashing

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
