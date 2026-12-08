---
title: "Bitwise AND (&)"
type: python-operator
level: 1
topic: 4
tags: [bitwise-and]
---

## 1. What is it?

**`&` (bitwise AND) compares two numbers bit by bit. A result bit is `1` only when both bits are `1`.**

```python
print(5 & 3)     # 1
```

```text
  101   (5)
& 011   (3)
-----
  001   (1)
```

---

## 2. Why does it exist?

AND is the tool for **masking**: keeping only the bits you care about and clearing the rest.

---

## 3. When should I use it?

Use `&` to:

- Test if a bit is set.
- Keep only some bits (mask).
- Check odd/even.
- Check permission flags.

---

## 4. How does it work?

### Truth table (per bit)

| a | b | a & b |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 1 |

### Examples

```python
print(12 & 10)        # 8   (1100 & 1010 = 1000)
print(255 & 15)       # 15  (keep the low 4 bits)
print(6 & 1)          # 0   (even)
print(7 & 1)          # 1   (odd)
```

### Check a flag

```python
FLAG_ADMIN = 0b100
user = 0b101
if user & FLAG_ADMIN:
    print("is admin")
```

### Sets

`&` on sets is intersection:

```python
print({1, 2, 3} & {2, 3, 4})     # {2, 3}
```

---

## 5. Syntax and rules

```text
a & b
a &= b
```

---

## 6. Parameters and return values

Returns an `int` (or a set for sets, or `bool` for two bools).

---

## 7. My practical examples

### Example 1: Last 3 bits

```python
n = 0b11011
print(bin(n & 0b111))
```

### Example 2: Power of two check

```python
n = 16
print(n > 0 and n & (n - 1) == 0)
```

### Example 3: RGB extraction

```python
color = 0xFFA500
red = (color >> 16) & 0xFF
print(red)
```

### Example 4: Practice

Write a function that returns the lower byte of a number.

---

## 8. Common mistakes

### Mistake 1: Confusing `&` with `and`

Different type of operation.

### Mistake 2: Forgetting that `&` is not `and`

`x & 1 == 0` works as `(x & 1) == 0`, but `a & b` on conditions does not short-circuit. Use `and` for logic.

### Mistake 3: Using floats

Not allowed.

---

## 9. Edge cases

### 1. Negative numbers work as infinite two's complement

`-1 & 255` is `255`.

### 2. Bool operands

`True & True` gives `True`.

### 3. Sets use `&` for intersection

Not bit logic.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Bitwise OR (|) | Set bits |
| Bitwise XOR (^) | Toggle bits |
| Mask | Pattern used with `&` |
| and | Logical version |
| __and__ | Special method |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can mask bits with `&`.
- [ ] I can test bits and flags.
- [ ] I use brackets with comparisons.
