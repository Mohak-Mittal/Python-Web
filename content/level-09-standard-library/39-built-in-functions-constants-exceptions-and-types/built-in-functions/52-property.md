---
title: "property()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`property` turns a method into an attribute, so reading `obj.x` runs your getter code.**

```python
class Circle:
    def __init__(self, r): self._r = r
    @property
    def area(self): return round(3.14159 * self._r ** 2, 2)
    @property
    def r(self): return self._r
    @r.setter
    def r(self, v):
        if v < 0: raise ValueError("negative")
        self._r = v

c = Circle(2)
c.r = 3
print(c.area)
try:
    c.r = -1
except ValueError as e:
    print(e)
```

```text
28.27
negative
```

---

## 2. Why does it exist?
Lets you add validation or computed values later without changing how callers use `obj.attr`.

---

## 6. Parameters and return values
### Parameters and returns
- `@property` defines the getter; `@x.setter` and `@x.deleter` add more.
- A property is a data descriptor.
> 🧠 **Remember:** no setter means read-only.

---

## 8. Common mistakes
### Mistake 1: Setting `self.r` inside the `r` setter
That recurses forever; store in `self._r`.

---

## 10. Related concepts
- classmethod()
- staticmethod()
- Descriptor Protocol

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
