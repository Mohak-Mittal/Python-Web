---
title: "zip()"
type: python-function
level: 2
topic: 7
tags: [zip]
---

## 1. What is it?

**`zip()` pairs up items from two or more iterables so you can loop over them together.**

```python
names = ["Asha", "Ravi"]
marks = [90, 80]
for n, m in zip(names, marks):
    print(n, m)
```

Output:

```text
Asha 90
Ravi 80
```

---

## 2. Why does it exist?

Related data often lives in separate lists. `zip` walks through them in step without index handling.

---

## 3. When should I use it?

Use it for parallel lists, building dictionaries from two lists, and comparing items side by side.

---

## 4. How does it work?

`zip(a, b, c)` yields tuples `(a0, b0, c0)`, `(a1, b1, c1)`, ...

### Stops at the shortest

```python
print(list(zip([1, 2, 3], ["a", "b"])))
```

Output:

```text
[(1, 'a'), (2, 'b')]
```

### Strict mode (Python 3.10+)

```python
list(zip([1, 2, 3], ["a", "b"], strict=True))    # ValueError
```

### Unzip

```python
pairs = [(1, "a"), (2, "b")]
nums, letters = zip(*pairs)
print(nums, letters)
```

Output:

```text
(1, 2) ('a', 'b')
```

### Make a dictionary

```python
keys = ["x", "y"]
values = [1, 2]
print(dict(zip(keys, values)))
```

Output:

```text
{'x': 1, 'y': 2}
```

### Longer padding

Use `itertools.zip_longest` to fill missing items.

---

## 5. Syntax and rules

```text
zip(*iterables, strict=False)
```

---

## 6. Parameters and return values

Returns a lazy iterator of tuples. `strict=True` raises `ValueError` if lengths differ.

---

## 7. My practical examples

### Example 1: Dot product

```python
a, b = [1, 2, 3], [4, 5, 6]
print(sum(x * y for x, y in zip(a, b)))
```

Output:

```text
32
```

### Example 2: Three lists

```python
for n, a, c in zip(["A", "B"], [20, 30], ["X", "Y"]):
    print(n, a, c)
```

### Example 3: Transpose

```python
matrix = 1, 2], [3, 4], [5, 6
print(list(zip(*matrix)))
```

Output:

```text
[(1, 3, 5), (2, 4, 6)]
```

### Example 4: Practice

Build a dictionary of names and ages from two lists.

---

## 8. Common mistakes

### Mistake 1: Silent data loss

Unequal lengths are cut short.

### Mistake 2: Using the zip twice

It is an iterator and is used up.

### Mistake 3: Forgetting `list()` to display

Prints `<zip object ...>`.

---

## 9. Edge cases

### 1. `zip()` with no arguments is empty.

### 2. Works with any iterables, including strings and ranges.

### 3. `strict=True` needs Python 3.10+.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| enumerate() | Index and item |
| dict() | Build dictionaries from pairs |
| itertools.zip_longest | Pads shorter inputs |
| Iterable Unpacking | Used with `*` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can zip lists and build dicts.
- [ ] I know the shortest-wins rule.
