---
title: "astuple()"
type: python-function
level: 5
topic: 24
tags: [astuple]
---

## 1. What is it?

**`dataclasses.astuple(obj)` converts a dataclass instance into a tuple of its field values, recursively.**

```python
from dataclasses import dataclass, astuple

@dataclass
class Point:
    x: int
    y: int

p = Point(3, 4)
x, y = astuple(p)
print(astuple(p), x + y)
```

```text
(3, 4) 7
```

---

## 2. Why does it exist?

Tuples are light, hashable (if contents are) and unpackable. `astuple` gives that form quickly, for example to use as a key or to unpack values.

---

## 3. When should I use it?

Use it for unpacking, for building keys from field values, and for passing data to code that expects tuples.

---

## 4. How does it work?

### Behaviour

Same rules as `asdict`: nested dataclasses become tuples, containers are rebuilt, other values are deep-copied.

```python
@dataclass
class Segment:
    start: Point
    end: Point

print(astuple(Segment(Point(0, 0), Point(1, 1))))
```

```text
((0, 0), (1, 1))
```

### As a hashable key

```python
@dataclass
class Cell:
    row: int
    col: int

seen = {astuple(Cell(1, 2))}
print(astuple(Cell(1, 2)) in seen)
```

```text
True
```

### Custom tuple type

```python
from collections import namedtuple
Pair = namedtuple("Pair", "a b")
print(astuple(Point(1, 2), tuple_factory=lambda values: Pair(*values)))
```

```text
Pair(a=1, b=2)
```

---

## 5. Syntax and rules

```python
astuple(obj, *, tuple_factory=tuple)
```

---

## 6. Parameters and return values

- `obj`: dataclass instance.
- `tuple_factory`: callable that builds tuples from lists of values.

---

## 7. My practical examples

### Example 1: Sorting by fields

```python
pts = [Point(2, 1), Point(1, 9), Point(1, 2)]
print(sorted(pts, key=astuple))
```

```text
[Point(x=1, y=2), Point(x=1, y=9), Point(x=2, y=1)]
```

### Example 2: Equal to a tuple

```python
print(astuple(Point(1, 2)) == (1, 2))
```

```text
True
```

### Example 3: Class instead of instance

```python
astuple(Point)
```

```text
TypeError: astuple() should be called on dataclass instances
```

### Example 4: Practice

Sort a list of `Student(name, grade)` objects with `key=astuple` and compare it to sorting by a named key.

---

## 8. Common mistakes

### Mistake 1: Calling it on a class.

Raises `TypeError`; pass an instance.

### Mistake 2: Relying on field order changes.

The tuple follows field order. Adding a field in the middle changes positions of later values.

### Mistake 3: Expecting a shallow tuple.

Nested dataclasses are converted too; use `tuple(getattr(o, f.name) for f in fields(o))` for shallow.

### Mistake 4: Using unhashable contents as a set key.

`astuple` of an object with a list inside gives a tuple that contains a list, which is unhashable.

---

## 9. Edge cases

### 1. `InitVar` not included.

Same as `asdict`.

### 2. Deep copies.

Values are copied, so changing the tuple's inner objects does not change the original.

### 3. Order of sorting.

Tuples compare elementwise, which is why `key=astuple` mimics `order=True`.

### 4. `tuple_factory`.

It receives a list of values, so for a named tuple wrap it: `lambda v: Pair(*v)`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| asdict() | Dictionary version |
| Named Tuples | Alternative type |
| Dataclass Fields | Order |
| __hash__() | Keys |
| sorted() | Key functions |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can unpack a dataclass with `astuple`.
- [ ] I can use it as a sort key or set member.
