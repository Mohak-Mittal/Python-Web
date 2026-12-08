---
title: "Empty Sets"
type: python-concept
level: 2
topic: 12
tags: [empty-sets]
---

## 1. What is it?

**An empty set has no items. You must write it as `set()`, because `{}` creates an empty dictionary.**

```python
s = set()
print(len(s), type(s), type({}))
```

Output:

```text
0 <class 'set'> <class 'dict'>
```

---

## 2. Why does it exist?

Many programs start with an empty set and add unique items later, such as visited pages or seen values.

---

## 3. When should I use it?

Create one before a loop that collects unique items.

---

## 4. How does it work?

```python
seen = set()
for n in [1, 2, 1, 3]:
    if n in seen:
        print("duplicate", n)
    seen.add(n)
print(seen)
```

### Check empty

```python
if not seen:
    print("nothing yet")
```

An empty set is falsy.

---

## 5. Syntax and rules

```text
set()
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Collect

```python
vowels = set()
for ch in "education":
    if ch in "aeiou":
        vowels.add(ch)
print(sorted(vowels))
```

### Example 2: Type check

```python
print(type({}), type(set()))
```

### Example 3: Practice

Collect the unique first letters of a list of words.

---

## 8. Common mistakes

### Mistake 1: Writing `s = {}`.

### Mistake 2: Calling `.add` on a dict.

### Mistake 3: Forgetting empty sets are falsy.

---

## 9. Edge cases

### 1. `{*()}` also makes an empty set (rare).

### 2. `set() == frozenset()` is `True`.

### 3. Each `set()` is a new object.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Set Creation | Other ways |
| add() | Add items |
| Empty Dictionaries | `{}` |
| Falsy Values | Empty set |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I always write `set()` for empty sets.
- [ ] I can fill a set in a loop.
