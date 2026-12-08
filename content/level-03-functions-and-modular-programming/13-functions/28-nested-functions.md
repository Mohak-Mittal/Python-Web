---
title: "Nested Functions"
type: python-concept
level: 3
topic: 13
tags: [nested-functions]
---

## 1. What is it?

**A nested function is a function defined inside another function. It exists only while the outer function runs (unless returned).**

```python
def outer(x):
    def inner(y):
        return x + y
    return inner(10)

print(outer(5))
```

Output:

```text
15
```

---

## 2. Why does it exist?

Nested functions hide helpers, keep code close to where it is used and enable closures.

---

## 3. When should I use it?

Use them for small helpers needed only by one function, and to create closures and decorators.

---

## 4. How does it work?

```python
def process(data):
    def clean(item):
        return item.strip().lower()
    return [clean(d) for d in data]

print(process([" A ", "B "]))
# clean(" x ")      # NameError: not visible outside
```

### Access to outer variables

Inner functions can **read** outer variables. To **change** them use `nonlocal`:

```python
def counter():
    n = 0
    def inc():
        nonlocal n
        n += 1
        return n
    return inc
```

### Recursion helper

```python
def factorial(n):
    def go(k, acc):
        return acc if k <= 1 else go(k - 1, acc * k)
    return go(n, 1)
```

### Cost

The inner function is created each time the outer runs (small cost).

---

## 5. Syntax and rules

```text
def outer():
    def inner():
        ...
    return inner()
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Helper

```python
def total_with_tax(prices, rate):
    def with_tax(p):
        return p * (1 + rate)
    return sum(with_tax(p) for p in prices)
print(total_with_tax([100, 200], 0.1))
```

### Example 2: Validate

```python
def parse(text):
    def to_int(s):
        return int(s) if s.isdigit() else None
    return [to_int(t) for t in text.split()]
print(parse("1 a 3"))
```

### Example 3: Closure

```python
def make():
    msg = "hi"
    def show():
        return msg
    return show
print(make()())
```

### Example 4: Practice

Write a function with a nested helper that checks whether a number is prime.

---

## 8. Common mistakes

### Mistake 1: Trying to call the inner function from outside.

### Mistake 2: Forgetting `nonlocal`.

### Mistake 3: Deep nesting.

---

## 9. Edge cases

### 1. Inner functions are recreated at each call.

### 2. Names resolve through LEGB.

### 3. Nested functions enable decorators.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Closures | Remembering outer variables |
| Enclosing Scope | The E in LEGB |
| nonlocal Keyword | Changing outer names |
| Function Definition | `def` inside `def` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can define and use nested functions.
- [ ] I know `nonlocal`.
