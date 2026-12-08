---
title: "typing.NamedTuple"
type: python-concept
level: 5
topic: 24
tags: [typing-namedtuple]
---

## 1. What is it?

**`typing.NamedTuple` is the class-syntax version of named tuples. You declare fields with type annotations, give defaults, and can add methods and docstrings.**

```python
from typing import NamedTuple

class Point(NamedTuple):
    x: float
    y: float = 0.0

    def dist(self) -> float:
        return (self.x ** 2 + self.y ** 2) ** 0.5

p = Point(3, 4)
print(p, p.dist(), p._asdict())
```

```text
Point(x=3, y=4) 5.0 {'x': 3, 'y': 4}
```

---

## 2. Why does it exist?

It combines the immutability and tiny size of tuples with the readability and type hints of a class.

---

## 3. When should I use it?

Use it for small immutable records where tuple behaviour (unpacking, indexing, hashing) is useful and type hints are wanted.

---

## 4. How does it work?

### Compared with `collections.namedtuple`

| Feature | `namedtuple()` | `typing.NamedTuple` |
|---|---|---|
| Syntax | function call | class |
| Type hints | no | yes |
| Defaults | `defaults=[...]` | `x: int = 0` |
| Methods | via subclass | directly in the class |

### Same extras

`_fields`, `_asdict()`, `_replace()`, `_make()`, `_field_defaults` are available.

```python
print(Point._fields, Point._field_defaults)
print(p._replace(x=10))
```

```text
('x', 'y') {'y': 0.0}
Point(x=10, y=4)
```

### Still immutable and tuple-like

```python
x, y = p
print(x, y, p[0], isinstance(p, tuple))
```

```text
3 4 3 True
```

### Ordering and hashing come from tuple

```python
print(Point(1, 2) < Point(1, 3), {Point(1, 2): "a"}[Point(1, 2)])
```

```text
True a
```

---

## 5. Syntax and rules

```python
from typing import NamedTuple

class Name(NamedTuple):
    field: type
    other: type = default
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Fields without defaults cannot follow defaults

```python
class Bad(NamedTuple):
    a: int = 0
    b: int
```

```text
TypeError: Non-default namedtuple field b cannot follow default field a
```

### Example 2: Names starting with underscore

```python
class Bad2(NamedTuple):
    _x: int
```

```text
ValueError: Field names cannot start with an underscore: '_x'
```

### Example 3: Mutation blocked

```python
p.x = 9
```

```text
AttributeError: can't set attribute
```

### Example 4: Practice

Create a `Version(major, minor, patch)` named tuple and compare versions with `<`.

---

## 8. Common mistakes

### Mistake 1: Expecting `__init__` to be customisable.

You cannot override `__new__`/`__init__` in the class body. Use a `classmethod` for alternative constructors.

### Mistake 2: Adding instance attributes.

Named tuples have no `__dict__`; `self.extra = 1` raises `AttributeError`.

### Mistake 3: Mixing defaults order.

Same restriction as functions: no non-default after default.

### Mistake 4: Using it for data that must change.

Use a dataclass for mutable records.

---

## 9. Edge cases

### 1. Annotations are not enforced.

`Point("a")` is accepted.

### 2. Not a normal class decorator.

`class P(NamedTuple)` is special syntax; the result is built by `collections.namedtuple`.

### 3. Pattern matching.

`match p: case Point(x, y):` works by position.

### 4. Generic named tuples (3.11+).

`class Pair(NamedTuple, Generic[T])` is allowed from Python 3.11.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Named Tuples | Function version |
| @dataclass | Mutable alternative |
| typing.TypedDict | Dict-shaped types |
| Type Hinting | Annotations |
| Tuples | Parent type |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can define a typed named tuple with defaults and methods.
- [ ] I can explain its limits.
