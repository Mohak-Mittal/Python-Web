---
title: "values()"
type: python-method
level: 2
topic: 11
tags: [values]
---

## 1. What is it?

**`values()` returns a view of the dictionary's values.**

```python
d = {"a": 1, "b": 2}
print(list(d.values()))
print(sum(d.values()))
```

Output:

```text
[1, 2]
3
```

---

## 2. Why does it exist?

`values()` solves a common dictionary task in one call, so you do not need to write a loop or extra checks.

---

## 3. When should I use it?

Use `values()` whenever its job matches what you need. Check the notes on edge cases first.

---

## 4. How does it work?

```python
print(2 in d.values())              # True  (O(n))
print(max(d.values()))              # 2
v = d.values()
d["c"] = 3
print(len(v))                       # 3 (live view)
# v[0]                              # TypeError
print(list(v)[0])
```

Values may repeat and are not required to be hashable.

---

## 5. Syntax and rules

```text
dict.values()
```

---

## 6. Parameters and return values

No parameters. Returns a `dict_values` view.

---

## 7. My practical examples

### Example 1: Total

```python
prices = {"a": 10, "b": 20}
print(sum(prices.values()))
```

### Example 2: Unique values

```python
print(set({"x": 1, "y": 1}.values()))
```

### Example 3: Practice

Find the largest value and the key that holds it.

---

## 8. Common mistakes

### Mistake 1: Indexing the view.

### Mistake 2: Using `in d` to test values (that checks keys).

### Mistake 3: Expecting a list.

---

## 9. Edge cases

### 1. Live view.

### 2. `in` on values is slow (O(n)).

### 3. No set operations on values.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| keys() / items() | Other views |
| Dictionary Values | Concept |
| max() / sum() | Summaries |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `values()` correctly.
- [ ] I know its return value and edge cases.
