---
title: "Adding Dictionary Elements"
type: python-concept
level: 2
topic: 11
tags: [adding-dictionary-elements]
---

## 1. What is it?

**Adding dictionary elements means creating new key-value pairs by assignment, `update()` or `setdefault()`.**

```python
d = {"a": 1}
d["b"] = 2
d.update({"c": 3})
print(d)
```

Output:

```text
{'a': 1, 'b': 2, 'c': 3}
```

---

## 2. Why does it exist?

Dictionaries grow as data arrives.

---

## 3. When should I use it?

Use assignment for one pair, `update` for many pairs, `setdefault` to add only if missing.

---

## 4. How does it work?

```python
d = {}
d["x"] = 1                          # add (or replace)
d.update(y=2, z=3)                  # keyword form
d.update([("w", 4)])                # list of pairs
d |= {"v": 5}                       # Python 3.9+ in-place merge
d.setdefault("u", 6)                # add only if missing
print(d.setdefault("x", 99))        # 1 (existing value kept)
```

### New vs existing keys

Assigning to an existing key **replaces** the value:

```python
d["x"] = 100
```

### Add with a check

```python
if "k" not in d:
    d["k"] = "new"
```

### Build in a loop

```python
squares = {}
for n in range(4):
    squares[n] = n * n
```

---

## 5. Syntax and rules

```text
d[key] = value
d.update(other)
d.setdefault(key, default)
d |= other
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Record

```python
person = {}
person["name"] = "Asha"
person["age"] = 21
print(person)
```

### Example 2: Group words

```python
groups = {}
for w in ["ant", "bee", "ape"]:
    groups.setdefault(w[0], []).append(w)
print(groups)
```

### Example 3: Merge extra

```python
base = {"a": 1}
base.update({"b": 2, "a": 10})
print(base)
```

### Example 4: Practice

Add a `"country"` key only if the dictionary does not already have one.

---

## 8. Common mistakes

### Mistake 1: Accidentally overwriting a key.

### Mistake 2: Adding unhashable keys.

### Mistake 3: Forgetting `setdefault` returns the value.

---

## 9. Edge cases

### 1. New keys go at the end (insertion order).

### 2. `update` replaces existing keys.

### 3. `|=` needs Python 3.9+.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Updating Dictionaries | Changing values |
| setdefault() / update() | Method notes |
| Dictionary Merging | Combine dicts |
| Dictionary Insertion Order | Where new keys go |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can add pairs in all ways.
- [ ] I know when keys are replaced.
