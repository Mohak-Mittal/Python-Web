---
title: "Greater Than (>)"
type: python-operator
level: 1
topic: 4
tags: [greater-than]
---

## 1. What is it?

**`>` (greater than) checks whether the left value is bigger than the right value.**

```python
print(7 > 3)     # True
print(3 > 7)     # False
print(5 > 5)     # False (equal is not greater)
```

---

## 2. Why does it exist?

Questions like "is the score above the limit?" or "is this item more expensive?" need a clear true/false answer.

---

## 3. When should I use it?

Use it in conditions, finding maximums, sorting logic, and validation (age limits, thresholds).

---

## 4. How does it work?

### Numbers

```python
print(10 > 9.5)       # True
print(-1 > -5)        # True
```

### Strings (alphabetical by code point)

```python
print("pear" > "apple")    # True
print("B" > "a")           # False (capital letters have lower codes)
```

### Sequences (item by item)

```python
print([2, 1] > [1, 9])     # True
print((1, 2, 3) > (1, 2))  # True (longer wins when the start matches)
```

### Chained

```python
age = 30
print(18 < age < 60)
```

### Not allowed across types

```python
print(5 > "3")         # TypeError
```

---

## 5. Syntax and rules

```text
a > b
```

Uses `a.__gt__(b)`.

---

## 6. Parameters and return values

Returns `bool`.

---

## 7. My practical examples

### Example 1: Find the larger

```python
a, b = 14, 9
print(a if a > b else b)
```

### Example 2: Count high scores

```python
scores = [55, 82, 91, 47, 76]
print(sum(1 for s in scores if s > 75))
```

Output:

```text
3
```

### Example 3: Discount rule

```python
total = 1200
if total > 1000:
    total *= 0.9
print(total)
```

### Example 4: Practice

Read three numbers and print the largest using only `>`.

---

## 8. Common mistakes

### Mistake 1: Using `>` when you mean `>=`

Boundary values are excluded.

### Mistake 2: Comparing text and numbers

Convert first.

### Mistake 3: Case surprises in strings

Use `.lower()` before comparing.

---

## 9. Edge cases

### 1. `nan > x` is always False

For any `x`.

### 2. Complex numbers cannot be ordered

`1j > 2j` raises `TypeError`.

### 3. Sets use `>` for supersets

`{1, 2, 3} > {1, 2}` is `True`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| < Less Than | Opposite |
| >= Greater or Equal | Includes equality |
| Chained Comparisons | Ranges |
| max() | Largest value |
| __gt__ | Special method |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `>` on numbers, strings and lists.
- [ ] I know the boundary difference with `>=`.
- [ ] I can use it in chains.
