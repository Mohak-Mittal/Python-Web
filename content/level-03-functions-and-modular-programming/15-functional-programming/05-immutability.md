---
title: "Immutability"
type: python-concept
level: 3
topic: 15
tags: [immutability]
---

## 1. What is it?

**Immutability means data is not changed after creation. To "change" it you create new data.**

```python
point = (3, 4)
moved = (point[0] + 1, point[1])
print(point, moved)
```

Output:

```text
(3, 4) (4, 4)
```

---

## 2. Why does it exist?

Immutable data cannot be changed by accident, is safe to share between threads and functions, and can be hashed and cached.

---

## 3. When should I use it?

Use tuples, strings, frozensets, named tuples and frozen dataclasses for data that should not change.

---

## 4. How does it work?

### Immutable built-ins

`int`, `float`, `str`, `tuple`, `frozenset`, `bytes`, `bool`, `None`.

### Make new data instead of changing

```python
original = [1, 2, 3]
extended = original + [4]            # new list
mapping = {"a": 1}
updated = {**mapping, "b": 2}        # new dict
```

### Frozen dataclass

```python
from dataclasses import dataclass, replace

@dataclass(frozen=True)
class Point:
    x: int
    y: int

p = Point(1, 2)
q = replace(p, x=10)
print(p, q)
# p.x = 5       # FrozenInstanceError
```

### Named tuple

```python
from collections import namedtuple
P = namedtuple("P", "x y")
p = P(1, 2)._replace(x=5)
```

### Caution

An immutable container can hold mutable items: `([1], 2)`.

### Cost

Creating new objects costs time and memory; for big data use efficient structures.

---

## 5. Syntax and rules

```text
tuple / frozenset / @dataclass(frozen=True) / namedtuple
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: New string

```python
s = "hello"
t = s.upper()
print(s, t)
```

### Example 2: Frozen set key

```python
d = {frozenset({1, 2}): "pair"}
print(d[frozenset({2, 1})])
```

### Example 3: Replace

```python
from dataclasses import dataclass, replace
@dataclass(frozen=True)
class Item:
    name: str
    qty: int
print(replace(Item("pen", 1), qty=5))
```

### Example 4: Practice

Write a function that returns a new dictionary with one key changed without modifying the original.

---

## 8. Common mistakes

### Mistake 1: Assuming nested objects are immutable.

### Mistake 2: Mutating arguments instead of returning new data.

### Mistake 3: Copying huge structures needlessly.

---

## 9. Edge cases

### 1. Tuples holding lists are only partly immutable.

### 2. Strings are immutable, so `+=` makes new strings.

### 3. `types.MappingProxyType` gives a read-only dict view.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Immutable Data Types | Level 01 |
| Pure Functions | Work well with immutability |
| Side Effects | Avoided |
| dataclasses | frozen=True |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use immutable data structures.
- [ ] I can write update-by-copy code.
