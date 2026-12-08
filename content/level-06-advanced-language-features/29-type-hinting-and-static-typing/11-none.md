---
title: "None"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**In hints, `None` means the value `None`; the type is really `NoneType`, and `X | None` marks "might be missing".**

```python
def find(items: list[str], key: str) -> str | None:
    for i in items:
        if i == key:
            return i
    return None

print(find(["a", "b"], "b"), find(["a"], "z"))
print(type(None))
```

```text
b None
<class 'NoneType'>
```

---

## 2. Why does it exist?
Many functions return `None` for "no result". Checkers force you to handle it, removing a common source of `AttributeError`.

---

## 4. How does it work?
`-> None` marks no useful return. A checker complains if you use a `str | None` as a `str` before checking.
```python
r = "abc" if len("x") else None
if r is not None:
    print(r.upper())
```

```text
ABC
```
> 💡 **Tip:** test with `is None` / `is not None` so the checker narrows the type.

---

## 8. Common mistakes
### Mistake 1: Using `x.upper()` on a maybe-`None` value
Check `if x is not None` first.

---

## 10. Related concepts
- Optional
- Union Operator |
- Type Narrowing

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
