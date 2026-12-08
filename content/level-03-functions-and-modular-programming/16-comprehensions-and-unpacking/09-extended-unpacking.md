---
title: "Extended Unpacking"
type: python-concept
level: 3
topic: 16
tags: [extended-unpacking]
---

## 1. What is it?

**Extended unpacking uses a starred name to capture the leftover items as a list: `first, *rest = items`.**

```python
first, *rest = [1, 2, 3, 4]
print(first, rest)
```

Output:

```text
1 [2, 3, 4]
```

---

## 2. Why does it exist?

You often care about the first or last items and want "the rest" in one variable.

---

## 3. When should I use it?

Use it for head/tail, first/last, and variable-length records.

---

## 4. How does it work?

```python
a, *b = (1, 2, 3)               # a=1, b=[2, 3]
*a, b = (1, 2, 3)               # a=[1, 2], b=3
a, *b, c = range(5)             # a=0, b=[1, 2, 3], c=4
a, b, *c = (1, 2)               # c=[]
```

Rules:

1. Only one starred name per assignment.
2. The starred name is always a **list**.
3. It may be empty.

### Skip the middle

```python
first, *_, last = "python"
print(first, last)               # p n
```

### Variable records

```python
name, *scores = ("Asha", 90, 85, 77)
print(name, sum(scores) / len(scores))
```

### In loops

```python
for head, *tail in [(1, 2, 3), (4,)]:
    print(head, tail)
```

---

## 5. Syntax and rules

```text
first, *rest = iterable
*init, last = iterable
a, *mid, z = iterable
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Head and tail

```python
head, *tail = "abc"
print(head, tail)
```

### Example 2: Min and max

```python
low, *_, high = sorted([5, 1, 9, 3])
print(low, high)
```

### Example 3: Recursion

```python
def total(nums):
    if not nums:
        return 0
    first, *rest = nums
    return first + total(rest)
print(total([1, 2, 3]))
```

### Example 4: Practice

Split a command line like `"copy a.txt b.txt"` into a command and its arguments.

---

## 8. Common mistakes

### Mistake 1: Two starred names.

### Mistake 2: Expecting a tuple for the starred part.

### Mistake 3: Too few items for the plain names.

---

## 9. Edge cases

### 1. Starred part is always a list.

### 2. Works with any iterable.

### 3. Cannot be the only target without brackets: use `*a, = x`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Iterable Unpacking | Basics |
| Starred Expressions | Other uses of `*` |
| Tuple Unpacking (Level 02) | Related |
| *args | Function version |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `*rest` in any position.
- [ ] I know it gives a list.
