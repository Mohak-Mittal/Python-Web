---
title: "List Concatenation"
type: python-concept
level: 2
topic: 9
tags: [list-concatenation]
---

## 1. What is it?

**List concatenation joins lists into a new list using `+`.**

```python
print([1, 2] + [3, 4])
```

Output:

```text
[1, 2, 3, 4]
```

---

## 2. Why does it exist?

Combining data from different sources is common.

---

## 3. When should I use it?

Use `+` to make a new combined list. Use `extend` or `+=` to add to an existing list.

---

## 4. How does it work?

```python
a = [1, 2]
b = [3]
c = a + b
print(c, a)              # [1, 2, 3] [1, 2]  (a unchanged)

a += b                   # same as a.extend(b)
print(a)                 # [1, 2, 3]
```

### Only lists with lists

```python
# [1] + (2,)             # TypeError
print([1] + list((2,)))  # [1, 2]
```

### Many lists

```python
parts = 1], [2, 3], [4
flat = []
for p in parts:
    flat += p
print(flat)
```

or use `itertools.chain` / `sum(parts, [])` (slow).

### Unpacking

```python
print([*a, *b, 99])
```

---

## 5. Syntax and rules

```text
list1 + list2
list1 += list2
[*list1, *list2]
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Merge

```python
print([1, 2] + [3] + [4, 5])
```

### Example 2: Prepend

```python
x = [2, 3]
x = [1] + x
print(x)
```

### Example 3: Chain

```python
from itertools import chain
print(list(chain([1], [2], [3])))
```

### Example 4: Practice

Merge three lists and remove duplicates keeping order.

---

## 8. Common mistakes

### Mistake 1: Concatenating a list and a tuple

`TypeError`.

### Mistake 2: Expecting `+` to change the first list.

### Mistake 3: Using `+` in a big loop

Copies each time.

---

## 9. Edge cases

### 1. `+=` mutates; `a = a + b` makes a new list.

### 2. Aliases see `+=` changes.

### 3. `+=` accepts any iterable.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| extend() | In-place add |
| List Repetition | `*` |
| itertools.chain | Lazy joining |
| String Concatenation | Same operator |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can merge lists with `+`, `+=` and unpacking.
- [ ] I know when copies are made.
