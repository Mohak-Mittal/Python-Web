---
title: "issuperset()"
type: python-method
level: 2
topic: 12
tags: [issuperset]
---

## 1. What is it?

**`issuperset(iterable)` returns `True` if the set contains every item of the other collection.**

```python
print({1, 2, 3}.issuperset({1, 2}))
print({1, 2}.issuperset([1, 5]))
```

Output:

```text
True
False
```

---

## 2. Why does it exist?

`issuperset()` does one set job in a single call, so you avoid writing loops.

---

## 3. When should I use it?

Use `issuperset()` when its job matches your need. Check the edge cases before relying on it.

---

## 4. How does it work?

```python
print({1, 2} >= {1, 2})       # True
print({1, 2} > {1, 2})        # False (proper superset)
print({1}.issuperset([]))     # True
```

---

## 5. Syntax and rules

```text
set.issuperset(iterable)
a >= b
```

---

## 6. Parameters and return values

`iterable` to check. Returns `bool`.

---

## 7. My practical examples

### Example 1: Required skills

```python
have = {"python", "sql", "git"}
print(have.issuperset({"python", "sql"}))
```

### Example 2: Alphabet

```python
import string
print(set("pack my box with five dozen liquor jugs").issuperset(string.ascii_lowercase))
```

### Example 3: Practice

Check whether a set of available letters can spell a word (ignoring counts).

---

## 8. Common mistakes

### Mistake 1: Mixing up with subset.

### Mistake 2: Forgetting equal sets pass.

### Mistake 3: Using operators with non-sets.

---

## 9. Edge cases

### 1. Everything is a superset of the empty set.

### 2. `>` is strict.

### 3. Accepts any iterable.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| issubset() | Reverse |
| Supersets | Concept |
| Union | Always a superset |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `issuperset()` correctly.
- [ ] I know its return value and edge cases.
