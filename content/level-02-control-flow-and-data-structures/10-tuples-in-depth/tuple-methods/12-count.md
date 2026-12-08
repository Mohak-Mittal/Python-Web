---
title: "count()"
type: python-method
level: 2
topic: 10
tags: [count]
---

## 1. What is it?

**`count()` returns how many times a value appears in the tuple.**

```python
t = (1, 2, 1, 3, 1)
print(t.count(1))
```

Output:

```text
3
```

---

## 2. Why does it exist?

It counts occurrences without writing a loop.

---

## 3. When should I use it?

Use it for counting one value. For all values use `collections.Counter`.

---

## 4. How does it work?

```python
colours = ("red", "blue", "red")
print(colours.count("red"))      # 2
print(colours.count("green"))    # 0 (no error)
print((1, True, 1.0).count(1))   # 3 (1 == True == 1.0)
```

Cost: O(n).

---

## 5. Syntax and rules

```text
tuple.count(value)
```

---

## 6. Parameters and return values

`value` is compared with `==`. Returns an `int`.

---

## 7. My practical examples

### Example 1: Duplicates

```python
t = (4, 5, 4)
print(t.count(4) > 1)
```

### Example 2: Percentage

```python
answers = ("y", "n", "y", "y")
print(answers.count("y") / len(answers))
```

### Example 3: Missing

```python
print(("a",).count("z"))
```

### Example 4: Practice

Find the item that appears most often in a tuple.

---

## 8. Common mistakes

### Mistake 1: Expecting an error for missing values.

### Mistake 2: Using it repeatedly for all items

Use `Counter`.

### Mistake 3: Forgetting `1 == True`.

---

## 9. Edge cases

### 1. Uses `==`.

### 2. Always returns a non-negative int.

### 3. Lists and strings have `count` too.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| index() | Position |
| List count() | Same method |
| Counter | Count everything |
| Tuple Methods | Overview |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can count items in tuples.
- [ ] I know about `Counter`.
