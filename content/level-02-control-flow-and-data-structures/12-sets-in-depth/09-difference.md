---
title: "Difference"
type: python-concept
level: 2
topic: 12
tags: [difference]
---

## 1. What is it?

**Difference returns the items that are in the first set but not in the second.**

```python
a = {1, 2, 3}
b = {3, 4}
print(a - b)
print(a.difference(b))
```

Output:

```text
{1, 2}
{1, 2}
```

---

## 2. Why does it exist?

"What is left?" and "what is missing?" questions are simple with set difference.

---

## 3. When should I use it?

Use it to find missing items, remove known items and compare lists.

---

## 4. How does it work?

```python
print({1, 2, 3} - {2})          # {1, 3}
print({2} - {1, 2, 3})          # set()     (order matters!)
print({1, 2, 3}.difference([1], [2]))   # {3}
```

In place: `a -= b` or `a.difference_update(b)`.

### Missing items

```python
needed = {"a", "b", "c"}
have = {"a", "c"}
print(needed - have)            # {'b'}
```

---

## 5. Syntax and rules

```text
a - b
a.difference(*others)
a -= b
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Missing numbers

```python
print(sorted(set(range(1, 6)) - {1, 3, 5}))
```

### Example 2: New users

```python
old = {"a", "b"}
new = {"b", "c"}
print(new - old)
```

### Example 3: Practice

Find the letters of the alphabet not used in a sentence.

---

## 8. Common mistakes

### Mistake 1: Assuming `a - b == b - a`.

### Mistake 2: Using `-` with a list.

### Mistake 3: Expecting in-place change.

---

## 9. Edge cases

### 1. Not commutative.

### 2. `a - a` is empty.

### 3. Symmetric difference is order-free.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| difference() | Method note |
| Symmetric Difference | Either but not both |
| Removing Elements | `-=` |
| Union | Combine |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use set difference for comparisons.
- [ ] I know it is not symmetric.
