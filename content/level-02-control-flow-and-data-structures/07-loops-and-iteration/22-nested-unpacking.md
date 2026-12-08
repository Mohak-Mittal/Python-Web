---
title: "Nested Unpacking"
type: python-concept
level: 2
topic: 7
tags: [nested-unpacking]
---

## 1. What is it?

**Nested unpacking takes apart structures that contain other structures, using nested brackets on the left side.**

```python
person = ("Asha", (21, "Delhi"))
name, (age, city) = person
print(name, age, city)
```

Output:

```text
Asha 21 Delhi
```

---

## 2. Why does it exist?

Real data is nested (records inside lists, tuples inside tuples). Nested unpacking reads it in a single step.

---

## 3. When should I use it?

Use it in loops over nested data, when functions return nested tuples, and with `enumerate` over pairs.

---

## 4. How does it work?

The shape of the left side mirrors the shape of the data.

```python
data = [("A", (1, 2)), ("B", (3, 4))]
for label, (x, y) in data:
    print(label, x + y)
```

Output:

```text
A 3
B 7
```

### With enumerate

```python
pairs = [("a", 1), ("b", 2)]
for i, (letter, number) in enumerate(pairs):
    print(i, letter, number)
```

### With star

```python
first, (second, *rest) = (1, (2, 3, 4))
print(first, second, rest)
```

Output:

```text
1 2 [3, 4]
```

### Matrix corners

```python
(a, b), (c, d) = 1, 2], [3, 4
print(a, d)
```

### Swap nested

```python
(x, y), z = (1, 2), 3
```

---

## 5. Syntax and rules

```text
a, (b, c) = (1, (2, 3))
for i, (a, b) in enumerate(pairs):
```

Brackets or square brackets can be used on the left.

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Records

```python
records = [("Asha", ("Maths", 90)), ("Ravi", ("Maths", 85))]
for student, (subject, mark) in records:
    print(student, subject, mark)
```

### Example 2: Coordinates

```python
(x1, y1), (x2, y2) = (0, 0), (3, 4)
print(((x2 - x1) ** 2 + (y2 - y1) ** 2) ** 0.5)
```

Output:

```text
5.0
```

### Example 3: Dictionary of pairs

```python
data = {"a": (1, 2), "b": (3, 4)}
for key, (low, high) in data.items():
    print(key, high - low)
```

### Example 4: Practice

Unpack `[(1, "one"), (2, "two")]` into numbers and words using `zip(*...)` and nested unpacking.

---

## 8. Common mistakes

### Mistake 1: Mismatched shapes

`ValueError` or `TypeError`.

### Mistake 2: Forgetting brackets around the inner part

`a, b, c = (1, (2, 3))` fails.

### Mistake 3: Too deep

Hard to read; use named fields.

---

## 9. Edge cases

### 1. Works with any nested iterable.

### 2. Dictionaries unpack to keys.

### 3. Named tuples and dataclasses are clearer for deep data.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Iterable Unpacking | The basics |
| Tuple Unpacking | Tuple topic |
| enumerate() | Often nested |
| match-case | Another way to take data apart |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can unpack nested tuples and lists.
- [ ] I can use it in `for` headers.
