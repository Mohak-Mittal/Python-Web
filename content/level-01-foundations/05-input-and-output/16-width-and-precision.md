---
title: "Width and Precision"
type: python-concept
level: 1
topic: 5
tags: [width-and-precision]
---

## 1. What is it?

**Width sets the minimum number of characters a value takes. Precision sets the number of digits after the decimal point (for numbers) or the maximum number of characters (for text).**

```python
print(f"{3.14159:10.2f}")    # '      3.14'  (width 10, 2 decimals)
print(f"{'python':.3}")      # 'pyt'          (max 3 characters)
```

---

## 2. Why does it exist?

Together they control the size and detail of every printed value, so output stays tidy and consistent.

---

## 3. When should I use it?

Use width for columns and alignment; use precision to limit decimals or shorten long text.

---

## 4. How does it work?

### Width

```python
print(f"[{42:6}]")        # [    42]
print(f"[{'hi':6}]")      # [hi    ]
print(f"[{42:<6}]")       # [42    ]
```

### Precision for floats

```python
pi = 3.14159265
print(f"{pi:.0f}")    # 3
print(f"{pi:.3f}")    # 3.142
print(f"{pi:.10f}")   # 3.1415926500
```

### Precision for `g` (significant digits)

```python
print(f"{1234.5678:.3g}")    # 1.23e+03
print(f"{0.00012345:.3g}")   # 0.000123
```

### Precision for strings (truncate)

```python
text = "extraordinary"
print(f"{text:.5}")          # extra
print(f"{text:10.5}|")       # extra     |
```

### Precision not allowed for integers

```python
# f"{5:.2d}"      # ValueError
```

### Dynamic width and precision

```python
w, p = 10, 3
print(f"{2.71828:{w}.{p}f}")     #      2.718
```

### With `str.format()` and `%`

```python
print("{:10.3f}".format(2.71828))
print("%10.3f" % 2.71828)
print("%.*f" % (2, 3.14159))      # * takes precision from args
```

---

## 5. Syntax and rules

```text
{value:width.precision type}
```

Example: `10.2f` means width 10, 2 decimals, fixed point.

---

## 6. Parameters and return values

| Type | Meaning of precision |
|---|---|
| `f`, `e`, `%` | Digits after the decimal point |
| `g` | Total significant digits |
| `s` (or none, for text) | Maximum length |
| `d` | Not allowed |

---

## 7. My practical examples

### Example 1: Neat numbers

```python
for x in (3.14159, 22.5, 100):
    print(f"{x:8.2f}")
```

Output:

```text
    3.14
   22.50
  100.00
```

### Example 2: Shorten long text

```python
titles = ["A very long book title", "Short"]
for t in titles:
    print(f"{t:12.12}|")
```

### Example 3: Significant digits

```python
print(f"{123456.789:.4g}")
```

### Example 4: Practice

Print the square roots of 1 to 5 with width 8 and 4 decimals.

---

## 8. Common mistakes

### Mistake 1: Using precision with ints

`f"{5:.2d}"` raises `ValueError`.

### Mistake 2: Expecting width to truncate

Width is a minimum only.

### Mistake 3: Mixing up width and precision

Width comes first: `10.2f`.

---

## 9. Edge cases

### 1. Rounding follows float storage

`f"{0.125:.2f}"` is `0.12` (round-half-even).

### 2. Precision `0` with `#`

Keeps the decimal point (`f"{3:#.0f}"` gives `3.`).

### 3. Big precision shows noise

`f"{0.1:.20f}"` reveals binary error.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Numeric Formatting | More number styles |
| String Alignment | Where text goes in the width |
| Padding | Fill characters |
| Format Specifications | Complete syntax |
| round() | Rounding function |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use width and precision together.
- [ ] I know what precision means for each type.
- [ ] I can set them dynamically.
