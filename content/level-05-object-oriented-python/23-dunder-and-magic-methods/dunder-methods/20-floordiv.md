---
title: "__floordiv__()"
type: python-method
level: 5
topic: 23
tags: [floordiv]
---

## 1. What is it?

**`__floordiv__(self, other)` defines the `//` operator (floor division: divide and round down toward negative infinity).**

```python
class Seconds:
    def __init__(self, s): self.s = s
    def __floordiv__(self, n):
        if not isinstance(n, int):
            return NotImplemented
        return Seconds(self.s // n)
    def __repr__(self): return f"Seconds({self.s})"

print(Seconds(125) // 60)
```

```text
Seconds(2)
```

---

## 2. Why does it exist?

Many problems need whole-number results: pages, groups, minutes in a duration. `//` gives that and `__floordiv__` extends it to your types.

---

## 3. When should I use it?

Define it when whole-number or integer-style division has a meaning for your type (counts, durations, money in cents).

---

## 4. How does it work?

### Floor, not truncate

```python
print(7 // 2, -7 // 2, 7 // -2, 7.5 // 2)
```

```text
3 -4 -4 3.0
```

`-7 // 2` is `-4` (rounds toward negative infinity), unlike `int(-7 / 2)` which gives `-3`.

### Link with `%`

`a == (a // b) * b + a % b` always holds:

```python
a, b = -7, 3
print(a // b, a % b, (a // b) * b + a % b == a)
```

```text
-3 2 True
```

### `divmod`

```python
print(divmod(125, 60), divmod(-7, 3))
```

```text
(2, 5) (-3, 2)
```

### Reflected

```python
class W:
    def __init__(self, v): self.v = v
    def __rfloordiv__(self, o): return o // self.v
print(100 // W(7))
```

```text
14
```

---

## 5. Syntax and rules

```python
def __floordiv__(self, other): ...
def __rfloordiv__(self, other): ...    # other // self
def __ifloordiv__(self, other): ...    # //=
```

---

## 6. Parameters and return values

- `other`: divisor; returns result or `NotImplemented`.

---

## 7. My practical examples

### Example 1: Pagination

```python
items, per_page = 47, 10
pages = -(-items // per_page)       # ceiling division trick
print(items // per_page, pages)
```

```text
4 5
```

### Example 2: Float floor division

```python
print(7.9 // 2, type(7.9 // 2).__name__)
```

```text
3.0 float
```

### Example 3: Zero

```python
5 // 0
```

```text
ZeroDivisionError: integer division or modulo by zero
```

### Example 4: Practice

Implement `Money(cents) // n` to split money into whole-cent shares.

---

## 8. Common mistakes

### Mistake 1: Expecting truncation toward zero.

`-7 // 2` is `-4`, not `-3`. Use `int(a / b)` if you want truncation.

### Mistake 2: Using `//` on floats and expecting an int.

`7.0 // 2` is `3.0`, a float.

### Mistake 3: Forgetting the remainder rule.

`__floordiv__` and `__mod__` must stay consistent so `a == (a // b) * b + a % b`.

### Mistake 4: Dividing by zero.

Raises `ZeroDivisionError` for ints and floats.

---

## 9. Edge cases

### 1. `divmod` has its own method.

`__divmod__` can return both results in one call.

### 2. Negative divisor.

`7 // -2` is `-4`; the remainder takes the sign of the divisor.

### 3. Big ints.

Python ints have unlimited size; `//` stays exact.

### 4. `math.floor` vs `//`.

`math.floor(a / b)` can be wrong for huge numbers because of float rounding; `//` is exact.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| __truediv__() | True division |
| __mod__() | Remainder |
| divmod() | Both at once |
| __mul__() | Inverse relation |
| math module | `floor`, `ceil` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can overload `//` and explain floor behaviour.
- [ ] I can state the `//` and `%` identity.
