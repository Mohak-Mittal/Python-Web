---
title: "__delitem__()"
type: python-method
level: 5
topic: 23
tags: [delitem]
---

## 1. What is it?

**`__delitem__(self, key)` defines `del obj[key]`.**

```python
class Registry:
    def __init__(self): self._d = {"a": 1, "b": 2}
    def __delitem__(self, key):
        del self._d[key]
    def __repr__(self): return f"Registry({self._d})"

r = Registry()
del r["a"]
print(r)
```

```text
Registry({'b': 2})
```

---

## 2. Why does it exist?

Lets a container remove entries with the standard syntax and run clean-up at the same time (update counts, close resources).

---

## 3. When should I use it?

Define it for mutable containers where removing by key or index makes sense.

---

## 4. How does it work?

### Sequences and slices

```python
class Bag:
    def __init__(self, items): self.items = list(items)
    def __delitem__(self, key): del self.items[key]

b = Bag([10, 20, 30, 40, 50])
del b[0]
del b[1:3]
print(b.items)
```

```text
[20, 50]
```

### Errors

Raise `KeyError` (mappings) or `IndexError` (sequences) for missing keys, like built-ins do.

```python
del {"a": 1}["z"]
```

```text
KeyError: 'z'
```

### Cleaning up

```python
class Cache:
    def __init__(self): self.d, self.log = {}, []
    def __setitem__(self, k, v): self.d[k] = v
    def __delitem__(self, k):
        self.log.append(f"evicted {k}")
        del self.d[k]

c = Cache()
c["x"] = 1
del c["x"]
print(c.log, c.d)
```

```text
['evicted x'] {}
```

---

## 5. Syntax and rules

```python
def __delitem__(self, key) -> None:
    ...
```

---

## 6. Parameters and return values

- `key`: index, slice or key. Return value is ignored.

---

## 7. My practical examples

### Example 1: Delete by slice

```python
nums = [1, 2, 3, 4, 5]
del nums[::2]
print(nums)
```

```text
[2, 4]
```

### Example 2: Delete from a dict

```python
d = {"a": 1, "b": 2}
del d["a"]
print(d)
```

```text
{'b': 2}
```

### Example 3: Tuples cannot

```python
t = (1, 2)
del t[0]
```

```text
TypeError: 'tuple' object doesn't support item deletion
```

### Example 4: Practice

Create a `History` class where `del history[i]` removes the entry and keeps a count of deleted items.

---

## 8. Common mistakes

### Mistake 1: Confusing `del obj[k]` with `del obj`.

The first removes an item; the second only removes the name.

### Mistake 2: Not handling slices.

`del obj[1:3]` passes a `slice`. Delegate to the underlying list.

### Mistake 3: Deleting while iterating.

Removing items during a `for` loop skips elements. Loop over a copy or build a new list.

### Mistake 4: Silent failure.

Swallowing missing keys hides bugs; raise `KeyError` or `IndexError`.

---

## 9. Edge cases

### 1. `pop()` and `remove()` are separate methods.

They do not call `__delitem__` unless you implement them that way.

### 2. `MutableSequence`.

Implementing `__getitem__`, `__setitem__`, `__delitem__`, `__len__` and `insert` gives all list methods for free.

### 3. Index shifting.

After deleting from a list, later indexes shift left.

### 4. `del obj[k]` returns nothing.

Use `pop` if you need the removed value.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| __getitem__() | Read |
| __setitem__() | Write |
| collections.abc | `MutableSequence` |
| delattr() | Delete attributes |
| __len__() | Size changes |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can implement `__delitem__` with proper errors.
- [ ] I can explain the difference from `del obj`.
