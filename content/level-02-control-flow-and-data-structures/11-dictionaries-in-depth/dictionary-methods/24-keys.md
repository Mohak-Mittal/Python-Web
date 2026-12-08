---
title: "keys()"
type: python-method
level: 2
topic: 11
tags: [keys]
---

## 1. What is it?

**`keys()` returns a view of the dictionary's keys.**

```python
d = {"a": 1, "b": 2}
print(list(d.keys()))
```

Output:

```text
['a', 'b']
```

---

## 2. Why does it exist?

`keys()` solves a common dictionary task in one call, so you do not need to write a loop or extra checks.

---

## 3. When should I use it?

Use `keys()` whenever its job matches what you need. Check the notes on edge cases first.

---

## 4. How does it work?

```python
print("a" in d.keys(), "a" in d)      # True True (same, `in d` is shorter)
for k in d.keys():
    print(k)

x = {"a": 1, "b": 2}
y = {"b": 3, "c": 4}
print(x.keys() & y.keys())              # {'b'}
print(x.keys() - y.keys())              # {'a'}
```

The view is live and supports set operations.

---

## 5. Syntax and rules

```text
dict.keys()
```

---

## 6. Parameters and return values

No parameters. Returns a `dict_keys` view.

---

## 7. My practical examples

### Example 1: Sorted keys

```python
print(sorted({"b": 1, "a": 2}.keys()))
```

### Example 2: Common keys

```python
print(sorted({"a": 1, "b": 2}.keys() & {"b": 0}.keys()))
```

### Example 3: Practice

Find the keys that exist in one dictionary but not in another.

---

## 8. Common mistakes

### Mistake 1: Indexing the view `d.keys()[0]`.

### Mistake 2: Expecting a snapshot.

### Mistake 3: Changing the dict while looping the view.

---

## 9. Edge cases

### 1. `for k in d` is the same as `for k in d.keys()`.

### 2. Views compare like sets.

### 3. `list(d)` also gives keys.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| values() / items() | Other views |
| Dictionary Views | Concept |
| Set operations | `&`, `-`, `|` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `keys()` correctly.
- [ ] I know its return value and edge cases.
