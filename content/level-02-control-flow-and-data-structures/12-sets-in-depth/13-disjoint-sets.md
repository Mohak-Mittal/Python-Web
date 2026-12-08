---
title: "Disjoint Sets"
type: python-concept
level: 2
topic: 12
tags: [disjoint-sets]
---

## 1. What is it?

**Disjoint sets have no items in common. `isdisjoint()` tests this.**

```python
a = {1, 2}
b = {3, 4}
print(a.isdisjoint(b))
```

Output:

```text
True
```

---

## 2. Why does it exist?

Checking "no overlap" directly is clearer and faster than building an intersection.

---

## 3. When should I use it?

Use it to check that two groups are completely separate, such as conflicting options or schedules.

---

## 4. How does it work?

```python
print({1, 2}.isdisjoint({2, 3}))        # False
print({1}.isdisjoint(set()))            # True
print({1, 2}.isdisjoint([5, 6]))        # True (any iterable)
print(not ({1, 2} & {3}))               # same idea
```

`isdisjoint` stops at the first common item, so it can be faster than computing the whole intersection.

---

## 5. Syntax and rules

```text
a.isdisjoint(iterable)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Conflict check

```python
booked = {9, 10, 11}
wanted = {12, 13}
print(booked.isdisjoint(wanted))
```

### Example 2: Words

```python
print(set("abc").isdisjoint("xyz"))
```

### Example 3: Practice

Check if two lists share no elements.

---

## 8. Common mistakes

### Mistake 1: Expecting an operator form.

### Mistake 2: Confusing with `!=`.

### Mistake 3: Using it with unhashable items.

---

## 9. Edge cases

### 1. Empty sets are disjoint from everything.

### 2. A set is not disjoint from itself unless empty.

### 3. Accepts any iterable.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| isdisjoint() | Method note |
| Intersection | Common items |
| Subsets / Supersets | Other tests |
| Set Operations | Overview |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can test for no overlap.
- [ ] I know it accepts iterables.
