---
title: "Left Shift (<<)"
type: python-operator
level: 1
topic: 4
tags: [left-shift]
---

## 1. What is it?

**`<<` (left shift) moves the bits of a number to the left. Each shift by 1 doubles the number.**

```python
print(1 << 3)     # 8
print(5 << 2)     # 20
```

```text
5     = 00000101
5 << 2 = 00010100 = 20
```

---

## 2. Why does it exist?

Shifting is the fast way to multiply by powers of two and to build bit masks.

---

## 3. When should I use it?

Use `<<` to create masks (`1 << n`), pack values together, and multiply by 2, 4, 8 and so on.

---

## 4. How does it work?

### Rule

`x << n` is the same as `x * 2 ** n`.

```python
print(3 << 1)       # 6
print(3 << 4)       # 48
print(-3 << 2)      # -12
```

### Make a mask

```python
bit = 5
mask = 1 << bit
print(mask)               # 32
print(bin(mask))          # 0b100000
```

### Pack values

```python
red, green, blue = 255, 128, 0
color = (red << 16) | (green << 8) | blue
print(hex(color))         # 0xff8000
```

### No overflow

```python
print(1 << 100)
```

Python integers grow as needed.

---

## 5. Syntax and rules

```text
a << n
a <<= n
```

`n` must be a non-negative integer.

---

## 6. Parameters and return values

A negative shift count raises `ValueError`.

---

## 7. My practical examples

### Example 1: Powers of 2

```python
for i in range(5):
    print(1 << i, end=" ")
```

Output:

```text
1 2 4 8 16 
```

### Example 2: Set the nth bit

```python
n = 0
n |= 1 << 3
print(bin(n))
```

### Example 3: Multiply by 8

```python
print(7 << 3)
```

### Example 4: Practice

Pack hours, minutes and seconds into one integer using shifts.

---

## 8. Common mistakes

### Mistake 1: Confusing `<<` with `<`

`<` compares; `<<` shifts.

### Mistake 2: Negative shift

`ValueError`.

### Mistake 3: Shifting very large amounts

`1 << 10**10` can consume all memory.

---

## 9. Edge cases

### 1. Works for negative numbers

`-1 << 1` is `-2`.

### 2. Zero shift

`x << 0` is `x`.

### 3. No overflow wrap-around

Unlike C, bits are not lost.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Right Shift (>>) | Opposite direction |
| Exponentiation | `x * 2**n` |
| Bit mask | Built with `1 << n` |
| Bitwise OR | Combine shifted values |
| __lshift__ | Special method |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `<<` to multiply and build masks.
- [ ] I can pack values with shifts.
- [ ] I know there is no overflow.
