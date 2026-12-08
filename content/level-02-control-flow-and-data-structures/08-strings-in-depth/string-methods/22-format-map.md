---
title: "format_map()"
type: python-method
level: 2
topic: 8
tags: [format-map]
---

## 1. What is it?

**`format_map()` fills a template using a mapping (such as a dictionary) directly, without `` unpacking.**

```python
data = {"name": "Asha", "age": 21}
print("{name} is {age}".format_map(data))
```

Output:

```text
Asha is 21
```

---

## 2. Why does it exist?

It avoids copying a dictionary into keyword arguments and allows custom behaviour for missing keys.

---

## 3. When should I use it?

Use it with dictionaries or dict-like classes, especially with `defaultdict` or a class that defines `__missing__`.

---

## 4. How does it work?

```python
print("{a}-{b}".format_map({"a": 1, "b": 2}))
```

### Safe missing keys

```python
class Safe(dict):
    def __missing__(self, key):
        return "{" + key + "}"

print("Hi {name}, id {id}".format_map(Safe(name="Ravi")))
```

Output:

```text
Hi Ravi, id {id}
```

### Compared with `format(**d)`

`format(**d)` copies the dict into keyword arguments and a missing key raises `KeyError`. `format_map(d)` uses the mapping as is, so `__missing__` works.

---

## 5. Syntax and rules

```text
str.format_map(mapping)
```

---

## 6. Parameters and return values

`mapping` is any object with `__getitem__`. Returns a new `str`.

---

## 7. My practical examples

### Example 1: Basic

```python
row = {"item": "Pen", "price": 12.5}
print("{item}: {price:.2f}".format_map(row))
```

### Example 2: defaultdict

```python
from collections import defaultdict
d = defaultdict(lambda: "?", name="Asha")
print("{name} {city}".format_map(d))
```

Output:

```text
Asha ?
```

### Example 3: Template from file

```python
template = "{user} logged in at {time}"
print(template.format_map({"user": "ravi", "time": "10:30"}))
```

### Example 4: Practice

Write a `SafeDict` that leaves unknown placeholders unchanged.

---

## 8. Common mistakes

### Mistake 1: Passing a non-mapping

`TypeError`.

### Mistake 2: Forgetting positional fields are not supported.

### Mistake 3: Assuming it copies the dictionary.

---

## 9. Edge cases

### 1. Only named fields work.

### 2. Missing keys raise `KeyError` unless `__missing__` exists.

### 3. Attributes and indexes in fields still work.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| format() | Normal form |
| defaultdict | Handles missing keys |
| __missing__ | Hook for dict subclasses |
| string.Template | Safer templates |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `format_map` with a dict.
- [ ] I can handle missing keys.
