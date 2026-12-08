---
title: "Operator Associativity"
type: python-concept
level: 1
topic: 4
tags: [operator-associativity]
---

## 1. What is it?

**Operator associativity decides the order in which operators of the same precedence are calculated: left to right, or right to left.**

```python
print(10 - 4 - 3)      # (10 - 4) - 3 = 3   (left to right)
print(2 ** 3 ** 2)     # 2 ** (3 ** 2) = 512 (right to left)
```

---

## 2. Why does it exist?

When several operators share a level (like `-` and `-`), you need a rule for which goes first.

---

## 3. When should I use it?

It matters for subtraction, division, power, and chained assignment.

---

## 4. How does it work?

### Left to right (most operators)

```python
print(100 / 10 / 5)       # (100 / 10) / 5 = 2.0
print(10 - 5 + 2)         # (10 - 5) + 2 = 7
print(2 * 3 % 4)          # (2 * 3) % 4 = 2
```

### Right to left

| Operator | Example | Read as |
|---|---|---|
| `**` | `2 ** 3 ** 2` | `2 ** (3 ** 2)` |
| Unary `-`, `+`, `~`, `not` | `- - 5` | `-(-5)` |
| Assignment | `a = b = 5` | `a = (b = 5)` (right first conceptually) |
| Conditional | `a if x else b if y else c` | `a if x else (b if y else c)` |

### Comparison chains are not associative

`a < b < c` means `a < b and b < c`.

### Test

```python
print(2 ** 3 ** 2)        # 512
print((2 ** 3) ** 2)      # 64
print(64 / 8 / 2)         # 4.0
print(64 / (8 / 2))       # 16.0
```

---

## 5. Syntax and rules

No syntax. Use brackets to change grouping.

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Division chain

```python
print(1000 / 10 / 10 / 2)
```

Output:

```text
5.0
```

### Example 2: Chained conditional

```python
score = 72
grade = "A" if score >= 90 else "B" if score >= 70 else "C"
print(grade)
```

Output:

```text
B
```

### Example 3: Chained assignment

```python
a = b = c = 0
print(a, b, c)
```

### Example 4: Practice

Predict then check: `100 - 10 - 10`, `3 ** 2 ** 2`, `2 ** -1 ** 2`.

---

## 8. Common mistakes

### Mistake 1: Treating `**` like other operators

It goes right to left.

### Mistake 2: Misreading `a / b / c`

It is `(a / b) / c`.

### Mistake 3: Assuming comparison chains are grouped

They are a special combined test.

---

## 9. Edge cases

### 1. `2 ** -1 ** 2` is `2 ** (-(1 ** 2))`

Power binds tighter than a unary minus on its right, so the result is `0.5`.

### 2. Left-associative `-`

`a - b - c` is not `a - (b - c)`.

### 3. Matrix multiplication is left-associative

`a @ b @ c` is `(a @ b) @ c`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Operator Precedence | Which level goes first |
| Evaluation Order | Operand order |
| Exponentiation (**) | Right-associative |
| Conditional Expressions | Right-associative |
| Chained Comparisons | Special rule |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can name right-associative operators.
- [ ] I can evaluate chains correctly.
- [ ] I use brackets when unsure.
