---
title: "Tuple Comparison"
type: python-concept
level: 2
topic: 10
tags: [tuple-comparison]
---

## 1. What is it?

**Tuple comparison checks equality or order between tuples, item by item from the left (lexicographic order).**

```python
print((1, 2) == (1, 2))
print((1, 5) < (2, 0))
print((1, 2) < (1, 2, 0))
```

Output:

```text
True
True
True
```

---

## 2. Why does it exist?

Sorting records by several fields and checking equality of fixed data both rely on tuple comparison.

---

## 3. When should I use it?

Use it to sort by multiple keys, compare versions and coordinates.

---

## 4. How does it work?

Rules:

1. Compare the first pair of items. If they differ, that decides the result.
2. If equal, compare the next pair.
3. If all compared items are equal, the shorter tuple is smaller.

```python
print((1, 2, 3) < (1, 2, 4))     # True
print((2,) > (1, 9, 9))          # True
print(() < (0,))                 # True
print((1, 2) == [1, 2])          # False (tuple vs list)
```

### Multi-key sorting

```python
people = [("Asha", 21), ("Ravi", 19), ("Asha", 18)]
print(sorted(people))                          # by name, then age
print(sorted(people, key=lambda p: (p[1], p[0])))   # by age, then name
```

### Version numbers

```python
print((3, 10) > (3, 9))          # True
```

---

## 5. Syntax and rules

```text
a == b    a != b    a < b    a <= b    a > b    a >= b
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Version check

```python
import sys
print(sys.version_info >= (3, 8))
```

### Example 2: Sort by score then name

```python
data = [("B", 90), ("A", 90), ("C", 80)]
print(sorted(data, key=lambda r: (-r[1], r[0])))
```

### Example 3: Equality

```python
print((1, "a") == (1, "a"))
```

### Example 4: Practice

Find the oldest person (and earliest name alphabetically on ties) from a list of `(name, age)` tuples.

---

## 8. Common mistakes

### Mistake 1: Comparing tuples with lists.

### Mistake 2: Comparing incompatible item types for order.

### Mistake 3: Forgetting the shorter-is-smaller rule.

---

## 9. Edge cases

### 1. Comparison is recursive for nested tuples.

### 2. `sys.version_info` compares with tuples.

### 3. Items must support the comparison.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| List Comparison | Same logic |
| sorted() | Uses comparisons |
| Version checks | `sys.version_info` |
| Comparison Operators | General |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can compare and sort with tuples.
- [ ] I can build multi-key sorts.
