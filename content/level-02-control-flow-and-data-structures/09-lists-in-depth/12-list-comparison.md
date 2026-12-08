---
title: "List Comparison"
type: python-concept
level: 2
topic: 9
tags: [list-comparison]
---

## 1. What is it?

**List comparison checks whether lists are equal or which is "smaller", comparing item by item from the left.**

```python
print([1, 2, 3] == [1, 2, 3])
print([1, 2] < [1, 3])
print([1, 2] < [1, 2, 0])
```

Output:

```text
True
True
True
```

---

## 2. Why does it exist?

Checking results, sorting lists of lists and testing equality all depend on how lists compare.

---

## 3. When should I use it?

Use `==` for equality, `<`, `>` for ordering (lexicographic), and `is` only for identity.

---

## 4. How does it work?

### Equality

Same length and every pair of items equal (in the same order).

```python
print([1, 2] == [2, 1])         # False
print([1, [2, 3]] == [1, [2, 3]])   # True
print([1, 2] == (1, 2))         # False (list vs tuple)
```

### Ordering

Compare the first different pair; if all equal, the shorter list is smaller.

```python
print([1, 5] > [1, 3])          # True
print([2] > [1, 9, 9])          # True
print([] < [0])                 # True
```

Items must be comparable:

```python
# [1, "a"] < [1, 2]             # TypeError
```

### Equal vs identical

```python
a = [1]
b = [1]
print(a == b, a is b)           # True False
```

### Sort lists of lists

```python
print(sorted(2, 1], [1, 5], [1, 2))    # 1, 2], [1, 5], [2, 1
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

### Example 1: Same content

```python
print(["a", "b"] == ["a", "b"])
```

### Example 2: Sort rows by first item

```python
rows = 3, "c"], [1, "a"], [2, "b"
print(sorted(rows))
```

### Example 3: Unordered comparison

```python
a, b = [3, 1, 2], [1, 2, 3]
print(sorted(a) == sorted(b))
```

### Example 4: Practice

Check if two lists contain the same items regardless of order.

---

## 8. Common mistakes

### Mistake 1: Comparing a list with a tuple

Never equal.

### Mistake 2: Using `is` for equality.

### Mistake 3: Comparing incompatible item types for order.

---

## 9. Edge cases

### 1. `nan` in lists

`[nan] == [nan]` can be `False`/`True` depending on identity.

### 2. Order comparison is lexicographic, like words.

### 3. Nested lists compare recursively.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Comparison Operators | General rules |
| Tuple Comparison | Same logic |
| sorted() | Uses comparisons |
| Sets | Order-free comparison |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can compare lists correctly.
- [ ] I can compare ignoring order.
