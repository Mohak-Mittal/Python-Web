---
title: "ljust()"
type: python-method
level: 2
topic: 8
tags: [ljust]
---

## 1. What is it?

**`ljust()` left-aligns a string by padding it on the right to reach a given width.**

```python
print("cat".ljust(6, ".") + "|")
```

Output:

```text
cat...|
```

---

## 2. Why does it exist?

Aligned columns make console tables readable.

---

## 3. When should I use it?

Use it for left-aligned columns. Use `rjust` for right alignment or f-strings with `<`.

---

## 4. How does it work?

```python
print("Name".ljust(10) + "Age")
print("Asha".ljust(10) + "21")
print("hello".ljust(3))          # hello (no cutting)
print("x".ljust(4, "-"))         # x---
```

Same as the f-string `f"{'x':<4}"` or `f"{'x':-<4}"`.

---

## 5. Syntax and rules

```text
str.ljust(width[, fillchar])
```

---

## 6. Parameters and return values

| Parameter | Meaning |
|---|---|
| `width` | Minimum total width |
| `fillchar` | One character (default space) |

Returns a new string.

---

## 7. My practical examples

### Example 1: Table

```python
for name, qty in [("Pen", 3), ("Notebook", 12)]:
    print(name.ljust(10), qty)
```

### Example 2: Dotted menu

```python
print("Tea".ljust(12, ".") + "15")
```

### Example 3: Short width

```python
print("python".ljust(2))
```

### Example 4: Practice

Print three items and prices aligned using `ljust` and `rjust`.

---

## 8. Common mistakes

### Mistake 1: Multi-character fill

`TypeError`.

### Mistake 2: Expecting truncation.

### Mistake 3: Using it on numbers

Convert with `str()` first.

---

## 9. Edge cases

### 1. Returns the same string when width is small.

### 2. Wide Unicode characters may misalign.

### 3. `str.ljust` accepts only one fill character.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| rjust() | Right align |
| center() | Centre |
| zfill() | Zero pad |
| String Alignment | Formatting topic |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can build aligned columns.
- [ ] I know `ljust`, `rjust` and `center`.
