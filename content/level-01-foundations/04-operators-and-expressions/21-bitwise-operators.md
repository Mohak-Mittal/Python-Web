---
title: "Bitwise Operators"
type: python-concept
level: 1
topic: 4
tags: [bitwise-operators]
---

## 1. What is it?

**Bitwise operators work on the individual bits (0s and 1s) of integers.**

| Operator | Name | Example (5 = `101`, 3 = `011`) | Result |
|---|---|---|---|
| `&` | AND | `5 & 3` | `1` |
| `\|` | OR | `5 \| 3` | `7` |
| `^` | XOR | `5 ^ 3` | `6` |
| `~` | NOT | `~5` | `-6` |
| `<<` | Left shift | `5 << 1` | `10` |
| `>>` | Right shift | `5 >> 1` | `2` |

---

## 2. Why does it exist?

Computers store numbers as bits. Working directly with bits is useful for flags, permissions, masks, compression, graphics and low-level protocols.

---

## 3. When should I use it?

Use bitwise operators when you:

- Store several yes/no options in one number (flags).
- Check, set or clear a specific bit.
- Quickly multiply or divide by powers of 2.
- Work with binary data.

---

## 4. How does it work?

### See the bits

```python
print(bin(5))       # 0b101
print(bin(3))       # 0b11
print(format(5, "08b"))   # 00000101
```

### Combine bit by bit

```text
  5 = 101
  3 = 011
&  -> 001 = 1
|  -> 111 = 7
^  -> 110 = 6
```

### Flags example

```python
READ, WRITE, EXEC = 1, 2, 4

permissions = READ | WRITE      # 3
print(bool(permissions & WRITE))   # True
print(bool(permissions & EXEC))    # False
permissions &= ~WRITE              # remove WRITE
print(permissions)                 # 1
```

### Shifts as multiplication

```python
print(1 << 3)       # 8   (1 * 2**3)
print(40 >> 2)      # 10  (40 // 2**2)
```

---

## 5. Syntax and rules

```text
a & b    a | b    a ^ b    ~a    a << n    a >> n
```

Work on integers (and `bool`). Augmented forms exist: `&=`, `|=`, `^=`, `<<=`, `>>=`.

---

## 6. Parameters and return values

Helpful functions: `bin(n)`, `int("101", 2)`, `n.bit_length()`, `n.bit_count()` (Python 3.10+).

---

## 7. My practical examples

### Example 1: Even or odd with `&`

```python
n = 7
print("odd" if n & 1 else "even")
```

### Example 2: Check a specific bit

```python
n = 0b1010
bit = 1
print((n >> bit) & 1)
```

### Example 3: Count set bits

```python
print(bin(29).count("1"))
```

### Example 4: Practice

Use flags to represent options (bold, italic, underline) and print which are on.

---

## 8. Common mistakes

### Mistake 1: Using `&` for logical and

`&` works on bits and does not short-circuit.

### Mistake 2: Assuming C's precedence rules

In C, `x & 1 == 0` groups as `x & (1 == 0)`. In Python it is `(x & 1) == 0`. Brackets still make the meaning clear.

### Mistake 3: Using bitwise operators on floats

Not supported.

---

## 9. Edge cases

### 1. Negative numbers

Python uses infinite two's complement, so `~5` is `-6`.

### 2. Shift by negative amount

Raises `ValueError`.

### 3. `bool` supports them

`True & False` is `False`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Logical Operators | Work on truth values |
| bin() / int(x, 2) | Binary conversion |
| Flags / Masks | Common use |
| enum.Flag | Built-in flag type |
| Two's complement | Negative number storage |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can read numbers in binary.
- [ ] I can use masks and shifts.
- [ ] I can combine flags.
