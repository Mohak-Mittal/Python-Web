---
title: "Integer Caching"
type: python-concept
level: 7
topic: 32
tags: []
---

## 1. What is it?
**CPython keeps ready-made objects for small integers (-5 to 256), so they are reused rather than recreated.**

```python
a = int("100")
b = int("100")
c = int("1000")
d = int("1000")
print(a is b, c is d)
```

```text
True False
```

---

## 2. Why does it exist?
Small ints are used constantly; reusing them saves allocation. Larger ones are normally separate objects.

---

## 4. How does it work?
The exact range is an implementation detail. In 3.12 small ints are also "immortal". Always compare numbers with `==`.
> 🐍 **Fun fact:** `-5` to `256` is the long-standing cache range.

---

## 8. Common mistakes
### Mistake 1: Using `is` for number comparison
`x is 1000` can be False even when `x == 1000`.

---

## 10. Related concepts
- Interning
- String Interning
- Object Allocation

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
