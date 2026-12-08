---
title: "Exponentiation Operator (**)"
type: python-operator
level: 1
topic: 4
tags: [exponentiation-operator]
---

## 1. What is it?

**The `` operator raises a number to a power (exponentiation).**

```python
print(2 ** 3)     # 8   (2 × 2 × 2)
print(9 ** 0.5)   # 3.0 (square root)
```

---

## 2. Why does it exist?

Powers appear in areas, compound interest, growth, and scientific formulas.

---

## 3. When should I use it?

Use it for squares, cubes, roots (fractional powers), exponential growth, and large integer calculations.

---

## 4. How does it work?

### Behaviour

```python
print(3 ** 2)        # 9
print(2 ** 10)       # 1024
print(2 ** -1)       # 0.5
print(10 ** 0)       # 1
print(8 ** (1/3))    # 2.0
```

### Right-to-left

```python
print(2 ** 3 ** 2)       # 2 ** 9 = 512
print((2 ** 3) ** 2)     # 64
```

### Power and unary minus

```python
print(-2 ** 2)       # -4
print((-2) ** 2)     # 4
```

### Big numbers

```python
print(2 ** 200)
```

Python integers do not overflow.

### `pow()`

```python
print(pow(2, 5))           # 32
print(pow(2, 5, 7))        # 32 % 7 = 4  (modular power)
```

---

## 5. Syntax and rules

```text
base ** exponent
pow(base, exponent[, mod])
```

---

## 6. Parameters and return values

`pow(a, b, m)` computes `(a ** b) % m` efficiently; all three must be integers.

---

## 7. My practical examples

### Example 1: Area of a square

```python
side = 7
print(side ** 2)
```

### Example 2: Compound interest

```python
principal = 10000
rate = 0.07
years = 5
print(round(principal * (1 + rate) ** years, 2))
```

Output:

```text
14025.52
```

### Example 3: Square root and cube root

```python
print(49 ** 0.5)
print(27 ** (1/3))
```

### Example 4: Practice

Write a loop that prints powers of 2 from 2⁰ to 2¹⁰.

---

## 8. Common mistakes

### Mistake 1: Using `^` for power

`^` is bitwise XOR in Python.

### Mistake 2: Forgetting right-to-left order

`2 ** 3 ** 2` is 512.

### Mistake 3: Expecting `-2 ** 2` to be 4

It is -4.

---

## 9. Edge cases

### 1. Negative base with fractional power

`(-8) ** (1/3)` gives a complex number.

### 2. `0 ** 0` is `1`

By Python's rule.

### 3. Huge exponents

`10 ** 10**10` can use all memory.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Arithmetic Operators | The group |
| pow() | Function with optional modulus |
| math.sqrt() | Square root |
| Bitwise XOR (^) | Not a power operator |
| __pow__ | Special method |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `**` and `pow()`.
- [ ] I know the precedence with unary minus.
- [ ] I know `^` is not power.
