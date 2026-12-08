---
title: "Tuple Methods"
type: python-concept
level: 2
topic: 10
tags: [tuple-methods]
---

## 1. What is it?

**Tuples have only two methods: `count()` and `index()`. Because tuples cannot change, there are no methods that add or remove items.**

```python
t = (1, 2, 2, 3)
print(t.count(2))
print(t.index(3))
```

Output:

```text
2
3
```

---

## 2. Why does it exist?

Immutable types need fewer methods. Everything else is done with operators and built-in functions.

---

## 3. When should I use it?

Use `count` and `index` for searching. Use `len`, `sorted`, `min`, `max`, `sum`, `in` and slicing for the rest.

---

## 4. How does it work?

| Tool | Meaning |
|---|---|
| `t.count(x)` | Number of items equal to `x` |
| `t.index(x[, start[, end]])` | Position of first `x` (`ValueError` if missing) |
| `len(t)` | Number of items |
| `x in t` | Membership |
| `t + u`, `t * n` | New tuples |
| `sorted(t)` | New **list**, sorted |
| `min(t)`, `max(t)`, `sum(t)` | Summary values |
| `tuple(reversed(t))` | Reversed tuple |

```python
t = (3, 1, 2)
print(sorted(t))              # [1, 2, 3]  (a list)
print(tuple(sorted(t)))       # (1, 2, 3)
```

The detailed notes for `count()` and `index()` are in the `Tuple Methods` folder.

---

## 5. Syntax and rules

```text
tuple.count(value)
tuple.index(value[, start[, end]])
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Both methods

```python
votes = ("A", "B", "A", "C")
print(votes.count("A"), votes.index("C"))
```

### Example 2: Sorted tuple

```python
print(tuple(sorted((3, 1, 2))))
```

### Example 3: Reverse

```python
print(tuple(reversed((1, 2, 3))))
```

### Example 4: Practice

Find the most common item of a tuple using `count`.

---

## 8. Common mistakes

### Mistake 1: Looking for `append` on a tuple.

### Mistake 2: Expecting `sorted(t)` to return a tuple.

### Mistake 3: Not handling `ValueError` from `index`.

---

## 9. Edge cases

### 1. `count` never raises an error.

### 2. Methods use `==` comparison.

### 3. Named tuples add extra methods like `_asdict`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| List Methods | Many more |
| count() / index() | Detailed notes |
| sorted() | Built-in function |
| Tuple Immutability | Why few methods |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I know both tuple methods.
- [ ] I can use built-ins for the rest.
