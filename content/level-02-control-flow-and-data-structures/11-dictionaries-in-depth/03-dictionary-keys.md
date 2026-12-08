---
title: "Dictionary Keys"
type: python-concept
level: 2
topic: 11
tags: [dictionary-keys]
---

## 1. What is it?

**Dictionary keys are the labels used to find values. Keys must be unique and hashable.**

```python
d = {"apple": 3, 10: "ten", (1, 2): "pair"}
print(d["apple"], d[10], d[(1, 2)])
```

---

## 2. Why does it exist?

Keys decide how fast and how reliably you can find data.

---

## 3. When should I use it?

Choose simple, stable keys: strings, integers, tuples. Avoid keys that change.

---

## 4. How does it work?

### What can be a key?

| Allowed (hashable) | Not allowed |
|---|---|
| `int`, `float`, `str`, `bool`, `None` | `list` |
| `tuple` of hashable items | `dict` |
| `frozenset`, `bytes` | `set` |

```python
d = {}
d[1] = "a"
d["1"] = "b"          # different key from 1
d[(1, 2)] = "c"
# d1, 2 = "x"     # TypeError: unhashable type: 'list'
```

### Equal values share a key

```python
d = {1: "a", 1.0: "b", True: "c"}
print(d)              # {1: 'c'}
```

### View keys

```python
print(list(d.keys()))
print("x" in d)       # membership uses keys
```

### Keys are unique

Assigning to an existing key replaces its value.

---

## 5. Syntax and rules

```text
d.keys()
key in d
d[key]
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Mixed keys

```python
d = {"a": 1, 2: "two", (3, 4): "pair"}
print(list(d))
```

### Example 2: Loop over keys

```python
for key in {"x": 1, "y": 2}:
    print(key)
```

### Example 3: Key test

```python
print("x" in {"x": 1}, 1 in {"x": 1})
```

### Example 4: Practice

Try to use a list as a key and handle the error.

---

## 8. Common mistakes

### Mistake 1: Using lists or dicts as keys.

### Mistake 2: Assuming `1` and `"1"` are the same key.

### Mistake 3: Changing a key object that is hashed by content.

---

## 9. Edge cases

### 1. `1`, `1.0` and `True` are one key.

### 2. Keys keep insertion order.

### 3. Custom classes are hashable by identity unless `__eq__` is defined.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Hashable Dictionary Keys | Details |
| Dictionary Values | The other side |
| Tuples as Dictionary Keys | Composite keys |
| hash() | Hash value |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can choose valid keys.
- [ ] I know equal numbers collide.
