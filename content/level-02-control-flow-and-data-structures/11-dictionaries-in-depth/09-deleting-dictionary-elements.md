---
title: "Deleting Dictionary Elements"
type: python-concept
level: 2
topic: 11
tags: [deleting-dictionary-elements]
---

## 1. What is it?

**Deleting dictionary elements removes key-value pairs using `del`, `pop()`, `popitem()` or `clear()`.**

```python
d = {"a": 1, "b": 2, "c": 3}
del d["a"]
print(d.pop("b"))
print(d)
```

Output:

```text
2
{'c': 3}
```

---

## 2. Why does it exist?

Entries expire, are processed or become invalid and need to be removed.

---

## 3. When should I use it?

Use `del` for a known key, `pop` to remove and read, `popitem` to take the last pair, `clear` to empty.

---

## 4. How does it work?

| Tool | Does | Missing key |
|---|---|---|
| `del d[k]` | removes the pair | `KeyError` |
| `d.pop(k)` | removes and returns the value | `KeyError` |
| `d.pop(k, default)` | same, with default | returns default |
| `d.popitem()` | removes and returns the **last** pair `(k, v)` | `KeyError` if empty |
| `d.clear()` | removes everything | n/a |

```python
d = {"a": 1, "b": 2}
d.pop("z", None)                 # no error
```

### Remove many

```python
d = {"a": 1, "b": 2, "c": 3}
for k in [k for k in d if d[k] > 1]:
    del d[k]
print(d)                         # {'a': 1}
```

or rebuild: `d = {k: v for k, v in d.items() if v <= 1}`.

---

## 5. Syntax and rules

```text
del d[key]
d.pop(key[, default])
d.popitem()
d.clear()
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Safe delete

```python
d = {"x": 1}
d.pop("y", None)
print(d)
```

### Example 2: Take and remove

```python
cart = {"pen": 2}
qty = cart.pop("pen")
print(qty, cart)
```

### Example 3: Last item

```python
print({"a": 1, "b": 2}.popitem())
```

Output:

```text
('b', 2)
```

### Example 4: Practice

Remove all keys whose value is `None` from a dictionary.

---

## 8. Common mistakes

### Mistake 1: Deleting a missing key with `del`

`KeyError`.

### Mistake 2: Deleting while iterating.

### Mistake 3: Using `popitem` on an empty dict.

---

## 9. Edge cases

### 1. `popitem()` is LIFO since Python 3.7.

### 2. `del d` deletes the name, not just items.

### 3. `pop` with a default never raises.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| pop() / popitem() / clear() | Method notes |
| del | Statement |
| Dictionary Comprehensions | Filter to a new dict |
| KeyError | Missing key |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can delete safely.
- [ ] I can remove by condition.
