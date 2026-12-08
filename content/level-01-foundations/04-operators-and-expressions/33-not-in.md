---
title: "not in"
type: python-operator
level: 1
topic: 4
tags: [not-in]
---

## 1. What is it?

**`not in` returns `True` if a value is not found inside a container.**

```python
print(5 not in [1, 2, 3])        # True
print("z" not in "python")       # True
```

---

## 2. Why does it exist?

Often you want to act only when something is missing: add a new item, show an error, create a key.

---

## 3. When should I use it?

Use `not in` to add only new items, to validate input, and to detect missing keys.

---

## 4. How does it work?

### Usage

```python
cart = ["pen", "book"]
item = "bag"

if item not in cart:
    cart.append(item)
print(cart)
```

### Preferred spelling

```python
if x not in items:        # good
if not x in items:        # works, but less readable
```

### Missing keys

```python
config = {"mode": "fast"}
if "debug" not in config:
    config["debug"] = False
print(config)
```

### Filtering

```python
banned = {"spam", "scam"}
words = ["hello", "spam", "world"]
print([w for w in words if w not in banned])
```

Output:

```text
['hello', 'world']
```

---

## 5. Syntax and rules

```text
x not in container
```

---

## 6. Parameters and return values

Returns `bool`; always the opposite of `x in container`.

---

## 7. My practical examples

### Example 1: Unique add

```python
tags = []
for t in ["a", "b", "a"]:
    if t not in tags:
        tags.append(t)
print(tags)
```

### Example 2: Invalid choice

```python
choice = "maybe"
if choice not in ("yes", "no"):
    print("Please answer yes or no")
```

### Example 3: Missing letters

```python
word = "python"
print([c for c in "aeiou" if c not in word])
```

### Example 4: Practice

Print the numbers from 1 to 10 that are not in a given list.

---

## 8. Common mistakes

### Mistake 1: Writing `not x in y` in a confusing way

Use `x not in y`.

### Mistake 2: Using it on huge lists inside loops

Slow. Use a set.

### Mistake 3: Forgetting case

`"A" not in "abc"` is `True`.

---

## 9. Edge cases

### 1. `not in` on empty container is always True

`1 not in []`.

### 2. Dict checks keys only

`1 not in {"a": 1}` is `True`.

### 3. Single operator

Like `is not`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| in | Positive form |
| is not | Identity version |
| not | Logical negation |
| set | Fast membership |
| Dictionary | Key membership |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I use `not in` to avoid duplicates.
- [ ] I use sets for speed.
- [ ] I write `x not in y` style.
