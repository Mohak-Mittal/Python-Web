---
title: "Nested Lists"
type: python-concept
level: 2
topic: 9
tags: [nested-lists]
---

## 1. What is it?

**A nested list is a list that contains other lists. It is used for tables, grids and matrices.**

```python
grid = [[1, 2, 3],
        [4, 5, 6]]
print(grid[1][2])
```

Output:

```text
6
```

---

## 2. Why does it exist?

Real data is often two-dimensional: rows and columns, boards, images.

---

## 3. When should I use it?

Use nested lists for small tables and grids. For heavy numeric work use NumPy.

---

## 4. How does it work?

### Reading

```python
grid = 1, 2, 3], [4, 5, 6
print(grid[0])          # [1, 2, 3]   (a row)
print(grid[0][1])       # 2           (row 0, column 1)
print(len(grid), len(grid[0]))     # 2 3
```

### Loop

```python
for row in grid:
    for value in row:
        print(value, end=" ")
    print()
```

### Create correctly

```python
rows, cols = 2, 3
grid = [[0] * cols for _ in range(rows)]
```

### Transpose

```python
print([list(col) for col in zip(*grid)])
```

### Flatten

```python
flat = [v for row in grid for v in row]
```

### Copy warning

`grid.copy()` copies only the outer list. Use `copy.deepcopy(grid)` for independent rows.

---

## 5. Syntax and rules

```text
matrix = a, b], [c, d
matrix[row][col]
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Sum of all items

```python
print(sum(sum(r) for r in 1, 2], [3, 4))
```

### Example 2: Row totals

```python
print([sum(r) for r in 1, 2], [3, 4])
```

### Example 3: Diagonal

```python
m = 1, 2], [3, 4
print([m[i][i] for i in range(len(m))])
```

### Example 4: Practice

Print a multiplication table using a nested list.

---

## 8. Common mistakes

### Mistake 1: `[[0] * 3] * 3`

Shared rows.

### Mistake 2: Shallow copy of a matrix.

### Mistake 3: Mixing up row and column order.

---

## 9. Edge cases

### 1. Rows may have different lengths (jagged lists).

### 2. Deep nesting becomes hard to read.

### 3. Use NumPy for real matrices.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| List Repetition | Trap with nested lists |
| Deep Copy | Copy nested data |
| Nested List Comprehensions | Build and flatten |
| zip(*matrix) | Transpose |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can create, read and loop over nested lists.
- [ ] I can transpose and flatten.
