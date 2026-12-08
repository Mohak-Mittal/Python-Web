---
title: "__next__()"
type: python-method
level: 5
topic: 23
tags: [next]
---

## 1. What is it?

**`__next__(self)` returns the next value of an iterator, and raises `StopIteration` when there is nothing left. It is what `next(obj)` calls.**

```python
class Countdown:
    def __init__(self, n): self.n = n
    def __iter__(self): return self
    def __next__(self):
        if self.n <= 0:
            raise StopIteration
        self.n -= 1
        return self.n + 1

it = Countdown(3)
print(next(it), next(it), next(it))
```

```text
3 2 1
```

---

## 2. Why does it exist?

Iterators produce values one at a time, which saves memory (no full list) and allows infinite or lazy sequences.

---

## 3. When should I use it?

Write `__next__` when you need a stateful, hand-made iterator (custom stopping rules, extra methods). Otherwise a generator is shorter and safer.

---

## 4. How does it work?

### The protocol

`for x in obj` calls `iter(obj)` and then `next()` repeatedly. When `StopIteration` is raised, the loop ends quietly.

### `next()` with a default

```python
it = iter([1])
print(next(it), next(it, "done"))
```

```text
1 done
```

### Infinite iterator

```python
class Naturals:
    def __init__(self): self.n = 0
    def __iter__(self): return self
    def __next__(self):
        self.n += 1
        return self.n

from itertools import islice
print(list(islice(Naturals(), 5)))
```

```text
[1, 2, 3, 4, 5]
```

### Same job as a generator

```python
def naturals():
    n = 0
    while True:
        n += 1
        yield n

print(list(islice(naturals(), 5)))
```

```text
[1, 2, 3, 4, 5]
```

---

## 5. Syntax and rules

```python
def __next__(self):
    if no_more:
        raise StopIteration
    return value
```

---

## 6. Parameters and return values

- Only `self`; returns the next item or raises `StopIteration`.

---

## 7. My practical examples

### Example 1: Iterator with state and reset

```python
class Steps:
    def __init__(self, stop): self.i, self.stop = 0, stop
    def __iter__(self): return self
    def __next__(self):
        if self.i >= self.stop: raise StopIteration
        self.i += 1
        return self.i
    def reset(self): self.i = 0

s = Steps(2)
print(list(s), list(s))
s.reset()
print(list(s))
```

```text
[1, 2] []
[1, 2]
```

### Example 2: StopIteration from next()

```python
it = iter([])
next(it)
```

```text
StopIteration
```

### Example 3: Manual loop

```python
it = iter("ab")
while True:
    try:
        print(next(it))
    except StopIteration:
        break
```

```text
a
b
```

### Example 4: Practice

Write an iterator class `Chunks(seq, n)` that returns lists of `n` items at a time.

---

## 8. Common mistakes

### Mistake 1: Forgetting to raise `StopIteration`.

The loop never ends. Always signal the end.

### Mistake 2: Missing `__iter__`.

An object with only `__next__` is not usable in `for`; add `__iter__` returning `self`.

### Mistake 3: Raising `StopIteration` in the wrong place.

Inside a generator it becomes `RuntimeError` (3.7+); in `__next__` it is the correct signal.

### Mistake 4: Not updating state before returning.

Updating after `return` never runs; update first and return the value.

---

## 9. Edge cases

### 1. `next(it, default)`.

Returns `default` instead of raising `StopIteration`.

### 2. Exhausted iterators stay exhausted.

Once `StopIteration` is raised, later calls should keep raising it.

### 3. `__length_hint__`.

Optional method that lets `list()` pre-allocate memory.

### 4. Async version.

`__anext__` raises `StopAsyncIteration` for `async for`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| __iter__() | Partner method |
| Iterators and Iterables | Concept |
| Generators | Easier alternative |
| itertools | Tools |
| StopIteration | Signal exception |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write a class-based iterator with state.
- [ ] I can explain how `for` uses `StopIteration`.
