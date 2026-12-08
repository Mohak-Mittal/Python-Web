---
title: "dict"
type: python-concept
level: 1
topic: 3
tags: [dict]
---

## 1. What is it?

**`dict` (dictionary) is a collection of key-value pairs. You look up a value using its key.**

```python
student = {"name": "Asha", "age": 21, "city": "Delhi"}
print(student["name"])
```

Output:

```text
Asha
```

Think of a real dictionary: you look up a word (key) to get its meaning (value).

---

## 2. Why does it exist?

Lists find things by position (number). Dictionaries find things by **name**, which is far more natural for data like profiles, settings and records. Lookup is also very fast.

---

## 3. When should I use it?

Use a dict when you:

- Need to store labelled data.
- Look values up by a key.
- Count things (word counts).
- Group related information.

---

## 4. How does it work?

### Create and read

```python
person = {"name": "Ravi", "age": 30}
print(person["name"])
print(person.get("email"))             # None, no error
print(person.get("email", "unknown"))  # default value
```

### Add, change, remove

```python
person["city"] = "Pune"      # add
person["age"] = 31           # change
del person["city"]           # remove
removed = person.pop("age")  # remove and return
print(person)
```

### Loop

```python
scores = {"Asha": 90, "Ravi": 80}

for name in scores:                    # keys
    print(name)
for name, mark in scores.items():      # keys and values
    print(name, mark)
```

### Useful tools

| Tool | Meaning |
|---|---|
| `d.keys()` | All keys |
| `d.values()` | All values |
| `d.items()` | Key-value pairs |
| `key in d` | Key exists? |
| `d.update(other)` | Merge another dict |
| `len(d)` | Number of pairs |

### Rules for keys

Keys must be **hashable**: numbers, strings, tuples of those. Lists and dicts cannot be keys.

### Order

Since Python 3.7, dictionaries remember the order in which keys were added.

---

## 5. Syntax and rules

```text
dict(**kwargs)
dict(iterable_of_pairs)
{key1: value1, key2: value2}
```

Rules:

1. Keys are unique. A repeated key keeps the last value.
2. Looking up a missing key with `d[key]` raises `KeyError`.
3. Dictionaries are mutable.

---

## 6. Parameters and return values

`d.get(key, default=None)` returns the value or the default.
`d.pop(key[, default])` removes and returns the value.

---

## 7. My practical examples

### Example 1: Count letters

```python
text = "banana"
counts = {}
for ch in text:
    counts[ch] = counts.get(ch, 0) + 1
print(counts)
```

Output:

```text
{'b': 1, 'a': 3, 'n': 2}
```

### Example 2: Dictionary comprehension

```python
squares = {n: n * n for n in range(1, 5)}
print(squares)
```

Output:

```text
{1: 1, 2: 4, 3: 9, 4: 16}
```

### Example 3: Merge dictionaries

```python
a = {"x": 1}
b = {"y": 2}
print({**a, **b})
```

### Example 4: Practice

Build a dictionary of five countries and capitals, and ask the user to guess a capital.

---

## 8. Common mistakes

### Mistake 1: Using `d[key]` for maybe-missing keys

It raises `KeyError`. Use `.get()` or `in`.

### Mistake 2: Using a list as a key

Lists are unhashable.

### Mistake 3: Changing a dict while looping over it

Raises `RuntimeError`. Loop over `list(d)`.

---

## 9. Edge cases

### 1. `{}` is an empty dict, not an empty set

Use `set()` for an empty set.

### 2. `True` and `1` are the same key

Because `True == 1` and they hash the same.

### 3. Shallow copy

`d.copy()` does not copy nested objects.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Hashable | Needed for keys |
| set | Like keys only |
| Dictionaries in Depth | Deeper topic in Level 02 |
| JSON | Text format that looks like dicts |
| defaultdict / Counter | Handy dict variants |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can create, read, change and delete dict items.
- [ ] I can loop with `.items()`.
- [ ] I can use `.get()` safely.
