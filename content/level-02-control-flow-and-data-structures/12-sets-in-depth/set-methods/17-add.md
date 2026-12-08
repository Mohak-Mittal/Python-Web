---
title: "add()"
type: python-method
level: 2
topic: 12
tags: [add]
---

## 1. What is it?

**`add(item)` adds one item to a set. If it is already there, nothing happens.**

```python
s = {1, 2}
s.add(3)
s.add(3)
print(s)
```

Output:

```text
{1, 2, 3}
```

---

## 2. Why does it exist?

`add()` does one set job in a single call, so you avoid writing loops.

---

## 3. When should I use it?

Use `add()` when its job matches your need. Check the edge cases before relying on it.

---

## 4. How does it work?

```python
s = set()
print(s.add("a"))            # None
s.add((1, 2))                # tuples are fine
# s.add([1, 2])              # TypeError: unhashable type: 'list'
```

Cost: O(1) on average.

---

## 5. Syntax and rules

```text
set.add(item)
```

---

## 6. Parameters and return values

`item` must be hashable. Returns `None`.

---

## 7. My practical examples

### Example 1: Unique collector

```python
seen = set()
for ch in "hello":
    seen.add(ch)
print(len(seen))
```

### Example 2: Detect duplicates

```python
seen = set()
for n in [1, 2, 1]:
    if n in seen:
        print("dup", n)
    seen.add(n)
```

### Example 3: Practice

Add the squares of 1–5 to a set.

---

## 8. Common mistakes

### Mistake 1: Adding unhashable items.

### Mistake 2: Assigning the result.

### Mistake 3: Expecting order.

---

## 9. Edge cases

### 1. Duplicate adds are silent.

### 2. `1` and `True` are the same item.

### 3. Use `update` for many.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| update() | Add many |
| remove() / discard() | Remove |
| Adding Elements | Overview |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `add()` correctly.
- [ ] I know its return value and edge cases.
