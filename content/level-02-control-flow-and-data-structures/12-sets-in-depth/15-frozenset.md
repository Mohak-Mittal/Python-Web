---
title: "frozenset"
type: python-concept
level: 2
topic: 12
tags: [frozenset]
---

## 1. What is it?

**`frozenset` is the immutable version of a set. It cannot be changed and is hashable.**

```python
f = frozenset([1, 2, 3])
print(f, 2 in f)
```

Output:

```text
frozenset({1, 2, 3}) True
```

---

## 2. Why does it exist?

Being hashable, it can be a dictionary key or a member of another set, which a normal set cannot.

---

## 3. When should I use it?

Use it for constant sets, set-valued keys and sets of sets.

---

## 4. How does it work?

```python
a = frozenset({1, 2})
b = frozenset({2, 3})
print(a | b, a & b, a - b)               # operations work and return frozensets
# a.add(5)                               # AttributeError

graph = {frozenset({"A", "B"}): 5}       # undirected edge as key
print(graph[frozenset({"B", "A"})])
print({frozenset({1}), frozenset({1})})  # one item
```

Convert: `set(f)` makes a mutable set; `frozenset(s)` freezes one.

---

## 5. Syntax and rules

```text
frozenset(iterable=())
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Constant

```python
ALLOWED = frozenset({"admin", "user"})
print("admin" in ALLOWED)
```

### Example 2: Set of sets

```python
groups = {frozenset({1, 2}), frozenset({2, 1})}
print(len(groups))
```

### Example 3: Practice

Use `frozenset` keys to store distances between unordered city pairs.

---

## 8. Common mistakes

### Mistake 1: Trying to call `add`.

### Mistake 2: Using a normal set inside a set.

### Mistake 3: Forgetting `frozenset` order is undefined.

---

## 9. Edge cases

### 1. `frozenset() == set()` is `True`.

### 2. Result type follows the left operand.

### 3. Hash is stable.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Set Mutability | Why freezing matters |
| Hashable Dictionary Keys | Keys |
| Sets | Mutable version |
| frozenset (Level 01) | Data type |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can create and use frozensets.
- [ ] I can use them as keys.
