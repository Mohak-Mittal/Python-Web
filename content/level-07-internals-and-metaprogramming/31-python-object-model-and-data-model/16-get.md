---
title: "__get__()"
type: python-method
level: 7
topic: 31
tags: []
---

## 1. What is it?
**`__get__(self, obj, owner)` is called when a descriptor is read; `obj` is the instance, or `None` for class access.**

```python
class Show:
    def __get__(self, obj, owner=None):
        return "class" if obj is None else "instance"
class C: s = Show()
print(C.s, C().s)
```

```text
class instance
```

---

## 2. Why does it exist?
It computes or fetches the value on access, so it is the heart of lazy and computed attributes.

---

## 4. How does it work?
Return `self` when `obj is None` to let `Class.attr` reach the descriptor itself, as `property` does.

---

## 6. Parameters and return values
Takes instance and owner class; returns the attribute value.

---

## 8. Common mistakes
### Mistake 1: Ignoring the `obj is None` case
Class-level access then crashes.

---

## 10. Related concepts
- __set__()
- Descriptor Protocol

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
