---
title: "pop()"
type: python-method
level: 2
topic: 11
tags: [pop]
---

## 1. What is it?

**`pop(key[, default])` removes a key and returns its value.**

```python
d = {"a": 1, "b": 2}
print(d.pop("a"))
print(d)
```

Output:

```text
1
{'b': 2}
```

---

## 2. Why does it exist?

`pop()` solves a common dictionary task in one call, so you do not need to write a loop or extra checks.

---

## 3. When should I use it?

Use `pop()` whenever its job matches what you need. Check the notes on edge cases first.

---

## 4. How does it work?

```python
print(d.pop("z", None))      # None (no error)
# d.pop("z")                 # KeyError
```

### Remove and use

```python
cart = {"pen": 2}
qty = cart.pop("pen", 0)
```

---

## 5. Syntax and rules

```text
dict.pop(key[, default])
```

---

## 6. Parameters and return values

| Parameter | Meaning |
|---|---|
| `key` | Key to remove |
| `default` | Returned if the key is missing |

Raises `KeyError` if missing and no default.

---

## 7. My practical examples

### Example 1: Extract an option

```python
opts = {"debug": True, "x": 1}
debug = opts.pop("debug", False)
print(debug, opts)
```

### Example 2: Safe remove

```python
d = {"a": 1}
d.pop("b", None)
```

### Example 3: Practice

Move one key from a dictionary into another using `pop`.

---

## 8. Common mistakes

### Mistake 1: Missing key without a default.

### Mistake 2: Confusing with `popitem`.

### Mistake 3: Using `del` when you need the value.

---

## 9. Edge cases

### 1. Order of other keys is kept.

### 2. Default can be any object.

### 3. Not for lists (different `pop`).

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| del | Remove without returning |
| popitem() | Remove the last pair |
| Deleting Dictionary Elements | Overview |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `pop()` correctly.
- [ ] I know its return value and edge cases.
