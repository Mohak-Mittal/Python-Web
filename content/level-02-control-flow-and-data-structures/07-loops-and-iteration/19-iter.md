---
title: "iter()"
type: python-function
level: 2
topic: 7
tags: [iter]
---

## 1. What is it?

**`iter()` returns an iterator from an iterable. An iterator produces items one at a time with `next()`.**

```python
it = iter([10, 20, 30])
print(next(it))
print(next(it))
```

Output:

```text
10
20
```

---

## 2. Why does it exist?

Every `for` loop uses an iterator behind the scenes. Knowing `iter()` lets you control iteration yourself.

---

## 3. When should I use it?

Use `iter()` to step through data manually, skip a header line, or loop in chunks. Use `iter(callable, sentinel)` to read until a stop value.

---

## 4. How does it work?

### What `for` does

```python
for x in [1, 2]:
    print(x)

# is like:
it = iter([1, 2])
while True:
    try:
        x = next(it)
    except StopIteration:
        break
    print(x)
```

### Iterable vs iterator

| | Has `__iter__` | Has `__next__` |
|---|---|---|
| Iterable (list, str) | yes | no |
| Iterator | yes | yes |

`iter(iterable)` returns an iterator. `iter(iterator)` returns itself.

### Two-argument form

```python
import random

random.seed(1)
rolls = iter(lambda: random.randint(1, 6), 6)
print(list(rolls))        # rolls until a 6 appears (6 is not included)
```

### Read in chunks

```python
with open("data.bin", "rb") as f:
    for chunk in iter(lambda: f.read(1024), b""):
        process(chunk)
```

### Skip a header

```python
rows = iter(["name,age", "Asha,21", "Ravi,25"])
header = next(rows)
for row in rows:
    print(row)
```

---

## 5. Syntax and rules

```text
iter(iterable)
iter(callable, sentinel)
```

---

## 6. Parameters and return values

Returns an iterator. With two arguments, calls `callable()` until it returns `sentinel`.

---

## 7. My practical examples

### Example 1: Manual stepping

```python
it = iter("abc")
print(next(it), next(it), next(it))
```

### Example 2: Pairs from a flat list

```python
data = [1, 2, 3, 4]
it = iter(data)
print(list(zip(it, it)))
```

Output:

```text
[(1, 2), (3, 4)]
```

### Example 3: Own class

```python
class Count:
    def __init__(self, n):
        self.n = n
    def __iter__(self):
        self.i = 0
        return self
    def __next__(self):
        if self.i >= self.n:
            raise StopIteration
        self.i += 1
        return self.i

print(list(Count(3)))
```

### Example 4: Practice

Use `iter()` and `next()` to skip the first two items of a list while looping.

---

## 8. Common mistakes

### Mistake 1: Reusing an exhausted iterator

It yields nothing the second time.

### Mistake 2: Calling `next()` past the end

`StopIteration`.

### Mistake 3: Confusing iterable and iterator.

---

## 9. Edge cases

### 1. Iterators are single-use.

### 2. `iter(it) is it` is true for iterators.

### 3. Generators are iterators.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| next() | Get the next item |
| Iterable Unpacking | Uses iteration |
| Generators | Level 06 |
| StopIteration | End signal |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `iter` and `next`.
- [ ] I can explain iterable versus iterator.
