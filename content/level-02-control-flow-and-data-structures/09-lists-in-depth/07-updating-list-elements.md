---
title: "Updating List Elements"
type: python-concept
level: 2
topic: 9
tags: [updating-list-elements]
---

## 1. What is it?

**Updating list elements means changing items that are already in the list.**

```python
x = [1, 2, 3]
x[0] = 100
print(x)
```

Output:

```text
[100, 2, 3]
```

---

## 2. Why does it exist?

Lists are mutable, so you can fix, update or recalculate items without making a new list.

---

## 3. When should I use it?

Use it to change a value, update every item, or replace a range.

---

## 4. How does it work?

### One item

```python
scores = [50, 60, 70]
scores[1] = 65
scores[-1] += 5
print(scores)               # [50, 65, 75]
```

### Many items

```python
nums = [1, 2, 3, 4]
for i in range(len(nums)):
    nums[i] *= 10
print(nums)                  # [10, 20, 30, 40]
```

A plain `for n in nums: n *= 10` does **not** update the list.

### Replace a slice

```python
x = [0, 1, 2, 3, 4]
x[1:4] = ["a", "b"]
print(x)                     # [0, 'a', 'b', 4]
```

### Build a new list instead

```python
nums = [n * 10 for n in nums]
```

---

## 5. Syntax and rules

```text
x[i] = value
x[i] += value
x[a:b] = iterable
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Fix a typo

```python
names = ["Asha", "Rvi"]
names[1] = "Ravi"
print(names)
```

### Example 2: Increase marks

```python
marks = [40, 55, 70]
for i, m in enumerate(marks):
    marks[i] = m + 5
print(marks)
```

### Example 3: Replace a range

```python
x = [1, 2, 3, 4, 5]
x[:2] = [0]
print(x)
```

### Example 4: Practice

Double every even number in a list in place.

---

## 8. Common mistakes

### Mistake 1: Updating the loop variable only.

### Mistake 2: Index out of range

`x[5] = 1` fails on short lists.

### Mistake 3: Changing a list through an alias by accident.

---

## 9. Edge cases

### 1. Slice assignment can change the list length.

### 2. Other names pointing to the list see the change.

### 3. Strings and tuples cannot be updated this way.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| List Indexing | Reading |
| List Aliasing | Shared lists |
| List Comprehensions | New list instead |
| Mutable Data Types | Why this works |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can update items and ranges.
- [ ] I understand aliasing risks.
