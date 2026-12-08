---
title: "Any"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**`Any` is a type that is compatible with everything: a checker allows any operation on it and any value to be assigned to or from it.**

```python
from typing import Any

def show(x: Any) -> Any:
    return x

print(show(1), show("a"))
```

```text
1 a
```

---

## 2. Why does it exist?
It is the escape hatch of gradual typing: use it when the type is truly unknowable or while migrating old code.

---

## 4. How does it work?
`Any` switches checking off for that value, and it spreads: results of operations on `Any` are `Any`. It differs from `object`, which accepts any value but allows almost no operations.
```python
from typing import Any
x: Any = 5
print(x.anything_goes if hasattr(x, "anything_goes") else "checker would allow it")
```

```text
checker would allow it
```
> ⚠️ **Watch out:** too much `Any` quietly turns your type checking into nothing.

---

## 8. Common mistakes
### Mistake 1: Using `Any` when `object` or a union is meant
`object` forces you to narrow before use, which is safer.

---

## 10. Related concepts
- object
- Type Narrowing
- Union

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
