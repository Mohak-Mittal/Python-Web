---
title: "Static Typing"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**Static typing means types are checked before the program runs, by analysing the source code.**

```python
def add(a: int, b: int) -> int:
    return a + b

add("1", 2)   # mypy/pyright: error, str is not int
```

---

## 2. Why does it exist?
It catches a whole class of bugs (wrong argument, missing `None` check) at edit time, long before users hit them.

---

## 4. How does it work?
Python is dynamically typed, but *gradual typing* lets you add hints bit by bit. A checker such as mypy reads the hints, infers the rest, and reports mismatches without running anything. Unannotated code is mostly treated as `Any`.
> 💡 **Tip:** start by annotating function signatures; the checker infers local variables.

---

## 8. Common mistakes
### Mistake 1: Thinking Python enforces static types
The checker is a separate tool you must run (or have in your editor/CI).

---

## 10. Related concepts
- Dynamic Typing versus Static Typing
- Static Type Checking
- Mypy

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
