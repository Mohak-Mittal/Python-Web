---
title: "secrets"
type: python-concept
level: 10
topic: 45
tags: []
---

## 1. What is it?
**The `secrets` module generates unpredictable values for tokens, passwords and keys.**

```python
import secrets, string
print(len(secrets.token_hex(16)), len(secrets.token_urlsafe(16)) > 10)
alphabet = string.ascii_letters + string.digits
print(len("".join(secrets.choice(alphabet) for _ in range(16))))
print(secrets.compare_digest("abc", "abc"), secrets.randbelow(10) < 10)
```

```text
32 True
16
True True
```

---

## 2. Why does it exist?
It uses the operating system's cryptographic random generator. The `random` module is predictable and must never create passwords or tokens.

---

## 4. How does it work?
`token_urlsafe` is good for reset links, `token_hex` for API keys, and `compare_digest` for timing-safe comparison of secrets.
> 🧠 **Remember:** `random` for games, `secrets` for security.

---

## 8. Common mistakes
### Mistake 1: `random.choice` for passwords
Use `secrets.choice`.

---

## 10. Related concepts
- Secure Random Generation
- Hashing
- hashlib

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
