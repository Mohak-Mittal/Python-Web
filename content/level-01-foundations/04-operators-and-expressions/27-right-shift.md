---
title: "Right Shift (>>)"
type: python-operator
level: 1
topic: 4
tags: [right-shift]
---

## 1. What is it?

**`>>` (right shift) moves the bits of a number to the right. Each shift by 1 halves the number (rounding down).**

```python
print(16 >> 2)    # 4
print(7 >> 1)     # 3
```

```text
16      = 10000
16 >> 2 = 00100 = 4
```

---

## 2. Why does it exist?

It is a quick way to divide by powers of two and to read specific bits or fields from packed data.

---

## 3. When should I use it?

Use `>>` to divide by 2, 4, 8…, extract bits or bytes, and unpack data fields.

---

## 4. How does it work?

### Rule

`x >> n` is the same as `x // 2 ** n` (floor division).

```python
print(20 >> 2)      # 5
print(-20 >> 2)     # -5
print(-7 >> 1)      # -4  (floor, not toward zero)
print(1 >> 5)       # 0
```

### Extract a field

```python
color = 0xFF8000
red = (color >> 16) & 0xFF
green = (color >> 8) & 0xFF
blue = color & 0xFF
print(red, green, blue)
```

Output:

```text
255 128 0
```

### Read a single bit

```python
n = 0b1010
for i in range(4):
    print((n >> i) & 1, end=" ")
```

Output:

```text
0 1 0 1 
```

### Binary search midpoint

```python
low, high = 0, 9
mid = (low + high) >> 1
print(mid)           # 4
```

---

## 5. Syntax and rules

```text
a >> n
a >>= n
```

`n` must be non-negative.

---

## 6. Parameters and return values

Negative numbers keep their sign (arithmetic shift).

---

## 7. My practical examples

### Example 1: Count how many times you can halve

```python
n = 100
count = 0
while n:
    n >>= 1
    count += 1
print(count)
```

Output:

```text
7
```

### Example 2: Byte of a number

```python
value = 0x1234
print(hex(value >> 8), hex(value & 0xFF))
```

### Example 3: Divide by 8

```python
print(1000 >> 3)
```

### Example 4: Practice

Write a function that returns bit `k` of a number using `>>` and `&`.

---

## 8. Common mistakes

### Mistake 1: Expecting truncation toward zero

`-7 >> 1` is `-4`.

### Mistake 2: Confusing with `>`

`>` compares, `>>` shifts.

### Mistake 3: Forgetting to mask

`(x >> n)` still has higher bits; use `& 1` for one bit.

---

## 9. Edge cases

### 1. Shifting by more than the bit length gives 0 or -1

`-1 >> 100` is `-1`.

### 2. Negative shift count

`ValueError`.

### 3. `>>` is also used in printing in Python 2

Not in Python 3.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Left Shift (<<) | Opposite direction |
| Floor Division (//) | Same as dividing by 2**n |
| Bit mask | Used with `&` after shifting |
| Bitwise AND (&) | Extract bits |
| __rshift__ | Special method |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `>>` to divide and extract.
- [ ] I know the negative-number rule.
- [ ] I can combine `>>` and `&`.
