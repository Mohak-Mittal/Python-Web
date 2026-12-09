---
title: "Function Annotations"
type: python-concept
level: 7
topic: 30
tags: []
---

## 1. What is it?
**Function annotations attach optional metadata, usually type hints, to parameters and the return value, stored in `__annotations__`.**

```python
def greet(name: str, times: int = 1) -> str:
    return name * times

print(greet.__annotations__)
print(greet("hi", 2))
```

```text
{'name': <class 'str'>, 'times': <class 'int'>, 'return': <class 'str'>}
hihi
```

---

## 2. Why does it exist?
They document intent and feed tools such as type checkers and editors. Python itself does not enforce them.

---

## 4. How does it work?
The syntax is `param: annotation` and `-> annotation`. Annotations are ordinary expressions evaluated at definition time (unless `from __future__ import annotations`). Any object is allowed.
```python
def f(x: "anything goes") -> 3.5: return x
print(f.__annotations__)
```

```text
{'x': 'anything goes', 'return': 3.5}
```

---

## 8. Common mistakes
### Mistake 1: Expecting runtime enforcement
`greet(5)` still runs; only a type checker would complain.

---

## 10. Related concepts
- Class Annotations
- Type Parameter Syntax

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
