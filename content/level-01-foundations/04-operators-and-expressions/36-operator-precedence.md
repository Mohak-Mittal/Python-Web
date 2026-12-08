---
title: "Operator Precedence"
type: python-concept
level: 1
topic: 4
tags: [operator-precedence]
---

## 1. What is it?

**Operator precedence is the rule that decides which operator is calculated first when an expression has several.**

```python
print(2 + 3 * 4)       # 14, not 20
```

Multiplication has higher precedence than addition.

---

## 2. Why does it exist?

Without agreed rules, the same expression could give different answers. Python follows the usual maths rules, plus extra rules for its own operators.

---

## 3. When should I use it?

Think about precedence when you write mixed expressions, especially with `and`/`or`, comparisons and bitwise operators. When in doubt, use brackets.

---

## 4. How does it work?

### From highest to lowest

| Level | Operators |
|---|---|
| 1 | `( )` brackets, `[ ]`, `{ }` |
| 2 | `x[i]`, `x.attr`, `f()` |
| 3 | `await` |
| 4 | `**` |
| 5 | `+x`, `-x`, `~x` |
| 6 | `*`, `/`, `//`, `%`, `@` |
| 7 | `+`, `-` |
| 8 | `<<`, `>>` |
| 9 | `&` |
| 10 | `^` |
| 11 | `\|` |
| 12 | `in`, `not in`, `is`, `is not`, `<`, `<=`, `>`, `>=`, `!=`, `==` |
| 13 | `not x` |
| 14 | `and` |
| 15 | `or` |
| 16 | `if – else` (conditional expression) |
| 17 | `lambda` |
| 18 | `:=` |

### Examples

```python
print(2 + 3 * 4)          # 14
print((2 + 3) * 4)        # 20
print(2 ** 3 ** 2)        # 512
print(-3 ** 2)            # -9
print(not True or True)   # True  -> (not True) or True
print(1 + 2 < 4 and 5 > 3)   # True
```

### Python differs from C here

In C, `x & 1 == 0` groups as `x & (1 == 0)`. In Python, `&` is higher than `==`, so it groups as `(x & 1) == 0`.

```python
x = 6
print(x & 1 == 0)         # True  -> (6 & 1) == 0
print(x & (1 == 0))       # 0     -> 6 & False
```

Adding brackets makes your meaning obvious to every reader.

---

## 5. Syntax and rules

Use brackets `( )` to override or clarify any order.

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Average

```python
a, b, c = 70, 80, 90
print(a + b + c / 3)        # wrong: 180.0
print((a + b + c) / 3)      # 80.0
```

### Example 2: Logic

```python
age, member = 17, True
print(age >= 18 or member and age >= 16)
```

### Example 3: Power chain

```python
print(2 ** 2 ** 3)
print((2 ** 2) ** 3)
```

Output:

```text
256
64
```

### Example 4: Practice

Predict then check: `10 - 2 * 3`, `2 * 3 ** 2`, `not 1 == 2`, `1 < 2 == 2`.

---

## 8. Common mistakes

### Mistake 1: Relying on memory for rare operators

Add brackets.

### Mistake 2: `not` with `==`

`not a == b` is `not (a == b)`.

### Mistake 3: Mixing `&` with comparison

Bitwise has higher precedence than comparisons in Python (unlike C), but still use brackets for clarity.

---

## 9. Edge cases

### 1. Comparison chaining

`a < b < c` is a special rule.

### 2. Right-to-left for `**`

See associativity.

### 3. `lambda` has very low precedence

It captures everything after the colon.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Operator Associativity | Order for same-level operators |
| Evaluation Order | Order of operand evaluation |
| Expression Evaluation | Whole process |
| Brackets | Override precedence |
| Chained Comparisons | Special case |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can predict results of mixed expressions.
- [ ] I know the order of logical operators.
- [ ] I add brackets for clarity.
