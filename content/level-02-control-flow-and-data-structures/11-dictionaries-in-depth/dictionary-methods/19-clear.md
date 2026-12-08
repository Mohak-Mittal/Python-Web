---
title: "clear()"
type: python-method
level: 2
topic: 11
tags: [clear]
---

## 1. What is it?

**`clear()` removes all items from a dictionary, in place.**

```python
d = {"a": 1, "b": 2}
d.clear()
print(d)
```

Output:

```text
{}
```

---

## 2. Why does it exist?

`clear()` solves a common dictionary task in one call, so you do not need to write a loop or extra checks.

---

## 3. When should I use it?

Use `clear()` whenever its job matches what you need. Check the notes on edge cases first.

---

## 4. How does it work?

```python
a = {"x": 1}
b = a
a.clear()
print(b)           # {}   (same object emptied)

c = {"x": 1}
d = c
c = {}             # rebinding: d keeps the old data
print(d)           # {'x': 1}
```

It returns `None` and keeps the same dictionary object.

---

## 5. Syntax and rules

```text
dict.clear()
```

---

## 6. Parameters and return values

No parameters. Returns `None`.

---

## 7. My practical examples

### Example 1: Reset a cache

```python
cache = {"a": 1}
cache.clear()
print(len(cache))
```

### Example 2: Shared dictionary

```python
shared = {"k": 1}
alias = shared
shared.clear()
print(alias)
```

### Example 3: Practice

Fill a dictionary, print it, clear it, and refill it in a loop.

---

## 8. Common mistakes

### Mistake 1: Using `d = {}` when others share the dict.

### Mistake 2: Expecting a return value.

### Mistake 3: Clearing something you still need.

---

## 9. Edge cases

### 1. Equivalent to deleting all keys.

### 2. Keeps the same object (identity).

### 3. Sets and lists have `clear()` too.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Deleting Dictionary Elements | Overview |
| copy() | Make a copy first |
| Dictionary Aliasing | Shared dicts |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `clear()` correctly.
- [ ] I know its return value and edge cases.
