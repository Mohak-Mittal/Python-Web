---
title: "Expression Evaluation"
type: python-concept
level: 1
topic: 4
tags: [expression-evaluation]
---

## 1. What is it?

**Expression evaluation is the step-by-step process Python uses to turn an expression into a single value.**

```python
result = (2 + 3) * 4 - 6 / 2
print(result)          # 17.0
```

---

## 2. Why does it exist?

Understanding the process helps you predict results, find bugs and write correct complex expressions.

---

## 3. When should I use it?

Use this when an expression gives a result you did not expect, or when you combine function calls, operators and indexing.

---

## 4. How does it work?

### Steps for `(2 + 3) * 4 - 6 / 2`

1. Brackets: `2 + 3` → `5`
2. Multiplication / division (left to right): `5 * 4` → `20`, `6 / 2` → `3.0`
3. Subtraction: `20 - 3.0` → `17.0`

### Evaluate operands, then the operator

For `f(x) + g(y)`, Python calls `f(x)` first, then `g(y)`, then adds.

### The kinds of work involved

| Part | Example |
|---|---|
| Name lookup | `price` → value |
| Attribute | `text.upper` |
| Call | `len(items)` |
| Index / slice | `items[0]` |
| Operator | `a + b` |

### Show the steps

```python
a, b = 4, 3
step1 = a * b          # 12
step2 = step1 + 2      # 14
print(step2)
```

### Inspect with `ast` or `dis`

```python
import dis
dis.dis("2 + 3 * 4")
```

Python may even fold constants: the bytecode shows `14` directly.

---

## 5. Syntax and rules

Rules:

1. Brackets first.
2. Higher precedence before lower.
3. Same level: follow associativity.
4. Short-circuit stops early for `and`, `or`, and conditional expressions.

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Mixed types

```python
print(7 // 2 + 3.0 * 2)
```

Output:

```text
9.0
```

### Example 2: Function in expression

```python
def tax(x):
    print("tax called")
    return x * 0.1

total = 100 + tax(100)
print(total)
```

### Example 3: Evaluate by hand

```python
print(1 + 2 ** 3 * 4 - 5)
```

Hand work: `2 ** 3 = 8`, `8 * 4 = 32`, `1 + 32 = 33`, `33 - 5 = 28`.

### Example 4: Practice

Write an expression for the area of a ring (outer radius `R`, inner radius `r`) and evaluate it by hand.

---

## 8. Common mistakes

### Mistake 1: Ignoring types

Mixed types change results (int vs float).

### Mistake 2: Writing complex one-liners

Split into steps for clarity.

### Mistake 3: Forgetting side effects

Function calls may print or change data.

---

## 9. Edge cases

### 1. Constant folding

Python may calculate constants at compile time.

### 2. Exceptions stop evaluation

The rest is skipped.

### 3. Name lookup happens when evaluated

A name must exist by then.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Operator Precedence | Order by level |
| Operator Associativity | Order inside a level |
| Short-Circuit Evaluation | Early exit |
| Evaluation Order | Operand order |
| dis | View bytecode |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can evaluate expressions by hand.
- [ ] I can split complex expressions.
- [ ] I can inspect them with `dis`.
