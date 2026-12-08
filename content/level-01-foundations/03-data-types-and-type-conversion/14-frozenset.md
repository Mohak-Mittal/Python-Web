---
title: "frozenset"
type: python-concept
level: 1
topic: 3
tags: [frozenset]
---

## 1. What is it?

**`frozenset` is an immutable (unchangeable) version of a set.**

```python
fs = frozenset([1, 2, 3, 3])
print(fs)
```

Output:

```text
frozenset({1, 2, 3})
```

Once created, you cannot add or remove items.

---

## 2. Why does it exist?

Because it never changes, a `frozenset` is **hashable**. That means it can be a dictionary key or an item inside another set, which a normal set cannot be.

---

## 3. When should I use it?

Use a `frozenset` when you need:

- A set as a dictionary key.
- A set inside a set.
- A set of fixed values that must not change.

---

## 4. How does it work?

### Creating

```python
vowels = frozenset("aeiou")
print("a" in vowels)
```

### Read-only operations work

```python
a = frozenset({1, 2, 3})
b = frozenset({3, 4})

print(a | b)
print(a & b)
print(a - b)
print(a.issubset({1, 2, 3, 4}))
```

### Changing methods are missing

```python
# a.add(5)       # AttributeError
# a.remove(1)    # AttributeError
```

### As dict key

```python
groups = {frozenset({"red", "blue"}): "cool mix"}
print(groups[frozenset({"blue", "red"})])
```

The order inside the set does not matter for the lookup.

---

## 5. Syntax and rules

```text
frozenset(iterable=())
```

Rules:

1. No `add`, `remove`, `discard`, `pop`, `clear`, `update`.
2. All set operations that return a new set work.
3. Result type follows the left operand: `frozenset | set` gives `frozenset`.

---

## 6. Parameters and return values

`frozenset(x)` builds one from any iterable of hashable items.

---

## 7. My practical examples

### Example 1: Basic

```python
colors = frozenset(["red", "green", "red"])
print(len(colors))
```

Output:

```text
2
```

### Example 2: Set of sets

```python
pairs = {frozenset({1, 2}), frozenset({2, 1}), frozenset({3, 4})}
print(len(pairs))
```

Output:

```text
2
```

### Example 3: Safe constant

```python
ALLOWED_ROLES = frozenset({"admin", "editor", "viewer"})
print("admin" in ALLOWED_ROLES)
```

### Example 4: Practice

Make a dictionary keyed by `frozenset` pairs of cities and store distances between them.

---

## 8. Common mistakes

### Mistake 1: Trying to add items

Raises `AttributeError`.

### Mistake 2: Confusing with a tuple

A frozenset has no order and no duplicates.

### Mistake 3: Forgetting brackets

`frozenset(1, 2)` is wrong. Pass one iterable: `frozenset([1, 2])`.

---

## 9. Edge cases

### 1. Equal to a set with the same items

`frozenset({1}) == {1}` is `True`.

### 2. Empty frozenset

`frozenset()`.

### 3. Hash is stable

`hash(frozenset({1, 2}))` works.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| set | Mutable version |
| Hashable | Why frozenset can be a key |
| Immutable Data Types | Cannot be changed |
| tuple | Immutable ordered sequence |
| Constant | Frozenset makes a good one |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can create and use frozensets.
- [ ] I can use one as a dict key.
- [ ] I can explain why it is hashable.
