---
title: "__len__()"
type: python-method
level: 5
topic: 23
tags: [len]
---

## 1. What is it?

**`__len__(self)` defines what `len(obj)` returns: the number of items in your container.**

```python
class Playlist:
    def __init__(self, songs): self.songs = list(songs)
    def __len__(self):
        return len(self.songs)

p = Playlist(["a", "b", "c"])
print(len(p))
```

```text
3
```

---

## 2. Why does it exist?

`len()` is the standard way to ask "how many?". Defining `__len__` also makes the object falsy when empty and helps `list()` pre-allocate.

---

## 3. When should I use it?

Define it for any collection-like class with a countable size.

---

## 4. How does it work?

### Rules

- Must return an `int` that is `>= 0`.
- A negative value raises `ValueError`; a non-int raises `TypeError`.

```python
class Bad:
    def __len__(self): return -1
len(Bad())
```

```text
ValueError: __len__() should return >= 0
```

### Truthiness

If no `__bool__` is defined, an object with `__len__() == 0` is false:

```python
print(bool(Playlist([])), bool(Playlist(["x"])))
```

```text
False True
```

### Big sizes

`len()` is limited to `sys.maxsize`. Larger sizes raise `OverflowError`.

### Sized protocol

A class with `__len__` is an instance of `collections.abc.Sized`:

```python
from collections.abc import Sized
print(isinstance(p, Sized))
```

```text
True
```

---

## 5. Syntax and rules

```python
def __len__(self) -> int:
    return count
```

---

## 6. Parameters and return values

- Only `self`; returns a non-negative integer.

---

## 7. My practical examples

### Example 1: Computed length

```python
class Range2:
    def __init__(self, a, b): self.a, self.b = a, b
    def __len__(self): return max(0, self.b - self.a)
print(len(Range2(3, 10)), len(Range2(5, 2)))
```

```text
7 0
```

### Example 2: Non-int

```python
class Bad2:
    def __len__(self): return 2.5
len(Bad2())
```

```text
TypeError: 'float' object cannot be interpreted as an integer
```

### Example 3: In conditions

```python
q = Playlist([])
print("empty" if not q else "has songs")
```

```text
empty
```

### Example 4: Practice

Create a `Stack` class with `push`, `pop`, `__len__` and use `if stack:` in a loop.

---

## 8. Common mistakes

### Mistake 1: Returning a float.

`return len(x) / 2` raises `TypeError`. Use `//`.

### Mistake 2: Returning a negative number.

`ValueError: __len__() should return >= 0`.

### Mistake 3: Forgetting the falsy side effect.

An empty container is falsy; `if obj:` then means "not empty", not "exists".

### Mistake 4: Expensive `__len__`.

`len` should be fast. If counting is slow, cache the value.

---

## 9. Edge cases

### 1. Iterators have no length.

`len(iter([1]))` raises `TypeError`.

### 2. `__length_hint__`.

Optional; used as an estimate by `list()`.

### 3. Mappings and sets.

`len(dict)` counts keys.

### 4. `len()` of strings counts code points.

`len("e\u0301")` is `2` because of the combining accent.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| __bool__() | Truthiness |
| __getitem__() | Indexing |
| __iter__() | Iteration |
| collections.abc | `Sized` |
| Python Data Model | Sequence protocol |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can implement `__len__` correctly.
- [ ] I can explain its effect on `bool(obj)`.
