---
title: "Tuples as Dictionary Keys"
type: python-concept
level: 2
topic: 10
tags: [tuples-as-dictionary-keys]
---

## 1. What is it?

**Tuples can be dictionary keys (and set members) because they are hashable, provided all their items are hashable.**

```python
distance = {("Delhi", "Agra"): 233, ("Delhi", "Jaipur"): 281}
print(distance[("Delhi", "Agra")])
```

Output:

```text
233
```

---

## 2. Why does it exist?

A key made from several parts (coordinates, pairs, composite IDs) needs an immutable, hashable type. Tuples are ideal.

---

## 3. When should I use it?

Use tuple keys for grids (`(row, col)`), pair lookups, caches keyed by several arguments, and sets of points.

---

## 4. How does it work?

```python
grid = {}
grid[(0, 0)] = "X"
grid[(1, 2)] = "O"
print(grid.get((1, 2)))          # O
print((0, 0) in grid)            # True
```

### Sets of tuples

```python
visited = {(0, 0), (0, 1)}
print((0, 1) in visited)
```

### Not all tuples are hashable

```python
# {(1, [2, 3]): "x"}              # TypeError: unhashable type: 'list'
print(hash((1, 2)))               # works
```

### Cache by arguments

```python
cache = {}
def power(a, b):
    key = (a, b)
    if key not in cache:
        cache[key] = a ** b
    return cache[key]
```

---

## 5. Syntax and rules

```text
d[(a, b)] = value
(a, b) in d
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Grid

```python
cells = {(0, 0): "start", (2, 3): "goal"}
print(cells[(2, 3)])
```

### Example 2: Neighbours

```python
pos = (1, 1)
print([(pos[0] + dx, pos[1] + dy) for dx, dy in [(0, 1), (1, 0)]])
```

### Example 3: Unique pairs

```python
pairs = {(1, 2), (2, 1), (1, 2)}
print(len(pairs))
```

Output:

```text
2
```

### Example 4: Practice

Count how many times each `(x, y)` point appears in a list of points.

---

## 8. Common mistakes

### Mistake 1: Using a tuple with a list inside as a key.

### Mistake 2: Using lists as keys.

### Mistake 3: Forgetting brackets in `d[1, 2]`

It works, but is a tuple key `(1, 2)`.

---

## 9. Edge cases

### 1. `d[1, 2]` is the same as `d[(1, 2)]`.

### 2. Equal tuples have equal hashes.

### 3. Order matters: `(1, 2)` differs from `(2, 1)`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Hashable Dictionary Keys | Rules |
| Tuple Immutability | Why they work |
| Sets | Tuples as members |
| Dictionaries | Keys and values |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use tuples as keys and set members.
- [ ] I know the hashability rule.
