---
title: "Tuple Slicing"
type: python-concept
level: 2
topic: 10
tags: [tuple-slicing]
---

## 1. What is it?

**Tuple slicing extracts part of a tuple with `[start:stop:step]` and returns a new tuple.**

```python
t = (0, 1, 2, 3, 4, 5)
print(t[1:4])
print(t[::2])
print(t[::-1])
```

Output:

```text
(1, 2, 3)
(0, 2, 4)
(5, 4, 3, 2, 1, 0)
```

---

## 2. Why does it exist?

It lets you take parts of fixed data without writing loops.

---

## 3. When should I use it?

Use it for sub-tuples, reversing, and splitting a tuple into head and tail.

---

## 4. How does it work?

Rules are the same as for lists and strings: `stop` is excluded, bounds are clipped, `step` may be negative.

```python
t = ("a", "b", "c", "d")
print(t[:2], t[2:], t[-2:])
print(t[10:])                # ()
```

### New tuple, not a view

```python
u = t[:]
print(u == t, u is t)        # True True (CPython may reuse the same tuple)
```

### Replace "an item" by building a new tuple

```python
t = t[:1] + ("X",) + t[2:]
print(t)                     # ('a', 'X', 'c', 'd')
```

---

## 5. Syntax and rules

```text
t[start:stop]
t[start:stop:step]
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Date parts

```python
date = (2025, 8, 5)
year, rest = date[0], date[1:]
print(year, rest)
```

### Example 2: Reverse

```python
print((1, 2, 3)[::-1])
```

### Example 3: Every other

```python
print(tuple(range(10))[::3])
```

### Example 4: Practice

Remove the first and last item of a tuple using a slice.

---

## 8. Common mistakes

### Mistake 1: Expecting `stop` to be included.

### Mistake 2: Trying to assign to a slice.

### Mistake 3: Forgetting the comma in one-item results.

---

## 9. Edge cases

### 1. Slices never raise out-of-range errors.

### 2. Slicing returns a tuple even for one item.

### 3. Works for named tuples too (returns plain tuples).

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| List Slicing | Same syntax |
| String Slicing | Same syntax |
| Tuple Indexing | Single items |
| Tuple Concatenation | Build new tuples |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can slice tuples.
- [ ] I can build modified tuples.
