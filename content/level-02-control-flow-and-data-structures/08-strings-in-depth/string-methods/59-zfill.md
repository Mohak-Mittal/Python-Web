---
title: "zfill()"
type: python-method
level: 2
topic: 8
tags: [zfill]
---

## 1. What is it?

**`zfill()` pads a string on the left with zeros to reach a given width, keeping a leading `+` or `-` sign in front.**

```python
print("42".zfill(5))
print("-42".zfill(5))
```

Output:

```text
00042
-0042
```

---

## 2. Why does it exist?

Fixed-width numbers (IDs, dates, times, binary values) need leading zeros.

---

## 3. When should I use it?

Use it to zero-pad numbers shown as text. For other fill characters use `rjust`.

---

## 4. How does it work?

```python
print("7".zfill(3))         # 007
print("123".zfill(2))       # 123 (never cuts)
print("+5".zfill(4))        # +005
print(str(5).zfill(2) + ":" + str(7).zfill(2))     # 05:07
print("101".zfill(8))       # 00000101
```

F-string equivalent: `f"{7:03d}"`.

---

## 5. Syntax and rules

```text
str.zfill(width)
```

---

## 6. Parameters and return values

`width` is the minimum total length. Returns a new string. It works on strings, so convert numbers with `str()`.

---

## 7. My practical examples

### Example 1: Invoice number

```python
for n in (3, 45, 678):
    print("INV-" + str(n).zfill(5))
```

### Example 2: Time

```python
h, m = 9, 5
print(f"{str(h).zfill(2)}:{str(m).zfill(2)}")
```

### Example 3: Binary

```python
print(bin(5)[2:].zfill(8))
```

Output:

```text
00000101
```

### Example 4: Practice

Format a list of numbers 1–12 as two-digit strings.

---

## 8. Common mistakes

### Mistake 1: Calling it on an int

`AttributeError`; use `str()` first.

### Mistake 2: Expecting truncation.

### Mistake 3: Using it for non-numeric alignment

Use `rjust`.

---

## 9. Edge cases

### 1. Sign stays in front.

### 2. Works on any string, not only digits.

### 3. `rjust(width, "0")` does not handle signs.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| rjust() | Other fill characters |
| F-strings `{n:05d}` | Modern form |
| Padding | Formatting topic |
| str.format | Another way |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can zero-pad with `zfill`.
- [ ] I know the sign rule.
