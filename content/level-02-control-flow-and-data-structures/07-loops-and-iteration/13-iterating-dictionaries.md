---
title: "Iterating Dictionaries"
type: python-concept
level: 2
topic: 7
tags: [iterating-dictionaries]
---

## 1. What is it?

**Iterating a dictionary can give its keys, values or key-value pairs.**

```python
ages = {"Asha": 21, "Ravi": 25}
for name in ages:
    print(name)
```

Output:

```text
Asha
Ravi
```

By default you get the **keys**.

---

## 2. Why does it exist?

Dictionaries store labelled data. You often need every label, every value or both.

---

## 3. When should I use it?

Use keys to look up, values to calculate, and items when you need both.

---

## 4. How does it work?

```python
ages = {"Asha": 21, "Ravi": 25}

for k in ages:                  # keys
    print(k)
for k in ages.keys():           # same, explicit
    print(k)
for v in ages.values():         # values
    print(v)
for k, v in ages.items():       # pairs
    print(k, "->", v)
```

Order is the insertion order (Python 3.7+).

### Do not change size while looping

```python
for k in list(ages):            # loop over a copy of keys
    if ages[k] > 22:
        del ages[k]
```

Changing values for existing keys is allowed during iteration; adding/removing keys raises `RuntimeError`.

### Sorted order

```python
for k in sorted(ages):
    print(k, ages[k])
```

---

## 5. Syntax and rules

```text
for key in d:
for key in d.keys():
for value in d.values():
for key, value in d.items():
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Total of values

```python
prices = {"pen": 10, "book": 250}
print(sum(prices.values()))
```

### Example 2: Report

```python
for item, price in prices.items():
    print(f"{item:<6} {price:>5}")
```

### Example 3: Invert

```python
inv = {v: k for k, v in prices.items()}
print(inv)
```

### Example 4: Practice

Count letters in a word with a dictionary and print them sorted by count.

---

## 8. Common mistakes

### Mistake 1: Expecting `for x in d` to give values

It gives keys.

### Mistake 2: Adding or deleting keys during the loop

`RuntimeError`.

### Mistake 3: Forgetting `.items()` when unpacking

`for k, v in d` fails.

---

## 9. Edge cases

### 1. Views are live

`d.keys()` reflects changes.

### 2. Order is insertion order.

### 3. Nested dicts need nested loops.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Dictionary Iteration | Details in dict chapter |
| Dictionary Views | keys/values/items |
| enumerate() | Rarely needed with dicts |
| Dictionary Comprehensions | Build dicts in a loop |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can loop over keys, values and items.
- [ ] I can edit a dict safely during iteration.
