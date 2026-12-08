---
title: "Format Specifications"
type: python-concept
level: 1
topic: 5
tags: [format-specifications]
---

## 1. What is it?

**A format specification is the small language written after the colon in `{}` that controls how a value is displayed.**

General form:

```text
[[fill]align][sign][#][0][width][grouping][.precision][type]
```

```python
print(f"{3.14159:*>10.2f}")
```

Output:

```text
******3.14
```

---

## 2. Why does it exist?

It gives you precise control over layout without extra code. The same mini-language works in f-strings, `str.format()` and the built-in `format()`.

---

## 3. When should I use it?

Use it whenever you need aligned columns, fixed decimals, padding, signs, number bases or percentages.

---

## 4. How does it work?

### Pieces explained

| Piece | Options | Example |
|---|---|---|
| fill | any character | `*` |
| align | `<` left, `>` right, `^` centre, `=` pad after sign | `>` |
| sign | `+`, `-`, space | `+` |
| `#` | show base prefix | `#x` → `0xff` |
| `0` | zero padding | `05d` |
| width | minimum width | `10` |
| grouping | `,` or `_` | `,` |
| precision | digits after the point (or max text length) | `.2` |
| type | see below | `f` |

### Type codes

| Code | For | Meaning |
|---|---|---|
| `s` | str | Text |
| `d` | int | Decimal integer |
| `b`, `o`, `x`, `X` | int | Binary, octal, hex |
| `c` | int | Character from code |
| `f`, `F` | float | Fixed point |
| `e`, `E` | float | Scientific |
| `g`, `G` | float | General |
| `%` | float | Percentage |
| `n` | number | Locale-aware |

### Examples

```python
print(f"{'hi':>6}")           #     hi
print(f"{'hi':<6}|")          # hi    |
print(f"{'hi':^6}|")          #   hi  |
print(f"{'hi':-^10}")         # ----hi----
print(f"{42:+d}")             # +42
print(f"{42:05d}")            # 00042
print(f"{255:#010b}")         # 0b11111111
print(f"{1234567:,}")         # 1,234,567
print(f"{3.14159:8.3f}")      #    3.142
print(f"{0.4567:.1%}")        # 45.7%
print(f"{'python':.3}")       # pyt
print(f"{65:c}")              # A
```

### With `format()`

```python
print(format(1234.5, ",.2f"))     # 1,234.50
```

---

## 5. Syntax and rules

```text
[[fill]align][sign][#][0][width][grouping][.precision][type]
```

The fill character is only used if an align character follows it.

---

## 6. Parameters and return values

Not applicable. These are the parts of the mini-language.

---

## 7. My practical examples

### Example 1: Money

```python
amount = 1234567.5
print(f"₹{amount:,.2f}")
```

Output:

```text
₹1,234,567.50
```

### Example 2: IDs

```python
for i in (7, 42, 305):
    print(f"ID-{i:05d}")
```

### Example 3: Binary view

```python
for n in (5, 10):
    print(f"{n:>3} = {n:08b}")
```

Output:

```text
  5 = 00000101
 10 = 00001010
```

### Example 4: Practice

Print `0.1234` as a percentage with one decimal, `255` as hex with `0x`, and `"Python"` centred in 20 characters with dashes.

---

## 8. Common mistakes

### Mistake 1: Wrong type for the code

`f"{'a':d}"` raises `ValueError`.

### Mistake 2: Using `.2f` on integers

Works, but `d` with `.2` fails.

### Mistake 3: Putting width after precision

The order is width, then `.precision`.

---

## 9. Edge cases

### 1. Precision on strings cuts text

`f"{'python':.3}"` gives `pyt`.

### 2. `=` alignment

Pads between sign and digits: `f"{-5:=6d}"` gives `-    5`.

### 3. `g` removes trailing zeros

Different from `f`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| F-Strings | Where specs are used |
| str.format() | Same specs |
| Width and Precision | Details |
| String Alignment | Details |
| Numeric Formatting | Details |
| Padding | Fill and zero-fill |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can read and write format specs.
- [ ] I know the main type codes.
- [ ] I can use fill, align, width and precision together.
