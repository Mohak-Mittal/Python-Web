---
title: "venv"
type: python-concept
level: 10
topic: 44
tags: []
---

## 1. What is it?
**`venv` creates an isolated Python environment, with its own packages, for each project.**

```bash
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
python -m pip install requests
deactivate
```
```python
import sys
print(sys.prefix == sys.base_prefix)    # True outside a venv, False inside one
```

```text
True
```

---

## 2. Why does it exist?
Each project gets its own versions of libraries, so projects can't break each other. Add `.venv/` to `.gitignore`; don't commit it.

---

## 4. How does it work?
Recreate the environment from `requirements.txt` or a lock file. Tools such as `uv`, `pipx` (for CLI apps) and `conda` build on the same idea.
> 💡 **Tip:** one venv per project, always.

---

## 8. Common mistakes
### Mistake 1: Copying a venv folder to another machine
Recreate it instead; paths are absolute.

---

## 10. Related concepts
- pip
- ensurepip
- Dependency Management

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
