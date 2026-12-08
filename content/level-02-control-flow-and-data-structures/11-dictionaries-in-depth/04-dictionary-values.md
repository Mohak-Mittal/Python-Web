---
title: "Dictionary Values"
type: python-concept
level: 2
topic: 11
tags: [dictionary-values]
---

## 1. What is it?

**Dictionary values are the data stored under each key. Values can be any object and can repeat.**

```python
d = {"a": 1, "b": 1, "c": [1, 2]}
print(list(d.values()))
```

Output:

```text
[1, 1, [1, 2]]
```

---

## 2. Why does it exist?

Values carry the real information. Python gives you ways to read, loop over and summarise them.

---

## 3. When should I use it?

Use `values()` when keys do not matter: totals, maximums, membership of a value.

---

## 4. How does it work?

```python
prices = {"pen": 10, "book": 250, "bag": 600}
print(sum(prices.values()))             # 860
print(max(prices.values()))             # 600
print(250 in prices.values())           # True
print(list(prices.values()))
```

### Find the key of the maximum

```python
print(max(prices, key=prices.get))      # bag
```

### Change all values

```python
prices = {k: v * 2 for k, v in prices.items()}
```

### Nested values

```python
d = {"user": {"name": "Asha", "tags": ["a", "b"]}}
print(d["user"]["tags"][0])             # a
```

### `values()` is a live view

```python
v = prices.values()
prices["new"] = 1
print(len(v))                           # includes the new value
```

---

## 5. Syntax and rules

```text
d.values()
d[key] = new_value
```

---

## 6. Parameters and return values

`d.values()` returns a **view** object. It supports `len`, iteration and `in`, but not indexing.

---

## 7. My practical examples

### Example 1: Total

```python
scores = {"A": 80, "B": 90}
print(sum(scores.values()) / len(scores))
```

### Example 2: Unique values

```python
print(set({"a": 1, "b": 1, "c": 2}.values()))
```

### Example 3: Best name

```python
print(max(scores, key=scores.get))
```

### Example 4: Practice

Find all keys that have a given value.

---

## 8. Common mistakes

### Mistake 1: Indexing `values()`

`d.values()[0]` fails. Use `list(d.values())[0]`.

### Mistake 2: Assuming values are unique.

### Mistake 3: Checking `value in d`

That checks keys.

---

## 9. Edge cases

### 1. `in d.values()` is O(n).

### 2. Views update when the dict changes.

### 3. Values may be mutable and shared.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Dictionary Views | keys/values/items |
| Dictionary Keys | Labels |
| Key-Value Pairs | Both together |
| max() / sum() | Summaries |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can read and summarise values.
- [ ] I know views are live.
