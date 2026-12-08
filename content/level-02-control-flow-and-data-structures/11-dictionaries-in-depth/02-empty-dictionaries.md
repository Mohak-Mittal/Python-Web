---
title: "Empty Dictionaries"
type: python-concept
level: 2
topic: 11
tags: [empty-dictionaries]
---

## 1. What is it?

**An empty dictionary has no items. You write it as `{}` or `dict()`.**

```python
d = {}
print(len(d), bool(d))
```

Output:

```text
0 False
```

---

## 2. Why does it exist?

Many programs start empty and fill the dictionary as data arrives: counts, caches, groups.

---

## 3. When should I use it?

Create one before a loop that collects key-value data.

---

## 4. How does it work?

```python
counts = {}
for word in ["a", "b", "a"]:
    counts[word] = counts.get(word, 0) + 1
print(counts)                  # {'a': 2, 'b': 1}
```

### `{}` is a dict, not a set

```python
print(type({}), type(set()))   # <class 'dict'> <class 'set'>
```

### Checking emptiness

```python
if not counts:
    print("nothing yet")
```

### Fresh object each time

```python
a, b = {}, {}
print(a is b)                  # False
```

### Safe defaults

```python
def add(key, value, store=None):
    if store is None:
        store = {}
    store[key] = value
    return store
```

---

## 5. Syntax and rules

```text
{}
dict()
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Collect

```python
squares = {}
for n in range(1, 4):
    squares[n] = n * n
print(squares)
```

### Example 2: Group

```python
groups = {}
for w in ["apple", "avocado", "banana"]:
    groups.setdefault(w[0], []).append(w)
print(groups)
```

### Example 3: Reset

```python
d = {"a": 1}
d.clear()
print(d)
```

### Example 4: Practice

Build a dictionary of letter counts for a sentence.

---

## 8. Common mistakes

### Mistake 1: Expecting `{}` to be a set.

### Mistake 2: Using a mutable dict default argument.

### Mistake 3: Reading a missing key from an empty dict

`KeyError`.

---

## 9. Edge cases

### 1. Empty dicts are falsy.

### 2. `dict() == {}`.

### 3. `clear()` empties in place; `d = {}` rebinds.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Dictionary Creation | Other ways |
| Empty Sets | `set()` |
| setdefault() | Group values |
| Falsy Values | Empty dict |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can start with `{}` and fill it.
- [ ] I know `{}` is a dict.
