---
title: "Removing Elements"
type: python-concept
level: 2
topic: 9
tags: [removing-elements]
---

## 1. What is it?

**Removing elements takes items out of a list. Python offers `remove`, `pop`, `del` and `clear`.**

```python
x = [10, 20, 30, 20]
x.remove(20)         # first 20
x.pop()              # last item
del x[0]             # by index
print(x)
```

Output:

```text
[30]
```

---

## 2. Why does it exist?

Items must be taken out when they are processed, expire or are no longer valid.

---

## 3. When should I use it?

Use `remove` to delete by value, `pop` to delete and get an item, `del` to delete by index or slice, `clear` to empty the list.

---

## 4. How does it work?

| Tool | Deletes | Returns |
|---|---|---|
| `x.remove(v)` | first item equal to `v` | `None` (error if missing) |
| `x.pop()` | last item | the item |
| `x.pop(i)` | item at index `i` | the item |
| `del x[i]` | item at index | nothing |
| `del x[a:b]` | a slice | nothing |
| `x.clear()` | everything | `None` |

### Remove all matches (build a new list)

```python
x = [1, 2, 1, 3, 1]
x = [n for n in x if n != 1]
print(x)               # [2, 3]
```

### Do not remove while looping

```python
for n in x[:]:          # loop over a copy
    if n > 2:
        x.remove(n)
```

---

## 5. Syntax and rules

```text
x.remove(value)
x.pop([index])
del x[index]    del x[a:b]
x.clear()
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Stack

```python
stack = [1, 2, 3]
print(stack.pop(), stack)
```

### Example 2: Safe remove

```python
x = [1, 2]
if 5 in x:
    x.remove(5)
```

### Example 3: Delete slice

```python
y = list(range(6))
del y[1:4]
print(y)
```

Output:

```text
[0, 4, 5]
```

### Example 4: Practice

Remove all negative numbers from a list.

---

## 8. Common mistakes

### Mistake 1: `remove` on a missing value

`ValueError`.

### Mistake 2: `pop` from an empty list

`IndexError`.

### Mistake 3: Removing while iterating

Items are skipped.

---

## 9. Edge cases

### 1. `remove` deletes only the first match.

### 2. `del x[i]` returns nothing.

### 3. Removing from the front is slow for big lists.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| remove() / pop() / clear() | Method notes |
| del | Statement |
| List Comprehensions | Filter to a new list |
| deque | Fast front removal |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can remove by value, index and slice.
- [ ] I filter safely.
