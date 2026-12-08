---
title: "Tuple Immutability"
type: python-concept
level: 2
topic: 10
tags: [tuple-immutability]
---

## 1. What is it?

**Tuple immutability means you cannot add, remove or replace the items of a tuple after it is created.**

```python
t = (1, 2, 3)
# t[0] = 99        # TypeError
```

---

## 2. Why does it exist?

Immutable data is safe to share, can be used as dictionary keys and set members, and cannot be changed by accident.

---

## 3. When should I use it?

Use a tuple when the data is fixed. Use a list when it must change.

---

## 4. How does it work?

### What you cannot do

```python
t = (1, 2, 3)
# t.append(4)      # AttributeError
# del t[0]         # TypeError
# t[0] = 5         # TypeError
```

### What you can do

```python
t = t + (4,)               # new tuple (1, 2, 3, 4)
t = t[:1] + (9,) + t[2:]   # build a changed copy
lst = list(t)              # convert, change, convert back
lst[0] = 100
t = tuple(lst)
```

### Shallow immutability

The tuple cannot change **which objects it holds**, but those objects may change themselves:

```python
t = ([1], [2])
t[0].append(99)
print(t)                   # ([1, 99], [2])
```

### Benefits

- Hashable (if items are hashable).
- Slightly less memory and faster than lists.
- Signals intent: "this will not change".

---

## 5. Syntax and rules

```text
t[i] = v      # not allowed
t += (x,)     # rebinds t to a new tuple
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Error

```python
t = (1, 2)
try:
    t[0] = 9
except TypeError as e:
    print("Error:", e)
```

### Example 2: New tuple

```python
t = (1, 2)
t2 = t + (3,)
print(t, t2)
```

### Example 3: Mutable inside

```python
t = ("a", [1])
t[1].append(2)
print(t)
```

### Example 4: Practice

Change the second item of `(1, 2, 3)` by creating a new tuple.

---

## 8. Common mistakes

### Mistake 1: Trying to modify items.

### Mistake 2: Believing nested mutable items are protected.

### Mistake 3: Using `+=` and expecting in-place change

It rebinds.

---

## 9. Edge cases

### 1. `t += (x,)` works because it rebinds the name.

### 2. `id(t)` changes after `+=`.

### 3. Hashable only if all items are hashable.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Immutable Data Types | General idea |
| Mutable Data Types | Lists |
| Hashable Dictionary Keys | Why immutability matters |
| Tuple Creation | Making tuples |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can explain tuple immutability.
- [ ] I can work around it safely.
