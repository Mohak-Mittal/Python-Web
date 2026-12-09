---
title: "repr()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`repr(obj)` returns an unambiguous string for developers, ideally one that could recreate the object.**

```python
print(repr("hi"), repr([1, "a"]), repr(3.0))
print(str("hi"), str([1, "a"]))
class P:
    def __repr__(self): return "P()"
print(P(), [P()])
```

```text
'hi' [1, 'a'] 3.0
hi [1, 'a']
P() [P()]
```

---

## 2. Why does it exist?
`str()` is for readers, `repr()` for programmers. The REPL, `print` of containers and debuggers use `repr`.

---

## 6. Parameters and return values
### Parameters and returns
- `obj`: any object.
- Returns a `str`; defined by `__repr__`.
> 💡 **Tip:** if you only write one, write `__repr__`.

---

## 8. Common mistakes
### Mistake 1: A `__repr__` that returns non-string
It raises `TypeError`.

---

## 10. Related concepts
- str()
- ascii()
- format()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
