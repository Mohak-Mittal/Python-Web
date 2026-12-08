---
title: "rjust()"
type: python-method
level: 2
topic: 8
tags: [rjust]
---

## 1. What is it?

**`rjust()` right-aligns a string by padding it on the left to reach a given width.**

```python
print("42".rjust(6, "0"))
print("hi".rjust(6) + "|")
```

Output:

```text
000042
    hi|
```

---

## 2. Why does it exist?

Numbers look best right-aligned in columns.

---

## 3. When should I use it?

Use it for right-aligned columns and zero padding of text. Use `zfill` for numbers or f-strings with `>`.

---

## 4. How does it work?

```python
print("7".rjust(3, "0"))        # 007
print("abc".rjust(2))           # abc (no cutting)
for n in (5, 50, 500):
    print(str(n).rjust(5))
```

Output of the loop:

```text
    5
   50
  500
```

F-string equivalent: `f"{5:>5}"`.

---

## 5. Syntax and rules

```text
str.rjust(width[, fillchar])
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

### Example 1: Price column

```python
for item, price in [("Pen", 12.5), ("Book", 250)]:
    print(item.ljust(8) + str(price).rjust(8))
```

### Example 2: Time

```python
print(str(5).rjust(2, "0") + ":" + str(7).rjust(2, "0"))
```

### Example 3: IDs

```python
print("A" + "42".rjust(5, "0"))
```

### Example 4: Practice

Right-align the squares of 1 to 10 in a column.

---

## 8. Common mistakes

### Mistake 1: Using numbers directly

Convert with `str()`.

### Mistake 2: Multi-character fill.

### Mistake 3: Expecting truncation.

---

## 9. Edge cases

### 1. Returns the same string when it is already long enough.

### 2. `zfill` handles minus signs; `rjust("0")` does not.

### 3. Wide characters may misalign.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| ljust() | Left align |
| center() | Centre |
| zfill() | Zero padding with sign |
| Padding | Formatting topic |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can right-align text and numbers.
- [ ] I know the difference from `zfill`.
