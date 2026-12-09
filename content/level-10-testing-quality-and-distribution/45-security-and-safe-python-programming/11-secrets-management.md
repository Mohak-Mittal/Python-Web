---
title: "Secrets Management"
type: python-concept
level: 10
topic: 45
tags: []
---

## 1. What is it?
**Secrets (passwords, tokens, keys) must stay out of source code and version control, and be injected at runtime.**

```python
import os
db_url = os.environ.get("DATABASE_URL")
if db_url is None:
    print("DATABASE_URL not set: fail early with a clear message")
```

```text
DATABASE_URL not set: fail early with a clear message
```
```bash
export DATABASE_URL="postgres://user:pass@host/db"    # set outside the code
```

---

## 2. Why does it exist?
Use environment variables, `.env` files that are git-ignored, or a secret manager (Vault, AWS/GCP/Azure secrets). Rotate secrets regularly and give each environment its own.

---

## 4. How does it work?
If a secret ever reaches git, treat it as leaked: revoke and replace it, because removing the commit isn't enough. Tools like `gitleaks` and `detect-secrets` scan for leaks.
> ⚠️ **Watch out:** `.gitignore` after the fact doesn't remove history.

---

## 8. Common mistakes
### Mistake 1: Hard-coding an API key "just for now"
It ends up in the repository.

---

## 10. Related concepts
- Environment Variable Security
- secrets
- Secure Configuration

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
