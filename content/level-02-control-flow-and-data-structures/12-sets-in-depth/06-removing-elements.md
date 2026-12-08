---
title: "Removing Elements"
type: python-concept
level: 2
topic: 12
tags: [removing-elements]
---

## 1. What is it?

**Removing elements from a set uses `remove()`, `discard()`, `pop()` and `clear()`.**

```python
s = {1, 2, 3}
s.remove(1)
s.discard(10)
print(s.pop() in {2, 3})
```

---

## 2. Why does it exist?

Items must be taken out as they are processed or become invalid.

---

## 3. When should I use it?

Use `discard` for "remove if present", `remove` when it must be present, `pop` to take any item, `clear` to empty.

---

## 4. How does it work?

| Method | Missing item |
|---|---|
| `remove(x)` | `KeyError` |
| `discard(x)` | no error |
| `pop()` | removes and returns an arbitrary item; `KeyError` if empty |
| `clear()` | empties the set |

```python
s = {1, 2, 3}
s.discard(99)                # fine
# s.remove(99)               # KeyError: 99
item = s.pop()
```

### Remove by condition

```python
s = {n for n in s if n > 1}    # rebuild
```

### Set difference

```python
s -= {2, 3}
```

---

## 5. Syntax and rules

```text
s.remove(x)   s.discard(x)   s.pop()   s.clear()   s -= other
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Safe remove

```python
tags = {"a", "b"}
tags.discard("z")
print(tags)
```

### Example 2: Take one

```python
queue = {5}
print(queue.pop(), len(queue))
```

### Example 3: Remove several

```python
s = {1, 2, 3, 4}
s -= {2, 4}
print(s)
```

### Example 4: Practice

Remove all even numbers from a set.

---

## 8. Common mistakes

### Mistake 1: `remove` on a missing item.

### Mistake 2: Expecting `pop` to take the smallest item.

### Mistake 3: Removing while iterating.

---

## 9. Edge cases

### 1. `pop` is arbitrary.

### 2. `discard` returns `None`.

### 3. Empty set `pop()` raises `KeyError`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| discard() / remove() / pop() | Method notes |
| Difference | `-` |
| Adding Elements | Opposite |
| Set Comprehensions | Filter |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can remove safely.
- [ ] I know `pop` is arbitrary.
