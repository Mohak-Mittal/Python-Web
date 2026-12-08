---
title: "difference_update()"
type: python-method
level: 2
topic: 12
tags: [difference-update]
---

## 1. What is it?

**`difference_update(*others)` removes from the set all items that appear in the others. It changes the set in place.**

```python
a = {1, 2, 3, 4}
a.difference_update({2, 4})
print(a)
```

Output:

```text
{1, 3}
```

---

## 2. Why does it exist?

`difference_update()` does one set job in a single call, so you avoid writing loops.

---

## 3. When should I use it?

Use `difference_update()` when its job matches your need. Check the edge cases before relying on it.

---

## 4. How does it work?

```python
a = {1, 2, 3}
a -= {1}                       # operator form
print(a)                       # {2, 3}
print(a.difference_update([2]))   # None
```

---

## 5. Syntax and rules

```text
set.difference_update(*others)
a -= b
```

---

## 6. Parameters and return values

`*others` are iterables. Returns `None`.

---

## 7. My practical examples

### Example 1: Remove processed

```python
todo = {"a", "b", "c"}
done = {"a"}
todo.difference_update(done)
print(todo)
```

### Example 2: Several

```python
s = {1, 2, 3, 4}
s.difference_update({1}, [2])
print(s)
```

### Example 3: Practice

Remove stop words from a set of words.

---

## 8. Common mistakes

### Mistake 1: Using it when you need the original.

### Mistake 2: Expecting a return value.

### Mistake 3: Confusing with `difference`.

---

## 9. Edge cases

### 1. In place.

### 2. Works with any iterables.

### 3. `s -= s` empties the set.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| difference() | Returns a new set |
| Removing Elements | Overview |
| discard() | One item |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `difference_update()` correctly.
- [ ] I know its return value and edge cases.
