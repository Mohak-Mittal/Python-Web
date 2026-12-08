---
title: "Mutable Data Types"
type: python-concept
level: 1
topic: 3
tags: [mutable-data-types]
---

## 1. What is it?

**A mutable data type is a type whose value can be changed after it is created, without making a new object.**

The main mutable types are `list`, `dict`, `set` and `bytearray`. Objects of your own classes are also mutable by default.

```python
numbers = [1, 2, 3]
numbers.append(4)
print(numbers)
```

Output:

```text
[1, 2, 3, 4]
```

The same list object was changed in place.

---

## 2. Why does it exist?

Mutable types are efficient when data changes often. Adding an item to a list does not copy the whole list.

---

## 3. When should I use it?

Use mutable types when you:

- Build up data step by step.
- Need to add, remove or change items.
- Keep a changing collection such as a shopping cart.

---

## 4. How does it work?

### Same object, new contents

```python
a = [1, 2]
print(id(a))
a.append(3)
print(id(a))       # same id
```

The `id` stays the same because the object is the same.

### Shared references

```python
x = [1, 2]
y = x              # y points to the same list
y.append(3)
print(x)
```

Output:

```text
[1, 2, 3]
```

### Copying to avoid sharing

```python
x = [1, 2]
y = x.copy()       # or list(x) or x[:]
y.append(3)
print(x, y)
```

Output:

```text
[1, 2] [1, 2, 3]
```

### Deep copy for nested data

```python
import copy

a = 1], [2
b = copy.deepcopy(a)
b[0].append(99)
print(a)
```

Output:

```text
1], [2
```

---

## 5. Syntax and rules

Mutation tools:

- Lists: `append`, `extend`, `insert`, `remove`, `pop`, `sort`, item assignment.
- Dicts: `d[key] = value`, `update`, `pop`, `del`.
- Sets: `add`, `remove`, `discard`, `update`.

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Edit a dictionary

```python
profile = {"name": "Asha"}
profile["age"] = 21
print(profile)
```

### Example 2: Mutable default argument trap

```python
def add_item(item, box=[]):
    box.append(item)
    return box

print(add_item("a"))
print(add_item("b"))
```

Output:

```text
['a']
['a', 'b']
```

The default list is created once and reused. The safe version:

```python
def add_item(item, box=None):
    if box is None:
        box = []
    box.append(item)
    return box
```

### Example 3: Practice

Create two names for one list, change it through one name, and show the change through the other.

---

## 8. Common mistakes

### Mistake 1: Assuming `b = a` copies

It does not. Use `.copy()` or `copy.deepcopy()`.

### Mistake 2: Using a mutable default argument

Use `None` and create the object inside.

### Mistake 3: Changing a list while looping over it

This can skip items. Loop over a copy.

---

## 9. Edge cases

### 1. Mutable objects cannot be dictionary keys or set members

They are unhashable.

### 2. A tuple holding a list is only partly immutable

The list inside can still change.

### 3. `+=` on a list mutates it

`a += [1]` changes the same list.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Immutable Data Types | Cannot be changed |
| list / dict / set | Main mutable types |
| Reference | A name pointing to an object |
| copy / deepcopy | Ways to duplicate objects |
| Hashable | Needed for dictionary keys |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can list the mutable types.
- [ ] I can copy a list safely.
- [ ] I can avoid the mutable default trap.
