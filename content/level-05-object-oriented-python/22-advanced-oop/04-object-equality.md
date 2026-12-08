---
title: "Object Equality"
type: python-concept
level: 5
topic: 22
tags: [object-equality]
---

## 1. What is it?

**Object equality asks "do these two objects hold the same value?" It is tested with `==`, which calls the object's `__eq__` method.**

```python
a = [1, 2, 3]
b = [1, 2, 3]
print(a == b, a is b)
print(1 == 1.0, "a" == "a", (1, 2) == (1, 2))
```

```text
True False
True True True
```

---

## 2. Why does it exist?

Two different objects can represent the same thing (two `Point(1, 2)` objects). Equality lets you compare meaning instead of memory location.

---

## 3. When should I use it?

Define `__eq__` when two objects of your class should count as equal by their data (points, money, coordinates, value objects). Leave the default when each object is unique (a connection, a thread).

---

## 4. How does it work?

### Default behaviour

If you do not define `__eq__`, `object.__eq__` is used and it compares identity:

```python
class P:
    def __init__(self, x): self.x = x

print(P(1) == P(1))
```

```text
False
```

### Defining it

```python
class Point:
    def __init__(self, x, y): self.x, self.y = x, y
    def __eq__(self, other):
        if not isinstance(other, Point):
            return NotImplemented
        return (self.x, self.y) == (other.x, other.y)
    def __hash__(self):
        return hash((self.x, self.y))

print(Point(1, 2) == Point(1, 2), Point(1, 2) == Point(2, 1), Point(1, 2) == (1, 2))
```

```text
True False False
```

Returning `NotImplemented` (not `False`) lets Python try the other object's `__eq__` before giving up.

### Equality and hashing go together

Objects that are equal **must** have equal hashes if they are used in sets or as dict keys.

```python
print(len({Point(1, 2), Point(1, 2)}))
```

```text
1
```

---

## 5. Syntax and rules

```python
def __eq__(self, other):
    if not isinstance(other, type(self)):
        return NotImplemented
    return self.key() == other.key()

def __hash__(self):
    return hash(self.key())
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Mixed numeric types

```python
print(1 == 1.0, True == 1, 0 == False, "1" == 1)
```

```text
True True True False
```

### Example 2: Dataclass shortcut

```python
from dataclasses import dataclass

@dataclass
class Money:
    amount: int
    currency: str

print(Money(5, "INR") == Money(5, "INR"))
```

```text
True
```

### Example 3: Lists use element equality

```python
print([Point(1, 2)] == [Point(1, 2)], Point(1, 2) in [Point(1, 2)])
```

```text
True True
```

### Example 4: Practice

Create a `Card` class with rank and suit that compares equal when both match and works in a `set`.

---

## 8. Common mistakes

### Mistake 1: Defining `__eq__` and forgetting `__hash__`.

Python then sets `__hash__` to `None`, so your objects cannot go in sets or be dict keys (`TypeError: unhashable type`). Define both, or use a frozen dataclass.

### Mistake 2: Raising an error for other types.

`__eq__` should return `NotImplemented` (or `False`) for unknown types, not raise. Comparing with a string should simply be `False`.

### Mistake 3: Comparing with `is` by habit.

`is` fails for equal objects of different identity. Use `==` for value tests.

### Mistake 4: Using mutable fields in the hash.

If an object's hash changes while it sits in a set, Python cannot find it again. Hash only fields that never change.

---

## 9. Edge cases

### 1. Symmetry and transitivity.

Good `__eq__` is symmetric (`a == b` equals `b == a`) and transitive. Broken rules cause odd set behaviour.

### 2. `NaN != NaN`.

`float('nan') == float('nan')` is `False`, so equality is not always reflexive.

### 3. `__ne__` is automatic.

Since Python 3, `!=` is derived from `__eq__` unless you define `__ne__`.

### 4. Subclass priority.

If the right operand is a subclass of the left operand's class, its reflected `__eq__` is tried first.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Object Identity | `is` |
| __eq__() | The method |
| __hash__() | Companion method |
| Dataclasses | Auto equality |
| Sets and dicts | Need hash + eq |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can define consistent `__eq__` and `__hash__`.
- [ ] I can explain `is` versus `==`.
