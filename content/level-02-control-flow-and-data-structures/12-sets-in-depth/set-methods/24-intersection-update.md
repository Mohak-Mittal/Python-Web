---
title: "intersection_update()"
type: python-method
level: 2
topic: 12
tags: [intersection-update]
---

## 1. What is it?

**`intersection_update(*others)` keeps only the items found in all the others. It changes the set in place.**

```python
a = {1, 2, 3, 4}
a.intersection_update({2, 3, 9})
print(a)
```

Output:

```text
{2, 3}
```

---

## 2. Why does it exist?

`intersection_update()` does one set job in a single call, so you avoid writing loops.

---

## 3. When should I use it?

Use `intersection_update()` when its job matches your need. Check the edge cases before relying on it.

---

## 4. How does it work?

```python
a = {1, 2, 3}
a &= {2, 3, 4}               # operator form
print(a)                     # {2, 3}
print(a.intersection_update([2]))   # None
```

---

## 5. Syntax and rules

```text
set.intersection_update(*others)
a &= b
```

---

## 6. Parameters and return values

`*others` are iterables. Returns `None`.

---

## 7. My practical examples

### Example 1: Filter allowed

```python
chosen = {"a", "b", "z"}
chosen.intersection_update({"a", "b", "c"})
print(chosen)
```

### Example 2: Several

```python
s = {1, 2, 3}
s.intersection_update({1, 2}, {2, 3})
print(s)
```

### Example 3: Practice

Reduce a set of words to only those present in a dictionary set.

---

## 8. Common mistakes

### Mistake 1: Using it when you need the original.

### Mistake 2: Expecting a return value.

### Mistake 3: Confusing with `intersection`.

---

## 9. Edge cases

### 1. In place.

### 2. Empty argument list does nothing.

### 3. Accepts any iterables.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| intersection() | Returns a new set |
| Intersection | Concept |
| difference_update() | Similar idea |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `intersection_update()` correctly.
- [ ] I know its return value and edge cases.
