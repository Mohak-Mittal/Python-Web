---
title: "Dictionary Equality"
type: python-concept
level: 2
topic: 11
tags: [dictionary-equality]
---

## 1. What is it?

**Dictionary equality: two dictionaries are equal if they have the same keys with equal values. Order does not matter.**

```python
print({"a": 1, "b": 2} == {"b": 2, "a": 1})
print({"a": 1} == {"a": 1, "b": 2})
```

Output:

```text
True
False
```

---

## 2. Why does it exist?

Comparing results and test outputs needs a clear definition of "equal".

---

## 3. When should I use it?

Use `==` to compare dictionaries. Use `is` only to ask if two names are the same object.

---

## 4. How does it work?

Rules:

1. Same number of items.
2. Every key in one is in the other.
3. Values for each key compare equal with `==`.

```python
a = {"x": [1, 2]}
b = {"x": [1, 2]}
print(a == b, a is b)               # True False
print({1: "a"} == {1.0: "a"})       # True (1 == 1.0)
```

### Order ignored

```python
from collections import OrderedDict
print(OrderedDict(a=1, b=2) == OrderedDict(b=2, a=1))     # False (order matters here)
print(OrderedDict(a=1, b=2) == {"b": 2, "a": 1})          # True (compared with a normal dict)
```

### Ordering comparisons are not defined

```python
# {"a": 1} < {"a": 2}             # TypeError
```

### Find differences

```python
x = {"a": 1, "b": 2}
y = {"a": 1, "b": 3, "c": 4}
print({k: (x[k], y[k]) for k in x.keys() & y.keys() if x[k] != y[k]})   # {'b': (2, 3)}
print(y.keys() - x.keys())                                               # {'c'}
```

---

## 5. Syntax and rules

```text
d1 == d2
d1 != d2
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Order independence

```python
print(dict(a=1, b=2) == dict(b=2, a=1))
```

### Example 2: Nested

```python
print({"k": {"x": 1}} == {"k": {"x": 1}})
```

### Example 3: Test helper

```python
def same(a, b):
    return a == b

print(same({"a": 1}, {"a": 1}))
```

### Example 4: Practice

Write a function that lists the keys whose values differ between two dictionaries.

---

## 8. Common mistakes

### Mistake 1: Expecting order to matter.

### Mistake 2: Using `<` or `>` on dictionaries.

### Mistake 3: Using `is` for equality.

---

## 9. Edge cases

### 1. `1`, `1.0` and `True` keys are equal.

### 2. Values are compared with `==` recursively.

### 3. `nan` values compare unequal unless identical objects.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Dictionary Insertion Order | Order is kept but ignored by == |
| Comparison Operators | General |
| OrderedDict | Order-sensitive equality |
| Dictionary Views | Compare keys with sets |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can compare dictionaries and find differences.
- [ ] I know order is ignored.
