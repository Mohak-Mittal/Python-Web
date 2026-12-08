---
title: "Arithmetic Operators"
type: python-concept
level: 1
topic: 4
tags: [arithmetic-operators]
---

## 1. What is it?

**Arithmetic operators perform mathematical calculations on numbers.**

| Operator | Name | Example | Result |
|---|---|---|---|
| `+` | Addition | `7 + 2` | `9` |
| `-` | Subtraction | `7 - 2` | `5` |
| `*` | Multiplication | `7 * 2` | `14` |
| `/` | Division | `7 / 2` | `3.5` |
| `//` | Floor division | `7 // 2` | `3` |
| `%` | Modulus (remainder) | `7 % 2` | `1` |
| `**` | Exponent (power) | `7 ** 2` | `49` |

---

## 2. Why does it exist?

Calculations are at the heart of programming: totals, averages, percentages, time and money. Arithmetic operators are the simplest way to express them.

---

## 3. When should I use it?

Use them whenever you work with numbers: prices, scores, distances, counters and so on. Some also work on text and lists (`+` joins, `*` repeats).

---

## 4. How does it work?

### Mixed example

```python
a = 17
b = 5

print(a + b)     # 22
print(a - b)     # 12
print(a * b)     # 85
print(a / b)     # 3.4
print(a // b)    # 3
print(a % b)     # 2
print(a ** b)    # 1419857
```

### Operator order

Python follows the usual maths rules: powers first, then multiplication/division, then addition/subtraction. Use brackets to be clear.

```python
print(2 + 3 * 4)       # 14
print((2 + 3) * 4)     # 20
print(2 ** 3 ** 2)     # 512 (right to left)
```

### Result types

- `int` with `int` using `+ - * // % **` gives `int` (a negative power gives float).
- `/` always gives `float`.
- Any `float` involved gives `float`.

---

## 5. Syntax and rules

```text
left_operand OPERATOR right_operand
```

Operators work on numbers (`int`, `float`, `complex`). `+` and `*` also work on sequences like strings and lists.

---

## 6. Parameters and return values

Each operator takes two operands (binary) and returns one result. The `-` operator can also be unary: `-5`.

---

## 7. My practical examples

### Example 1: Bill

```python
price = 250
qty = 3
tax = 0.18

subtotal = price * qty
total = subtotal + subtotal * tax
print(total)
```

Output:

```text
885.0
```

### Example 2: Minutes to hours

```python
minutes = 135
print(minutes // 60, "hours", minutes % 60, "minutes")
```

Output:

```text
2 hours 15 minutes
```

### Example 3: Average

```python
marks = [70, 85, 90]
print(sum(marks) / len(marks))
```

### Example 4: Practice

Write a program that converts 98.6°F to °C using `(f - 32) * 5 / 9`.

---

## 8. Common mistakes

### Mistake 1: Forgetting brackets

`2 + 3 * 4` is not `20`.

### Mistake 2: Using `/` when you need a whole number

Use `//`.

### Mistake 3: Dividing by zero

Raises `ZeroDivisionError`.

---

## 9. Edge cases

### 1. Float precision

`0.1 + 0.2` is not exactly `0.3`.

### 2. Negative floor division

`-7 // 2` is `-4`.

### 3. Huge integers are fine

Python ints have no fixed size.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Operator Precedence | Order of calculation |
| Assignment Operators | `+=`, `-=` and others |
| math module | More mathematical functions |
| divmod() | Quotient and remainder together |
| Operator Overloading | Custom behaviour for these operators |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use all seven arithmetic operators.
- [ ] I can predict result types.
- [ ] I can use brackets to control order.
