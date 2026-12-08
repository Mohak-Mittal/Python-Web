---
title: "Dictionary Merging"
type: python-concept
level: 2
topic: 11
tags: [dictionary-merging]
---

## 1. What is it?

**Dictionary merging combines two or more dictionaries into one. Later values win when keys repeat.**

```python
a = {"x": 1, "y": 2}
b = {"y": 20, "z": 30}
print(a | b)
```

Output:

```text
{'x': 1, 'y': 20, 'z': 30}
```

---

## 2. Why does it exist?

Settings, defaults and data often come from different places and must be combined.

---

## 3. When should I use it?

Use `|` (3.9+), `{**a, **b}`, `update()` or `ChainMap` depending on whether you want a new dict, in-place change or a layered view.

---

## 4. How does it work?

| Way | New dict? | Python |
|---|---|---|
| `a \| b` | yes | 3.9+ |
| `a \|= b` | no (in place) | 3.9+ |
| `{**a, **b}` | yes | 3.5+ |
| `a.update(b)` | no (in place) | all |
| `ChainMap(b, a)` | no (view) | all |

```python
a = {"x": 1}
b = {"x": 2, "y": 3}

c = {**a, **b}           # {'x': 2, 'y': 3}
a.update(b)              # a is now {'x': 2, 'y': 3}
```

### Deep merge

These are **shallow** merges. Nested dictionaries are replaced, not merged:

```python
a = {"cfg": {"a": 1}}
b = {"cfg": {"b": 2}}
print(a | b)             # {'cfg': {'b': 2}}
```

### Keep the first value instead

```python
print({**b, **a})        # a's values win
```

---

## 5. Syntax and rules

```text
a | b
a |= b
{**a, **b}
a.update(b)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Defaults and user options

```python
defaults = {"theme": "light", "font": 12}
user = {"font": 14}
print(defaults | user)
```

### Example 2: Merge a list of dicts

```python
dicts = [{"a": 1}, {"b": 2}, {"a": 3}]
result = {}
for d in dicts:
    result.update(d)
print(result)
```

### Example 3: ChainMap

```python
from collections import ChainMap
cm = ChainMap({"x": 1}, {"x": 0, "y": 2})
print(cm["x"], cm["y"])
```

### Example 4: Practice

Merge two dictionaries of word counts by adding the counts.

---

## 8. Common mistakes

### Mistake 1: Expecting a deep merge.

### Mistake 2: Using `|` on Python older than 3.9.

### Mistake 3: Forgetting which side wins.

---

## 9. Edge cases

### 1. `a | b` requires both to be dicts.

### 2. Order: keys of `a` first, then new keys of `b`.

### 3. `ChainMap` does not copy data.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Dictionary Unpacking | `**` |
| update() | In-place merge |
| Counter | Merge counts with `+` |
| ChainMap | Layered lookup |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can merge with `|`, `**` and `update`.
- [ ] I know merges are shallow.
