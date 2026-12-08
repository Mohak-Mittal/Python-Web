---
title: "Extended Unpacking"
type: python-concept
level: 2
topic: 10
tags: [extended-unpacking]
---

## 1. What is it?

**Extended unpacking uses a starred name `*rest` to capture the leftover items of a tuple (or any iterable) as a list.**

```python
first, *rest = (1, 2, 3, 4)
print(first, rest)
```

Output:

```text
1 [2, 3, 4]
```

---

## 2. Why does it exist?

Often you care about the first or last items and want "everything else" in one variable, without knowing the length.

---

## 3. When should I use it?

Use it for head and tail, first and last, or skipping a middle part.

---

## 4. How does it work?

```python
t = (1, 2, 3, 4, 5)
a, *b = t              # a=1, b=[2, 3, 4, 5]
*a, b = t              # a=[1, 2, 3, 4], b=5
a, *b, c = t           # a=1, b=[2, 3, 4], c=5
a, b, *c = (1, 2)      # c=[]
```

Rules:

1. Only **one** starred name.
2. The starred name is always a **list** (never a tuple).
3. It can be empty.

### Ignore the middle

```python
first, *_, last = t
```

### In loops

```python
for label, *values in [("a", 1, 2), ("b", 3)]:
    print(label, values)
```

---

## 5. Syntax and rules

```text
first, *rest = iterable
*init, last = iterable
first, *middle, last = iterable
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Head and tail

```python
head, *tail = ("x", "y", "z")
print(head, tail)
```

### Example 2: Min and max of a sorted list

```python
low, *_, high = sorted([5, 1, 9, 3])
print(low, high)
```

### Example 3: Variable records

```python
name, *scores = ("Asha", 90, 85, 77)
print(name, sum(scores) / len(scores))
```

### Example 4: Practice

Split a tuple into its first two items and the rest.

---

## 8. Common mistakes

### Mistake 1: Two starred names

`SyntaxError`.

### Mistake 2: Expecting a tuple for the starred part.

### Mistake 3: Too few items for the non-starred names

`ValueError`.

---

## 9. Edge cases

### 1. Starred name can be in any position.

### 2. Works with strings and ranges too.

### 3. `*rest` is a list even for tuple input.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Tuple Unpacking | Basics |
| Iterable Unpacking | Same feature |
| *args | Collecting arguments |
| List Unpacking | Same rules |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `*rest` in all positions.
- [ ] I know it makes a list.
