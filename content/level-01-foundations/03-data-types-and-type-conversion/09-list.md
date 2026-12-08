---
title: "list"
type: python-concept
level: 1
topic: 3
tags: [list]
---

## 1. What is it?

**`list` is an ordered, changeable collection that can hold items of any type.**

```python
fruits = ["apple", "banana", "cherry"]
mixed = [1, "two", 3.0, True]
empty = []
```

Lists are written with square brackets, items are separated by commas, and each item has a position (index) starting from 0.

---

## 2. Why does it exist?

Programs often work with groups of values: scores, names, files. A list keeps them together in order and lets you add, remove and change items.

---

## 3. When should I use it?

Use a list when you:

- Need an ordered collection.
- Will add or remove items.
- Allow duplicates.
- Want to loop over items or sort them.

---

## 4. How does it work?

### Access items

```python
colors = ["red", "green", "blue"]
print(colors[0])       # red
print(colors[-1])      # blue
print(colors[0:2])     # ['red', 'green']
```

### Change a list

```python
colors.append("yellow")        # add to the end
colors.insert(1, "pink")       # add at a position
colors.remove("green")         # remove by value
last = colors.pop()            # remove and return the last
colors[0] = "orange"           # replace an item
print(colors)
```

### Handy operations

| Operation | Example |
|---|---|
| Length | `len(colors)` |
| Check membership | `"red" in colors` |
| Sort in place | `colors.sort()` |
| Sorted copy | `sorted(colors)` |
| Reverse | `colors.reverse()` |
| Join lists | `a + b` |
| Count | `colors.count("red")` |

### Loop through

```python
for color in colors:
    print(color)
```

### List comprehension

```python
squares = [n * n for n in range(1, 6)]
print(squares)
```

Output:

```text
[1, 4, 9, 16, 25]
```

---

## 5. Syntax and rules

```text
list(iterable=())
[item1, item2, ...]
```

Rules:

1. Lists are mutable.
2. Index starts at 0; negative indexes count from the end.
3. A list can contain any objects, including other lists.

---

## 6. Parameters and return values

`list(x)` builds a new list from any iterable, for example `list("abc")` is `["a", "b", "c"]`.

---

## 7. My practical examples

### Example 1: Shopping list

```python
cart = []
cart.append("milk")
cart.append("bread")
cart.extend(["eggs", "rice"])
print(cart, len(cart))
```

Output:

```text
['milk', 'bread', 'eggs', 'rice'] 4
```

### Example 2: Sorting

```python
marks = [72, 45, 90, 61]
print(sorted(marks))
print(sorted(marks, reverse=True))
```

### Example 3: 2D list

```python
grid = 1, 2], [3, 4
print(grid[1][0])
```

Output:

```text
3
```

### Example 4: Practice

Remove duplicates from `[1, 2, 2, 3, 3, 3]` while keeping order.

---

## 8. Common mistakes

### Mistake 1: `b = a` for copying

Use `a.copy()` or `a[:]`.

### Mistake 2: `sort()` returns `None`

`x = a.sort()` makes `x` equal to `None`.

### Mistake 3: Modifying a list while looping

Can skip items. Loop over a copy or build a new list.

### Mistake 4: `[[0] * 3] * 3`

Makes three references to the same inner list.

---

## 9. Edge cases

### 1. `IndexError` for bad positions

`[1][3]` fails.

### 2. Lists are not hashable

They cannot be dict keys.

### 3. `remove()` removes only the first match

And raises `ValueError` if missing.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| tuple | Immutable sequence |
| set | Unordered unique items |
| Lists in Depth | Deeper topic in Level 02 |
| List comprehension | Short way to build lists |
| Mutable Data Types | Lists can change |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can create, change and loop over lists.
- [ ] I can sort and copy lists correctly.
- [ ] I can build lists with comprehensions.
