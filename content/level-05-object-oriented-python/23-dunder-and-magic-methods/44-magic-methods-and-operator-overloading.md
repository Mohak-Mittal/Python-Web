---
title: "Magic Methods and Operator Overloading"
type: python-concept
level: 5
topic: 23
tags: [magic-methods-and-operator-overloading]
---

## 1. What is it?

**Operator overloading means giving your class its own meaning for operators like `+`, `==`, `<` and `[]` by defining the matching magic methods.**

```python
class Vector:
    def __init__(self, x, y): self.x, self.y = x, y
    def __add__(self, other):
        return Vector(self.x + other.x, self.y + other.y)
    def __repr__(self): return f"Vector({self.x}, {self.y})"

print(Vector(1, 2) + Vector(3, 4))
```

```text
Vector(4, 6)
```

---

## 2. Why does it exist?

`v1 + v2` is far more readable than `v1.add(v2)`. Overloading lets your own types feel as natural as numbers and lists.

---

## 3. When should I use it?

Use it when the operator has a clear, obvious meaning for your type (vectors, money, matrices, sets of things). Avoid cute or surprising meanings.

---

## 4. How does it work?

### Operator to method

| Operator | Method | Reflected (right side) | In-place |
|---|---|---|---|
| `a + b` | `__add__` | `__radd__` | `__iadd__` |
| `a - b` | `__sub__` | `__rsub__` | `__isub__` |
| `a * b` | `__mul__` | `__rmul__` | `__imul__` |
| `a / b` | `__truediv__` | `__rtruediv__` | `__itruediv__` |
| `a == b` | `__eq__` | itself | |
| `a < b` | `__lt__` | `__gt__` | |
| `-a` | `__neg__` | | |
| `a[i]` | `__getitem__` | | |

### Step by step for `a + b`

1. Python calls `a.__add__(b)`.
2. If it returns `NotImplemented` (or does not exist), Python tries `b.__radd__(a)`.
3. If that also fails: `TypeError`.

```python
class V:
    def __init__(self, n): self.n = n
    def __add__(self, other):
        if isinstance(other, V): return V(self.n + other.n)
        if isinstance(other, int): return V(self.n + other)
        return NotImplemented
    def __radd__(self, other):
        return self.__add__(other)
    def __repr__(self): return f"V({self.n})"

print(V(1) + 2, 2 + V(1), sum([V(1), V(2)]))
```

```text
V(3) V(3) V(3)
```

`sum()` starts with `0 + V(1)`, so `__radd__` is needed.

---

## 5. Syntax and rules

```python
def __add__(self, other):
    if not isinstance(other, Type):
        return NotImplemented
    return Type(...)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Comparison operators

```python
from functools import total_ordering

@total_ordering
class Version:
    def __init__(self, n): self.n = n
    def __eq__(self, o): return self.n == o.n
    def __lt__(self, o): return self.n < o.n

print(Version(1) < Version(2), Version(2) >= Version(2), Version(3) > Version(1))
```

```text
True True True
```

### Example 2: Unsupported types

```python
V(1) + "text"
```

```text
TypeError: unsupported operand type(s) for +: 'V' and 'str'
```

### Example 3: Scalar multiplication both ways

```python
class Vec:
    def __init__(self, x, y): self.x, self.y = x, y
    def __mul__(self, k): return Vec(self.x * k, self.y * k)
    __rmul__ = __mul__
    def __repr__(self): return f"Vec({self.x}, {self.y})"

print(Vec(1, 2) * 3, 3 * Vec(1, 2))
```

```text
Vec(3, 6) Vec(3, 6)
```

### Example 4: Practice

Create a `Fraction`-like class with `+`, `*`, `==` and `<` that reduces with `math.gcd`.

---

## 8. Common mistakes

### Mistake 1: Returning `False`/raising instead of `NotImplemented`.

A binary method that raises `TypeError` stops Python from trying the other operand's reflected method. Return `NotImplemented`.

### Mistake 2: Forgetting reflected methods.

`2 * Vec(1, 2)` fails without `__rmul__` because `int` does not know your class.

### Mistake 3: Mutating `self` in `__add__`.

`a + b` should create a **new** object. Changing `a` surprises everyone; mutation belongs in `__iadd__`.

### Mistake 4: Surprising meanings.

Using `+` for something that is not addition-like makes code unreadable.

---

## 9. Edge cases

### 1. `__iadd__` falls back to `__add__`.

If `__iadd__` is missing, `a += b` becomes `a = a + b`.

### 2. Subclass priority.

If the right operand's class is a subclass of the left's, its reflected method is tried first.

### 3. `@total_ordering` fills in the rest.

Define `__eq__` and one of `<`, `<=`, `>`, `>=` and it adds the others.

### 4. Defining `__eq__` removes `__hash__`.

Unless you define `__hash__`, the class becomes unhashable.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| __add__() | Addition |
| __eq__() | Equality |
| __lt__() | Ordering |
| Dunder Methods Overview | All families |
| Polymorphism | Same operator, many types |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can overload arithmetic and comparison operators correctly.
- [ ] I can explain the reflected-method fallback.
