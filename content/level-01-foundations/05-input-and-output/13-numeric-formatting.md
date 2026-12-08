---
title: "Numeric Formatting"
type: python-concept
level: 1
topic: 5
tags: [numeric-formatting]
---

## 1. What is it?

**Numeric formatting means controlling how numbers are displayed: decimals, thousands separators, signs, percentages, scientific form and number bases.**

```python
n = 1234567.891
print(f"{n:,.2f}")      # 1,234,567.89
print(f"{0.075:.1%}")   # 7.5%
print(f"{42:+d}")       # +42
```

---

## 2. Why does it exist?

Raw numbers such as `3.3333333333333335` are hard to read. Formatting makes reports, bills and statistics clear and professional.

---

## 3. When should I use it?

Use it for prices, percentages, scientific results, IDs with leading zeros, and binary or hex display.

---

## 4. How does it work?

### Decimals

```python
x = 3.14159
print(f"{x:.0f}")     # 3
print(f"{x:.2f}")     # 3.14
print(f"{x:.4f}")     # 3.1416
```

Rounding uses the stored binary value, so `f"{2.675:.2f}"` gives `2.67`.

### Thousands separators

```python
big = 9876543210
print(f"{big:,}")       # 9,876,543,210
print(f"{big:_}")       # 9_876_543_210
print(f"{1234.5:,.2f}") # 1,234.50
```

### Signs

```python
print(f"{5:+}")         # +5
print(f"{-5:+}")        # -5
print(f"{5: }")         # ' 5' (space for positive)
```

### Percentages

```python
print(f"{0.256:.1%}")   # 25.6%
print(f"{1.5:.0%}")     # 150%
```

### Scientific

```python
print(f"{123456.789:.2e}")    # 1.23e+05
print(f"{0.000123:.1e}")      # 1.2e-04
```

### Integer bases

```python
n = 255
print(f"{n:b}")         # 11111111
print(f"{n:o}")         # 377
print(f"{n:x}")         # ff
print(f"{n:X}")         # FF
print(f"{n:#x}")        # 0xff
print(f"{n:08b}")       # 11111111
```

### `round()` vs formatting

```python
print(round(2.5), round(3.5))   # 2 4 (banker's rounding)
print(f"{2.5:.0f}", f"{3.5:.0f}")    # 2 4
```

### Decimal for exact money

```python
from decimal import Decimal, ROUND_HALF_UP

price = Decimal("2.675")
print(price.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP))   # 2.68
```

---

## 5. Syntax and rules

```text
f"{number:[sign][#][0][width][grouping][.precision][type]}"
```

---

## 6. Parameters and return values

| Spec | Number | Result |
|---|---|---|
| `.2f` | 3.14159 | `3.14` |
| `,` | 1234567 | `1,234,567` |
| `+d` | 5 | `+5` |
| `.1%` | 0.256 | `25.6%` |
| `.2e` | 12345.6 | `1.23e+04` |
| `08b` | 5 | `00000101` |

---

## 7. My practical examples

### Example 1: Bill

```python
items = [("Pen", 3, 12.5), ("Book", 1, 249.0)]
total = 0
for name, qty, price in items:
    line = qty * price
    total += line
    print(f"{name:<8}{qty:>3} x {price:>8.2f} = {line:>9,.2f}")
print(f"{'Total':<22}{total:>13,.2f}")
```

### Example 2: Percent change

```python
old, new = 80, 92
print(f"Change: {(new - old) / old:+.1%}")
```

Output:

```text
Change: +15.0%
```

### Example 3: File size

```python
size = 1536000
print(f"{size / 1024 / 1024:.2f} MB")
```

### Example 4: Practice

Print the numbers 1, 10, 100, 1000, 10000 right-aligned with thousands separators.

---

## 8. Common mistakes

### Mistake 1: Using `round()` for display

It still shows many digits for floats; use formatting.

### Mistake 2: Using floats for exact money

Use `Decimal` or integer paise.

### Mistake 3: Forgetting `%` multiplies by 100

`f"{25:.0%}"` gives `2500%`.

---

## 9. Edge cases

### 1. Banker's rounding in `round()`

`.5` rounds to the nearest even number.

### 2. Negative zero

`f"{-0.001:.1f}"` gives `-0.0`.

### 3. Locale

Use `locale` for local separators.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Format Specifications | The rules |
| Width and Precision | Layout |
| round() | Rounding function |
| decimal | Exact decimal numbers |
| F-Strings | Where this is used |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can format numbers in all common ways.
- [ ] I know `round()` rounding rules.
- [ ] I can use Decimal for exact money.
