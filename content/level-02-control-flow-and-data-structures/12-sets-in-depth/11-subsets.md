---
title: "Subsets"
type: python-concept
level: 2
topic: 12
tags: [subsets]
---

## 1. What is it?

**A subset test checks whether every item of one set is also in another set.**

```python
a = {1, 2}
b = {1, 2, 3}
print(a <= b)
print(a < b)
print(a.issubset(b))
```

Output:

```text
True
True
True
```

---

## 2. Why does it exist?

Checking "is everything required available?" is a subset question.

---

## 3. When should I use it?

Use it for permissions, required items and validation.

---

## 4. How does it work?

| Expression | Meaning |
|---|---|
| `a <= b` or `a.issubset(b)` | every item of `a` is in `b` |
| `a < b` | proper subset (and `a != b`) |

```python
print({1, 2} <= {1, 2})       # True  (equal sets are subsets)
print({1, 2} < {1, 2})        # False (not a PROPER subset)
print(set() <= {1})           # True  (empty set is a subset of every set)
```

### Methods accept iterables

```python
print({1, 2}.issubset([1, 2, 3]))      # True
```

### Required items

```python
required = {"read", "write"}
granted = {"read", "write", "exec"}
print(required <= granted)
```

---

## 5. Syntax and rules

```text
a <= b      a < b
a.issubset(iterable)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Permissions

```python
print({"a"} <= {"a", "b"})
```

### Example 2: Letters

```python
print(set("cat") <= set("abstract"))
```

### Example 3: Practice

Check if all words of a sentence appear in a dictionary set.

---

## 8. Common mistakes

### Mistake 1: Using `in` instead of `<=`.

### Mistake 2: Forgetting equal sets are subsets.

### Mistake 3: Mixing up subset and superset.

---

## 9. Edge cases

### 1. The empty set is a subset of every set.

### 2. `<` is strict.

### 3. `issubset` accepts any iterable.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| issubset() | Method note |
| Supersets | Reverse |
| Disjoint Sets | No overlap |
| frozenset | Same operators |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can test subsets.
- [ ] I know the proper-subset rule.
