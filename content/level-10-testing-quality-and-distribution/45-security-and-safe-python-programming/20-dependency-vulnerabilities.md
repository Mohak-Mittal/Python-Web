---
title: "Dependency Vulnerabilities"
type: python-concept
level: 10
topic: 45
tags: []
---

## 1. What is it?
**Third-party packages may contain known security flaws, or even be malicious, so you must track and update them.**

```bash
pip install pip-audit
pip-audit                       # scan the environment against known vulnerabilities
pip-audit -r requirements.txt
pip install --require-hashes -r requirements.txt
```

---

## 2. Why does it exist?
Most real-world attacks on Python projects arrive through dependencies: vulnerable versions, typosquatted names and compromised maintainer accounts.

---

## 4. How does it work?
Defenses: pin and lock versions with hashes, enable Dependabot or Renovate, scan in CI, install only what you need, and verify package names before installing.
> ⚠️ **Watch out:** an old pinned version may be known-vulnerable; pins need regular updates.

---

## 8. Common mistakes
### Mistake 1: Never updating dependencies
Known flaws stay in your product.

---

## 10. Related concepts
- Lock Files
- PyPI
- Secure Coding

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
