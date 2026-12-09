---
title: "Keyword-Only Parameters"
type: python-concept
level: 7
topic: 30
tags: []
---

## 1. What is it?
**Parameters after a bare `*` (or `*args`) in a signature must be passed by keyword.**

```python
def connect(host, *, port=80, secure=False):
    return host, port, secure

print(connect("x.org", port=443, secure=True))
try:
    connect("x.org", 443)
except TypeError as e:
    print("TypeError")
```

```text
('x.org', 443, True)
TypeError
```

---

## 2. Why does it exist?
Options like flags and timeouts read far better as `secure=True` than as a mystery positional `True`.

---

## 4. How does it work?
`*` alone adds no positional capture. Keyword-only parameters may be required (no default), which forces callers to name them.
```python
def f(a, /, b, *, c):
    return a, b, c
print(f(1, 2, c=3))
```

```text
(1, 2, 3)
```
> 🧠 **Remember:** `/` ends positional-only; `*` starts keyword-only.

---

## 8. Common mistakes
### Mistake 1: Forgetting a required keyword-only argument
`TypeError: missing 1 required keyword-only argument`.

---

## 10. Related concepts
- Positional-Only Parameters
- Function Annotations

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
