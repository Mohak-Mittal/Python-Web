---
title: "@singledispatch"
type: python-concept
level: 6
topic: 27
tags: []
---

## 1. What is it?
**`functools.singledispatch` creates a function that picks its implementation based on the type of its first argument.**

```python
from functools import singledispatch

@singledispatch
def show(x): return f"object {x}"

@show.register
def _(x: int): return f"int {x}"

@show.register
def _(x: list): return f"list of {len(x)}"

print(show(5), show([1, 2]), show(2.5))
```

```text
int 5 list of 2 object 2.5
```

---

## 2. Why does it exist?
It replaces long `isinstance` ladders with extensible overloads that others can register without editing your code.

---

## 4. How does it work?
The base function is the fallback. Register with `@fn.register(type)` or via the first parameter's annotation. For methods use `singledispatchmethod`.

---

## 8. Common mistakes
### Mistake 1: Expecting dispatch on later arguments
Only the first argument's type counts.

---

## 10. Related concepts
- Function overloading
- Type hints
- `functools`

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
