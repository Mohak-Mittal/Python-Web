---
title: "discard()"
type: python-method
level: 2
topic: 12
tags: [discard]
---

## 1. What is it?

**`discard(item)` removes an item if it is present. If not, it does nothing (no error).**

```python
s = {1, 2, 3}
s.discard(2)
s.discard(99)
print(s)
```

Output:

```text
{1, 3}
```

---

## 2. Why does it exist?

`discard()` does one set job in a single call, so you avoid writing loops.

---

## 3. When should I use it?

Use `discard()` when its job matches your need. Check the edge cases before relying on it.

---

## 4. How does it work?

```python
# s.remove(99)       # KeyError
s.discard(99)        # safe
print(s.discard(1))  # None
```

Use `discard` when absence is fine; use `remove` when absence is a bug.

---

## 5. Syntax and rules

```text
set.discard(item)
```

---

## 6. Parameters and return values

`item` to remove. Returns `None`.

---

## 7. My practical examples

### Example 1: Safe removal

```python
tags = {"a", "b"}
tags.discard("z")
print(tags)
```

### Example 2: Remove several

```python
for x in [1, 5, 9]:
    s = {1, 2}
    s.discard(x)
```

### Example 3: Practice

Remove a list of banned words from a set without checking each one.

---

## 8. Common mistakes

### Mistake 1: Using `remove` for optional items.

### Mistake 2: Expecting a return value.

### Mistake 3: Passing unhashable items.

---

## 9. Edge cases

### 1. No error for missing items.

### 2. O(1).

### 3. Hashable check still happens.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| remove() | Raises if missing |
| pop() | Arbitrary item |
| Removing Elements | Overview |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `discard()` correctly.
- [ ] I know its return value and edge cases.
