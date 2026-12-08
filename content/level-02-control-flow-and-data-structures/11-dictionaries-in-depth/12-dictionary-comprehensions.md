---
title: "Dictionary Comprehensions"
type: python-concept
level: 2
topic: 11
tags: [dictionary-comprehensions]
---

## 1. What is it?

**A dictionary comprehension builds a new dictionary in one expression: `{key: value for item in iterable}`.**

```python
squares = {n: n * n for n in range(1, 5)}
print(squares)
```

Output:

```text
{1: 1, 2: 4, 3: 9, 4: 16}
```

---

## 2. Why does it exist?

It replaces loops that fill dictionaries with a short, clear line.

---

## 3. When should I use it?

Use it to transform, filter, invert or build dictionaries from lists and other dictionaries.

---

## 4. How does it work?

```python
words = ["apple", "fig", "kiwi"]
print({w: len(w) for w in words})                 # {'apple': 5, 'fig': 3, 'kiwi': 4}
```

### Filter

```python
prices = {"a": 10, "b": 50, "c": 30}
print({k: v for k, v in prices.items() if v > 20})     # {'b': 50, 'c': 30}
```

### Transform values

```python
print({k: v * 2 for k, v in prices.items()})
```

### Invert

```python
print({v: k for k, v in prices.items()})
```

### From two lists

```python
keys, vals = ["x", "y"], [1, 2]
print({k: v for k, v in zip(keys, vals)})
```

### With conditional expression

```python
print({n: ("even" if n % 2 == 0 else "odd") for n in range(4)})
```

### Duplicate keys

Later items overwrite earlier ones.

---

## 5. Syntax and rules

```text
{key_expr: value_expr for item in iterable}
{k: v for k, v in d.items() if condition}
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Letter positions

```python
print({c: i for i, c in enumerate("abc")})
```

### Example 2: Remove None values

```python
d = {"a": 1, "b": None}
print({k: v for k, v in d.items() if v is not None})
```

### Example 3: Count words

```python
text = "a b a"
print({w: text.split().count(w) for w in set(text.split())})
```

### Example 4: Practice

Create a dictionary from a sentence that maps each word to its length, keeping only words longer than 3.

---

## 8. Common mistakes

### Mistake 1: Using `[ ]` or `( )` instead of `{ }`.

### Mistake 2: Forgetting `.items()` when looping over a dict.

### Mistake 3: Overly complex expressions.

---

## 9. Edge cases

### 1. Later keys override earlier ones.

### 2. Keys must be hashable.

### 3. Loop variables stay inside the comprehension.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| List Comprehensions | Similar idea |
| Set Comprehensions | `{x for x in ...}` |
| dict(zip()) | Alternative |
| Dictionary Iteration | `.items()` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can build, filter and invert dicts.
- [ ] I know when a loop is clearer.
