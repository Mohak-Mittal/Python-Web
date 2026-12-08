---
title: "__getitem__()"
type: python-method
level: 5
topic: 23
tags: [getitem]
---

## 1. What is it?

**`__getitem__(self, key)` defines indexing and slicing: `obj[key]`.**

```python
class Playlist:
    def __init__(self, songs): self._songs = list(songs)
    def __getitem__(self, i):
        return self._songs[i]
    def __len__(self): return len(self._songs)

p = Playlist(["a", "b", "c", "d"])
print(p[0], p[-1], p[1:3])
```

```text
a d ['b', 'c']
```

---

## 2. Why does it exist?

It makes your class feel like a list, dict or array, and gives you iteration, `in` and `reversed()` for free with sequences.

---

## 3. When should I use it?

Define it for container-like classes: collections, matrices, tables, lazy sequences.

---

## 4. How does it work?

### What `key` can be

| Syntax | `key` received |
|---|---|
| `obj[3]` | `3` |
| `obj[1:4]` | `slice(1, 4, None)` |
| `obj[1:4:2]` | `slice(1, 4, 2)` |
| `obj[1, 2]` | the tuple `(1, 2)` |
| `obj["a"]` | `"a"` |

```python
class Show:
    def __getitem__(self, key): return key
s = Show()
print(s[3], s[1:4], s[::2], s[1, 2])
```

```text
3 slice(1, 4, None) slice(None, None, 2) (1, 2)
```

### Delegating keeps slices working

Passing `key` straight to a list handles ints, negatives and slices at once.

### Bonus: iteration fallback

If `__iter__` is missing, Python calls `__getitem__(0)`, `__getitem__(1)`, ... until `IndexError`:

```python
print(list(p), "c" in p, list(reversed(p)))
```

```text
['a', 'b', 'c', 'd'] True ['d', 'c', 'b', 'a']
```

### Mappings

Raise `KeyError` for missing keys (and `IndexError` for sequences).

---

## 5. Syntax and rules

```python
def __getitem__(self, key):
    ...      # return value, or raise IndexError / KeyError
```

---

## 6. Parameters and return values

- `key`: whatever was written in the brackets (int, slice, tuple, string, ...).
- Returns the item.

---

## 7. My practical examples

### Example 1: Handling slices and ints separately

```python
class Evens:
    def __getitem__(self, key):
        if isinstance(key, slice):
            return [self[i] for i in range(*key.indices(10))]
        if not 0 <= key < 10:
            raise IndexError(key)
        return key * 2

e = Evens()
print(e[3], e[2:5], list(e)[:3])
```

```text
6 [4, 6, 8] [0, 2, 4]
```

### Example 2: Grid with tuple keys

```python
class Grid:
    def __init__(self): self.cells = {}
    def __getitem__(self, pos): return self.cells.get(pos, ".")
    def __setitem__(self, pos, v): self.cells[pos] = v

g = Grid()
g[1, 2] = "X"
print(g[1, 2], g[0, 0])
```

```text
X .
```

### Example 3: Out of range

```python
p[10]
```

```text
IndexError: list index out of range
```

### Example 4: Practice

Create `Matrix` where `m[row, col]` returns an element and `m[row]` returns a whole row.

---

## 8. Common mistakes

### Mistake 1: Forgetting to raise `IndexError`.

A sequence-like `__getitem__` that never raises leads to infinite loops in `for` and `list()`.

### Mistake 2: Not supporting slices.

`obj[1:3]` passes a `slice` object; code like `self.data[key] + 1` fails on it. Delegate or handle it.

### Mistake 3: Handling negatives wrongly.

`obj[-1]` passes `-1`. Delegating to a list handles it; manual maths must convert it.

### Mistake 4: Raising the wrong error type.

Mappings should raise `KeyError`; `dict.get`-like fallback code catches only the expected type.

---

## 9. Edge cases

### 1. Tuple keys come as tuples.

`obj[1, 2]` and `obj[(1, 2)]` are the same call.

### 2. `key.indices(length)` normalises slices.

It returns start, stop, step adjusted to the length.

### 3. `__class_getitem__` is different.

`list[int]` calls `__class_getitem__` on the class, not `__getitem__` on an instance.

### 4. Ellipsis.

`obj[...]` passes `Ellipsis` (used by NumPy).

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| __setitem__() | Assignment |
| __delitem__() | Deletion |
| __len__() | Size |
| __iter__() | Iteration |
| Sequences | Protocol |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can support ints, slices and tuples in `__getitem__`.
- [ ] I can explain the iteration fallback.
