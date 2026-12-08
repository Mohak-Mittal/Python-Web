---
title: "Adding Elements"
type: python-concept
level: 2
topic: 9
tags: [adding-elements]
---

## 1. What is it?

**Adding elements puts new items into a list. Python offers `append`, `insert`, `extend`, `+` and `+=`.**

```python
x = [1, 2]
x.append(3)
x.insert(0, 0)
x.extend([4, 5])
print(x)
```

Output:

```text
[0, 1, 2, 3, 4, 5]
```

---

## 2. Why does it exist?

Lists grow as data arrives. You need the right tool to add one item, many items, or an item at a position.

---

## 3. When should I use it?

Use `append` for one item at the end, `extend` for many, `insert` for a position.

---

## 4. How does it work?

| Method | Adds | Speed |
|---|---|---|
| `x.append(v)` | one item at the end | fast |
| `x.extend(it)` | all items of an iterable | fast |
| `x.insert(i, v)` | one item at index `i` | slower (shifts items) |
| `x + y` | new list | copies |
| `x += y` | like `extend` | in place |

```python
a = [1]
a.append([2, 3])      # [1, [2, 3]]  (one item, a list)
b = [1]
b.extend([2, 3])      # [1, 2, 3]    (items added)
```

### `+` makes a new list

```python
c = [1, 2] + [3]
```

### Slice assignment inserts too

```python
x = [1, 4]
x[1:1] = [2, 3]
print(x)               # [1, 2, 3, 4]
```

---

## 5. Syntax and rules

```text
x.append(item)
x.extend(iterable)
x.insert(index, item)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Collect results

```python
out = []
for n in range(3):
    out.append(n * n)
print(out)
```

### Example 2: Merge

```python
a, b = [1, 2], [3, 4]
a.extend(b)
print(a)
```

### Example 3: Insert at the front

```python
queue = [2, 3]
queue.insert(0, 1)
print(queue)
```

### Example 4: Practice

Build a list of the first 10 even numbers using `append`.

---

## 8. Common mistakes

### Mistake 1: Using `append` when you meant `extend`

Nested list.

### Mistake 2: `x = x.append(1)`

`append` returns `None`.

### Mistake 3: Inserting at the front in big loops

Slow; use `deque`.

---

## 9. Edge cases

### 1. `insert` with a large index adds at the end.

### 2. `extend` accepts any iterable (even strings: adds characters).

### 3. `+=` with a string on a list extends by characters.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| append() / extend() / insert() | Method notes |
| List Concatenation | `+` |
| collections.deque | Fast at both ends |
| Removing Elements | The opposite |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can add items in all ways.
- [ ] I know `append` returns `None`.
