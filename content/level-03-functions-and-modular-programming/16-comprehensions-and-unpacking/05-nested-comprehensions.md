---
title: "Nested Comprehensions"
type: python-concept
level: 3
topic: 16
tags: [nested-comprehensions]
---

## 1. What is it?

**A nested comprehension has comprehensions inside comprehensions, or several loops. It is used to build or flatten two-dimensional data.**

```python
grid = [[r * c for c in range(1, 4)] for r in range(1, 4)]
print(grid)
```

Output:

```text
1, 2, 3], [2, 4, 6], [3, 6, 9
```

---

## 2. Why does it exist?

Tables, matrices and nested lists need two levels of loops.

---

## 3. When should I use it?

Use it for building grids, transposing and flattening. For deeper nesting, use loops or helper functions.

---

## 4. How does it work?

### Inner comprehension builds a row

```python
rows, cols = 2, 3
zeros = [[0 for _ in range(cols)] for _ in range(rows)]
```

### Transpose

```python
m = 1, 2, 3], [4, 5, 6
print([[row[i] for row in m] for i in range(3)])
# 1, 4], [2, 5], [3, 6
print([list(col) for col in zip(*m)])        # same, shorter
```

### Flatten (several `for`s, one list)

```python
print([x for row in m for x in row])         # [1, 2, 3, 4, 5, 6]
```

### Process each element of a nested list

```python
print([[x * 2 for x in row] for row in m])
```

### Reading order

For several `for` clauses, read left to right like nested loops. For comprehension-in-comprehension, read from the outside in.

---

## 5. Syntax and rules

```text
[[expr for col in row_source] for row in rows]
[expr for row in rows for item in row]
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Identity matrix

```python
n = 3
print([[1 if i == j else 0 for j in range(n)] for i in range(n)])
```

### Example 2: Flatten

```python
print([v for sub in 1], [2, 3 for v in sub])
```

### Example 3: Row sums

```python
print([sum(row) for row in 1, 2], [3, 4])
```

### Example 4: Practice

Create a multiplication table (1-5) as a list of lists.

---

## 8. Common mistakes

### Mistake 1: Confusing the two shapes.

### Mistake 2: Too many nested levels.

### Mistake 3: `[[0] * 3] * 3` shared rows (not a comprehension issue).

---

## 9. Edge cases

### 1. Inner comprehension runs once per outer item.

### 2. `zip(*m)` transposes.

### 3. `itertools.chain.from_iterable` is an alternative for flattening.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Multiple for Clauses | Flat loops |
| List Comprehensions | Basics |
| Nested Lists (Level 02) | The data |
| zip() | Transposing |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can build, flatten and transpose with comprehensions.
- [ ] I know when to switch to loops.
