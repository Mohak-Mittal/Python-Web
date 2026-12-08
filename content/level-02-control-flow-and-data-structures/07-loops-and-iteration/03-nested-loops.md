---
title: "Nested Loops"
type: python-concept
level: 2
topic: 7
tags: [nested-loops]
---

## 1. What is it?

**A nested loop is a loop inside another loop. The inner loop runs completely for every pass of the outer loop.**

```python
for row in range(1, 4):
    for col in range(1, 4):
        print(row * col, end=" ")
    print()
```

Output:

```text
1 2 3 
2 4 6 
3 6 9 
```

---

## 2. Why does it exist?

Two-dimensional data (tables, grids, pairs) needs two levels of repetition.

---

## 3. When should I use it?

Use nested loops for multiplication tables, matrices, comparing every pair, and drawing patterns.

---

## 4. How does it work?

If the outer loop runs 3 times and the inner runs 4 times, the inner body runs 3 × 4 = 12 times.

```python
for i in range(2):
    for j in range(3):
        print(f"i={i}, j={j}")
```

Output:

```text
i=0, j=0
i=0, j=1
i=0, j=2
i=1, j=0
i=1, j=1
i=1, j=2
```

### Cost

Time grows quickly: two nested loops over `n` items do about `n²` steps.

### `break` only leaves the inner loop

```python
for i in range(3):
    for j in range(3):
        if j == 1:
            break
        print(i, j)
```

Output:

```text
0 0
1 0
2 0
```

---

## 5. Syntax and rules

```text
for a in outer:
    for b in inner:
        statements
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Triangle

```python
for i in range(1, 5):
    print("*" * i)
```

### Example 2: All pairs

```python
colors = ["red", "blue"]
sizes = ["S", "M"]
for c in colors:
    for s in sizes:
        print(c, s)
```

### Example 3: 2D list

```python
grid = 1, 2], [3, 4
for row in grid:
    for value in row:
        print(value, end=" ")
```

### Example 4: Practice

Print all prime numbers up to 30 using nested loops.

---

## 8. Common mistakes

### Mistake 1: Reusing the same variable name

The inner loop overwrites the outer one.

### Mistake 2: Expecting `break` to leave both loops

It leaves only the inner loop.

### Mistake 3: Very large ranges

Nested loops can be slow.

---

## 9. Edge cases

### 1. Use `itertools.product` for flat pairs

`product(a, b)`.

### 2. Exit both loops

Use a function with `return`, or a flag.

### 3. Inner range may depend on the outer variable.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| for Loop | The building block |
| break | Leaves one loop |
| Nested Lists | Data for nested loops |
| itertools.product | Flat alternative |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write patterns with nested loops.
- [ ] I know how `break` behaves inside them.
