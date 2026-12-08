---
title: "__hash__()"
type: python-method
level: 5
topic: 23
tags: [hash]
---

## 1. What is it?

**`__hash__` returns an integer that represents an object for use in sets and as dictionary keys. Equal objects must return equal hashes.**

```python
class Point:
    def __init__(self, x, y): self.x, self.y = x, y
    def __eq__(self, o): return (self.x, self.y) == (o.x, o.y)
    def __hash__(self): return hash((self.x, self.y))

seen = {Point(1, 2), Point(1, 2), Point(3, 4)}
print(len(seen))
print({Point(1, 2): "a"}[Point(1, 2)])
```

```text
2
a
```

---

## 2. Why does it exist?

Sets and dicts use hashes for fast lookup (average constant time). Without a good `__hash__` your objects cannot be keys or set members.

---

## 3. When should I use it?

Define it whenever you define `__eq__` and want the objects to be hashable. Base it on the same **immutable** fields as `__eq__`.

---

## 4. How does it work?

### The contract

1. `a == b` implies `hash(a) == hash(b)`.
2. The hash must **not change** during the object's life (while it is in a set or dict).
3. Different objects may share a hash (a *collision*); `__eq__` then decides.

### The `__eq__` side effect

Defining `__eq__` without `__hash__` sets `__hash__` to `None`:

```python
class OnlyEq:
    def __eq__(self, o): return True
hash(OnlyEq())
```

```text
TypeError: unhashable type: 'OnlyEq'
```

### Hash from a tuple of fields

`hash((self.x, self.y))` is the standard recipe.

### Built-in hashability

| Type | Hashable? |
|---|---|
| `int`, `str`, `tuple` of hashables, `frozenset` | yes |
| `list`, `dict`, `set` | no |

---

## 5. Syntax and rules

```python
def __hash__(self) -> int:
    return hash((self.a, self.b))

__hash__ = None           # explicitly unhashable
```

---

## 6. Parameters and return values

- Only `self`; returns an `int` (Python shrinks it if needed).

---

## 7. My practical examples

### Example 1: Mutable field breaks lookup

```python
class Bad:
    def __init__(self, v): self.v = v
    def __eq__(self, o): return self.v == o.v
    def __hash__(self): return hash(self.v)

b = Bad(1)
s = {b}
b.v = 2
print(b in s)
```

```text
False
```

### Example 2: Frozen dataclass

```python
from dataclasses import dataclass

@dataclass(frozen=True)
class P:
    x: int
    y: int

print(hash(P(1, 2)) == hash(P(1, 2)), len({P(1, 2), P(1, 2)}))
```

```text
True 1
```

### Example 3: Equal numbers, equal hashes

```python
print(hash(1) == hash(1.0) == hash(True), hash("a") == hash("a"))
```

```text
True True
```

### Example 4: Practice

Create a `Card(rank, suit)` that works as a dict key and in a set.

---

## 8. Common mistakes

### Mistake 1: Defining `__eq__` only.

The class becomes unhashable, giving `TypeError: unhashable type`. Add `__hash__` too.

### Mistake 2: Hashing mutable fields.

If the data changes after insertion, Python looks in the wrong bucket and the object seems to vanish from the set.

### Mistake 3: Inconsistent `__eq__` and `__hash__`.

Equal objects with different hashes break sets and dicts silently.

### Mistake 4: Using `id(self)` as the hash with a value-based `__eq__`.

Two equal objects would hash differently, violating the contract.

---

## 9. Edge cases

### 1. String hashes are randomised per run.

`hash("a")` changes between Python runs (PYTHONHASHSEED), so never store hash values.

### 2. `-1` is reserved.

A hash of `-1` is turned into `-2` internally.

### 3. Subclasses.

If a subclass overrides `__eq__`, it also needs its own `__hash__` (or inherits `None`).

### 4. Tuples containing lists.

`hash((1, [2]))` raises `TypeError` because the list is unhashable.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| __eq__() | Partner method |
| Object Equality | Rules |
| Sets | Use hashes |
| Dictionaries | Keys |
| Dataclasses | `frozen=True` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write `__eq__` and `__hash__` together.
- [ ] I can explain the hash contract.
