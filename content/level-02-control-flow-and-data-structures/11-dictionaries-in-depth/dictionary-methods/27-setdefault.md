---
title: "setdefault()"
type: python-method
level: 2
topic: 11
tags: [setdefault]
---

## 1. What is it?

**`setdefault(key, default=None)` returns the value for a key. If the key is missing, it inserts the key with the default and returns the default.**

```python
d = {"a": 1}
print(d.setdefault("a", 99))
print(d.setdefault("b", 2))
print(d)
```

Output:

```text
1
2
{'a': 1, 'b': 2}
```

---

## 2. Why does it exist?

`setdefault()` solves a common dictionary task in one call, so you do not need to write a loop or extra checks.

---

## 3. When should I use it?

Use `setdefault()` whenever its job matches what you need. Check the notes on edge cases first.

---

## 4. How does it work?

### Grouping

```python
groups = {}
for w in ["ant", "bee", "ape"]:
    groups.setdefault(w[0], []).append(w)
print(groups)       # {'a': ['ant', 'ape'], 'b': ['bee']}
```

One call reads **or** creates, so you do not need `if key not in d`.

Alternative: `collections.defaultdict(list)`.

---

## 5. Syntax and rules

```text
dict.setdefault(key[, default])
```

---

## 6. Parameters and return values

| Parameter | Meaning |
|---|---|
| `key` | Key to read or create |
| `default` | Value inserted if missing (default `None`) |

Returns the existing or the inserted value.

---

## 7. My practical examples

### Example 1: Initialise

```python
config = {}
config.setdefault("retries", 3)
print(config)
```

### Example 2: Nested

```python
tree = {}
tree.setdefault("a", {}).setdefault("b", []).append(1)
print(tree)
```

### Example 3: Practice

Group numbers by their remainder when divided by 3.

---

## 8. Common mistakes

### Mistake 1: Expecting it to overwrite an existing key.

### Mistake 2: Creating a new default object each call (slight cost).

### Mistake 3: Forgetting it returns the value.

---

## 9. Edge cases

### 1. Default is always evaluated.

### 2. `defaultdict` avoids that.

### 3. Modifies the dictionary.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| get() | Reads without inserting |
| defaultdict | Auto-defaults |
| Adding Dictionary Elements | Overview |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `setdefault()` correctly.
- [ ] I know its return value and edge cases.
