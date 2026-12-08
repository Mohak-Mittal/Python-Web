---
title: "Empty Lists"
type: python-concept
level: 2
topic: 9
tags: [empty-lists]
---

## 1. What is it?

**An empty list is a list with no items. You write it as `[]` or `list()`.**

```python
items = []
print(len(items))        # 0
print(bool(items))       # False
```

---

## 2. Why does it exist?

Many programs start with nothing and add items later: results, selected files, user entries.

---

## 3. When should I use it?

Create an empty list before a loop that collects values, or as a default result.

---

## 4. How does it work?

```python
results = []
for n in range(5):
    if n % 2 == 0:
        results.append(n)
print(results)            # [0, 2, 4]
```

### Check if empty

```python
if not results:
    print("nothing")
if len(results) == 0:       # works, but not needed
    print("nothing")
```

### `[]` vs `list()`

Both create a new empty list. `[]` is a little faster.

### Do not share defaults

```python
def add(item, bucket=None):
    if bucket is None:
        bucket = []
    bucket.append(item)
    return bucket
```

---

## 5. Syntax and rules

```text
[]
list()
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Collect

```python
squares = []
for n in range(1, 4):
    squares.append(n * n)
print(squares)
```

### Example 2: Empty check

```python
cart = []
print("empty" if not cart else "has items")
```

### Example 3: Reset

```python
data = [1, 2]
data.clear()
print(data)
```

### Example 4: Practice

Read numbers until the user enters 0 and store them in a list.

---

## 8. Common mistakes

### Mistake 1: Using a mutable empty list as a default argument.

### Mistake 2: Calling `.append` on `None`

Initialise with `[]`.

### Mistake 3: Writing `x = []` inside the loop

It resets each time.

---

## 9. Edge cases

### 1. Each `[]` is a new object

`[] is []` is `False`.

### 2. `max([])` raises `ValueError`.

### 3. `sum([])` is `0`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| List Creation | Other ways |
| Falsy Values | Empty list is false |
| append() | Add items |
| clear() | Empty an existing list |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can start with `[]` and fill it.
- [ ] I avoid the shared-default trap.
