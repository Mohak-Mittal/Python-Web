---
title: "Dictionary Creation"
type: python-concept
level: 2
topic: 11
tags: [dictionary-creation]
---

## 1. What is it?

**Dictionary creation means making a dictionary: a collection of key-value pairs written with curly braces.**

```python
student = {"name": "Asha", "age": 21}
print(student["name"])
```

Output:

```text
Asha
```

---

## 2. Why does it exist?

Lists find items by number. Dictionaries find them by a meaningful key, which suits records, settings and lookups.

---

## 3. When should I use it?

Use a dictionary when data has labels (name, price, id) or when you need fast lookup by key.

---

## 4. How does it work?

### Ways to create

```python
a = {"x": 1, "y": 2}                       # literal
b = dict(x=1, y=2)                         # keyword arguments (string keys only)
c = dict([("x", 1), ("y", 2)])             # list of pairs
d = dict(zip(["x", "y"], [1, 2]))          # two lists
e = {k: k * k for k in range(4)}           # comprehension
f = dict.fromkeys(["a", "b"], 0)           # {'a': 0, 'b': 0}
g = {}                                     # empty
```

### Rules

- Keys must be **hashable** (numbers, strings, tuples of those).
- Keys are **unique**; a repeated key keeps the last value.
- Values can be anything.
- Since Python 3.7 the order of insertion is kept.

```python
print({"a": 1, "a": 2})                    # {'a': 2}
```

---

## 5. Syntax and rules

```text
{key: value, ...}
dict(iterable_of_pairs)
dict(**kwargs)
{k: v for k, v in iterable}
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Record

```python
book = {"title": "Python", "pages": 300}
print(book)
```

### Example 2: From two lists

```python
names = ["Asha", "Ravi"]
ages = [21, 25]
print(dict(zip(names, ages)))
```

### Example 3: Counting

```python
print({c: "banana".count(c) for c in set("banana")})
```

### Example 4: Practice

Create a dictionary of five countries and their capitals.

---

## 8. Common mistakes

### Mistake 1: Using a list as a key

`TypeError: unhashable type`.

### Mistake 2: Repeating a key

The last value wins silently.

### Mistake 3: Using `{}` for an empty set

It is an empty dict.

---

## 9. Edge cases

### 1. `True` and `1` are the same key.

### 2. `dict(a=1)` allows only identifier-like string keys.

### 3. Insertion order is kept.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Empty Dictionaries | `{}` |
| Dictionary Keys | Rules for keys |
| Dictionary Comprehensions | Build with loops |
| fromkeys() | Default values |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can create dictionaries in several ways.
- [ ] I know the key rules.
