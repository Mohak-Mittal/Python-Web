---
title: "Dictionary Comprehensions"
type: python-concept
level: 3
topic: 16
tags: [dictionary-comprehensions]
---

## 1. What is it?

**A dictionary comprehension builds a dictionary in one expression: `{key: value for item in iterable}`.**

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

It creates, filters, inverts and transforms dictionaries without loops.

---

## 3. When should I use it?

Use it to build lookups, invert mappings, filter by condition and transform keys or values.

---

## 4. How does it work?

```python
words = ["apple", "fig", "kiwi"]
print({w: len(w) for w in words})                    # {'apple': 5, 'fig': 3, 'kiwi': 4}

prices = {"a": 10, "b": 50, "c": 30}
print({k: v for k, v in prices.items() if v > 20})  # filter
print({k: v * 2 for k, v in prices.items()})        # change values
print({v: k for k, v in prices.items()})            # invert
print({k.upper(): v for k, v in prices.items()})    # change keys
```

### From two lists

```python
print({k: v for k, v in zip("ab", [1, 2])})
```

### Duplicate keys

The last value wins.

### Conditional value

```python
print({n: "even" if n % 2 == 0 else "odd" for n in range(4)})
```

---

## 5. Syntax and rules

```text
{key_expr: value_expr for item in iterable}
{k: v for k, v in mapping.items() if condition}
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Index of letters

```python
print({c: i for i, c in enumerate("abc")})
```

### Example 2: Remove None values

```python
d = {"a": 1, "b": None}
print({k: v for k, v in d.items() if v is not None})
```

### Example 3: Count

```python
text = "banana"
print({c: text.count(c) for c in set(text)})
```

### Example 4: Practice

Make a dictionary of words longer than 3 letters mapped to their lengths.

---

## 8. Common mistakes

### Mistake 1: Using `[ ]` or `( )`.

### Mistake 2: Forgetting `.items()`.

### Mistake 3: Inverting with duplicate values (data lost).

---

## 9. Edge cases

### 1. Keys must be hashable.

### 2. Later duplicates overwrite earlier.

### 3. Variables do not leak.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Dictionaries in Depth (Level 02) | The type |
| List Comprehensions | Same idea |
| Set Comprehensions | `{x for x in ...}` |
| zip() | Pairs for dicts |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can build, filter and invert dictionaries.
- [ ] I know the key rules.
