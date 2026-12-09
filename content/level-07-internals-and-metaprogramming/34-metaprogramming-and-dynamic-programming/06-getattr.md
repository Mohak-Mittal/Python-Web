---
title: "getattr()"
type: python-function
level: 7
topic: 34
tags: []
---

## 1. What is it?
**`getattr(obj, name[, default])` fetches an attribute by its string name, returning `default` instead of raising if given.**

```python
class Dog:
    sound = "woof"
d = Dog()
print(getattr(d, "sound"))
print(getattr(d, "color", "unknown"))
print(getattr(str, "upper")("abc"))
```

```text
woof
unknown
ABC
```

---

## 2. Why does it exist?
Use it when the attribute name is data: dispatching commands, reading config keys, optional features.

---

## 5. Syntax and rules
`getattr(object, name)` or `getattr(object, name, default)`

---

## 6. Parameters and return values
Returns the attribute value; raises `AttributeError` if missing and no default; `name` must be a `str`.

---

## 4. How does it work?
It follows the normal lookup rules (instance, class, descriptors, `__getattr__`). A neat dispatch pattern:
```python
class Calc:
    def do_add(self, a, b): return a + b
    def do_mul(self, a, b): return a * b
c = Calc()
for op in ("add", "mul", "pow"):
    fn = getattr(c, "do_" + op, None)
    print(op, fn(3, 4) if fn else "unsupported")
```

```text
add 7
mul 12
pow unsupported
```

---

## 8. Common mistakes
### Mistake 1: Using `getattr(x, "a.b")`
Dotted names are not parsed; chain calls or use `functools.reduce`.

---

## 10. Related concepts
- setattr()
- delattr()
- hasattr

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
