---
title: "Multiple for Clauses"
type: python-concept
level: 3
topic: 16
tags: [multiple-for-clauses]
---

## 1. What is it?

**Multiple `for` clauses in one comprehension loop over several iterables, like nested loops.**

```python
pairs = [(x, y) for x in range(2) for y in range(3)]
print(pairs)
```

Output:

```text
[(0, 0), (0, 1), (0, 2), (1, 0), (1, 1), (1, 2)]
```

---

## 2. Why does it exist?

Combinations, grids and flattening need two or more loops in a single expression.

---

## 3. When should I use it?

Use it for pairs, coordinates and flattening. For three or more loops, prefer `itertools.product` or normal loops.

---

## 4. How does it work?

### Order is the same as nested loops

```python
# comprehension
[(x, y) for x in A for y in B]

# equivalent loops
result = []
for x in A:
    for y in B:
        result.append((x, y))
```

### Later loops can use earlier variables

```python
print([(i, j) for i in range(4) for j in range(i)])
# [(1, 0), (2, 0), (2, 1), (3, 0), (3, 1), (3, 2)]
```

### With conditions

```python
print([(a, b) for a in range(1, 4) for b in range(1, 4) if a < b])
```

### Flatten

```python
nested = 1, 2], [3], [4, 5
print([v for row in nested for v in row])
```

### `itertools.product`

```python
from itertools import product
print(list(product("ab", [1, 2])))
```

---

## 5. Syntax and rules

```text
[expr for a in A for b in B if cond]
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: All coordinates

```python
print([(r, c) for r in range(2) for c in range(2)])
```

### Example 2: Words from letters

```python
print(["".join(p) for p in __import__("itertools").product("ab", repeat=2)])
```

### Example 3: Pythagorean triples

```python
print([(a, b, c) for a in range(1, 20) for b in range(a, 20)
       for c in range(b, 20) if a * a + b * b == c * c])
```

### Example 4: Practice

List all pairs `(x, y)` with `x + y == 10` where both are from 1 to 9.

---

## 8. Common mistakes

### Mistake 1: Wrong order of `for` clauses.

### Mistake 2: Too many levels.

### Mistake 3: Large combinations

They grow quickly.

---

## 9. Edge cases

### 1. Reading order = nested loop order.

### 2. A later `for` can depend on an earlier one.

### 3. `if` can appear after any `for`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Nested Comprehensions | Related shapes |
| itertools.product | Alternative |
| Nested Loops (Level 02) | Same idea |
| List Comprehensions | Basics |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write comprehensions with several `for` clauses.
- [ ] I know the order.
