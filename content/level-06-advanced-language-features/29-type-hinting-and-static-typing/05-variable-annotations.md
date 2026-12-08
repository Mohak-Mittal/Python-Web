---
title: "Variable Annotations"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**A variable annotation is `name: type` (optionally `= value`) that declares what type a variable should hold.**

```python
age: int = 30
name: str
print(age)
print(__annotations__)
try:
    print(name)
except NameError as e:
    print("NameError:", e)
```

```text
30
{'age': <class 'int'>, 'name': <class 'str'>}
NameError: name 'name' is not defined
```

---

## 2. Why does it exist?
Checkers can often infer `x = 3` is an `int`; annotations help when inference cannot know, such as empty containers or later assignment.

---

## 4. How does it work?
```python
items: list[str] = []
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
Annotations in a class body are the basis for dataclasses, `NamedTuple` and `TypedDict`.

---

## 8. Common mistakes
### Mistake 1: Reading an annotated-only name
`name: str` alone creates no variable; using it raises `NameError`.

---

## 10. Related concepts
- Type Annotations
- Type Inference
- ClassVar

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
