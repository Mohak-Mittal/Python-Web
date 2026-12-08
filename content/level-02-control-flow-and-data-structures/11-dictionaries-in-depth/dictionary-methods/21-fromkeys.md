---
title: "fromkeys()"
type: python-method
level: 2
topic: 11
tags: [fromkeys]
---

## 1. What is it?

**`dict.fromkeys(iterable, value=None)` creates a new dictionary with the given keys, all set to the same value.**

```python
print(dict.fromkeys(["a", "b", "c"], 0))
```

Output:

```text
{'a': 0, 'b': 0, 'c': 0}
```

---

## 2. Why does it exist?

`fromkeys()` solves a common dictionary task in one call, so you do not need to write a loop or extra checks.

---

## 3. When should I use it?

Use `fromkeys()` whenever its job matches what you need. Check the notes on edge cases first.

---

## 4. How does it work?

```python
print(dict.fromkeys("abc"))                 # {'a': None, 'b': None, 'c': None}
print(list(dict.fromkeys([3, 1, 3, 2])))    # [3, 1, 2]  (unique, ordered)
```

### Shared mutable trap

```python
d = dict.fromkeys(["a", "b"], [])
d["a"].append(1)
print(d)            # {'a': [1], 'b': [1]}  (same list!)

d = {k: [] for k in ["a", "b"]}      # correct
```

---

## 5. Syntax and rules

```text
dict.fromkeys(iterable[, value])
```

---

## 6. Parameters and return values

| Parameter | Meaning |
|---|---|
| `iterable` | Source of keys |
| `value` | One value shared by all keys (default `None`) |

Returns a new dict. It is a class method.

---

## 7. My practical examples

### Example 1: Counters

```python
counts = dict.fromkeys("abc", 0)
counts["a"] += 1
print(counts)
```

### Example 2: Unique in order

```python
print(list(dict.fromkeys("banana")))
```

### Example 3: Practice

Create a dictionary of weekdays all set to `False`.

---

## 8. Common mistakes

### Mistake 1: Using a mutable value like `[]`.

### Mistake 2: Calling it on an instance and expecting changes.

### Mistake 3: Forgetting the default is `None`.

---

## 9. Edge cases

### 1. Duplicate keys are merged.

### 2. Keys must be hashable.

### 3. Called on the class: `dict.fromkeys`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Dictionary Comprehensions | Safer for mutable values |
| setdefault() | Per-key defaults |
| Sets | Unique items |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `fromkeys()` correctly.
- [ ] I know its return value and edge cases.
