---
title: "Iterable Unpacking"
type: python-concept
level: 3
topic: 16
tags: [iterable-unpacking]
---

## 1. What is it?

**Iterable unpacking assigns the items of any iterable to several names in one statement.**

```python
a, b, c = [10, 20, 30]
x, y = "hi"
print(a, b, c, x, y)
```

Output:

```text
10 20 30 h i
```

---

## 2. Why does it exist?

It replaces repeated indexing with clear names and enables swapping and multiple returns.

---

## 3. When should I use it?

Use it with function results, loops over pairs, swapping and splitting data.

---

## 4. How does it work?

The number of names must match the number of items (unless you use `*`).

```python
name, age = ("Asha", 21)
for k, v in {"a": 1}.items():
    print(k, v)
a, b = b, a                       # swap
first, second = (x * 2 for x in range(2))   # any iterable
```

### Errors

```python
# a, b = [1, 2, 3]        # ValueError: too many values to unpack
# a, b, c = [1, 2]        # ValueError: not enough values to unpack
```

### Ignore items

```python
_, middle, _ = (1, 2, 3)
```

### Nested

```python
(a, b), c = (1, 2), 3
```

### In function calls

```python
print(*[1, 2, 3])               # spreads items as arguments
```

---

## 5. Syntax and rules

```text
a, b = iterable
(a, b), c = ...
f(*iterable)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Function result

```python
def bounds(nums):
    return min(nums), max(nums)
lo, hi = bounds([4, 1, 9])
print(lo, hi)
```

### Example 2: Loop

```python
for name, score in [("A", 90), ("B", 80)]:
    print(name, score)
```

### Example 3: Swap

```python
x, y = 1, 2
x, y = y, x
print(x, y)
```

### Example 4: Practice

Unpack a date string `"2025-08-05"` into three integers.

---

## 8. Common mistakes

### Mistake 1: Wrong counts.

### Mistake 2: Unpacking `None`.

### Mistake 3: Forgetting dicts unpack to keys.

---

## 9. Edge cases

### 1. Works with any iterable.

### 2. The right side is evaluated first.

### 3. Strings unpack into characters.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Extended Unpacking | With `*` |
| Sequence Unpacking | Lists/tuples |
| Dictionary Unpacking with ** | Mappings |
| Tuple Unpacking (Level 02) | Same feature |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can unpack iterables.
- [ ] I can swap in one line.
