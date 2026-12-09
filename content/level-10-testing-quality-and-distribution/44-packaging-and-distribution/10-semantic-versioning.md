---
title: "Semantic Versioning"
type: python-concept
level: 10
topic: 44
tags: []
---

## 1. What is it?
**Semantic versioning uses MAJOR.MINOR.PATCH: breaking change, new feature, bug fix.**

```python
def bump(v, part):
    major, minor, patch = map(int, v.split("."))
    if part == "major": return f"{major + 1}.0.0"
    if part == "minor": return f"{major}.{minor + 1}.0"
    return f"{major}.{minor}.{patch + 1}"
print(bump("1.4.2", "patch"), bump("1.4.2", "minor"), bump("1.4.2", "major"))
```

```text
1.4.3 1.5.0 2.0.0
```

---

## 2. Why does it exist?
Users can trust that `1.4.x` to `1.5.0` adds features without breaking, while `2.0.0` may break things. Version `0.y.z` means "anything may change".

---

## 4. How does it work?
Python itself uses a similar scheme, and PEP 440 defines Python's exact version syntax: `1.0a1`, `1.0rc1`, `1.0.post1`, `1.0.dev3`. Calendar versioning (`2026.12`) is another popular style.
> 🧠 **Remember:** break the API = bump major.

---

## 8. Common mistakes
### Mistake 1: Breaking changes in a minor release
Users who pinned `~=1.4` get surprised.

---

## 10. Related concepts
- Version Management
- Dependencies
- Publishing Packages

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
