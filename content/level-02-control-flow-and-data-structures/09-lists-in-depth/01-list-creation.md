---
title: "List Creation"
type: python-concept
level: 2
topic: 9
tags: [list-creation]
---

## 1. What is it?

**List creation means making a list: an ordered, changeable collection written with square brackets.**

```python
fruits = ["apple", "banana", "cherry"]
numbers = list(range(1, 4))
mixed = [1, "two", 3.0, True]
```

---

## 2. Why does it exist?

Programs hold groups of values: scores, names, files. A list keeps them together in order.

---

## 3. When should I use it?

Create a list whenever you need an ordered group that can grow, shrink or change.

---

## 4. How does it work?

### Ways to create

```python
a = [1, 2, 3]                    # literal
b = list("abc")                  # from any iterable -> ['a', 'b', 'c']
c = list(range(3))               # [0, 1, 2]
d = [0] * 4                      # [0, 0, 0, 0]
e = [x * x for x in range(4)]    # comprehension -> [0, 1, 4, 9]
f = "a b c".split()              # ['a', 'b', 'c']
g = list((1, 2))                 # from a tuple
```

### Features

- Items can be of any type, even other lists.
- Duplicates are allowed.
- Order is kept.
- Lists are mutable.

### Check

```python
print(type(a), len(a))
```

---

## 5. Syntax and rules

```text
[item1, item2, ...]
list(iterable)
[expression for x in iterable]
```

---

## 6. Parameters and return values

`list(iterable)` makes a new list containing the items of the iterable. `list()` makes an empty list.

---

## 7. My practical examples

### Example 1: Basic

```python
colours = ["red", "green"]
print(colours, len(colours))
```

### Example 2: From a string

```python
print(list("hello"))
```

### Example 3: Numbers

```python
print(list(range(5, 10)))
```

Output:

```text
[5, 6, 7, 8, 9]
```

### Example 4: Practice

Create a list of your five favourite foods and print its length.

---

## 8. Common mistakes

### Mistake 1: `[[0] * 3] * 3`

Shares one inner list.

### Mistake 2: Forgetting commas

`[1 2]` is a syntax error.

### Mistake 3: Using `list(5)`

`TypeError`; use `[5]`.

---

## 9. Edge cases

### 1. Trailing comma is allowed.

### 2. A list can contain itself (rare).

### 3. `list("abc")` splits into characters.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Empty Lists | `[]` |
| List Comprehensions | Build lists |
| Tuple / Set | Other collections |
| range() | Source of numbers |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can create lists in several ways.
- [ ] I know lists are ordered and mutable.
