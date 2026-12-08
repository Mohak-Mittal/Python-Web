---
title: "set"
type: python-concept
level: 1
topic: 3
tags: [set]
---

## 1. What is it?

**`set` is an unordered collection of unique items.**

```python
numbers = {1, 2, 3, 3, 2}
print(numbers)
```

Output:

```text
{1, 2, 3}
```

Duplicates are removed automatically.

---

## 2. Why does it exist?

Sets are made for two jobs: removing duplicates and doing quick membership checks (`x in my_set`). They also support maths-style operations like union and intersection.

---

## 3. When should I use it?

Use a set to:

- Remove duplicates from a list.
- Check if something exists quickly.
- Compare groups (what do two lists share?).

---

## 4. How does it work?

### Create

```python
a = {1, 2, 3}
b = set([2, 3, 4])
empty = set()           # {} would make a dict!
```

### Add and remove

```python
a.add(4)
a.discard(10)       # no error if missing
a.remove(1)         # KeyError if missing
print(a)
```

### Set operations

```python
x = {1, 2, 3}
y = {3, 4, 5}

print(x | y)    # union         {1, 2, 3, 4, 5}
print(x & y)    # intersection  {3}
print(x - y)    # difference    {1, 2}
print(x ^ y)    # symmetric diff {1, 2, 4, 5}
```

### Membership is fast

```python
print(3 in x)
```

### No order, no indexing

```python
# x[0]      # TypeError
```

---

## 5. Syntax and rules

```text
set(iterable=())
{item1, item2}
```

Rules:

1. Items must be hashable (numbers, strings, tuples).
2. Sets are mutable, but `frozenset` is not.
3. Order is not guaranteed.

---

## 6. Parameters and return values

`set(x)` builds a set from an iterable, dropping duplicates.

---

## 7. My practical examples

### Example 1: Remove duplicates

```python
emails = ["a@x.com", "b@x.com", "a@x.com"]
unique = set(emails)
print(len(unique))
```

Output:

```text
2
```

### Example 2: Common friends

```python
mine = {"Asha", "Ravi", "Kiran"}
yours = {"Ravi", "Meena", "Kiran"}
print(mine & yours)
```

### Example 3: Find missing numbers

```python
needed = set(range(1, 6))
have = {1, 2, 4}
print(needed - have)
```

Output:

```text
{3, 5}
```

### Example 4: Practice

Find which letters two words share, using sets.

---

## 8. Common mistakes

### Mistake 1: `{}` for an empty set

It makes an empty dict. Use `set()`.

### Mistake 2: Expecting order

Sets do not keep order.

### Mistake 3: Putting lists inside a set

Lists are unhashable. Use tuples.

---

## 9. Edge cases

### 1. `remove` vs `discard`

`remove` raises `KeyError` for a missing item; `discard` does not.

### 2. Set order can change between runs for strings

Because string hashes are randomised.

### 3. Set comprehension

`{x * 2 for x in range(3)}`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| frozenset | Immutable set |
| dict | Also uses hashing |
| Hashable | Needed for members |
| Sets in Depth | Deeper topic in Level 02 |
| Union / Intersection | Set operations |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can create and update sets.
- [ ] I can use set operations.
- [ ] I know `{}` is a dict, not an empty set.
