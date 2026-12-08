---
title: "Updating Dictionaries"
type: python-concept
level: 2
topic: 11
tags: [updating-dictionaries]
---

## 1. What is it?

**Updating a dictionary means changing the values of existing keys, or merging in values from another dictionary with `update()`.**

```python
d = {"a": 1, "b": 2}
d["a"] = 100
d.update({"b": 200, "c": 3})
print(d)
```

Output:

```text
{'a': 100, 'b': 200, 'c': 3}
```

---

## 2. Why does it exist?

Data changes: prices move, settings are edited, counters grow.

---

## 3. When should I use it?

Use assignment for one value, `update` for several, and augmented assignment for counters.

---

## 4. How does it work?

```python
stock = {"pen": 10}
stock["pen"] += 5                   # 15
stock["pen"] -= 2                   # 13
stock.update(pen=20, book=3)        # replace and add
```

### Safe counter

```python
counts = {}
word = "a"
counts[word] = counts.get(word, 0) + 1
```

### Update with a loop

```python
prices = {"a": 10, "b": 20}
for k in prices:
    prices[k] *= 2                  # changing values is OK while looping
print(prices)
```

### Update from another dict, keep existing

```python
defaults = {"theme": "light", "size": 12}
user = {"size": 14}
settings = {**defaults, **user}     # user wins
print(settings)
```

---

## 5. Syntax and rules

```text
d[key] = value
d[key] += n
d.update(other_dict)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Increase

```python
marks = {"Asha": 80, "Ravi": 70}
marks["Ravi"] += 5
print(marks)
```

### Example 2: Bulk update

```python
marks.update({"Asha": 85, "Meena": 90})
```

### Example 3: Transform all

```python
marks = {k: v + 1 for k, v in marks.items()}
```

### Example 4: Practice

Apply a 10% discount to every price in a dictionary.

---

## 8. Common mistakes

### Mistake 1: `d[key] += 1` on a missing key

`KeyError`.

### Mistake 2: Adding or deleting keys while looping

`RuntimeError`.

### Mistake 3: Forgetting that `update` overwrites.

---

## 9. Edge cases

### 1. Changing values during iteration is allowed.

### 2. `update` returns `None`.

### 3. Order of existing keys is unchanged.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Adding Dictionary Elements | New keys |
| Dictionary Merging | Combining |
| update() | Method note |
| Dictionary Comprehensions | Rebuild |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can update values and merge dictionaries.
- [ ] I avoid KeyErrors in counters.
