---
title: "Annotation Evaluation"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**Annotation evaluation is when Python computes the expressions inside hints: at definition time by default before 3.14.**

```python
def f(x: print("evaluated!") or int):
    pass

print(f.__annotations__)
```

```text
evaluated!
{'x': <class 'int'>}
```

---

## 2. Why does it exist?
Hints are real Python expressions, so they run when the function or class is defined. An undefined name in a hint can crash the module at import.

---

## 4. How does it work?
Ways to delay it: quote the hint, use `from __future__ import annotations`, or rely on Python 3.14's deferred evaluation (PEP 649/749).
> ⚠️ **Watch out:** a heavy expression in a hint costs import time.

---

## 8. Common mistakes
### Mistake 1: Using a name before it's defined
Quote it or enable postponed annotations.

---

## 10. Related concepts
- Postponed Annotations
- from __future__ import annotations
- Forward References

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
