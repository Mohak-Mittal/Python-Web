---
title: "Type Narrowing"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**Type narrowing is when a checker refines a broad type to a more specific one inside a branch.**

```python
def describe(x: int | str | None) -> str:
    if x is None:
        return "nothing"
    if isinstance(x, int):
        return f"int {x + 1}"
    return f"str {x.upper()}"

print(describe(None), describe(4), describe("hi"))
```

```text
nothing int 5 str HI
```

---

## 2. Why does it exist?
A value typed `int | str | None` can't use `.upper()` until checked. Narrowing lets ordinary `if` code prove types to the checker.

---

## 4. How does it work?
Checkers narrow with `is None`, `isinstance`, `==` on literals, truthiness, `in`, `match` patterns and guard functions.
> 💡 **Tip:** returning early keeps code flat and narrowed.

---

## 8. Common mistakes
### Mistake 1: Forgetting the None case
The checker will flag `x.upper()` on `str | None`.

---

## 10. Related concepts
- TypeGuard
- TypeIs
- Optional

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
