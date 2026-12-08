---
title: "Symmetric Difference"
type: python-concept
level: 2
topic: 12
tags: [symmetric-difference]
---

## 1. What is it?

**Symmetric difference returns the items that are in either set, but not in both.**

```python
a = {1, 2, 3}
b = {3, 4}
print(a ^ b)
```

Output:

```text
{1, 2, 4}
```

---

## 2. Why does it exist?

It shows what changed between two groups, in both directions.

---

## 3. When should I use it?

Use it to find differences between two lists of items regardless of order.

---

## 4. How does it work?

```python
print({1, 2} ^ {2, 3})                 # {1, 3}
print({1, 2}.symmetric_difference({2, 3}))
print((a - b) | (b - a))               # same result
```

In place: `a ^= b` or `a.symmetric_difference_update(b)`.

```python
before = {"a", "b"}
after = {"b", "c"}
print(before ^ after)                   # {'a', 'c'}
```

---

## 5. Syntax and rules

```text
a ^ b
a.symmetric_difference(other)
a ^= b
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Changed items

```python
old, new = {1, 2, 3}, {2, 3, 4}
print(sorted(old ^ new))
```

### Example 2: Toggle

```python
active = {1, 2}
active ^= {2, 3}
print(active)
```

### Example 3: Practice

Find the words that appear in exactly one of two sentences.

---

## 8. Common mistakes

### Mistake 1: Confusing with `|` or `-`.

### Mistake 2: Using `^` as power.

### Mistake 3: Using lists with `^`.

---

## 9. Edge cases

### 1. Commutative.

### 2. `a ^ a` is empty.

### 3. Equals `(a | b) - (a & b)`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| symmetric_difference() | Method note |
| Difference | One direction |
| Union / Intersection | Related |
| Bitwise XOR | Same symbol |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `^` on sets.
- [ ] I can express it with other operations.
