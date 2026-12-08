---
title: "Sequence Unpacking"
type: python-concept
level: 3
topic: 16
tags: [sequence-unpacking]
---

## 1. What is it?

**Sequence unpacking assigns the items of a list, tuple or string to names by position.**

```python
x, y, z = (1, 2, 3)
a, b = [4, 5]
c, d = "hi"
print(x, y, z, a, b, c, d)
```

Output:

```text
1 2 3 4 5 h i
```

---

## 2. Why does it exist?

It gives meaningful names to positions, for example `x, y = point`.

---

## 3. When should I use it?

Use it with fixed-size records, function results and loops over lists of pairs or triples.

---

## 4. How does it work?

### Nested sequences

```python
person = ("Asha", (21, "Delhi"))
name, (age, city) = person
print(name, age, city)
```

### In loops

```python
rows = [("A", 90), ("B", 80)]
for name, score in rows:
    print(name, score)

for i, (name, score) in enumerate(rows, 1):
    print(i, name, score)
```

### With `zip`

```python
for a, b in zip([1, 2], "xy"):
    print(a, b)
```

### With `*`

```python
head, *tail = [1, 2, 3]
```

### Named tuples and dataclasses

```python
from collections import namedtuple
P = namedtuple("P", "x y")
x, y = P(1, 2)
```

### Errors

The counts must match: `ValueError` otherwise.

---

## 5. Syntax and rules

```text
a, b, c = sequence
for a, (b, c) in nested:
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Coordinates

```python
x, y = (3, 4)
print((x ** 2 + y ** 2) ** 0.5)
```

### Example 2: Records

```python
records = [("pen", 10, 3), ("book", 250, 1)]
for item, price, qty in records:
    print(item, price * qty)
```

### Example 3: Swap rows and columns

```python
for a, b in zip([1, 2], [3, 4]):
    print(a + b)
```

### Example 4: Practice

Unpack a list of `(name, (math, science))` records and print the average for each.

---

## 8. Common mistakes

### Mistake 1: Wrong number of names.

### Mistake 2: Mismatched nesting shape.

### Mistake 3: Unpacking a generator twice.

---

## 9. Edge cases

### 1. Strings are sequences.

### 2. Dictionaries unpack to keys.

### 3. Sets unpack in arbitrary order.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Iterable Unpacking | Any iterable |
| Extended Unpacking | With `*` |
| Tuple Unpacking (Level 02) | Same idea |
| enumerate() / zip() | Often used |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can unpack sequences, including nested ones.
- [ ] I can use unpacking in loop headers.
