---
title: "Division Operator (/)"
type: python-operator
level: 1
topic: 4
tags: [division-operator]
---

## 1. What is it?

**The `/` operator divides one number by another and always returns a `float`.**

```python
print(7 / 2)    # 3.5
print(8 / 4)    # 2.0
```

---

## 2. Why does it exist?

In Python 3, `/` is "true division" so you never lose the decimal part by accident (Python 2 behaved differently for integers).

---

## 3. When should I use it?

Use it for averages, ratios, percentages and anything that may have a fractional result. Use `//` when you want a whole-number result.

---

## 4. How does it work?

### Behaviour

```python
print(10 / 3)         # 3.3333333333333335
print(10 / 5)         # 2.0
print(-7 / 2)         # -3.5
print(1 / 4)          # 0.25
```

### Division by zero

```python
try:
    print(5 / 0)
except ZeroDivisionError as e:
    print("Error:", e)
```

Output:

```text
Error: division by zero
```

### Control the output

```python
result = 22 / 7
print(round(result, 3))
print(f"{result:.2f}")
```

Output:

```text
3.143
3.14
```

### Exact fractions

```python
from fractions import Fraction

print(Fraction(1, 3) + Fraction(1, 6))
```

Output:

```text
1/2
```

---

## 5. Syntax and rules

```text
a / b
```

---

## 6. Parameters and return values

Returns `float` (or `complex` if an operand is complex). `b` must not be zero.

---

## 7. My practical examples

### Example 1: Average

```python
total = 245
count = 3
print(round(total / count, 2))
```

### Example 2: Percentage

```python
got, out_of = 42, 50
print(got / out_of * 100, "%")
```

### Example 3: Safe division

```python
def safe_divide(a, b):
    return a / b if b != 0 else None

print(safe_divide(4, 0))
```

### Example 4: Practice

Compute speed = distance / time for three trips and print the fastest.

---

## 8. Common mistakes

### Mistake 1: Dividing by zero

Always check for zero or catch the error.

### Mistake 2: Expecting an int

`6 / 3` is `2.0`. Use `//` or `int()` if needed.

### Mistake 3: Comparing float results with `==`

Use `math.isclose()`.

---

## 9. Edge cases

### 1. Very large ints

`10**400 / 10**399` works, but `10**400 / 1` raises `OverflowError`.

### 2. `0 / 5` is `0.0`

Not `0`.

### 3. Decimal does not mix with float

`Decimal(1) / 3.0` raises `TypeError`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| // Floor Division | Whole-number result |
| % Modulus | Remainder |
| ZeroDivisionError | Division by zero |
| Fraction / Decimal | Exact division |
| __truediv__ | Special method |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `/` and predict its type.
- [ ] I can handle division by zero.
- [ ] I can format division results.
