---
title: "isdecimal()"
type: python-method
level: 2
topic: 8
tags: [isdecimal]
---

## 1. What is it?

**`isdecimal()` returns `True` if all characters are decimal digits (0-9 and similar digits used to write numbers in other scripts).**

```python
print("123".isdecimal())
print("12.5".isdecimal())
```

Output:

```text
True
False
```

---

## 2. Why does it exist?

It is the strictest digit test, matching characters that `int()` can convert.

---

## 3. When should I use it?

Use it to check that text can be turned into a non-negative whole number with `int()`.

---

## 4. How does it work?

| Test | `"5"` | `"٣"` (Arabic-Indic 3) | `"²"` | `"½"` |
|---|---|---|---|---|
| `isdecimal` | True | True | False | False |
| `isdigit` | True | True | True | False |
| `isnumeric` | True | True | True | True |

```python
print("٣٤".isdecimal(), int("٣٤"))     # True 34
print("²".isdecimal(), "²".isdigit())  # False True
print("-5".isdecimal())                # False (minus sign)
print("".isdecimal())                  # False
```

### Safe conversion

```python
s = "42"
n = int(s) if s.isdecimal() else None
```

---

## 5. Syntax and rules

```text
str.isdecimal()
```

---

## 6. Parameters and return values

No parameters. Returns `bool`.

---

## 7. My practical examples

### Example 1: Validate age

```python
age = "25"
print(age.isdecimal() and 0 < int(age) < 120)
```

### Example 2: Extract digits

```python
print("".join(c for c in "a1b2c3" if c.isdecimal()))
```

### Example 3: Negative numbers

```python
print("-12".isdecimal(), "-12".lstrip("-").isdecimal())
```

### Example 4: Practice

Write `is_int(text)` that accepts an optional leading minus sign.

---

## 8. Common mistakes

### Mistake 1: Using it for negatives or decimals

`-` and `.` fail.

### Mistake 2: Confusing with `isdigit`

Superscripts differ.

### Mistake 3: Empty string is `False`.

---

## 9. Edge cases

### 1. Non-ASCII digits pass.

### 2. `int()` accepts the same decimals.

### 3. Whitespace fails.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| isdigit() | Slightly broader |
| isnumeric() | Broadest |
| int() | Conversion |
| isalnum() | Letters and digits |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can choose between the three digit tests.
- [ ] I validate before converting.
