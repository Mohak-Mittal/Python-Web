---
title: "Dictionary Iteration"
type: python-concept
level: 2
topic: 11
tags: [dictionary-iteration]
---

## 1. What is it?

**Dictionary iteration means looping over a dictionary's keys, values or key-value pairs.**

```python
ages = {"Asha": 21, "Ravi": 25}
for name, age in ages.items():
    print(name, age)
```

Output:

```text
Asha 21
Ravi 25
```

---

## 2. Why does it exist?

Reports, totals and updates need every entry of a dictionary.

---

## 3. When should I use it?

Use `for k in d` (keys), `d.values()` (values) or `d.items()` (pairs).

---

## 4. How does it work?

```python
d = {"a": 1, "b": 2}
for k in d:                       # keys
    print(k)
for v in d.values():              # values
    print(v)
for k, v in d.items():            # pairs
    print(k, v)
```

### Order

Insertion order is kept.

### Sorted

```python
for k in sorted(d):
    print(k, d[k])
for k, v in sorted(d.items(), key=lambda kv: kv[1], reverse=True):
    print(k, v)
```

### Safe modification

```python
for k in list(d):                # copy the keys first
    if d[k] < 2:
        del d[k]
```

Changing the size during iteration raises `RuntimeError`.

### With enumerate

```python
for i, (k, v) in enumerate(d.items(), 1):
    print(i, k, v)
```

---

## 5. Syntax and rules

```text
for key in d:
for value in d.values():
for key, value in d.items():
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Total

```python
total = 0
for price in {"a": 10, "b": 20}.values():
    total += price
print(total)
```

### Example 2: Highest

```python
scores = {"A": 80, "B": 95}
best = max(scores, key=scores.get)
print(best)
```

### Example 3: Filter and print

```python
for k, v in scores.items():
    if v > 90:
        print(k)
```

### Example 4: Practice

Print a dictionary sorted by value from highest to lowest.

---

## 8. Common mistakes

### Mistake 1: Expecting `for x in d` to give values.

### Mistake 2: Changing size while looping.

### Mistake 3: Forgetting `.items()` for pairs.

---

## 9. Edge cases

### 1. Views are live.

### 2. Order is insertion order.

### 3. Reassigning values is allowed during iteration.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Iterating Dictionaries | Loop chapter |
| Dictionary Views | View objects |
| sorted() | Order output |
| enumerate() | Numbering |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can loop over keys, values and items.
- [ ] I can edit during iteration safely.
