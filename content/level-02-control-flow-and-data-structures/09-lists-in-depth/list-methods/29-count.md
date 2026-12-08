---
title: "count()"
type: python-method
level: 2
topic: 9
tags: [count]
---

## 1. What is it?

**`count()` returns how many times a value appears in the list.**

```python
x = [1, 2, 1, 3, 1]
print(x.count(1))
```

Output:

```text
3
```

---

## 2. Why does it exist?

Counting occurrences answers questions like "how many votes for A?".

---

## 3. When should I use it?

Use it for counting one value. For counts of all values use `collections.Counter`.

---

## 4. How does it work?

```python
votes = ["A", "B", "A", "C", "A"]
print(votes.count("A"))        # 3
print(votes.count("Z"))        # 0
print(1], [1], [2.count([1]))   # 2 (compares with ==)
```

### Counting everything

```python
from collections import Counter
print(Counter(votes))          # Counter({'A': 3, 'B': 1, 'C': 1})
```

Cost: O(n) for each call.

---

## 5. Syntax and rules

```text
list.count(value)
```

---

## 6. Parameters and return values

`value` is the item to count. Returns an `int` (0 if missing).

---

## 7. My practical examples

### Example 1: Duplicates

```python
nums = [1, 2, 2, 3, 2]
print(nums.count(2) > 1)
```

### Example 2: Percentage

```python
answers = ["yes", "no", "yes"]
print(answers.count("yes") / len(answers) * 100)
```

### Example 3: Most common (slow way)

```python
data = [1, 2, 2, 3]
print(max(set(data), key=data.count))
```

### Example 4: Practice

Count how many even numbers are in a list.

---

## 8. Common mistakes

### Mistake 1: Calling it in a loop for all values

Use `Counter`.

### Mistake 2: Expecting partial matches in strings.

### Mistake 3: Counting floats with rounding errors.

---

## 9. Edge cases

### 1. Uses `==`; `1` counts `True` too.

### 2. Never raises an error for missing values.

### 3. Strings have `count` for substrings.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Counter | Counts all items |
| index() | Position |
| len() | Number of items |
| str.count() | Substrings |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can count items with `count`.
- [ ] I know when to use `Counter`.
