---
title: "isdisjoint()"
type: python-method
level: 2
topic: 12
tags: [isdisjoint]
---

## 1. What is it?

**`isdisjoint(iterable)` returns `True` if the set has no items in common with the iterable.**

```python
print({1, 2}.isdisjoint({3, 4}))
print({1, 2}.isdisjoint([2, 9]))
```

Output:

```text
True
False
```

---

## 2. Why does it exist?

`isdisjoint()` does one set job in a single call, so you avoid writing loops.

---

## 3. When should I use it?

Use `isdisjoint()` when its job matches your need. Check the edge cases before relying on it.

---

## 4. How does it work?

```python
print(set().isdisjoint({1}))          # True
print({1}.isdisjoint({1}))            # False
print({1, 2}.isdisjoint("abc"))       # True
```

It stops as soon as it finds one common item.

---

## 5. Syntax and rules

```text
set.isdisjoint(iterable)
```

---

## 6. Parameters and return values

`iterable` to compare. Returns `bool`.

---

## 7. My practical examples

### Example 1: Conflict

```python
print({"mon", "tue"}.isdisjoint({"wed"}))
```

### Example 2: Letters

```python
print(set("abc").isdisjoint("xyz"))
```

### Example 3: Practice

Check if two shopping lists have nothing in common.

---

## 8. Common mistakes

### Mistake 1: Looking for an operator form.

### Mistake 2: Confusing with `!=`.

### Mistake 3: Passing unhashable items.

---

## 9. Edge cases

### 1. Empty sets are disjoint with everything.

### 2. Faster than `not (a & b)`.

### 3. Accepts any iterable.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Disjoint Sets | Concept |
| intersection() | Full common items |
| issubset() | Other test |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `isdisjoint()` correctly.
- [ ] I know its return value and edge cases.
