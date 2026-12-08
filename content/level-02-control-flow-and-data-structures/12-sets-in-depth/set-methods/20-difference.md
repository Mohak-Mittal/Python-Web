---
title: "difference()"
type: python-method
level: 2
topic: 12
tags: [difference]
---

## 1. What is it?

**`difference(*others)` returns a new set with the items that are in the set but not in any of the others.**

```python
a = {1, 2, 3, 4}
print(a.difference({2}, [3]))
```

Output:

```text
{1, 4}
```

---

## 2. Why does it exist?

`difference()` does one set job in a single call, so you avoid writing loops.

---

## 3. When should I use it?

Use `difference()` when its job matches your need. Check the edge cases before relying on it.

---

## 4. How does it work?

```python
print({1, 2, 3} - {2})                   # operator form (sets only)
print({1, 2, 3}.difference([1], "x"))    # method form accepts any iterables
print(a)                                 # unchanged
```

For an in-place change use `difference_update` or `-=`.

---

## 5. Syntax and rules

```text
set.difference(*others)
a - b
```

---

## 6. Parameters and return values

`*others` are iterables. Returns a new set.

---

## 7. My practical examples

### Example 1: Missing

```python
needed = {"a", "b", "c"}
have = ["a", "c"]
print(needed.difference(have))
```

### Example 2: Several sets

```python
print({1, 2, 3, 4}.difference({1}, {2}))
```

### Example 3: Practice

Find the words in one list that are not in another.

---

## 8. Common mistakes

### Mistake 1: Expecting `a.difference(b) == b.difference(a)`.

### Mistake 2: Expecting the original to change.

### Mistake 3: Passing unhashable items.

---

## 9. Edge cases

### 1. Accepts several arguments.

### 2. Not commutative.

### 3. `-` needs sets on both sides.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| difference_update() | In place |
| Difference | Operator note |
| symmetric_difference() | Both sides |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `difference()` correctly.
- [ ] I know its return value and edge cases.
