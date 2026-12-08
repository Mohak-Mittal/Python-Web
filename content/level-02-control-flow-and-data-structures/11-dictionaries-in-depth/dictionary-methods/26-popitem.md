---
title: "popitem()"
type: python-method
level: 2
topic: 11
tags: [popitem]
---

## 1. What is it?

**`popitem()` removes and returns the last inserted `(key, value)` pair (LIFO order).**

```python
d = {"a": 1, "b": 2}
print(d.popitem())
print(d)
```

Output:

```text
('b', 2)
{'a': 1}
```

---

## 2. Why does it exist?

`popitem()` solves a common dictionary task in one call, so you do not need to write a loop or extra checks.

---

## 3. When should I use it?

Use `popitem()` whenever its job matches what you need. Check the notes on edge cases first.

---

## 4. How does it work?

```python
d = {}
# d.popitem()       # KeyError: 'popitem(): dictionary is empty'
```

Use it as a stack of pairs, or to empty a dictionary one pair at a time:

```python
d = {"x": 1, "y": 2}
while d:
    k, v = d.popitem()
    print(k, v)
```

---

## 5. Syntax and rules

```text
dict.popitem()
```

---

## 6. Parameters and return values

No parameters. Returns a `(key, value)` tuple. Raises `KeyError` if empty.

---

## 7. My practical examples

### Example 1: Last pair

```python
print({"a": 1, "b": 2, "c": 3}.popitem())
```

### Example 2: Drain

```python
d = {"a": 1, "b": 2}
items = []
while d:
    items.append(d.popitem())
print(items)
```

### Example 3: Practice

Use `popitem` to remove the most recently added entry from a cache.

---

## 8. Common mistakes

### Mistake 1: Calling on an empty dict.

### Mistake 2: Expecting the first pair.

### Mistake 3: Expecting a random pair (old Python 3.6-).

---

## 9. Edge cases

### 1. LIFO since Python 3.7.

### 2. Returns a tuple.

### 3. `OrderedDict.popitem(last=False)` takes the first.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| pop() | By key |
| clear() | Remove all |
| Dictionary Insertion Order | Why LIFO |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `popitem()` correctly.
- [ ] I know its return value and edge cases.
