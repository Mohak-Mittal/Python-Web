---
title: "update()"
type: python-method
level: 2
topic: 12
tags: [update]
---

## 1. What is it?

**`update(*others)` adds all items from the other iterables to the set, in place.**

```python
s = {1, 2}
s.update([2, 3], {4}, "ab")
print(sorted(map(str, s)))
```

Output:

```text
['1', '2', '3', '4', 'a', 'b']
```

---

## 2. Why does it exist?

`update()` does one set job in a single call, so you avoid writing loops.

---

## 3. When should I use it?

Use `update()` when its job matches your need. Check the edge cases before relying on it.

---

## 4. How does it work?

```python
s = {1}
s |= {2, 3}              # operator form (sets only)
print(s.update([9]))     # None
```

Adds items one by one, ignoring duplicates.

---

## 5. Syntax and rules

```text
set.update(*others)
a |= b
```

---

## 6. Parameters and return values

`*others` are iterables. Returns `None`.

---

## 7. My practical examples

### Example 1: Collect words

```python
words = set()
for line in ["a b", "b c"]:
    words.update(line.split())
print(sorted(words))
```

### Example 2: Merge

```python
a = {1}
a.update({2}, {3})
print(a)
```

### Example 3: Practice

Build one set of all letters used in a list of words.

---

## 8. Common mistakes

### Mistake 1: Passing a single string expecting a whole item

It adds characters.

### Mistake 2: Expecting a return value.

### Mistake 3: Passing a non-iterable like `5`.

---

## 9. Edge cases

### 1. In place.

### 2. Accepts any iterables.

### 3. O(total items added).

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| union() | New set |
| add() | One item |
| Adding Elements | Overview |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `update()` correctly.
- [ ] I know its return value and edge cases.
