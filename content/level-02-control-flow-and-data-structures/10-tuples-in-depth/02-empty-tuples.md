---
title: "Empty Tuples"
type: python-concept
level: 2
topic: 10
tags: [empty-tuples]
---

## 1. What is it?

**An empty tuple has no items. You write it as `()` or `tuple()`.**

```python
t = ()
print(len(t), bool(t))
```

Output:

```text
0 False
```

---

## 2. Why does it exist?

Sometimes a function must return "no values" as a tuple, or a default value must be an empty immutable collection.

---

## 3. When should I use it?

Use it as a safe default argument, a placeholder, or the result of a search that found nothing.

---

## 4. How does it work?

```python
a = ()
b = tuple()
print(a == b, a is b)             # True True (a single shared object in CPython)
print(tuple([]))                  # ()
```

### As a default argument

```python
def run(args=()):
    return len(args)
```

Unlike a list default, an empty tuple is safe because it cannot be changed.

### Combining

```python
print(() + (1, 2))                # (1, 2)
print(sum((), 0))                 # 0
```

---

## 5. Syntax and rules

```text
()
tuple()
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Check empty

```python
items = ()
if not items:
    print("no items")
```

### Example 2: Safe default

```python
def total(nums=()):
    return sum(nums)

print(total())
```

### Example 3: Collect then convert

```python
found = []
result = tuple(found)
print(result)
```

### Example 4: Practice

Write a function that returns the divisors of a number as a tuple, and `()` when there are none.

---

## 8. Common mistakes

### Mistake 1: Using `(,)`

Invalid.

### Mistake 2: Trying to add items.

### Mistake 3: Using a mutable default instead.

---

## 9. Edge cases

### 1. CPython reuses one empty tuple object.

### 2. `() == []` is `False`.

### 3. Empty tuples are falsy.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Tuple Creation | Other forms |
| Falsy Values | Empty tuple |
| Tuple Immutability | Safe defaults |
| Empty Lists | Mutable version |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can create and test empty tuples.
- [ ] I use them as safe defaults.
