---
title: "Dictionary Insertion Order"
type: python-concept
level: 2
topic: 11
tags: [dictionary-insertion-order]
---

## 1. What is it?

**Dictionary insertion order means keys are kept in the order they were first added. This is guaranteed in Python 3.7 and newer.**

```python
d = {}
d["b"] = 1
d["a"] = 2
d["c"] = 3
print(list(d))
```

Output:

```text
['b', 'a', 'c']
```

---

## 2. Why does it exist?

Predictable order makes output stable and allows dictionaries to be used for ordered data such as configuration and JSON.

---

## 3. When should I use it?

Rely on it for printing, JSON output and processing in the order data arrived. Do not use it as a sorted dictionary.

---

## 4. How does it work?

### Rules

- New keys go to the end.
- Updating an existing key keeps its position.
- Deleting and re-adding moves the key to the end.

```python
d = {"x": 1, "y": 2}
d["x"] = 10
print(list(d))           # ['x', 'y']
del d["x"]
d["x"] = 1
print(list(d))           # ['y', 'x']
```

### Equality ignores order

```python
print({"a": 1, "b": 2} == {"b": 2, "a": 1})     # True
```

`collections.OrderedDict` compares order too.

### Sorted order is your job

```python
d = {"b": 2, "a": 1}
print(dict(sorted(d.items())))      # {'a': 1, 'b': 2}
```

### Move to end

```python
d["a"] = d.pop("a")
```

### Last item

```python
print(next(reversed(d)))
```

---

## 5. Syntax and rules

```text
list(d)
dict(sorted(d.items()))
d.popitem()      # last inserted pair
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Keep first-seen order

```python
seen = {}
for ch in "banana":
    seen[ch] = True
print("".join(seen))
```

Output:

```text
ban
```

### Example 2: Unique items in order

```python
print(list(dict.fromkeys([3, 1, 3, 2, 1])))
```

Output:

```text
[3, 1, 2]
```

### Example 3: Least recently used idea

```python
cache = {"a": 1, "b": 2}
cache["a"] = cache.pop("a")
print(list(cache))
```

### Example 4: Practice

Remove duplicates from a list while keeping order using `dict.fromkeys`.

---

## 8. Common mistakes

### Mistake 1: Assuming sorted order.

### Mistake 2: Relying on order in Python older than 3.7.

### Mistake 3: Expecting equality to compare order.

---

## 9. Edge cases

### 1. `OrderedDict` has extra order features.

### 2. Python 3.6 kept order as an implementation detail.

### 3. Sets still do not keep order.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| OrderedDict | Order-aware equality |
| fromkeys() | Remove duplicates in order |
| sorted() | Sort keys |
| Dictionary Equality | Order ignored |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can rely on insertion order.
- [ ] I can de-duplicate in order.
