---
title: "__contains__()"
type: python-method
level: 5
topic: 23
tags: [contains]
---

## 1. What is it?

**`__contains__(self, item)` defines the `in` and `not in` operators: `item in obj`.**

```python
class Playlist:
    def __init__(self, songs): self._songs = set(songs)
    def __contains__(self, song):
        return song in self._songs

p = Playlist(["a", "b"])
print("a" in p, "z" in p, "z" not in p)
```

```text
True False True
```

---

## 2. Why does it exist?

It gives a fast, direct way to answer membership questions without iterating, and it makes your object work naturally with `in`.

---

## 3. When should I use it?

Define it when you can check membership faster than looping (using a set, a dict or a range test).

---

## 4. How does it work?

### Fallback order for `x in obj`

1. `obj.__contains__(x)`.
2. Else iterate with `__iter__` and compare each item (`==`, with identity shortcut).
3. Else use the old `__getitem__` protocol.
4. Else `TypeError: argument of type '...' is not iterable`.

```python
class Countdown:
    def __iter__(self): return iter(range(5, 0, -1))
print(3 in Countdown(), 9 in Countdown())
```

```text
True False
```

### Result is converted to bool

`__contains__` may return any value; Python applies `bool()` to it.

### A smart `__contains__`

```python
class Evens:
    def __contains__(self, n): return isinstance(n, int) and n % 2 == 0

print(10 in Evens(), 7 in Evens(), 10 ** 12 in Evens())
```

```text
True False True
```

No list of numbers is ever built.

---

## 5. Syntax and rules

```python
def __contains__(self, item) -> bool:
    return ...
```

---

## 6. Parameters and return values

- `item`: the value on the left of `in`.
- Returns a truthy or falsy value.

---

## 7. My practical examples

### Example 1: Range-like

```python
class Between:
    def __init__(self, lo, hi): self.lo, self.hi = lo, hi
    def __contains__(self, x): return self.lo <= x <= self.hi

print(5 in Between(1, 10), 11 in Between(1, 10))
```

```text
True False
```

### Example 2: Not iterable and no __contains__

```python
3 in object()
```

```text
TypeError: argument of type 'object' is not iterable
```

### Example 3: Dict checks keys

```python
d = {"a": 1}
print("a" in d, 1 in d, 1 in d.values())
```

```text
True False True
```

### Example 4: Practice

Create a `Whitelist` class that matches case-insensitively with `in`.

---

## 8. Common mistakes

### Mistake 1: Slow membership by default.

Without `__contains__`, `in` scans every element (O(n)). Use a set or dict internally.

### Mistake 2: Mismatch with `__eq__`/`__hash__`.

If `__contains__` uses a hash set, the items need consistent `__hash__` and `__eq__`.

### Mistake 3: Raising for foreign types.

`__contains__` should usually return `False` for unrelated types, not raise.

### Mistake 4: Confusing keys and values.

For mapping-like classes `in` means keys by convention.

---

## 9. Edge cases

### 1. Identity shortcut.

Iteration-based `in` checks `x is item or x == item`, which is why `nan in [nan]` can be True.

### 2. Strings.

`"ab" in "abc"` is a substring test, not an element test.

### 3. `range` is O(1) for ints.

`10**12 in range(10**13)` is instant.

### 4. `collections.abc.Container`.

A class with `__contains__` counts as a `Container`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| __iter__() | Fallback |
| __getitem__() | Old fallback |
| __len__() | Size |
| Sets | Fast membership |
| collections.abc | `Container` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can implement fast membership tests.
- [ ] I can describe the fallback order.
