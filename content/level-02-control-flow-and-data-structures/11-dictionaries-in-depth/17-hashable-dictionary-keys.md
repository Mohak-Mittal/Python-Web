---
title: "Hashable Dictionary Keys"
type: python-concept
level: 2
topic: 11
tags: [hashable-dictionary-keys]
---

## 1. What is it?

**Hashable dictionary keys are keys that have a fixed hash value for their whole life. Only hashable objects can be dictionary keys or set members.**

```python
print(hash("abc") == hash("abc"))
```

Output:

```text
True
```

---

## 2. Why does it exist?

Dictionaries find keys by their hash number, which makes lookup very fast. This only works if the hash never changes.

---

## 3. When should I use it?

Know the rule when choosing keys and when you see `TypeError: unhashable type`.

---

## 4. How does it work?

### The rule

An object is hashable if:

1. It has a `__hash__()` method.
2. Equal objects have equal hashes.
3. The hash never changes during the object's life.

| Hashable | Unhashable |
|---|---|
| `int`, `float`, `bool`, `str`, `bytes` | `list` |
| `tuple` (if all items hashable) | `dict` |
| `frozenset` | `set` |
| `None`, functions, classes | `bytearray` |

```python
print(hash((1, 2)))               # works
# hash((1, [2]))                  # TypeError: unhashable type: 'list'
```

### Custom classes

By default objects are hashable by identity. If you define `__eq__`, define `__hash__` too:

```python
class Point:
    def __init__(self, x, y):
        self.x, self.y = x, y
    def __eq__(self, other):
        return (self.x, self.y) == (other.x, other.y)
    def __hash__(self):
        return hash((self.x, self.y))

print({Point(1, 2): "a"}[Point(1, 2)])
```

### How a dict uses the hash

hash → slot in a table → compare with `==` → found.

---

## 5. Syntax and rules

```text
hash(obj)
__hash__(self)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Test hashability

```python
def hashable(x):
    try:
        hash(x)
        return True
    except TypeError:
        return False

print(hashable("a"), hashable([1]))
```

Output:

```text
True False
```

### Example 2: Convert to hashable

```python
key = tuple([1, 2, 3])
print({key: "ok"})
```

### Example 3: frozenset key

```python
print({frozenset({1, 2}): "set"}[frozenset({2, 1})])
```

### Example 4: Practice

Make a class `Money` that is usable as a dictionary key.

---

## 8. Common mistakes

### Mistake 1: Using lists, dicts or sets as keys.

### Mistake 2: Defining `__eq__` without `__hash__`.

### Mistake 3: Mutating an object after using it as a key.

---

## 9. Edge cases

### 1. String hashes are randomised between runs.

### 2. `hash(-1) == hash(-2)` in CPython (special case).

### 3. Hash collisions are handled by the dict.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Dictionary Keys | Which types work |
| Tuples as Dictionary Keys | Composite keys |
| frozenset | Hashable set |
| __hash__ / __eq__ | Special methods |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can tell hashable from unhashable types.
- [ ] I can write `__hash__` and `__eq__`.
