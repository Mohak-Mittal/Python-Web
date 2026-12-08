---
title: "Set Comprehensions"
type: python-concept
level: 2
topic: 12
tags: [set-comprehensions]
---

## 1. What is it?

**A set comprehension builds a set in one expression: `{expression for item in iterable}`.**

```python
squares = {n * n for n in [1, -1, 2, -2]}
print(squares)
```

Output:

```text
{1, 4}
```

---

## 2. Why does it exist?

It builds unique results from loops without separate `add` calls.

---

## 3. When should I use it?

Use it to collect unique transformed values or filtered items.

---

## 4. How does it work?

```python
print({c.lower() for c in "Hello World" if c.isalpha()})
print({len(w) for w in ["a", "bb", "cc", "ddd"]})       # {1, 2, 3}
print({x % 3 for x in range(10)})                       # {0, 1, 2}
```

Like list comprehensions, with `{}` and no key-value colon. Duplicates disappear and order is not defined.

Empty `{}` is a dict, so a comprehension is always the form `{x for x in ...}`.

---

## 5. Syntax and rules

```text
{expr for x in iterable}
{expr for x in iterable if condition}
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Unique lengths

```python
print({len(w) for w in "to be or not to be".split()})
```

### Example 2: Letters

```python
print(sorted({ch for ch in "banana"}))
```

### Example 3: Practice

Build the set of all remainders of squares divided by 7.

---

## 8. Common mistakes

### Mistake 1: Confusing with a dict comprehension (`k: v`).

### Mistake 2: Expecting order.

### Mistake 3: Using `[ ]`.

---

## 9. Edge cases

### 1. Empty result is `set()`.

### 2. Items must be hashable.

### 3. Duplicates are removed silently.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| List Comprehensions | Similar |
| Dictionary Comprehensions | With keys |
| Set Creation | Other ways |
| Set Uniqueness | Why duplicates vanish |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write set comprehensions.
- [ ] I know the empty-set rule.
