---
title: "__sub__()"
type: python-method
level: 5
topic: 23
tags: [sub]
---

## 1. What is it?

**`__sub__(self, other)` defines the `-` operator (subtraction).**

```python
class Vector:
    def __init__(self, x, y): self.x, self.y = x, y
    def __sub__(self, other):
        if not isinstance(other, Vector):
            return NotImplemented
        return Vector(self.x - other.x, self.y - other.y)
    def __repr__(self): return f"Vector({self.x}, {self.y})"

print(Vector(5, 5) - Vector(1, 2))
```

```text
Vector(4, 3)
```

---

## 2. Why does it exist?

Subtraction is common for quantities, dates and vectors. A custom `__sub__` keeps the notation natural.

---

## 3. When should I use it?

Define it when subtraction has a clear meaning for your type. Dates are a good example: `date - date` gives a duration.

---

## 4. How does it work?

### Order matters

Unlike addition, `a - b` is not the same as `b - a`. The reflected method `__rsub__` is called as `b.__rsub__(a)` and must compute `a - b`, which is `other - self`.

```python
class Num:
    def __init__(self, v): self.v = v
    def __sub__(self, o): return Num(self.v - (o.v if isinstance(o, Num) else o))
    def __rsub__(self, o): return Num(o - self.v)       # other - self
    def __repr__(self): return f"Num({self.v})"

print(Num(10) - 3, 10 - Num(3))
```

```text
Num(7) Num(7)
```

### Different result type

Subtracting two points can give a vector; subtracting two dates gives a timedelta:

```python
from datetime import date
print(date(2025, 3, 10) - date(2025, 3, 1))
```

```text
9 days, 0:00:00
```

---

## 5. Syntax and rules

```python
def __sub__(self, other): ...
def __rsub__(self, other): ...      # computes other - self
```

---

## 6. Parameters and return values

- `other`: right operand; returns result or `NotImplemented`.

---

## 7. My practical examples

### Example 1: Point minus point is a displacement

```python
class Point:
    def __init__(self, x, y): self.x, self.y = x, y
class Delta:
    def __init__(self, dx, dy): self.dx, self.dy = dx, dy
    def __repr__(self): return f"Delta({self.dx}, {self.dy})"
Point.__sub__ = lambda a, b: Delta(a.x - b.x, a.y - b.y)
print(Point(5, 5) - Point(2, 1))
```

```text
Delta(3, 4)
```

### Example 2: Missing __rsub__

```python
class Only:
    def __init__(self, v): self.v = v
    def __sub__(self, o): return self.v - o
10 - Only(3)
```

```text
TypeError: unsupported operand type(s) for -: 'int' and 'Only'
```

### Example 3: Negation uses __neg__

```python
class N:
    def __init__(self, v): self.v = v
    def __neg__(self): return N(-self.v)
    def __repr__(self): return f"N({self.v})"
print(-N(4))
```

```text
N(-4)
```

### Example 4: Practice

Implement `Time(h, m)` where `Time - Time` returns the number of minutes between them.

---

## 8. Common mistakes

### Mistake 1: Writing `__rsub__` backwards.

`__rsub__(self, other)` must compute `other - self`. Writing `self - other` flips the sign.

### Mistake 2: Mutating the operand.

Return a new object; do not change `self`.

### Mistake 3: Assuming commutativity.

Tests with `a - b` only will miss errors in the reversed case.

### Mistake 4: Returning an unrelated type.

Subtraction result types should be documented (for example point minus point is a displacement).

---

## 9. Edge cases

### 1. `__neg__` is separate.

Unary minus `-a` is `__neg__`, not `__sub__`.

### 2. `__isub__` for `-=`.

Defaults to `a = a - b`.

### 3. Floating-point.

`0.3 - 0.1` is not exactly `0.2`; use `Decimal` for money.

### 4. Sets overload it.

`set - set` is difference, an example of a non-numeric meaning.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| __add__() | Addition |
| __neg__() | Unary minus |
| Magic Methods and Operator Overloading | Reflection |
| datetime | date subtraction |
| Decimal | Exact arithmetic |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write `__sub__` and a correct `__rsub__`.
- [ ] I can explain non-commutative reflection.
