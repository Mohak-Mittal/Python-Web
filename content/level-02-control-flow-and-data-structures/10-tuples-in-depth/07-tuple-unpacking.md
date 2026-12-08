---
title: "Tuple Unpacking"
type: python-concept
level: 2
topic: 10
tags: [tuple-unpacking]
---

## 1. What is it?

**Tuple unpacking assigns the items of a tuple to separate variables in one statement.**

```python
point = (3, 4)
x, y = point
print(x, y)
```

Output:

```text
3 4
```

---

## 2. Why does it exist?

It gives meaningful names to items instead of using `point[0]` and `point[1]`.

---

## 3. When should I use it?

Use it for function results, loops over pairs and swapping variables.

---

## 4. How does it work?

The number of variables must match the number of items.

```python
name, age, city = ("Asha", 21, "Delhi")
a, b = b, a                               # swap

for key, value in {"a": 1}.items():       # unpack in loops
    print(key, value)

first, *rest = (1, 2, 3)                  # extended (see next note)
```

### Ignore items

```python
_, age, _ = ("Asha", 21, "Delhi")
```

### Wrong count

```python
# a, b = (1, 2, 3)      # ValueError: too many values to unpack
```

### Nested

```python
(a, b), c = (1, 2), 3
```

---

## 5. Syntax and rules

```text
a, b, c = my_tuple
(a, b) = my_tuple
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Function result

```python
def stats(nums):
    return min(nums), max(nums), sum(nums)

low, high, total = stats([4, 1, 9])
print(low, high, total)
```

### Example 2: Loop over pairs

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

Unpack `("2025", "08", "05")` into year, month and day integers.

---

## 8. Common mistakes

### Mistake 1: Mismatched counts

`ValueError`.

### Mistake 2: Unpacking a non-iterable.

### Mistake 3: Forgetting `*` when counts vary.

---

## 9. Edge cases

### 1. Works with any iterable.

### 2. The right side is evaluated first.

### 3. Strings unpack into characters.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Tuple Packing | The reverse |
| Extended Unpacking | Use `*` |
| Iterable Unpacking | General |
| Nested Unpacking | Complex data |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can unpack tuples.
- [ ] I can swap in one line.
