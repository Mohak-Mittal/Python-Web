---
title: "Frozen Dataclasses"
type: python-concept
level: 5
topic: 24
tags: [frozen-dataclasses]
---

## 1. What is it?

**A frozen dataclass (`@dataclass(frozen=True)`) is read-only after creation: assigning to a field raises `FrozenInstanceError`. Frozen instances are also hashable.**

```python
from dataclasses import dataclass, FrozenInstanceError

@dataclass(frozen=True)
class Point:
    x: int
    y: int

p = Point(1, 2)
try:
    p.x = 10
except FrozenInstanceError as e:
    print(type(e).__name__)
print(hash(p) == hash(Point(1, 2)))
```

```text
FrozenInstanceError
True
```

---

## 2. Why does it exist?

Immutable objects are safer: no one can change them by accident, they work as dictionary keys and set members, and they are easy to share between threads.

---

## 3. When should I use it?

Use frozen dataclasses for values (points, money, coordinates, configuration, keys) that should not change once created.

---

## 4. How does it work?

### How it works

The decorator adds `__setattr__` and `__delattr__` that raise `FrozenInstanceError`. With `eq=True` (default), it also generates `__hash__` from the fields.

### Update by copying

```python
from dataclasses import replace
p2 = replace(p, x=99)
print(p, p2)
```

```text
Point(x=1, y=2) Point(x=99, y=2)
```

### Setting derived fields in `__post_init__`

A frozen class cannot assign normally, even in `__post_init__`. Use `object.__setattr__`:

```python
from dataclasses import field

@dataclass(frozen=True)
class Rect:
    w: int
    h: int
    area: int = field(init=False)
    def __post_init__(self):
        object.__setattr__(self, "area", self.w * self.h)

print(Rect(2, 3))
```

```text
Rect(w=2, h=3, area=6)
```

### Shallow immutability

```python
@dataclass(frozen=True)
class Box:
    items: list

b = Box([1])
b.items.append(2)
print(b.items)
```

```text
[1, 2]
```

The field cannot be reassigned, but the list inside can still change.

---

## 5. Syntax and rules

```python
@dataclass(frozen=True)
class C:
    a: int
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: As a dict key

```python
distances = {Point(0, 0): "origin", Point(1, 1): "diagonal"}
print(distances[Point(0, 0)])
```

```text
origin
```

### Example 2: Deleting is blocked too

```python
del p.x
```

```text
FrozenInstanceError: cannot delete field 'x'
```

### Example 3: Inheritance mixing

```python
@dataclass
class Plain:
    a: int
@dataclass(frozen=True)
class Child(Plain):
    b: int
```

```text
TypeError: cannot inherit frozen dataclass from a non-frozen one
```

### Example 4: Practice

Create a frozen `Money(amount, currency)` and a function `add(m1, m2)` that returns a new `Money`.

---

## 8. Common mistakes

### Mistake 1: Assuming deep immutability.

A frozen dataclass holding a list can still change the list. Use tuples or `frozenset` inside.

### Mistake 2: Assigning in `__post_init__`.

It raises `FrozenInstanceError`. Use `object.__setattr__`.

### Mistake 3: Mixing frozen and non-frozen in inheritance.

`TypeError: cannot inherit frozen dataclass from a non-frozen one` (and the reverse). Keep the whole hierarchy consistent.

### Mistake 4: Mutating through `__dict__`.

`p.__dict__['x'] = 5` bypasses the guard, so do not do it.

---

## 9. Edge cases

### 1. Slightly slower `__init__`.

Frozen classes use `object.__setattr__` internally.

### 2. Hashing needs hashable fields.

A frozen dataclass with a list field fails when hashed (`TypeError: unhashable type: 'list'`).

### 3. `eq=False` and `frozen=True`.

The hash falls back to identity.

### 4. Pickling and copying work.

`copy.replace` is available in Python 3.13; use `dataclasses.replace` in 3.12.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| @dataclass | Options |
| replace() | Copy with changes |
| Mutable Dataclass Objects | Opposite |
| __hash__() | Hash rules |
| __setattr__() | How it blocks changes |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can make an immutable value type with a dataclass.
- [ ] I can update by creating a modified copy.
