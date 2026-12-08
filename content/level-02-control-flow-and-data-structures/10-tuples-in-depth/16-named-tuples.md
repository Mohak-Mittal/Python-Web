---
title: "Named Tuples"
type: python-concept
level: 2
topic: 10
tags: [named-tuples]
---

## 1. What is it?

**A named tuple is a tuple whose items also have names, so you can write `point.x` instead of `point[0]`.**

```python
from collections import namedtuple

Point = namedtuple("Point", ["x", "y"])
p = Point(3, 4)
print(p.x, p[1])
```

Output:

```text
3 4
```

---

## 2. Why does it exist?

Positions are easy to mix up. Names make code self-explanatory while keeping tuple benefits: immutable, light and unpackable.

---

## 3. When should I use it?

Use named tuples for small records such as points, RGB colours and database rows. For defaults, methods or mutability use a `dataclass`.

---

## 4. How does it work?

Two ways to define:

```python
# 1) collections.namedtuple
from collections import namedtuple
Person = namedtuple("Person", "name age")      # fields as a string or list

# 2) typing.NamedTuple (with type hints)
from typing import NamedTuple

class Employee(NamedTuple):
    name: str
    salary: float = 0.0

e = Employee("Asha", 50000)
print(e.name, e.salary)
```

### Works like a tuple

```python
x, y = Point(1, 2)
print(len(p), p == (3, 4))            # 2 True
```

### Immutable

```python
# p.x = 10                             # AttributeError
p2 = p._replace(x=10)
print(p2)                              # Point(x=10, y=4)
```

### Handy tools

```python
print(p._asdict())                     # {'x': 3, 'y': 4}
print(Point._fields)                   # ('x', 'y')
print(Point._make([5, 6]))             # Point(x=5, y=6)
```

---

## 5. Syntax and rules

```text
Name = namedtuple("Name", ["a", "b"])
class Name(NamedTuple):
    a: int
    b: int
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: RGB

```python
from collections import namedtuple
Color = namedtuple("Color", "r g b")
red = Color(255, 0, 0)
print(red.r, red)
```

### Example 2: Records

```python
from typing import NamedTuple

class Book(NamedTuple):
    title: str
    pages: int

books = [Book("A", 300), Book("B", 150)]
print(max(books, key=lambda b: b.pages).title)
```

### Example 3: Default values

```python
from collections import namedtuple
P = namedtuple("P", "x y", defaults=[0])
print(P(5))
```

Output:

```text
P(x=5, y=0)
```

### Example 4: Practice

Define a `Student` named tuple with `name` and `marks` and sort a list of students by marks.

---

## 8. Common mistakes

### Mistake 1: Trying to assign to a field

Use `_replace`.

### Mistake 2: Using field names that are keywords

Not allowed.

### Mistake 3: Using it when you need mutability

Use a dataclass.

---

## 9. Edge cases

### 1. Fields can be accessed by index and name.

### 2. Equality ignores class name: `Point(1, 2) == (1, 2)`.

### 3. `rename=True` fixes invalid field names.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| collections.namedtuple | The factory function |
| dataclasses | Mutable alternative |
| Tuple Unpacking | Works with named tuples |
| typing.NamedTuple | Class syntax |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can define and use named tuples.
- [ ] I know `_replace` and `_asdict`.
