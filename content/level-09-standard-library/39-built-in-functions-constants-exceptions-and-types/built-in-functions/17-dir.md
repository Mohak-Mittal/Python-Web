---
title: "dir()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`dir(obj)` lists the names of an object's attributes and methods.**

```python
print([n for n in dir("hi") if not n.startswith("_")][:5])
class A:
    x = 1
    def m(self): ...
print([n for n in dir(A) if not n.startswith("_")])
```

```text
['capitalize', 'casefold', 'center', 'count', 'encode']
['m', 'x']
```

---

## 2. Why does it exist?
It's a quick way to discover what you can do with an object. With no argument it lists the names in the current scope.

---

## 6. Parameters and return values
### Parameters and returns
- `obj`: optional.
- Returns a sorted list of strings.
> 💡 **Tip:** combine with `help()` for details.

---

## 8. Common mistakes
### Mistake 1: Treating it as a complete, exact list
Classes can customise it with `__dir__`.

---

## 10. Related concepts
- vars()
- help()
- getattr()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
