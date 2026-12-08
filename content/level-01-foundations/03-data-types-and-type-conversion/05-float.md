---
title: "float"
type: python-concept
level: 1
topic: 3
tags: [float]
---

## 1. What is it?

**`float` is the data type for numbers with a decimal point.**

```python
price = 99.99
pi = 3.14159
tiny = 1.5e-4      # 0.00015
```

Python floats follow the common IEEE 754 standard for 64-bit "double precision" numbers.

---

## 2. Why does it exist?

Real life has fractions: heights, prices, averages, temperatures. Floats store these approximately and quickly.

---

## 3. When should I use it?

Use `float` for:

- Measurements and scientific values.
- Averages and ratios.
- Percentages.

For exact money calculations, use `decimal.Decimal` or store paise/cents as integers.

---

## 4. How does it work?

### Writing floats

```python
a = 3.5
b = .5           # 0.5
c = 2.            # 2.0
d = 2.5e3         # 2500.0
e = 1.2e-3        # 0.0012
```

### Special values

```python
print(float("inf"))
print(float("-inf"))
print(float("nan"))
```

### Floating point is not exact

```python
print(0.1 + 0.2)
```

Output:

```text
0.30000000000000004
```

Computers store floats in binary. Some decimal fractions (like 0.1) cannot be stored exactly, just as 1/3 cannot be written exactly in decimal.

### Comparing floats safely

```python
import math

print(0.1 + 0.2 == 0.3)
print(math.isclose(0.1 + 0.2, 0.3))
```

Output:

```text
False
True
```

### Rounding

```python
print(round(3.14159, 2))
print(f"{3.14159:.2f}")
```

Output:

```text
3.14
3.14
```

---

## 5. Syntax and rules

```text
float(x=0.0)
```

Rules:

1. `float("3.5")` works; `float("abc")` raises `ValueError`.
2. `float(5)` is `5.0`.
3. Mixing `int` and `float` gives a `float`.

---

## 6. Parameters and return values

| Call | Result |
|---|---|
| `float()` | `0.0` |
| `float(3)` | `3.0` |
| `float("2.5")` | `2.5` |
| `float("1e3")` | `1000.0` |

---

## 7. My practical examples

### Example 1: Average

```python
marks = [72, 85, 90]
average = sum(marks) / len(marks)
print(round(average, 2))
```

Output:

```text
82.33
```

### Example 2: Exact decimals with Decimal

```python
from decimal import Decimal

print(Decimal("0.1") + Decimal("0.2"))
```

Output:

```text
0.3
```

### Example 3: Check for nan

```python
import math

value = float("nan")
print(value == value)
print(math.isnan(value))
```

Output:

```text
False
True
```

### Example 4: Practice

Compute the area of a circle with radius 2.5 and print it with 3 decimal places.

---

## 8. Common mistakes

### Mistake 1: Comparing floats with `==`

Use `math.isclose()`.

### Mistake 2: Using floats for money

Rounding errors add up. Use `Decimal` or integer paise.

### Mistake 3: Expecting exact decimals

`0.1 + 0.2` is not exactly `0.3`.

---

## 9. Edge cases

### 1. `nan` is not equal to itself

`float("nan") == float("nan")` is `False`.

### 2. Large floats lose precision

Above about 15–17 significant digits, numbers become approximate.

### 3. Overflow gives `inf` in some operations

`1e308 * 10` is `inf`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| int | Whole numbers |
| Decimal | Exact decimal arithmetic |
| math.isclose() | Safe float comparison |
| round() | Rounds numbers |
| IEEE 754 | The standard behind floats |
| complex | Numbers with a real and imaginary part |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can explain float precision.
- [ ] I can compare floats with `isclose`.
- [ ] I know when to use Decimal.
