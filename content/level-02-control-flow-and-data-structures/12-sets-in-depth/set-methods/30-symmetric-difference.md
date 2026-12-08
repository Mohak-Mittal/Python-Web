---
title: "symmetric_difference()"
type: python-method
level: 2
topic: 12
tags: [symmetric-difference]
---

## 1. What is it?

**`symmetric_difference(other)` returns a new set with the items that are in either set but not in both.**

```python
a = {1, 2, 3}
print(a.symmetric_difference({3, 4}))
```

Output:

```text
{1, 2, 4}
```

---

## 2. Why does it exist?

`symmetric_difference()` does one set job in a single call, so you avoid writing loops.

---

## 3. When should I use it?

Use `symmetric_difference()` when its job matches your need. Check the edge cases before relying on it.

---

## 4. How does it work?

```python
print({1, 2} ^ {2, 3})                       # operator form
print({1, 2}.symmetric_difference([2, 3]))   # any iterable
```

Equal to `(a | b) - (a & b)`. The original is unchanged.

---

## 5. Syntax and rules

```text
set.symmetric_difference(other)
a ^ b
```

---

## 6. Parameters and return values

`other` is one iterable. Returns a new set.

---

## 7. My practical examples

### Example 1: Changes

```python
before, after = {"a", "b"}, {"b", "c"}
print(before.symmetric_difference(after))
```

### Example 2: Unique words

```python
print(set("abc").symmetric_difference("bcd"))
```

### Example 3: Practice

Find numbers that are in exactly one of two lists.

---

## 8. Common mistakes

### Mistake 1: Passing several arguments

Only one is allowed.

### Mistake 2: Expecting an in-place change.

### Mistake 3: Confusing with `difference`.

---

## 9. Edge cases

### 1. Commutative.

### 2. Accepts any iterable.

### 3. `a ^ a` is empty.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| symmetric_difference_update() | In place |
| Symmetric Difference | Operator note |
| difference() | One direction |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `symmetric_difference()` correctly.
- [ ] I know its return value and edge cases.
