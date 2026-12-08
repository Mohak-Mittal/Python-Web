---
title: "StopIteration"
type: python-concept
level: 4
topic: 18
tags: [stopiteration]
---

## 1. What is it?

**`StopIteration` is raised when an iterator has no more items. `next()` raises it and `for` loops use it to stop.**

```python
it = iter([1])
next(it)
try:
    next(it)
except StopIteration:
    print('done')
```

Output:

```text
done
```

---

## 2. Why does it exist?

Python needs a specific type of error for each kind of problem, so handlers can respond precisely. `StopIteration` covers this case.

---

## 3. When should I use it?

You will meet it when calling `next()` on an exhausted iterator.. Catch it when you can recover; otherwise let it show the traceback.

---

## 4. How does it work?

### Where it sits

`StopIteration` inherits from `Exception`.

```python
print(StopIteration.__mro__)
```

### Common causes

- Calling `next()` on an exhausted iterator.
- A generator finishing (internally).

### How to handle it

Pass a default to `next(it, default)` or let a `for` loop handle it.

```python
it = iter([])
print(next(it, None))
```

---

## 5. Syntax and rules

```text
class StopIteration(Exception)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Trigger it

```python
it = iter([1])
next(it)
try:
    next(it)
except StopIteration:
    print('done')
```

### Example 2: Catch it

```python
try:
    it = iter([1])
    next(it)
    try:
        next(it)
    except StopIteration:
        print('done')
except StopIteration as e:
    print("caught:", type(e).__name__)
```

### Example 3: Check its place in the hierarchy

```python
print(issubclass(StopIteration, Exception))
```

### Example 4: Practice

Write a function that raises `StopIteration` for bad input and a caller that handles it.

---

## 8. Common mistakes

### Mistake 1: Calling `next()` without a default.

### Mistake 2: Raising `StopIteration` inside a generator (becomes `RuntimeError` since 3.7).

### Mistake 3: Reusing exhausted iterators.

---

## 9. Edge cases

### 1. `for` loops catch it silently.

### 2. Has a `value` attribute (the generator's return value).

### 3. Inside a generator, use `return` instead of `raise StopIteration`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Iterators (Level 06) | Protocol |
| next() | Built-in |
| Generators (Level 06) | `return` values |
| for Loop (Level 02) | Uses it internally |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can recognise and handle `StopIteration`.
- [ ] I know what usually causes it.
