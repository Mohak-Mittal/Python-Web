---
title: "String Alignment"
type: python-concept
level: 1
topic: 5
tags: [string-alignment]
---

## 1. What is it?

**String alignment decides where text sits inside a fixed-width space: left, right or centre.**

| Symbol | Alignment |
|---|---|
| `<` | Left |
| `>` | Right |
| `^` | Centre |

```python
print(f"{'cat':<8}|")
print(f"{'cat':>8}|")
print(f"{'cat':^8}|")
```

Output:

```text
cat     |
     cat|
  cat   |
```

---

## 2. Why does it exist?

Tables and reports look neat only when columns line up.

---

## 3. When should I use it?

Use alignment for tables, menus, receipts, banners and any text with columns.

---

## 4. How does it work?

### f-string alignment

```python
name = "Asha"
print(f"[{name:<10}]")     # [Asha      ]
print(f"[{name:>10}]")     # [      Asha]
print(f"[{name:^10}]")     # [   Asha   ]
```

### Defaults

- Strings are left-aligned by default.
- Numbers are right-aligned by default.

### Fill characters

```python
print(f"{'menu':=^20}")     # ========menu========
print(f"{'left':.<12}")     # left........
```

### String methods

```python
s = "py"
print(s.ljust(6, "-"))      # py----
print(s.rjust(6, "-"))      # ----py
print(s.center(6, "-"))     # --py--
print("42".zfill(5))        # 00042
```

### Table

```python
rows = [("Name", "Qty"), ("Pen", 3), ("Notebook", 12)]
for name, qty in rows:
    print(f"{name:<10}{qty:>5}")
```

Output:

```text
Name        Qty
Pen           3
Notebook     12
```

### Odd amounts of space

When the leftover space cannot be split evenly, f-strings put the extra space on the right, but `str.center()` can put it on the left:

```python
print(repr(f"{'ab':^5}"))     # ' ab  '
print(repr("ab".center(5)))   # '  ab '
```

---

## 5. Syntax and rules

```text
f"{value:fill align width}"
str.ljust(width, fill)
str.rjust(width, fill)
str.center(width, fill)
```

---

## 6. Parameters and return values

| Method | Parameters | Returns |
|---|---|---|
| `ljust(w, c=" ")` | width, fill char | New padded string |
| `rjust(w, c=" ")` | width, fill char | New padded string |
| `center(w, c=" ")` | width, fill char | New padded string |
| `zfill(w)` | width | Zero-padded string |

---

## 7. My practical examples

### Example 1: Title banner

```python
title = "REPORT"
print(f"{title:*^20}")
```

Output:

```text
*******REPORT*******
```

### Example 2: Menu

```python
items = {"Tea": 15, "Coffee": 25}
for name, price in items.items():
    print(f"{name:.<12}{price:>4}")
```

Output:

```text
Tea.........  15
Coffee......  25
```

### Example 3: Centre in a box

```python
text = "Hello"
width = 15
print("+" + "-" * width + "+")
print("|" + text.center(width) + "|")
print("+" + "-" * width + "+")
```

### Example 4: Practice

Print a three-column table of names, subjects and marks with different alignments.

---

## 8. Common mistakes

### Mistake 1: Forgetting default alignments

Numbers right, text left.

### Mistake 2: Using `str.center` on very long text

It does not cut; text is longer than the width.

### Mistake 3: Mixing tabs and padding

Tabs have variable width.

---

## 9. Edge cases

### 1. Wide characters

East Asian and emoji characters may take two columns but count as one.

### 2. Width shorter than text

No truncation.

### 3. Unicode combining marks

Appear to have different lengths.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Padding | Adding fill |
| Width and Precision | Field size |
| Format Specifications | Where `<`, `>`, `^` live |
| ljust / rjust / center | String methods |
| textwrap | Wraps long text |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can align text with f-strings and methods.
- [ ] I can use fill characters.
- [ ] I can print neat tables.
