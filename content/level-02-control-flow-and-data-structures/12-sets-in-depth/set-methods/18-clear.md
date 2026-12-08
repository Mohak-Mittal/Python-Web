---
title: "clear()"
type: python-method
level: 2
topic: 12
tags: [clear]
---

## 1. What is it?

**`clear()` removes all items from a set.**

```python
s = {1, 2, 3}
s.clear()
print(s)
```

Output:

```text
set()
```

---

## 2. Why does it exist?

`clear()` does one set job in a single call, so you avoid writing loops.

---

## 3. When should I use it?

Use `clear()` when its job matches your need. Check the edge cases before relying on it.

---

## 4. How does it work?

```python
a = {1}
b = a
a.clear()
print(b)            # set()   (same object)
```

Returns `None`. Keeps the same set object.

---

## 5. Syntax and rules

```text
set.clear()
```

---

## 6. Parameters and return values

No parameters. Returns `None`.

---

## 7. My practical examples

### Example 1: Reset

```python
visited = {1, 2}
visited.clear()
print(len(visited))
```

### Example 2: Alias

```python
x = {1}
y = x
x.clear()
print(y)
```

### Example 3: Practice

Use one set across several rounds of a game, clearing it each time.

---

## 8. Common mistakes

### Mistake 1: Using `s = set()` when others share the set.

### Mistake 2: Expecting a return value.

### Mistake 3: Clearing too early.

---

## 9. Edge cases

### 1. Same object.

### 2. Frozen sets have no `clear`.

### 3. O(n) to free items.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Removing Elements | Overview |
| copy() | Make a backup first |
| Dictionary clear() | Same idea |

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
