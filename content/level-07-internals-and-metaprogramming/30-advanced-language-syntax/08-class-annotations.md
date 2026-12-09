---
title: "Class Annotations"
type: python-concept
level: 7
topic: 30
tags: []
---

## 1. What is it?
**Class annotations (`name: type` in a class body) record the types of attributes in the class's `__annotations__` without creating them.**

```python
class Point:
    x: int
    y: int = 0

print(Point.__annotations__)
print(hasattr(Point, "x"), Point.y)
```

```text
{'x': <class 'int'>, 'y': <class 'int'>}
False 0
```

---

## 2. Why does it exist?
Libraries such as `dataclasses` read them to build `__init__` and friends. A bare annotation only declares; only an assigned value makes an attribute.

---

## 4. How does it work?
Annotated names without values do not exist as attributes. Inheritance does not merge `__annotations__` into the child dict; use `typing.get_type_hints` to see them all.
```python
class A: a: int
class B(A): b: str
print(B.__annotations__)
```

```text
{'b': <class 'str'>}
```

---

## 8. Common mistakes
### Mistake 1: Thinking `x: int` creates `x`
Accessing it raises `AttributeError` until assigned.

---

## 10. Related concepts
- Function Annotations
- Type Parameter Syntax

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
