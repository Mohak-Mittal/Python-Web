---
title: "Nested List Comprehensions"
type: python-concept
level: 2
topic: 9
tags: [nested-list-comprehensions]
---

## 1. What is it?

**A nested list comprehension uses more than one `for`, to loop over nested data or create nested lists.**

```python
pairs = [(x, y) for x in range(2) for y in range(2)]
print(pairs)
```

Output:

```text
[(0, 0), (0, 1), (1, 0), (1, 1)]
```

---

## 2. Why does it exist?

Flattening, transposing and building grids are easier with one expression than with several loops.

---

## 3. When should I use it?

Use it for flattening, grids and combining items. If it takes more than two levels, write loops.

---

## 4. How does it work?

### Read the `for` parts left to right, like nested loops

```python
# comprehension
[(x, y) for x in range(2) for y in range(3)]

# same as
result = []
for x in range(2):
    for y in range(3):
        result.append((x, y))
```

### Flatten

```python
matrix = 1, 2], [3, 4], [5
flat = [v for row in matrix for v in row]
print(flat)                     # [1, 2, 3, 4, 5]
```

### Build a 2D list (comprehension inside)

```python
grid = [[r * c for c in range(1, 4)] for r in range(1, 4)]
print(grid)                     # 1, 2, 3], [2, 4, 6], [3, 6, 9
```

### Transpose

```python
m = 1, 2, 3], [4, 5, 6
print([[row[i] for row in m] for i in range(3)])
```

---

## 5. Syntax and rules

```text
[expr for a in A for b in B]          # flat result
[[expr for b in B] for a in A]        # list of lists
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Flatten

```python
print([x for sub in 1], [2, 3 for x in sub])
```

### Example 2: Table

```python
print([[i * j for j in range(1, 4)] for i in range(1, 3)])
```

### Example 3: All pairs with a filter

```python
print([(a, b) for a in range(3) for b in range(3) if a < b])
```

Output:

```text
[(0, 1), (0, 2), (1, 2)]
```

### Example 4: Practice

Create the coordinates of a 3x3 board as a list of `(row, col)` pairs.

---

## 8. Common mistakes

### Mistake 1: Wrong order of `for` clauses

They read like nested loops.

### Mistake 2: Too many levels

Hard to read.

### Mistake 3: Confusing flat and nested results.

---

## 9. Edge cases

### 1. Later `for` can use earlier variables.

### 2. `if` can come after any `for`.

### 3. For flattening, `itertools.chain.from_iterable` is an alternative.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| List Comprehensions | Basics |
| Nested Lists | The data |
| zip(*matrix) | Transpose |
| itertools | Alternatives |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can flatten and build grids with comprehensions.
- [ ] I know when to write loops instead.
