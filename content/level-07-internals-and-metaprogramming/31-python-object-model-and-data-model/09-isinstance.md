---
title: "isinstance()"
type: python-function
level: 7
topic: 31
tags: []
---

## 1. What is it?
**`isinstance(obj, cls)` returns True if obj is an instance of cls or any subclass; `cls` may be a tuple.**

```python
print(isinstance(True, int))
print(isinstance("a", (int, str)))
print(isinstance([], dict))
```

```text
True
True
False
```

---

## 2. Why does it exist?
It is the standard, inheritance-friendly way to check types before acting.

---

## 4. How does it work?
It also honours abstract base classes (`isinstance([], collections.abc.Sequence)`). Prefer duck typing when you can; check types only when behaviour really differs.

---

## 6. Parameters and return values
`isinstance(obj, classinfo)` returns a `bool`. In 3.10+ `classinfo` may be `int | str`.

---

## 8. Common mistakes
### Mistake 1: Passing a non-class
`isinstance(x, "int")` raises `TypeError`.

---

## 10. Related concepts
- issubclass()
- type()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
