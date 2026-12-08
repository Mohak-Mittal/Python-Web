---
title: "copy()"
type: python-method
level: 2
topic: 12
tags: [copy]
---

## 1. What is it?

**`copy()` returns a shallow copy of the set.**

```python
a = {1, 2}
b = a.copy()
b.add(3)
print(a, b)
```

Output:

```text
{1, 2} {1, 2, 3}
```

---

## 2. Why does it exist?

`copy()` does one set job in a single call, so you avoid writing loops.

---

## 3. When should I use it?

Use `copy()` when its job matches your need. Check the edge cases before relying on it.

---

## 4. How does it work?

```python
c = set(a)               # same result
d = {*a}                 # same result
print(a is a.copy())     # False
```

Set items are immutable (hashable), so a shallow copy is effectively independent.

---

## 5. Syntax and rules

```text
set.copy()
```

---

## 6. Parameters and return values

No parameters. Returns a new `set` (or `frozenset` for frozensets, which may return the same object).

---

## 7. My practical examples

### Example 1: Safe change

```python
base = {"a"}
mine = base.copy()
mine.add("b")
print(base, mine)
```

### Example 2: Loop and modify

```python
s = {1, 2, 3}
for x in s.copy():
    if x > 1:
        s.discard(x)
print(s)
```

### Example 3: Practice

Copy a set, change the copy and show the original is unchanged.

---

## 8. Common mistakes

### Mistake 1: Using `b = a` for copying.

### Mistake 2: Modifying a set while iterating it.

### Mistake 3: Forgetting it is shallow.

---

## 9. Edge cases

### 1. O(n).

### 2. Frozensets are immutable, so copies are rarely needed.

### 3. Equal sets can be different objects.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| List copy() | Same idea |
| Dictionary copy() | Same idea |
| Set Mutability | Aliasing |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `copy()` correctly.
- [ ] I know its return value and edge cases.
