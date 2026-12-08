---
title: "__truediv__()"
type: python-method
level: 5
topic: 23
tags: [truediv]
---

## 1. What is it?

**`__truediv__(self, other)` defines the `/` operator (true division, which always gives a float for numbers).**

```python
class Money:
    def __init__(self, v): self.v = v
    def __truediv__(self, n):
        if not isinstance(n, (int, float)):
            return NotImplemented
        return Money(self.v / n)
    def __repr__(self): return f"Money({self.v})"

print(Money(100) / 4)
```

```text
Money(25.0)
```

---

## 2. Why does it exist?

Dividing quantities (splitting money, scaling vectors, computing ratios) is common. `__truediv__` makes it read naturally.

---

## 3. When should I use it?

Define it for types where division has a clear meaning: scalar division, ratios of like quantities, fractions.

---

## 4. How does it work?

### `/` versus `//`

In Python 3, `/` is `__truediv__` and `//` is `__floordiv__`. `7 / 2` is `3.5` and `7 // 2` is `3`.

### Reflected division

```python
class Rate:
    def __init__(self, v): self.v = v
    def __truediv__(self, o): return Rate(self.v / (o.v if isinstance(o, Rate) else o))
    def __rtruediv__(self, o): return Rate(o / self.v)      # other / self
    def __repr__(self): return f"Rate({self.v})"

print(Rate(10) / 4, 100 / Rate(4))
```

```text
Rate(2.5) Rate(25.0)
```

### Ratio of two like quantities

```python
class Length:
    def __init__(self, m): self.m = m
    def __truediv__(self, o):
        if isinstance(o, Length): return self.m / o.m      # plain number
        return Length(self.m / o)

print(Length(10) / Length(4), Length(10).m, (Length(10) / 2).m)
```

```text
2.5 10 5.0
```

---

## 5. Syntax and rules

```python
def __truediv__(self, other): ...
def __rtruediv__(self, other): ...    # other / self
def __itruediv__(self, other): ...    # /=
```

---

## 6. Parameters and return values

- `other`: divisor; returns result or `NotImplemented`.

---

## 7. My practical examples

### Example 1: Division by zero

```python
Money(10) / 0
```

```text
ZeroDivisionError: division by zero
```

### Example 2: Built-in behaviour

```python
print(7 / 2, 8 / 2, type(8 / 2).__name__)
```

```text
3.5 4.0 float
```

### Example 3: Fraction

```python
from fractions import Fraction
print(Fraction(1, 3) / 2, Fraction(1, 2) / Fraction(1, 4))
```

```text
1/6 2
```

### Example 4: Practice

Make a `Duration` class where `Duration / Duration` returns a float ratio and `Duration / number` returns a new `Duration`.

---

## 8. Common mistakes

### Mistake 1: Writing `__rtruediv__` backwards.

It must compute `other / self`. Dividing the wrong way round gives reciprocal results.

### Mistake 2: Catching `ZeroDivisionError` too early.

Let the real division raise it; hiding it returns wrong values silently.

### Mistake 3: Using `__div__`.

That is the Python 2 name. Python 3 uses `__truediv__`; `__div__` is never called.

### Mistake 4: Integer results for ints.

`/` gives a float for ints (`4 / 2 == 2.0`). Use `//` when you need an int.

---

## 9. Edge cases

### 1. Zero division.

Any `/ 0` for built-in numbers raises `ZeroDivisionError`; float `inf` and `nan` do not.

### 2. `divmod`.

`divmod(a, b)` calls `__divmod__`, separate from `/`.

### 3. Large ints.

`/` on huge ints may raise `OverflowError` if the result does not fit in a float.

### 4. Decimal and Fraction keep precision.

Prefer them when exactness matters.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| __floordiv__() | Floor division |
| __mod__() | Remainder |
| __mul__() | Inverse operation |
| Decimal | Exact values |
| Dunder Methods Overview | Arithmetic family |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can overload `/` including the reflected form.
- [ ] I can explain `/` versus `//`.
