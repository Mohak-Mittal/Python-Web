---
title: "Adding Elements"
type: python-concept
level: 2
topic: 12
tags: [adding-elements]
---

## 1. What is it?

**Adding elements to a set uses `add()` for one item and `update()` for many items.**

```python
s = {1, 2}
s.add(3)
s.update([3, 4, 5])
print(s)
```

Output:

```text
{1, 2, 3, 4, 5}
```

---

## 2. Why does it exist?

Sets grow as unique data arrives.

---

## 3. When should I use it?

Use `add` for one item, `update` (or `|=`) for several.

---

## 4. How does it work?

```python
s = set()
s.add("a")
s.add("a")                  # no effect
s.update("bc", [1, 2])      # adds characters 'b', 'c' and 1, 2
s |= {10, 20}               # same as update
print(sorted(map(str, s)))
```

`add` returns `None`. Adding an existing item changes nothing and raises no error.

### Union creates a new set

```python
t = s | {99}
```

---

## 5. Syntax and rules

```text
s.add(item)
s.update(*iterables)
s |= other
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Collect unique

```python
seen = set()
for ch in "hello":
    seen.add(ch)
print(sorted(seen))
```

### Example 2: Merge

```python
a, b = {1, 2}, {2, 3}
a.update(b)
print(a)
```

### Example 3: Practice

Read words until `"stop"` and store the unique ones.

---

## 8. Common mistakes

### Mistake 1: `s.add([1, 2])`

Unhashable.

### Mistake 2: Using `update` with a string by accident (adds characters).

### Mistake 3: `s = s.add(1)` sets `s` to `None`.

---

## 9. Edge cases

### 1. Adding existing items is silent.

### 2. `update` accepts any iterables.

### 3. Order of a set is not kept.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| add() / update() | Method notes |
| Union | New set |
| Set Creation | Ways |
| Removing Elements | Opposite |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can add one or many items.
- [ ] I avoid the string trap.
