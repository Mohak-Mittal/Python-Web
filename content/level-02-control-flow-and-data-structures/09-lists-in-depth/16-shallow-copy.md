---
title: "Shallow Copy"
type: python-concept
level: 2
topic: 9
tags: [shallow-copy]
---

## 1. What is it?

**A shallow copy creates a new list but keeps references to the same item objects.**

```python
a = 1, 2], [3
b = a.copy()
b.append(9)
b[0].append(99)
print(a)
```

Output:

```text
1, 2, 99], [3
```

The outer list is separate, but the inner lists are shared.

---

## 2. Why does it exist?

A plain copy is fast and enough for lists of numbers or strings, but nested mutable items stay shared.

---

## 3. When should I use it?

Use it for flat lists or when sharing inner objects is fine.

---

## 4. How does it work?

### Ways to make a shallow copy

```python
a = [1, 2, 3]
b = a.copy()
c = list(a)
d = a[:]
import copy
e = copy.copy(a)
```

All give a new outer list.

### Flat lists are fully independent

```python
b.append(4)
print(a)               # [1, 2, 3]
```

### Nested items are shared

```python
x = 0], [1
y = x.copy()
y[0][0] = "changed"
print(x)               # 'changed'], [1
print(x[0] is y[0])    # True
```

---

## 5. Syntax and rules

```text
b = a.copy()
b = list(a)
b = a[:]
b = copy.copy(a)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Independent top level

```python
a = [1, 2]
b = a[:]
b.append(3)
print(a, b)
```

### Example 2: Shared inner item

```python
rows = "a"], ["b"
copy1 = rows.copy()
copy1[0].append("z")
print(rows)
```

### Example 3: Replace instead of mutate

```python
copy1[1] = ["new"]
print(rows[1])
```

### Example 4: Practice

Show with `is` that a shallow copy shares the same inner list.

---

## 8. Common mistakes

### Mistake 1: Assuming `copy()` copies inner lists.

### Mistake 2: Mutating inner items and expecting the original to stay.

### Mistake 3: Using `copy` for nested data.

---

## 9. Edge cases

### 1. Replacing a whole item in the copy does not affect the original.

### 2. Sets and dicts have `.copy()` that is shallow too.

### 3. `copy.copy` is the general function.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Deep Copy | Copies nested data |
| List Aliasing | Same object |
| copy module | `copy`, `deepcopy` |
| Nested Lists | Where it matters |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can make shallow copies.
- [ ] I know when to use deep copy.
