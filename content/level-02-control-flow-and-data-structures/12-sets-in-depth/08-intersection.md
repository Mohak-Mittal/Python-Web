---
title: "Intersection"
type: python-concept
level: 2
topic: 12
tags: [intersection]
---

## 1. What is it?

**Intersection returns the items that are in both sets.**

```python
a = {1, 2, 3}
b = {2, 3, 4}
print(a & b)
print(a.intersection(b))
```

Output:

```text
{2, 3}
{2, 3}
```

---

## 2. Why does it exist?

Finding what two groups have in common is very common: shared friends, matching IDs.

---

## 3. When should I use it?

Use it to find common items or filter one collection by another.

---

## 4. How does it work?

```python
print({1, 2, 3} & {2, 3, 4} & {3, 9})      # {3}
print({1, 2}.intersection([2, 5]))         # {2}
print({1, 2} & set())                      # set()
```

In place: `a &= b` or `a.intersection_update(b)`.

### Fast filtering

```python
allowed = {"a", "b"}
items = ["a", "x", "b"]
print([i for i in items if i in allowed])
```

---

## 5. Syntax and rules

```text
a & b
a.intersection(*others)
a &= b
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Common friends

```python
mine = {"Asha", "Ravi", "Kiran"}
yours = {"Ravi", "Meena", "Kiran"}
print(sorted(mine & yours))
```

### Example 2: Common letters

```python
print(sorted(set("hello") & set("world")))
```

### Example 3: Practice

Find numbers divisible by both 2 and 3 using two sets.

---

## 8. Common mistakes

### Mistake 1: Using a list with `&`.

### Mistake 2: Expecting an in-place change.

### Mistake 3: Forgetting empty result is `set()`.

---

## 9. Edge cases

### 1. Commutative.

### 2. Intersection with itself returns a copy.

### 3. `isdisjoint` tests for no overlap.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| intersection() | Method note |
| Union | Everything |
| Disjoint Sets | No overlap |
| Difference | What is left |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can find common items with sets.
- [ ] I can chain intersections.
