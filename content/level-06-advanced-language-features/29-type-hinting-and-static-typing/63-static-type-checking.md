---
title: "Static Type Checking"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**Static type checking analyses your source with a tool (mypy, pyright) to find type errors without running it.**

```bash
pip install mypy
mypy app.py
```

---

## 2. Why does it exist?
It catches mismatches, missing `None` checks and typos before users do, and powers editor autocomplete.

---

## 4. How does it work?
Run a checker in CI and in your editor. Start lenient, then tighten (`--strict`) as the codebase gets annotated. Hints may be adopted file by file.
```python
def add(a: int, b: int) -> int:
    return a + b

add("1", 2)   # error reported by the checker, not by Python
```
> 🧠 **Remember:** the checker is a separate program; Python itself never runs it.

---

## 8. Common mistakes
### Mistake 1: Thinking passing checks means no bugs
Types do not test logic or runtime data.

---

## 10. Related concepts
- Mypy
- Pyright
- Static versus Runtime Type Checking

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
