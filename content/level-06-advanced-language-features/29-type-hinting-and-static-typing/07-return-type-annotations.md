---
title: "Return Type Annotations"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**A return annotation, `-> type` after the parameter list, states what type a function returns.**

```python
def parse(s: str) -> int | None:
    return int(s) if s.isdigit() else None

print(parse("42"), parse("x"))
print(parse.__annotations__["return"])
```

```text
42 None
int | None
```

---

## 2. Why does it exist?
Callers know what they get back; the checker verifies every `return` matches.

---

## 4. How does it work?
Use `-> None` for functions that return nothing. Omitting the annotation means "unchecked/unknown" in many checkers, which is different from `-> None`. Generators, async functions and `__init__` have conventions: `__init__` is `-> None`, `async def f() -> int` means awaiting gives `int`.
```python
def log(msg: str) -> None:
    print(msg)

print(log("hi"))
```

```text
hi
None
```

---

## 8. Common mistakes
### Mistake 1: Writing `-> None` but returning a value
A checker flags it. Likewise `-> int` with a path that returns nothing.

---

## 10. Related concepts
- Function Parameter Annotations
- None
- NoReturn

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
