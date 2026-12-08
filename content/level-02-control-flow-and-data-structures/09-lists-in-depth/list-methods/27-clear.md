---
title: "clear()"
type: python-method
level: 2
topic: 9
tags: [clear]
---

## 1. What is it?

**`clear()` removes all items from a list, leaving it empty. It changes the list in place.**

```python
x = [1, 2, 3]
x.clear()
print(x)
```

Output:

```text
[]
```

---

## 2. Why does it exist?

It empties a list while keeping the same list object, so every name that refers to it sees the change.

---

## 3. When should I use it?

Use it to reset a list that other code also uses. Use `x = []` when you only want a new list for this name.

---

## 4. How does it work?

```python
a = [1, 2]
b = a
a.clear()
print(b)             # []   (same object emptied)

c = [1, 2]
d = c
c = []               # c points to a NEW list
print(d)             # [1, 2]
```

Same as `del x[:]` or `x[:] = []`.

---

## 5. Syntax and rules

```text
list.clear()
```

---

## 6. Parameters and return values

No parameters. Returns `None`.

---

## 7. My practical examples

### Example 1: Reset a buffer

```python
buffer = [1, 2, 3]
buffer.clear()
print(len(buffer))
```

### Example 2: Shared list

```python
shared = [1]
view = shared
shared.clear()
print(view)
```

### Example 3: Equivalent forms

```python
x = [1, 2]
del x[:]
print(x)
```

### Example 4: Practice

Fill a list, process it, then clear it and refill in a loop.

---

## 8. Common mistakes

### Mistake 1: Using `x = []` when others share the list.

### Mistake 2: Expecting a return value.

### Mistake 3: Clearing a list you still need.

---

## 9. Edge cases

### 1. Python 3.3+ only; older code uses `del x[:]`.

### 2. Memory may be freed but capacity may remain.

### 3. Dicts and sets have `clear()` too.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Removing Elements | Overview |
| List Aliasing | Why in-place matters |
| del | Slice deletion |
| copy() | Make a copy first |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can empty lists in place.
- [ ] I know the aliasing difference.
