---
title: "IndexError"
type: python-concept
level: 4
topic: 18
tags: [indexerror]
---

## 1. What is it?

**`IndexError` is raised when a sequence index is outside the valid range.**

```python
try:
    [1, 2, 3][5]
except IndexError as e:
    print(e)
```

Output:

```text
list index out of range
```

---

## 2. Why does it exist?

Python needs a specific type of error for each kind of problem, so handlers can respond precisely. `IndexError` covers this case.

---

## 3. When should I use it?

You will meet it when reading `x[len(x)]`.. Catch it when you can recover; otherwise let it show the traceback.

---

## 4. How does it work?

### Where it sits

`IndexError` inherits from `LookupError`.

```python
print(IndexError.__mro__)
```

### Common causes

- Reading `x[len(x)]`.
- Using an index on an empty list.
- Off-by-one mistakes in loops.

### How to handle it

Check `len()`, loop directly over items, or slice (slices never raise).

```python
items = []
first = items[0] if items else None
```

---

## 5. Syntax and rules

```text
class IndexError(LookupError)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Trigger it

```python
try:
    [1, 2, 3][5]
except IndexError as e:
    print(e)
```

### Example 2: Catch it

```python
try:
    try:
        [1, 2, 3][5]
    except IndexError as e:
        print(e)
except IndexError as e:
    print("caught:", type(e).__name__)
```

### Example 3: Check its place in the hierarchy

```python
print(issubclass(IndexError, LookupError))
```

### Example 4: Practice

Write a function that raises `IndexError` for bad input and a caller that handles it.

---

## 8. Common mistakes

### Mistake 1: Off-by-one errors.

### Mistake 2: Indexing empty sequences.

### Mistake 3: Using the wrong variable as index.

---

## 9. Edge cases

### 1. Applies to lists, tuples, strings and any sequence.

### 2. Slices are safe: `[1,2][5:]` is `[]`.

### 3. `pop` from an empty list raises `IndexError` too.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| LookupError | Parent |
| KeyError | Dictionary counterpart |
| Slicing | Safe access |
| enumerate() | Avoid manual indexes |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can recognise and handle `IndexError`.
- [ ] I know what usually causes it.
