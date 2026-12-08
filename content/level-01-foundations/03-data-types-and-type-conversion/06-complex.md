---
title: "complex"
type: python-concept
level: 1
topic: 3
tags: [complex]
---

## 1. What is it?

**`complex` is the data type for complex numbers, which have a real part and an imaginary part.**

A complex number looks like `3 + 4j`. In maths we write `i` for the imaginary unit; Python uses `j`.

```python
z = 3 + 4j
print(z.real)
print(z.imag)
```

Output:

```text
3.0
4.0
```

---

## 2. Why does it exist?

Complex numbers are used in engineering, physics, signal processing and some areas of mathematics. Python supports them directly with no extra library.

---

## 3. When should I use it?

Use complex numbers for:

- Electrical engineering (AC circuits).
- Signal analysis and Fourier transforms.
- Solving equations that have no real solution.

Most everyday programs never need them.

---

## 4. How does it work?

### Creating complex numbers

```python
a = 2 + 3j
b = complex(1, -1)       # 1 - 1j
c = 5j                   # 0 + 5j
```

### Arithmetic

```python
x = 2 + 3j
y = 1 - 1j

print(x + y)     # (3+2j)
print(x - y)     # (1+4j)
print(x * y)     # (5+1j)
print(x / y)     # (-0.5+2.5j)
```

### Useful attributes and functions

```python
z = 3 + 4j
print(z.real)          # 3.0
print(z.imag)          # 4.0
print(abs(z))          # 5.0 (length from origin)
print(z.conjugate())   # (3-4j)
```

### The `cmath` module

```python
import cmath

print(cmath.sqrt(-1))
```

Output:

```text
1j
```

(`math.sqrt(-1)` would raise an error.)

---

## 5. Syntax and rules

```text
complex(real=0, imag=0)
complex("1+2j")
```

Rules:

1. Use `j` (or `J`) right after a number: `4j`.
2. No space inside the string form: `complex("1 + 2j")` fails.
3. `real` and `imag` are always floats.

---

## 6. Parameters and return values

| Part | Meaning |
|---|---|
| `z.real` | The real part (float) |
| `z.imag` | The imaginary part (float) |
| `abs(z)` | Magnitude |
| `z.conjugate()` | Same real, opposite imaginary |

---

## 7. My practical examples

### Example 1: Basic use

```python
z = complex(3, 4)
print(z)
print(abs(z))
```

Output:

```text
(3+4j)
5.0
```

### Example 2: Square root of a negative number

```python
import cmath

print(cmath.sqrt(-4))
```

Output:

```text
2j
```

### Example 3: Quadratic equation with no real roots

```python
import cmath

a, b, c = 1, 2, 5
d = b * b - 4 * a * c
root1 = (-b + cmath.sqrt(d)) / (2 * a)
root2 = (-b - cmath.sqrt(d)) / (2 * a)
print(root1, root2)
```

Output:

```text
(-1+2j) (-1-2j)
```

### Example 4: Practice

Multiply `(1 + 2j)` by `(3 - 1j)` by hand, then check with Python.

---

## 8. Common mistakes

### Mistake 1: Writing `i` instead of `j`

Python uses `j`.

### Mistake 2: Putting a space in `complex("1 + 2j")`

Remove spaces: `"1+2j"`.

### Mistake 3: Using `math.sqrt` for negatives

Use `cmath.sqrt`.

---

## 9. Edge cases

### 1. Complex numbers cannot be ordered

`3j > 2j` raises `TypeError`.

### 2. Equality works

`1+0j == 1` is `True`.

### 3. `j` alone is a name

Write `1j` for the imaginary unit.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| int / float | Other number types |
| cmath | Complex math functions |
| abs() | Magnitude of a complex number |
| Imaginary unit | j in Python |
| math | Real-number math functions |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can create and use complex numbers.
- [ ] I can use `real`, `imag` and `abs`.
- [ ] I know to use `cmath` for complex functions.
