---
title: "items()"
type: python-method
level: 2
topic: 11
tags: [items]
---

## 1. What is it?

**`items()` returns a view of the dictionary's `(key, value)` pairs.**

```python
d = {"a": 1, "b": 2}
for k, v in d.items():
    print(k, v)
```

Output:

```text
a 1
b 2
```

---

## 2. Why does it exist?

`items()` solves a common dictionary task in one call, so you do not need to write a loop or extra checks.

---

## 3. When should I use it?

Use `items()` whenever its job matches what you need. Check the notes on edge cases first.

---

## 4. How does it work?

```python
print(list(d.items()))              # [('a', 1), ('b', 2)]
print(("a", 1) in d.items())        # True
print(dict(d.items()) == d)         # True
```

The view is **live**: it reflects later changes.

Sort by value:

```python
print(sorted(d.items(), key=lambda kv: kv[1], reverse=True))
```

---

## 5. Syntax and rules

```text
dict.items()
```

---

## 6. Parameters and return values

No parameters. Returns a `dict_items` view.

---

## 7. My practical examples

### Example 1: Report

```python
prices = {"pen": 10, "bag": 600}
for name, p in prices.items():
    print(f"{name}: {p}")
```

### Example 2: Filter

```python
print({k: v for k, v in prices.items() if v > 100})
```

### Example 3: Practice

Print the dictionary sorted by value, highest first.

---

## 8. Common mistakes

### Mistake 1: Forgetting `.items()` in `for k, v in d`.

### Mistake 2: Changing the size during the loop.

### Mistake 3: Expecting a list.

---

## 9. Edge cases

### 1. Supports set-like operations if values are hashable.

### 2. Live view.

### 3. Order is insertion order.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| keys() / values() | Other views |
| Dictionary Views | Concept |
| Dictionary Iteration | Loops |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `items()` correctly.
- [ ] I know its return value and edge cases.
