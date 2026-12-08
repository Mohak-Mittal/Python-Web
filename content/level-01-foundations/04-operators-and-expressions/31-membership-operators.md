---
title: "Membership Operators"
type: python-concept
level: 1
topic: 4
tags: [membership-operators]
---

## 1. What is it?

**Membership operators test whether a value is inside a collection (list, tuple, string, set, dict, range). Python has two: `in` and `not in`.**

```python
print(3 in [1, 2, 3])          # True
print("a" in "banana")         # True
print("x" not in "banana")     # True
```

---

## 2. Why does it exist?

"Is this item in that group?" is one of the most common questions in programming, and these operators answer it in a very readable way.

---

## 3. When should I use it?

Use them to check items in lists, letters in strings, keys in dictionaries, and as loop partner (`for x in items`).

---

## 4. How does it work?

### Different containers

```python
print(2 in [1, 2, 3])            # list
print("ell" in "hello")          # substring in a string
print("name" in {"name": 1})     # dict checks KEYS
print(1 in {"name": 1})          # False (1 is a value, not a key)
print(4 in range(0, 10, 2))      # True
```

### Speed

| Container | Check speed |
|---|---|
| list / tuple / string | Slower: looks through items one by one |
| set / dict | Very fast: uses hashing |

```python
allowed = {"red", "green", "blue"}      # use a set for many checks
print("red" in allowed)
```

### Dictionary values and items

```python
d = {"a": 1}
print(1 in d.values())
print(("a", 1) in d.items())
```

### How it works inside

`x in y` calls `y.__contains__(x)`. If that does not exist, Python loops using `__iter__`.

---

## 5. Syntax and rules

```text
item in container
item not in container
```

---

## 6. Parameters and return values

Return `bool`.

---

## 7. My practical examples

### Example 1: Vowel check

```python
letter = "e"
print(letter in "aeiou")
```

### Example 2: Valid choice

```python
choice = "yes"
if choice in ("yes", "y"):
    print("Confirmed")
```

### Example 3: Count common items

```python
a = [1, 2, 3, 4]
b = [3, 4, 5]
print([x for x in a if x in b])
```

Output:

```text
[3, 4]
```

### Example 4: Practice

Check whether a sentence contains any of the words in a banned list.

---

## 8. Common mistakes

### Mistake 1: Expecting `in` on a dict to look at values

It checks keys.

### Mistake 2: Using a long list for many checks

Convert it to a set.

### Mistake 3: `1 in "123"`

`TypeError`; the left side must be a string for string containers.

---

## 9. Edge cases

### 1. Empty string is in every string

`"" in "abc"` is `True`.

### 2. Uses `==` and identity

`float("nan") in [float("nan")]` can be `False`, unless it is the same object.

### 3. Nested lists

`[1] in 1], [2` is `True`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| in | Positive test |
| not in | Negative test |
| for loop | Also uses `in` |
| set / dict | Fast membership |
| __contains__ | Special method |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `in` with all common containers.
- [ ] I know dict membership is by key.
- [ ] I know sets are fastest.
