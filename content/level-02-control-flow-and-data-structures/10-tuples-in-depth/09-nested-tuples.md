---
title: "Nested Tuples"
type: python-concept
level: 2
topic: 10
tags: [nested-tuples]
---

## 1. What is it?

**A nested tuple is a tuple that contains other tuples.**

```python
rec = ("Asha", (21, "Delhi"), (90, 85))
print(rec[1][1])
```

Output:

```text
Delhi
```

---

## 2. Why does it exist?

Structured fixed data (records, coordinates in pairs, matrix rows) fits naturally into nested tuples.

---

## 3. When should I use it?

Use it for read-only grids, records with sub-records and keys made of several parts.

---

## 4. How does it work?

```python
grid = ((1, 2), (3, 4))
print(grid[0][1])               # 2
for row in grid:
    for v in row:
        print(v, end=" ")
```

### Nested unpacking

```python
name, (age, city), (m1, m2) = rec
```

### Immutability is shallow

```python
t = (1, [2, 3])
t[1].append(4)                  # allowed: the list inside is mutable
print(t)                        # (1, [2, 3, 4])
```

### Hashing

A tuple is hashable only if everything inside is hashable:

```python
d = {((1, 2), (3, 4)): "ok"}
# {(1, [2]): "bad"}            # TypeError: unhashable type: 'list'
```

---

## 5. Syntax and rules

```text
((a, b), (c, d))
t[i][j]
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Distance

```python
(x1, y1), (x2, y2) = (0, 0), (3, 4)
print(((x2 - x1) ** 2 + (y2 - y1) ** 2) ** 0.5)
```

### Example 2: Loop

```python
students = (("A", (90, 80)), ("B", (70, 60)))
for name, (m1, m2) in students:
    print(name, m1 + m2)
```

### Example 3: Key

```python
board = {((0, 0), "X"): True}
print(((0, 0), "X") in board)
```

### Example 4: Practice

Represent a 3x3 board as nested tuples and read the centre cell.

---

## 8. Common mistakes

### Mistake 1: Assuming nested content is immutable

Inner lists can change.

### Mistake 2: Using index chains everywhere

Unpack instead.

### Mistake 3: Forgetting trailing commas in one-item tuples.

---

## 9. Edge cases

### 1. Depth is unlimited.

### 2. Comparison works recursively.

### 3. Use `copy.deepcopy` only matters for mutable inner items.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Tuple Immutability | Shallow rule |
| Nested Unpacking | Take it apart |
| Hashable Dictionary Keys | Tuples as keys |
| Nested Lists | Mutable version |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can read and unpack nested tuples.
- [ ] I know immutability is shallow.
