---
title: "dataclasses Module"
type: python-concept
level: 5
topic: 24
tags: [dataclasses-module]
---

## 1. What is it?

**The `dataclasses` module (Python 3.7+) generates boilerplate methods such as `__init__`, `__repr__` and `__eq__` for classes that mainly hold data.**

```python
from dataclasses import dataclass

@dataclass
class Point:
    x: int
    y: int = 0

p = Point(3)
print(p, p == Point(3, 0))
```

```text
Point(x=3, y=0) True
```

---

## 2. Why does it exist?

Classes that only store values need the same repetitive code: `__init__` assigning each field, `__repr__`, `__eq__`. The module writes it for you from type-annotated fields, so there are fewer bugs and less typing.

---

## 3. When should I use it?

Use it for records, configuration objects, messages, results and DTOs. Use a plain class when behaviour dominates and data is secondary.

---

## 4. How does it work?

### What is in the module

| Name | Purpose |
|---|---|
| `@dataclass` | class decorator |
| `field()` | per-field settings |
| `fields()` | list a class's fields |
| `asdict()`, `astuple()` | convert to dict or tuple |
| `replace()` | copy with changes |
| `make_dataclass()` | create a class at runtime |
| `InitVar` | init-only parameter |
| `KW_ONLY` | marker for keyword-only fields (3.10+) |
| `FrozenInstanceError` | raised when changing a frozen object |
| `MISSING` | sentinel for "no default" |

### Inspecting

```python
from dataclasses import fields, is_dataclass, asdict
print(is_dataclass(Point), [f.name for f in fields(Point)])
print(asdict(Point(1, 2)))
```

```text
True ['x', 'y']
{'x': 1, 'y': 2}
```

### It writes ordinary Python

The decorator adds methods to your class; nothing special remains at runtime. The result is a normal class.

```python
print([n for n in ("__init__", "__repr__", "__eq__") if n in Point.__dict__])
```

```text
['__init__', '__repr__', '__eq__']
```

---

## 5. Syntax and rules

```python
from dataclasses import dataclass, field

@dataclass
class Name:
    field1: type
    field2: type = default
    field3: list = field(default_factory=list)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Compared with a hand-written class

```python
class Manual:
    def __init__(self, name, age): self.name, self.age = name, age
    def __repr__(self): return f"Manual(name={self.name!r}, age={self.age!r})"
    def __eq__(self, o): return (self.name, self.age) == (o.name, o.age)

@dataclass
class Auto:
    name: str
    age: int

print(Manual("A", 1) == Manual("A", 1), Auto("A", 1) == Auto("A", 1))
print(Auto("A", 1))
```

```text
True True
Auto(name='A', age=1)
```

### Example 2: Types are not enforced

```python
a = Auto(name=5, age="ten")
print(a)
```

```text
Auto(name=5, age='ten')
```

### Example 3: Missing required field

```python
Auto("only name")
```

```text
TypeError: Auto.__init__() missing 1 required positional argument: 'age'
```

### Example 4: Practice

Create a `Book` dataclass with title, author, pages and a default price of 0.0, then print it.

---

## 8. Common mistakes

### Mistake 1: Expecting type checks.

Annotations are hints. `Auto(name=5)` works. Use validation in `__post_init__` or a library such as pydantic.

### Mistake 2: Forgetting annotations.

Only annotated class variables become fields. `x = 5` without a type is just a class attribute.

### Mistake 3: Using it for classes full of behaviour.

If methods are the main point, a normal class is clearer.

### Mistake 4: Mutable defaults.

`items: list = []` raises `ValueError`; use `field(default_factory=list)`.

---

## 9. Edge cases

### 1. `ClassVar` is not a field.

Annotate shared class attributes with `typing.ClassVar` to exclude them.

### 2. Decorator arguments.

`@dataclass(frozen=True)` and `@dataclass()` both work; with no arguments you can skip the brackets.

### 3. Field order is annotation order.

It decides positional parameter order in `__init__`.

### 4. Not a new kind of class.

`type(Point)` is still `type`; isinstance and inheritance work as usual.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| @dataclass | The decorator |
| Dataclass Fields | Declaring fields |
| field() | Per-field options |
| Named Tuples | Immutable alternative |
| __repr__() | Generated automatically |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can turn a simple class into a dataclass.
- [ ] I can list what the module offers.
