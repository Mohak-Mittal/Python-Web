---
title: "Advanced F-Strings"
type: python-concept
level: 1
topic: 5
tags: [advanced-f-strings]
---

## 1. What is it?

**Advanced f-strings use extra features: nested format specs, the `=` debug form, conversions, dates, alignment with variables and multi-line templates.**

```python
width = 10
precision = 3
value = 3.14159265
print(f"{value:{width}.{precision}f}")
```

Output:

```text
     3.142
```

The width and precision come from variables.

---

## 2. Why does it exist?

Real reports need dynamic layouts: columns whose width depends on the data, dates in different formats, thousands separators and so on.

---

## 3. When should I use it?

Use these tools for tables, reports, logs, and when the format itself is stored in a variable.

---

## 4. How does it work?

### Nested (dynamic) specs

```python
names = ["Asha", "Ravi", "Meena Kumari"]
w = max(len(n) for n in names) + 2

for n in names:
    print(f"|{n:<{w}}|")
```

Output:

```text
|Asha          |
|Ravi          |
|Meena Kumari  |
```

### Fill and align characters

```python
print(f"{'title':*^20}")      # *******title********
print(f"{'left':-<10}")       # left------
print(f"{42:#>8}")            # ######42
```

### Number tricks

```python
n = 1234567.891
print(f"{n:,.2f}")            # 1,234,567.89
print(f"{n:_.0f}")            # 1_234_568
print(f"{255:#x} {255:#b}")   # 0xff 0b11111111
print(f"{1e6:e}")             # 1.000000e+06
print(f"{-5:+d} {5:+d}")      # -5 +5
print(f"{12345.678:.3g}")     # 1.23e+04
```

### Dates

```python
from datetime import datetime

now = datetime(2025, 8, 5, 14, 30)
print(f"{now:%d %B %Y, %I:%M %p}")
```

Output:

```text
05 August 2025, 02:30 PM
```

### Debug specifier

```python
price = 49.5
qty = 3
print(f"{price=} {qty=} {price*qty=:.1f}")
```

Output:

```text
price=49.5 qty=3 price*qty=148.5
```

### Conversions

```python
s = "caf\u00e9"
print(f"{s!r} {s!a}")
```

### Multi-line f-string

```python
name = "Asha"
text = f"""
Name : {name}
Length: {len(name)}
"""
print(text)
```

### Format from a variable

```python
spec = ">8.2f"
print(f"{3.14159:{spec}}")
```

---

## 5. Syntax and rules

```text
f"{value!conv:{width}.{precision}type}"
f"{expression=}"
```

---

## 6. Parameters and return values

Nested fields (`{width}`) are evaluated first and then used inside the spec. Only one level of nesting is allowed.

---

## 7. My practical examples

### Example 1: Dynamic table

```python
rows = [("Pen", 10.5), ("Notebook", 45.0), ("Bag", 899.99)]
w = max(len(r[0]) for r in rows)
for name, price in rows:
    print(f"{name:<{w}}  {price:>8.2f}")
```

### Example 2: Bar chart

```python
data = {"A": 5, "B": 8, "C": 3}
for k, v in data.items():
    print(f"{k} | {'#' * v:<10} {v}")
```

### Example 3: Timestamp

```python
from datetime import datetime
print(f"{datetime(2025, 1, 5, 9, 7):%Y-%m-%d %H:%M}")
```

### Example 4: Practice

Print a centred title and a table with columns sized to the longest entry.

---

## 8. Common mistakes

### Mistake 1: Two levels of nesting

Not allowed.

### Mistake 2: Putting a colon in an expression

Wrap lambda or dictionary slices in brackets.

### Mistake 3: Using `=` with a spec in the wrong place

Write `{x=:.2f}`.

---

## 9. Edge cases

### 1. Python 3.12 relaxed quote rules

You can reuse the same quote type inside.

### 2. Locale-aware numbers

Use `n` type or the `locale` module for local separators.

### 3. `!a` escapes non-ASCII

Like `ascii()`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| F-Strings | Basics |
| Format Specifications | Details of `[[fill]align][sign]...` |
| datetime.strftime | Date format codes |
| Width and Precision | Layout numbers |
| String Alignment | Left, right, centre |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use nested specs.
- [ ] I can format dates and numbers.
- [ ] I can build dynamic tables.
