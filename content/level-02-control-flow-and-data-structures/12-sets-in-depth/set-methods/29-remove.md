---
title: "remove()"
type: python-method
level: 2
topic: 12
tags: [remove]
---

## 1. What is it?

**`remove(item)` removes an item from the set. It raises `KeyError` if the item is missing.**

```python
s = {1, 2, 3}
s.remove(2)
print(s)
```

Output:

```text
{1, 3}
```

---

## 2. Why does it exist?

`remove()` does one set job in a single call, so you avoid writing loops.

---

## 3. When should I use it?

Use `remove()` when its job matches your need. Check the edge cases before relying on it.

---

## 4. How does it work?

```python
# s.remove(99)           # KeyError: 99
if 99 in s:
    s.remove(99)
s.discard(99)            # simplest safe form
```

Use `remove` when the item must be present, so a missing item reveals a bug.

---

## 5. Syntax and rules

```text
set.remove(item)
```

---

## 6. Parameters and return values

`item` to remove. Returns `None`. Raises `KeyError` if missing.

---

## 7. My practical examples

### Example 1: Required item

```python
stock = {"pen", "book"}
stock.remove("pen")
print(stock)
```

### Example 2: Handle missing

```python
try:
    {1}.remove(5)
except KeyError:
    print("not there")
```

### Example 3: Practice

Remove one item from a set and catch the error if it is missing.

---

## 8. Common mistakes

### Mistake 1: Removing a missing item.

### Mistake 2: Using `remove` when `discard` is right.

### Mistake 3: Passing unhashable items.

---

## 9. Edge cases

### 1. `KeyError` shows the missing item.

### 2. O(1).

### 3. Returns `None`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| discard() | No error |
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
- [ ] I can use `remove()` correctly.
- [ ] I know its return value and edge cases.
