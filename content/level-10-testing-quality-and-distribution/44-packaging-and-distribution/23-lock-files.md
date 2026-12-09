---
title: "Lock Files"
type: python-concept
level: 10
topic: 44
tags: []
---

## 1. What is it?
**A lock file records the exact versions (and hashes) of every package used, so installs are reproducible.**

```bash
pip install pip-tools
pip-compile pyproject.toml -o requirements.txt --generate-hashes
pip-sync requirements.txt
```
```text
requests==2.32.3 \
    --hash=sha256:...
```

---

## 2. Why does it exist?
Your range says "requests 2.x is fine"; the lock says "we tested 2.32.3". Commit it so every machine and CI run installs the same versions.

---

## 4. How does it work?
Tools: `uv lock`, `poetry.lock`, `pdm.lock`, `pip-compile`. PEP 751 defines a standard `pylock.toml` format. Update locks regularly and review the diff.
> 💡 **Tip:** applications lock; libraries don't.

---

## 8. Common mistakes
### Mistake 1: A lock file never updated
Security fixes pass you by.

---

## 10. Related concepts
- Dependency Management
- Dependency Conflicts
- Dependency Vulnerabilities

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
