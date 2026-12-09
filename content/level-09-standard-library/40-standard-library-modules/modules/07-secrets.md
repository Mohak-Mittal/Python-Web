---
title: "secrets"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`secrets` generates cryptographically strong random values for passwords and tokens.**

```python
import secrets, string
tok = secrets.token_hex(8)
print(len(tok), len(secrets.token_urlsafe(8)) > 0)
pw = "".join(secrets.choice(string.ascii_letters + string.digits) for _ in range(12))
print(len(pw), secrets.compare_digest("abc", "abc"))
```

```text
16 True
12 True
```

---

## 2. Why does it exist?
It draws from the operating system's secure source, so values can't be predicted. Use it for session ids, reset links and API keys.

---

## 4. How does it work?
`token_bytes`, `token_hex`, `token_urlsafe`, `choice`, `randbelow`, and `compare_digest` for timing-safe comparison.
> 💡 **Tip:** compare secrets with `compare_digest`, never `==`.

---

## 8. Common mistakes
### Mistake 1: Using `random.choice` for passwords
Use `secrets.choice`.

---

## 10. Related concepts
- random
- Security and Safe Python Programming
- hashlib

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
