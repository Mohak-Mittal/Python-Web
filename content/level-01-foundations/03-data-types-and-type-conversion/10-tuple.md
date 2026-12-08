---
title: "tuple"
type: python-concept
level: 1
topic: 3
tags: [tuple]
---

## 1. What is it?

**`tuple` is an ordered, unchangeable collection.**

```python
point = (3, 4)
colors = ("red", "green", "blue")
single = (5,)        # note the comma
empty = ()
```

It is like a list, but you cannot add, remove or replace items after creation.

---

## 2. Why does it exist?

Tuples protect data from accidental changes, are slightly faster and smaller than lists, and can be used as dictionary keys (if all items are immutable).

---

## 3. When should I use it?

Use tuples for:

- Fixed groups of related values (x, y coordinates, RGB colours).
- Returning several values from a function.
- Dictionary keys.
- Data that should not change.

---

## 4. How does it work?

### Access like a list

```python
t = (10, 20, 30, 40)
print(t[0])        # 10
print(t[-1])       # 40
print(t[1:3])      # (20, 30)
print(len(t))      # 4
```

### Unpacking

```python
x, y = (3, 4)
name, age, city = ("Asha", 22, "Delhi")
print(name, city)
```

### The one-item tuple

```python
print(type((5)))      # <class 'int'>  -> just brackets
print(type((5,)))     # <class 'tuple'>
```

The **comma** makes the tuple, not the brackets.

### Brackets are optional

```python
t = 1, 2, 3
print(t)
```

### Changing a tuple (by making a new one)

```python
t = (1, 2, 3)
t = t + (4,)
print(t)
```

Output:

```text
(1, 2, 3, 4)
```

---

## 5. Syntax and rules

```text
tuple(iterable=())
(a, b, c)
a, b, c
```

Methods: only `count()` and `index()`.

---

## 6. Parameters and return values

`tuple(x)` makes a tuple from any iterable, for example `tuple([1, 2])` is `(1, 2)`.

---

## 7. My practical examples

### Example 1: Return two values

```python
def stats(numbers):
    return min(numbers), max(numbers)

low, high = stats([5, 2, 9])
print(low, high)
```

### Example 2: Tuples as dict keys

```python
distance = {("Delhi", "Agra"): 233}
print(distance[("Delhi", "Agra")])
```

### Example 3: Immutable check

```python
t = (1, 2)
try:
    t[0] = 9
except TypeError as e:
    print("Error:", e)
```

### Example 4: Practice

Store an RGB colour as a tuple and unpack it into `r`, `g`, `b`.

---

## 8. Common mistakes

### Mistake 1: Forgetting the comma in a one-item tuple

`(5)` is just `5`.

### Mistake 2: Trying to change items

`t[0] = 1` raises `TypeError`.

### Mistake 3: Assuming a tuple holding lists is fully fixed

The inner lists can change.

---

## 9. Edge cases

### 1. Tuples are hashable only if their items are

`([1],)` cannot be a dict key.

### 2. `tuple()` creates an empty tuple

And `tuple("abc")` gives `("a", "b", "c")`.

### 3. Named tuples

`collections.namedtuple` adds field names.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| list | Changeable sequence |
| Unpacking | Splitting a tuple into names |
| namedtuple | Tuple with named fields |
| Immutable Data Types | Cannot be changed |
| Tuples in Depth | Deeper topic in Level 02 |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can create and unpack tuples.
- [ ] I know the one-item tuple rule.
- [ ] I can explain when to use tuple versus list.
