---
title: "intersection()"
type: python-method
level: 2
topic: 12
tags: [intersection]
---

## 1. What is it?

**`intersection(*others)` returns a new set with the items that are in the set and in all the others.**

```python
a = {1, 2, 3}
print(a.intersection({2, 3, 4}, [3, 5]))
```

Output:

```text
{3}
```

---

## 2. Why does it exist?

`intersection()` does one set job in a single call, so you avoid writing loops.

---

## 3. When should I use it?

Use `intersection()` when its job matches your need. Check the edge cases before relying on it.

---

## 4. How does it work?

```python
print({1, 2} & {2, 3})                     # operator form
print({1, 2, 3}.intersection([2], "x"))    # any iterables
print(a)                                   # original unchanged
```

For an in-place change use `intersection_update` or `&=`.

---

## 5. Syntax and rules

```text
set.intersection(*others)
a & b
```

---

## 6. Parameters and return values

`*others` are iterables. Returns a new set (the smallest input is scanned).

---

## 7. My practical examples

### Example 1: Common items

```python
print({"a", "b"}.intersection({"b", "c"}))
```

### Example 2: Several

```python
print({1, 2, 3}.intersection({2, 3}, {3}))
```

### Example 3: Practice

Find the letters that appear in all three of the words "cat", "act" and "tact".

---

## 8. Common mistakes

### Mistake 1: Expecting the original to change.

### Mistake 2: Using operator form with a list.

### Mistake 3: Forgetting empty results.

---

## 9. Edge cases

### 1. With no arguments returns a copy.

### 2. Commutative.

### 3. Accepts any iterables.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| intersection_update() | In place |
| Intersection | Operator note |
| isdisjoint() | Test no overlap |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `intersection()` correctly.
- [ ] I know its return value and edge cases.
