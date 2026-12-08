---
title: "Dictionary Merging with Unpacking"
type: python-concept
level: 3
topic: 16
tags: [dictionary-merging-with-unpack]
---

## 1. What is it?

**Dictionary merging with unpacking combines dictionaries into a new one: `{a, b}`. Later keys override earlier ones.**

```python
a = {"x": 1, "y": 2}
b = {"y": 20, "z": 30}
print({**a, **b})
```

Output:

```text
{'x': 1, 'y': 20, 'z': 30}
```

---

## 2. Why does it exist?

Settings, defaults and data often come from several sources and must be combined without changing the originals.

---

## 3. When should I use it?

Use it for defaults plus overrides, copying with changes and combining several dictionaries in one expression.

---

## 4. How does it work?

```python
defaults = {"color": "red", "size": 10}
user = {"size": 12}
settings = {**defaults, **user}               # user overrides
print(settings)                                # {'color': 'red', 'size': 12}

copy_with = {**user, "extra": True}
```

### Python 3.9+ operator

```python
print(defaults | user)           # same result
defaults |= user                 # in place
```

### Many dictionaries

```python
parts = [{"a": 1}, {"b": 2}, {"a": 3}]
merged = {}
for p in parts:
    merged.update(p)
print(merged)                    # {'a': 3, 'b': 2}

print({k: v for d in parts for k, v in d.items()})    # same
```

### Shallow merge

Nested dictionaries are replaced, not merged:

```python
a = {"cfg": {"x": 1}}
b = {"cfg": {"y": 2}}
print({**a, **b})                # {'cfg': {'y': 2}}
```

### Keep the first value instead

```python
print({**b, **a})
```

---

## 5. Syntax and rules

```text
{**a, **b}
a | b          # Python 3.9+
a.update(b)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Defaults

```python
base = {"debug": False, "port": 80}
print({**base, "port": 8080})
```

### Example 2: Three sources

```python
a, b, c = {"x": 1}, {"y": 2}, {"x": 3}
print({**a, **b, **c})
```

### Example 3: Deep merge function

```python
def deep_merge(a, b):
    out = dict(a)
    for k, v in b.items():
        out[k] = deep_merge(out[k], v) if k in out and isinstance(v, dict) and isinstance(out[k], dict) else v
    return out
print(deep_merge({"c": {"x": 1}}, {"c": {"y": 2}}))
```

### Example 4: Practice

Merge a default configuration with a user configuration where nested keys are also merged.

---

## 8. Common mistakes

### Mistake 1: Expecting a deep merge.

### Mistake 2: Forgetting which side wins.

### Mistake 3: Non-string keys are fine in dict displays but not in calls.

---

## 9. Edge cases

### 1. `|` requires Python 3.9+.

### 2. Order of keys: first dict's keys first, then new keys.

### 3. `ChainMap` gives a layered view without copying.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Dictionary Unpacking with ** | Basics |
| Dictionary Merging (Level 02) | Other ways |
| ChainMap | Layered lookup |
| update() | In place |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can merge dictionaries with unpacking.
- [ ] I know the merge is shallow.
