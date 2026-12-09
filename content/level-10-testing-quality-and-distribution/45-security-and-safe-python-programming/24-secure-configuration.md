---
title: "Secure Configuration"
type: python-concept
level: 10
topic: 45
tags: []
---

## 1. What is it?
**Secure configuration means safe defaults: debug off, least privilege, secrets outside code, and settings validated at startup.**

```python
import os

class Settings:
    def __init__(self, env):
        self.debug = env.get("DEBUG", "0") == "1"           # default: off
        self.allowed_hosts = [h for h in env.get("ALLOWED_HOSTS", "").split(",") if h]
        self.secret_key = env.get("SECRET_KEY")
        if not self.debug and not self.secret_key:
            raise RuntimeError("SECRET_KEY required in production")

try:
    Settings({})
except RuntimeError as e:
    print("refused to start:", e)
print(Settings({"SECRET_KEY": "x"}).debug)
```

```text
refused to start: SECRET_KEY required in production
False
```

---

## 2. Why does it exist?
Fail fast at startup if something critical is missing. Never ship with debug mode, default passwords, or open admin pages on.

---

## 4. How does it work?
Separate settings per environment (dev, test, prod). Run services as a non-root user, restrict network access, and review settings in code review.
> 💡 **Tip:** make the secure choice the default and require explicit opt-out.

---

## 8. Common mistakes
### Mistake 1: Debug mode in production
It can expose code, variables and secrets.

---

## 10. Related concepts
- Secrets Management
- Environment Variable Security
- Deployment

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
