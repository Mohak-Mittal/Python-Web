---
title: "Key-Value Pairs"
type: python-concept
level: 2
topic: 11
tags: [key-value-pairs]
---

## 1. What is it?

**A key-value pair is one entry in a dictionary: a key linked to its value, written `key: value`.**

```python
d = {"name": "Asha", "age": 21}
for key, value in d.items():
    print(key, "->", value)
```

Output:

```text
name -> Asha
age -> 21
```

---

## 2. Why does it exist?

Treating a key and its value as one unit lets you loop, filter and rebuild dictionaries easily.

---

## 3. When should I use it?

Use pairs (`items()`) when you need both parts: reports, filtering, inverting, sorting by value.

---

## 4. How does it work?

```python
d = {"a": 3, "b": 1, "c": 2}
print(list(d.items()))             # [('a', 3), ('b', 1), ('c', 2)]
```

### Sort by value

```python
print(sorted(d.items(), key=lambda kv: kv[1]))     # [('b', 1), ('c', 2), ('a', 3)]
print(dict(sorted(d.items(), key=lambda kv: kv[1])))
```

### Filter

```python
big = {k: v for k, v in d.items() if v > 1}
```

### Invert (values must be unique and hashable)

```python
inv = {v: k for k, v in d.items()}
```

### Add one pair

```python
d["d"] = 4
d.update({"e": 5})
```

---

## 5. Syntax and rules

```text
key: value
d.items()
for key, value in d.items():
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Print table

```python
prices = {"pen": 10.5, "bag": 600}
for item, price in prices.items():
    print(f"{item:<6}{price:>8.2f}")
```

### Example 2: Highest pair

```python
print(max(prices.items(), key=lambda kv: kv[1]))
```

### Example 3: Count pairs

```python
print(len(prices))
```

### Example 4: Practice

Print the three largest entries of a dictionary by value.

---

## 8. Common mistakes

### Mistake 1: Forgetting `.items()` when unpacking.

### Mistake 2: Changing the dictionary size while looping.

### Mistake 3: Inverting a dict with duplicate values

Data is lost.

---

## 9. Edge cases

### 1. `items()` gives live view objects.

### 2. Pairs are tuples when listed.

### 3. Order is insertion order.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Dictionary Keys / Values | The two parts |
| Dictionary Iteration | Loops |
| Dictionary Views | View objects |
| Dictionary Comprehensions | Rebuild dicts |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can loop and sort by pairs.
- [ ] I can filter and invert dictionaries.
