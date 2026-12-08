---
title: "Identity Operators"
type: python-concept
level: 1
topic: 4
tags: [identity-operators]
---

## 1. What is it?

**Identity operators check whether two names refer to the exact same object in memory. Python has two: `is` and `is not`.**

```python
a = [1, 2]
b = a
c = [1, 2]

print(a is b)    # True  (same object)
print(a is c)    # False (equal content, different objects)
print(a == c)    # True  (equal content)
```

---

## 2. Why does it exist?

Sometimes you care about **which object** it is, not only what it contains. This matters for `None`, singletons and mutable objects.

---

## 3. When should I use it?

Use identity operators for `None` checks (`x is None`), singletons (`True`, `False`) and when you need to know if two names share one object.

Use `==` for comparing values.

---

## 4. How does it work?

### Identity vs equality

| | `==` | `is` |
|---|---|---|
| Question | Same value? | Same object? |
| Customisable | Yes (`__eq__`) | No |

### `id()`

```python
x = [1]
y = x
print(id(x) == id(y))     # True  (same as x is y)
```

### Small integer and string caching

```python
a = 256
b = 256
print(a is b)       # True in CPython (small ints are cached)

x = 10 ** 6
y = 10 ** 6
print(x == y)       # True
```

Never rely on `is` for numbers or strings; it is an implementation detail.

### Right use

```python
result = None
if result is None:
    print("nothing yet")
```

---

## 5. Syntax and rules

```text
a is b
a is not b
```

---

## 6. Parameters and return values

Both return `bool`. They cannot be overloaded by classes.

---

## 7. My practical examples

### Example 1: Shared list

```python
original = [1, 2, 3]
alias = original
copy = original.copy()

print(alias is original)
print(copy is original)
```

Output:

```text
True
False
```

### Example 2: None default

```python
def add(item, bucket=None):
    if bucket is None:
        bucket = []
    bucket.append(item)
    return bucket

print(add(1))
print(add(2))
```

### Example 3: Singletons

```python
print(True is True, None is None)
```

### Example 4: Practice

Make three lists, two of which share an object, and print all `is` / `==` results.

---

## 8. Common mistakes

### Mistake 1: Using `is` for numbers or strings

Use `==`.

### Mistake 2: Using `== None`

Prefer `is None`.

### Mistake 3: Thinking `is` is a faster `==`

They answer different questions.

---

## 9. Edge cases

### 1. Python 3.8+ warns about `is` with literals

`x is 5` gives `SyntaxWarning`.

### 2. Caching is not guaranteed

Behaviour may differ between implementations.

### 3. Copies are new objects

`list(x) is x` is `False`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| is | Same object |
| is not | Different objects |
| == | Value equality |
| id() | Object identity number |
| Mutable objects | Where identity matters |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can explain identity vs equality.
- [ ] I use `is None`.
- [ ] I avoid `is` for numbers and strings.
