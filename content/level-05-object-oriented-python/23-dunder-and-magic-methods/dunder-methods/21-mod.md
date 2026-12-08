---
title: "__mod__()"
type: python-method
level: 5
topic: 23
tags: [mod]
---

## 1. What is it?

**`__mod__(self, other)` defines the `%` operator (modulo, the remainder after division).**

```python
class Clock:
    def __init__(self, h): self.h = h
    def __mod__(self, n):
        if not isinstance(n, int): return NotImplemented
        return Clock(self.h % n)
    def __repr__(self): return f"Clock({self.h})"

print(Clock(27) % 24)
```

```text
Clock(3)
```

---

## 2. Why does it exist?

Modulo wraps values (hours on a clock, array indexes, cycles) and tests divisibility. It also formats strings with `%`.

---

## 3. When should I use it?

Define it when wrap-around or remainder has a natural meaning for your type.

---

## 4. How does it work?

### Sign follows the divisor

```python
print(7 % 3, -7 % 3, 7 % -3, -7 % -3)
```

```text
1 2 -2 -1
```

`-7 % 3` is `2`, not `-1` as in many other languages. This makes `i % n` always a valid index for positive `n`.

### Strings use `%` for formatting

```python
print("%s is %d" % ("Asha", 30))
```

```text
Asha is 30
```

`str.__mod__` handles that; your class can define its own meaning just as freely.

### Floats

```python
print(7.5 % 2, -7.5 % 2)
```

```text
1.5 0.5
```

### Reflected

`__rmod__(self, other)` computes `other % self`.

---

## 5. Syntax and rules

```python
def __mod__(self, other): ...
def __rmod__(self, other): ...      # other % self
def __imod__(self, other): ...      # %=
```

---

## 6. Parameters and return values

- `other`: modulus; returns result or `NotImplemented`.

---

## 7. My practical examples

### Example 1: Wrapping an index

```python
colors = ["red", "green", "blue"]
print([colors[i % len(colors)] for i in range(5)])
```

```text
['red', 'green', 'blue', 'red', 'green']
```

### Example 2: Even or odd

```python
print([n for n in range(6) if n % 2 == 0])
```

```text
[0, 2, 4]
```

### Example 3: Zero modulus

```python
5 % 0
```

```text
ZeroDivisionError: integer modulo by zero
```

### Example 4: Practice

Implement `Angle(degrees)` so `Angle(370) % 360` gives `Angle(10)`.

---

## 8. Common mistakes

### Mistake 1: Assuming the result can be negative like C or Java.

In Python the result takes the divisor's sign, so `-1 % 5` is `4`.

### Mistake 2: Using `%` with float money.

Floating point rounding makes remainders inaccurate; use `Decimal` or integers (cents).

### Mistake 3: Confusing with `math.fmod`.

`math.fmod(-7, 3)` gives `-1.0` (C-style), different from `%`.

### Mistake 4: Division by zero.

Raises `ZeroDivisionError`.

---

## 9. Edge cases

### 1. `divmod(a, b)` returns `(a // b, a % b)`.

Consistent with the `//` identity.

### 2. String formatting.

`"%d" % obj` calls `obj.__int__` or `__index__` for numbers; tuples supply multiple values.

### 3. Large exponent modulus.

`pow(a, b, m)` is faster than `a ** b % m`.

### 4. Complex numbers.

`%` is not defined for `complex`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| __floordiv__() | Quotient |
| __pow__() | Modular power |
| divmod() | Both results |
| Strings | % formatting |
| Decimal | Exact remainders |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can overload `%` and explain sign rules.
- [ ] I can use `%` for wrapping and divisibility.
