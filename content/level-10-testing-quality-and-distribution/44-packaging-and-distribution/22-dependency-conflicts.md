---
title: "Dependency Conflicts"
type: python-concept
level: 10
topic: 44
tags: []
---

## 1. What is it?
**A dependency conflict is when two packages need incompatible versions of a third.**

```text
A requires  requests>=2.31
B requires  requests<2.30
ERROR: ResolutionImpossible
```
```bash
pip install package-a package-b
pip check                 # reports broken requirements
pipdeptree                # shows the dependency tree
```

---

## 2. Why does it exist?
pip's resolver backtracks to find a set that satisfies everyone, and stops with an error if none exists. Fix it by relaxing a pin, upgrading one package, or isolating tools in separate environments.

---

## 4. How does it work?
Libraries should use loose version ranges to reduce conflicts. Applications should lock exact versions. `pipx` isolates CLI tools from each other.
> 🧠 **Remember:** conflicts come from tight pins; keep ranges loose in libraries.

---

## 8. Common mistakes
### Mistake 1: `--force` or `--no-deps` to silence errors
You trade a clear error for a mysterious crash.

---

## 10. Related concepts
- Dependencies
- Lock Files
- pip

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
