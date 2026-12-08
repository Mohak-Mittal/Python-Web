---
title: "copy()"
type: python-method
level: 2
topic: 11
tags: [copy]
---

## 1. What is it?

**`copy()` returns a shallow copy of the dictionary: a new dict with the same keys and values.**

```python
a = {"x": 1}
b = a.copy()
b["y"] = 2
print(a, b)
```

Output:

```text
{'x': 1} {'x': 1, 'y': 2}
```

---

## 2. Why does it exist?

`copy()` solves a common dictionary task in one call, so you do not need to write a loop or extra checks.

---

## 3. When should I use it?

Use `copy()` whenever its job matches what you need. Check the notes on edge cases first.

---

## 4. How does it work?

```python
a = {"list": [1, 2]}
b = a.copy()
b["list"].append(3)
print(a)             # {'list': [1, 2, 3]}  (inner list shared)
```

For nested data use `copy.deepcopy(a)`.

Equivalent shallow copies: `dict(a)` and `{**a}`.

---

## 5. Syntax and rules

```text
dict.copy()
```

---

## 6. Parameters and return values

No parameters. Returns a new `dict`.

---

## 7. My practical examples

### Example 1: Safe change

```python
defaults = {"theme": "light"}
mine = defaults.copy()
mine["theme"] = "dark"
print(defaults, mine)
```

### Example 2: Other ways

```python
a = {"k": 1}
print(dict(a) == a, {**a} == a)
```

### Example 3: Practice

Show that a shallow copy shares an inner list.

---

## 8. Common mistakes

### Mistake 1: Assuming `copy` is deep.

### Mistake 2: Using `b = a` for copying.

### Mistake 3: Modifying shared inner objects.

---

## 9. Edge cases

### 1. Order is kept.

### 2. O(n).

### 3. Values are shared references.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Shallow Copy | Concept |
| Deep Copy | Nested data |
| Dictionary Unpacking | `{**a}` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `copy()` correctly.
- [ ] I know its return value and edge cases.
