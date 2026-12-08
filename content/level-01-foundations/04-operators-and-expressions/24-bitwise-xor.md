---
title: "Bitwise XOR (^)"
type: python-operator
level: 1
topic: 4
tags: [bitwise-xor]
---

## 1. What is it?

**`^` (bitwise XOR, "exclusive or") compares bits. A result bit is `1` when the two bits are different.**

```python
print(5 ^ 3)     # 6
```

```text
  101   (5)
^ 011   (3)
-----
  110   (6)
```

Do not confuse it with power: use `**` for power.

---

## 2. Why does it exist?

XOR is the "toggle" operation. XOR-ing the same value twice returns to the original, which is useful for flipping bits, simple encoding and swapping tricks.

---

## 3. When should I use it?

Use `^` to toggle bits, find the odd one out, detect differences between values, and on sets to get items in exactly one of two sets.

---

## 4. How does it work?

### Truth table (per bit)

| a | b | a ^ b |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

### Key facts

```python
x = 42
print(x ^ 0)       # 42   (XOR with 0 changes nothing)
print(x ^ x)       # 0    (same values cancel)
print((x ^ 99) ^ 99)   # 42  (XOR twice restores)
```

### Toggle a bit

```python
flags = 0b0101
flags ^= 0b0001
print(bin(flags))       # 0b100
flags ^= 0b0001
print(bin(flags))       # 0b101
```

### Sets

```python
print({1, 2, 3} ^ {3, 4})    # {1, 2, 4}
```

### Find the single number

```python
nums = [4, 1, 2, 1, 2]
result = 0
for n in nums:
    result ^= n
print(result)        # 4
```

---

## 5. Syntax and rules

```text
a ^ b
a ^= b
```

---

## 6. Parameters and return values

Returns an `int`, or a set (symmetric difference).

---

## 7. My practical examples

### Example 1: Simple XOR cipher

```python
key = 42
message = [72, 105]
secret = [c ^ key for c in message]
print(secret)
print([c ^ key for c in secret])
```

Output:

```text
[98, 67]
[72, 105]
```

### Example 2: Different bits count

```python
a, b = 0b1011, 0b1001
print(bin(a ^ b).count("1"))
```

### Example 3: Toggle a light

```python
light = 0
for _ in range(3):
    light ^= 1
    print(light)
```

### Example 4: Practice

Find the missing number in `[0, 1, 2, 4]` using XOR.

---

## 8. Common mistakes

### Mistake 1: Thinking `^` is power

`2 ^ 3` is `1`, not `8`.

### Mistake 2: Confusing XOR with OR

`1 ^ 1` is `0`, but `1 | 1` is `1`.

### Mistake 3: Using XOR for real security

A simple XOR cipher is not secure.

---

## 9. Edge cases

### 1. `True ^ True` is `False`

Bools work too.

### 2. On sets it means symmetric difference

Items in exactly one set.

### 3. Swap trick

`a ^= b; b ^= a; a ^= b` swaps but `a, b = b, a` is clearer.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Exponentiation (**) | The real power operator |
| Bitwise AND / OR | Sibling operators |
| Symmetric difference | Set meaning |
| Toggle | Flip a bit |
| __xor__ | Special method |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use XOR to toggle bits.
- [ ] I know it is not power.
- [ ] I can find a single number with XOR.
