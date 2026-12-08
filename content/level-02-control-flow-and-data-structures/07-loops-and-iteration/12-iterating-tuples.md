---
title: "Iterating Tuples"
type: python-concept
level: 2
topic: 7
tags: [iterating-tuples]
---

## 1. What is it?

**Iterating a tuple works exactly like iterating a list: you visit each item in order.**

```python
point = (3, 4, 5)
for value in point:
    print(value)
```

Output:

```text
3
4
5
```

---

## 2. Why does it exist?

Tuples hold fixed groups of data (records, coordinates). You often need to read every field.

---

## 3. When should I use it?

Use it for reading fixed data, loops over lists of tuples, and unpacking pairs.

---

## 4. How does it work?

### Simple loop

```python
colours = ("red", "green", "blue")
for c in colours:
    print(c)
```

### Unpack each tuple in a list

```python
students = [("Asha", 91), ("Ravi", 84)]
for name, mark in students:
    print(name, mark)
```

### With enumerate

```python
for i, c in enumerate(("a", "b"), start=1):
    print(i, c)
```

### Tuples cannot be changed in the loop

```python
t = (1, 2, 3)
new = tuple(x * 2 for x in t)
print(new)
```

Output:

```text
(2, 4, 6)
```

---

## 5. Syntax and rules

```text
for item in my_tuple:
for a, b in list_of_pairs:
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Sum

```python
print(sum((10, 20, 30)))
```

### Example 2: Pairs

```python
points = [(0, 0), (1, 2), (3, 4)]
for x, y in points:
    print(x + y)
```

### Example 3: Dictionary items

```python
for key, value in {"a": 1}.items():
    print(key, value)
```

### Example 4: Practice

Loop over a list of `(name, price)` tuples and print the most expensive.

---

## 8. Common mistakes

### Mistake 1: Trying to change items

Tuples are immutable.

### Mistake 2: Wrong unpack count

`for a, b in [(1, 2, 3)]` raises `ValueError`.

### Mistake 3: Forgetting the comma in one-item tuples

`(5)` is just `5`.

---

## 9. Edge cases

### 1. Nested tuples

Use nested unpacking.

### 2. Tuples with lists inside

Inner lists can change.

### 3. Empty tuple

No pass.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Iterating Lists | Same idea |
| Tuple Unpacking | Splitting items |
| enumerate() | Index and item |
| Nested Unpacking | Complex structures |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can loop over tuples and lists of tuples.
- [ ] I can unpack in the loop header.
