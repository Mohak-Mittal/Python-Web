---
title: "object"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**As a hint, `object` means "any value at all", but unlike `Any` a checker only lets you use what every object supports.**

```python
def describe(x: object) -> str:
    if isinstance(x, int):
        return "int " + str(x + 1)
    return "other " + str(x)

print(describe(1), describe("a"))
```

```text
int 2 other a
```

---

## 2. Why does it exist?
Use it for "I accept anything and won't touch it" (printing, storing). It is the safe sibling of `Any`.

---

## 4. How does it work?
Every class inherits from `object`, so every value is acceptable. But `x.upper()` on an `object` parameter is flagged, because `object` has no `upper`. Narrow with `isinstance` first.
> 🧠 **Remember:** `Any` = "stop checking"; `object` = "anything goes in, narrow before use".

---

## 8. Common mistakes
### Mistake 1: Calling methods on an `object` parameter
Narrow it with `isinstance` or use a better type.

---

## 10. Related concepts
- Any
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
