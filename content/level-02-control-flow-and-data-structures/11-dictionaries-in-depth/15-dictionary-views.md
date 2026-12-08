---
title: "Dictionary Views"
type: python-concept
level: 2
topic: 11
tags: [dictionary-views]
---

## 1. What is it?

**Dictionary views are special objects returned by `keys()`, `values()` and `items()`. They show the current contents of the dictionary and update automatically.**

```python
d = {"a": 1}
keys = d.keys()
d["b"] = 2
print(keys)
```

Output:

```text
dict_keys(['a', 'b'])
```

---

## 2. Why does it exist?

Views avoid copying data and always reflect the dictionary's current state.

---

## 3. When should I use it?

Use views for loops, membership tests and set-like operations. Convert with `list()` when you need a snapshot or indexing.

---

## 4. How does it work?

| View | Items | Set-like operations? |
|---|---|---|
| `d.keys()` | keys | yes (`& \| - ^`) |
| `d.items()` | `(key, value)` pairs | yes (if values hashable) |
| `d.values()` | values | no |

```python
a = {"x": 1, "y": 2}
b = {"y": 20, "z": 30}
print(a.keys() & b.keys())            # {'y'} common keys
print(a.keys() - b.keys())            # {'x'}
print(a.keys() | b.keys())            # {'x', 'y', 'z'}
```

### Not lists

```python
v = a.values()
# v[0]                    # TypeError
print(list(v)[0])
print(len(v), 1 in v)
```

### Snapshot vs live

```python
snapshot = list(a.keys())
a["new"] = 0
print(snapshot)           # unchanged
```

### Reversed views (3.8+)

```python
print(list(reversed(a)))  # keys in reverse insertion order
```

---

## 5. Syntax and rules

```text
d.keys()    d.values()    d.items()
list(d.keys())
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Common keys

```python
x = {"a": 1, "b": 2}
y = {"b": 3, "c": 4}
print(sorted(x.keys() & y.keys()))
```

### Example 2: Live update

```python
d = {}
items = d.items()
d["k"] = "v"
print(list(items))
```

### Example 3: Membership

```python
print(("a", 1) in {"a": 1}.items())
```

### Example 4: Practice

Find the keys that are in one dictionary but not the other.

---

## 8. Common mistakes

### Mistake 1: Indexing a view.

### Mistake 2: Expecting a snapshot.

### Mistake 3: Changing the dict size while looping over a view.

---

## 9. Edge cases

### 1. `items()` needs hashable values for set operations.

### 2. Views support `len`, `in`, iteration and `reversed` (3.8+).

### 3. `dict_keys` objects compare like sets.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| keys() / values() / items() | Method notes |
| Dictionary Iteration | Loops |
| Sets | Set operations |
| list() | Snapshot |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I understand live views.
- [ ] I can use set operations on keys.
