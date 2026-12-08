---
title: "Operator Overloading"
type: python-concept
level: 1
topic: 4
tags: [operator-overloading]
---

## 1. What is it?

**Operator overloading means giving your own classes custom behaviour for operators like `+`, `-`, `==`, `<` and `[]`.**

Python does this through **special methods** (also called dunder methods), which have double underscores before and after the name.

```python
class Money:
    def __init__(self, amount):
        self.amount = amount

    def __add__(self, other):
        return Money(self.amount + other.amount)

    def __repr__(self):
        return f"Money({self.amount})"

print(Money(5) + Money(7))
```

Output:

```text
Money(12)
```

---

## 2. Why does it exist?

It makes your objects feel like built-in types. `a + b` is easier to read than `a.add(b)`.

---

## 3. When should I use it?

Use it for classes that represent numbers, vectors, money, dates, matrices and collections. Do not overload operators when the meaning is unclear.

---

## 4. How does it work?

### Common special methods

| Operator | Method |
|---|---|
| `a + b` | `__add__` |
| `a - b` | `__sub__` |
| `a * b` | `__mul__` |
| `a / b` | `__truediv__` |
| `a // b` | `__floordiv__` |
| `a % b` | `__mod__` |
| `a ** b` | `__pow__` |
| `a == b` | `__eq__` |
| `a < b` | `__lt__` |
| `-a` | `__neg__` |
| `abs(a)` | `__abs__` |
| `len(a)` | `__len__` |
| `a[i]` | `__getitem__` |
| `x in a` | `__contains__` |
| `str(a)` | `__str__` |
| `repr(a)` | `__repr__` |
| `a += b` | `__iadd__` |
| `bool(a)` | `__bool__` |

### Reflected methods

If `a.__add__(b)` is not supported, Python tries `b.__radd__(a)`.

```python
class Meters:
    def __init__(self, v):
        self.v = v

    def __add__(self, other):
        return Meters(self.v + (other.v if isinstance(other, Meters) else other))

    __radd__ = __add__

    def __repr__(self):
        return f"{self.v}m"

print(Meters(2) + 3)
print(3 + Meters(2))
print(sum([Meters(1), Meters(2)]))
```

Output:

```text
5m
5m
3m
```

### Returning NotImplemented

```python
def __add__(self, other):
    if not isinstance(other, Meters):
        return NotImplemented
    return Meters(self.v + other.v)
```

This tells Python to try the other operand's method.

---

## 5. Syntax and rules

```text
class C:
    def __add__(self, other): ...
```

You cannot overload `and`, `or`, `not`, `is` or assignment `=`.

---

## 6. Parameters and return values

Methods take `self` and `other` and should return a new object (or `NotImplemented`).

---

## 7. My practical examples

### Example 1: Vector

```python
class Vector:
    def __init__(self, x, y):
        self.x, self.y = x, y

    def __add__(self, o):
        return Vector(self.x + o.x, self.y + o.y)

    def __mul__(self, k):
        return Vector(self.x * k, self.y * k)

    def __eq__(self, o):
        return (self.x, self.y) == (o.x, o.y)

    def __repr__(self):
        return f"Vector({self.x}, {self.y})"

v = Vector(1, 2) + Vector(3, 4)
print(v, v * 2, v == Vector(4, 6))
```

Output:

```text
Vector(4, 6) Vector(8, 12) True
```

### Example 2: Sorting support

```python
from functools import total_ordering

@total_ordering
class Version:
    def __init__(self, n):
        self.n = n
    def __eq__(self, o):
        return self.n == o.n
    def __lt__(self, o):
        return self.n < o.n

print(Version(1) < Version(2))
```

### Example 3: Container behaviour

```python
class Playlist:
    def __init__(self, songs):
        self.songs = songs
    def __len__(self):
        return len(self.songs)
    def __getitem__(self, i):
        return self.songs[i]

p = Playlist(["a", "b"])
print(len(p), p[1])
```

### Example 4: Practice

Create a `Fraction`-like class that supports `+`, `*`, `==` and `str()`.

---

## 8. Common mistakes

### Mistake 1: Changing the left operand in `__add__`

Return a new object instead.

### Mistake 2: Forgetting `__repr__`

Printing shows an unhelpful default.

### Mistake 3: Defining `__eq__` without `__hash__`

The class becomes unhashable.

### Mistake 4: Surprising meanings

Keep operators natural.

---

## 9. Edge cases

### 1. `NotImplemented` is not an exception

Return it, do not raise it.

### 2. In-place operators fall back

`+=` uses `__add__` when `__iadd__` is missing.

### 3. Order of trying

Left `__op__`, then right `__rop__` (the right one first if it is a subclass).

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Special methods | Double-underscore methods |
| __repr__ / __str__ | Text forms |
| functools.total_ordering | Fill in comparison methods |
| NotImplemented | Signal to try the other side |
| Duck Typing | Objects act like built-ins |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can overload arithmetic and comparison operators.
- [ ] I can return `NotImplemented` correctly.
- [ ] I know which operators cannot be overloaded.
