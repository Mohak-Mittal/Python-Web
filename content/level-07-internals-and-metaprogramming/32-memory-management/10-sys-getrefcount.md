---
title: "sys.getrefcount()"
type: python-function
level: 7
topic: 32
tags: []
---

## 1. What is it?
**`sys.getrefcount(obj)` returns the current reference count of an object (plus one for the call itself).**

```python
import sys
x = object()
c1 = sys.getrefcount(x)
y = x
c2 = sys.getrefcount(x)
print(c2 - c1)
```

```text
1
```

---

## 2. Why does it exist?
It's a teaching and debugging tool to see how many names or containers hold an object.

---

## 6. Parameters and return values
### Parameters and returns
- `obj`: any object.
- Returns an `int`, one higher than you might expect because the argument adds a temporary reference.
> 💡 **Tip:** use differences, not absolute numbers.

---

## 8. Common mistakes
### Mistake 1: Comparing against a fixed number
Small ints and interned strings have huge counts; counts also differ between Python versions (3.12 has immortal objects).

---

## 10. Related concepts
- Reference Counting
- Interning
- Object Lifetime

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
