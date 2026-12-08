---
title: "update()"
type: python-method
level: 2
topic: 11
tags: [update]
---

## 1. What is it?

**`update(other)` adds the key-value pairs from another dictionary (or iterable of pairs). Existing keys are overwritten.**

```python
d = {"a": 1}
d.update({"a": 10, "b": 2})
print(d)
```

Output:

```text
{'a': 10, 'b': 2}
```

---

## 2. Why does it exist?

`update()` solves a common dictionary task in one call, so you do not need to write a loop or extra checks.

---

## 3. When should I use it?

Use `update()` whenever its job matches what you need. Check the notes on edge cases first.

---

## 4. How does it work?

```python
d.update(c=3)                       # keyword arguments
d.update([("d", 4), ("e", 5)])      # list of pairs
d |= {"f": 6}                       # Python 3.9+
print(d)
```

It changes the dictionary in place and returns `None`.

To keep existing values instead:

```python
extra = {"a": 100, "z": 26}
for k, v in extra.items():
    d.setdefault(k, v)
```

---

## 5. Syntax and rules

```text
dict.update([other], **kwargs)
```

---

## 6. Parameters and return values

| Parameter | Meaning |
|---|---|
| `other` | A dict or iterable of `(key, value)` pairs |
| `**kwargs` | Extra `key=value` pairs (string keys) |

Returns `None`.

---

## 7. My practical examples

### Example 1: Merge settings

```python
base = {"theme": "light", "size": 12}
base.update({"size": 14})
print(base)
```

### Example 2: From pairs

```python
d = {}
d.update(zip("ab", [1, 2]))
print(d)
```

### Example 3: Practice

Merge three dictionaries into one using `update` in a loop.

---

## 8. Common mistakes

### Mistake 1: Expecting a return value.

### Mistake 2: Forgetting that existing keys are overwritten.

### Mistake 3: Shallow merge only.

---

## 9. Edge cases

### 1. Order: existing keys keep position.

### 2. Accepts any mapping.

### 3. `a | b` creates a new dict.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Dictionary Merging | Overview |
| setdefault() | Keep existing |
| Dictionary Unpacking | `{**a, **b}` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `update()` correctly.
- [ ] I know its return value and edge cases.
