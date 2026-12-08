---
title: "union()"
type: python-method
level: 2
topic: 12
tags: [union]
---

## 1. What is it?

**`union(*others)` returns a new set with all items from the set and the others.**

```python
a = {1, 2}
print(a.union({2, 3}, [4, 5]))
```

Output:

```text
{1, 2, 3, 4, 5}
```

---

## 2. Why does it exist?

`union()` does one set job in a single call, so you avoid writing loops.

---

## 3. When should I use it?

Use `union()` when its job matches your need. Check the edge cases before relying on it.

---

## 4. How does it work?

```python
print({1} | {2})                  # operator form (sets only)
print({1}.union("ab", range(3)))  # any iterables
print(a)                          # unchanged
```

For an in-place change use `update` or `|=`.

---

## 5. Syntax and rules

```text
set.union(*others)
a | b
```

---

## 6. Parameters and return values

`*others` are iterables. Returns a new set.

---

## 7. My practical examples

### Example 1: Merge tags

```python
print({"a"}.union({"b"}, ["c"]))
```

### Example 2: All letters

```python
print(sorted(set("abc").union("cde")))
```

### Example 3: Practice

Merge a list of sets into one using `set().union(*list_of_sets)`.

---

## 8. Common mistakes

### Mistake 1: Expecting the original to change.

### Mistake 2: Using `|` with a list.

### Mistake 3: Expecting order.

---

## 9. Edge cases

### 1. With no arguments returns a copy.

### 2. Commutative.

### 3. Duplicates vanish.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| update() | In place |
| Union | Operator note |
| intersection() | Common items |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `union()` correctly.
- [ ] I know its return value and edge cases.
