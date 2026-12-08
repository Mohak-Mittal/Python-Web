---
title: "Union Operator |"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**The `|` operator (3.10+) writes unions directly: `int | str` instead of `Union[int, str]`.**

```python
def f(x: int | str | None) -> str:
    return str(x)

print(f(1), f(None))
print(isinstance(3, int | str))
print(int | str)
```

```text
1 None
True
int | str
```

---

## 2. Why does it exist?
It is shorter and needs no `typing` import, so modern code uses it everywhere.

---

## 4. How does it work?
It works in annotations, `isinstance`/`issubclass` and aliases. On Python 3.9 and older use `from __future__ import annotations` for annotations or `Union`. Order does not matter: `int | str` equals `str | int`.
```python
print((int | str) == (str | int))
```

```text
True
```

---

## 8. Common mistakes
### Mistake 1: Using `|` with strings at runtime
`"A" | int` fails at runtime; use `Union["A", int]` or quote the whole annotation.

---

## 10. Related concepts
- Union
- Optional
- Postponed Annotations

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
