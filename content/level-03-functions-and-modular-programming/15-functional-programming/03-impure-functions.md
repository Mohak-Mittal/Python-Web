---
title: "Impure Functions"
type: python-concept
level: 3
topic: 15
tags: [impure-functions]
---

## 1. What is it?

**An impure function depends on or changes something outside its inputs: files, globals, time, randomness, or its own arguments.**

```python
import random

def roll():
    return random.randint(1, 6)     # different results for the same (empty) input
```

---

## 2. Why does it exist?

Real programs must interact with the outside world, so some impurity is needed.

---

## 3. When should I use it?

Keep impure code small and at the edges of the program. Keep the core logic pure.

---

## 4. How does it work?

### Common impurities

| Impurity | Example |
|---|---|
| I/O | `print`, `input`, `open` |
| Global state | `global counter` |
| Randomness | `random.random()` |
| Time | `time.time()`, `datetime.now()` |
| Mutating arguments | `lst.append(x)` |
| Network, database | `requests.get(...)` |

### Example

```python
log = []

def process(x):
    log.append(x)        # side effect on global
    return x * 2
```

### Separate pure and impure

```python
def calculate(prices):           # pure core
    return sum(prices) * 1.18

def main():                      # impure shell
    prices = [float(p) for p in input("Prices: ").split()]
    print(calculate(prices))
```

### Testing impure code

Pass dependencies in (dependency injection) or use mocks.

```python
def greeting(now):
    return "Good morning" if now.hour < 12 else "Good day"
```

---

## 5. Syntax and rules

```text
reads or changes state outside its parameters
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Impure counter

```python
count = 0
def next_id():
    global count
    count += 1
    return count
print(next_id(), next_id())
```

### Example 2: Time

```python
import time
def elapsed(start):
    return time.time() - start
```

### Example 3: Inject the clock

```python
def is_late(now, deadline):
    return now > deadline
print(is_late(10, 9))
```

### Example 4: Practice

Split a function that reads a file and computes statistics into one pure and one impure function.

---

## 8. Common mistakes

### Mistake 1: Mixing I/O and logic.

### Mistake 2: Hidden dependencies on global state.

### Mistake 3: Hard-to-test code.

---

## 9. Edge cases

### 1. Randomness can be made repeatable with seeds.

### 2. Mutation of arguments is a side effect.

### 3. Logging is a side effect.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Pure Functions | The opposite |
| Side Effects | The actions |
| Global Scope | Shared state |
| Mocking | Testing impure code |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can recognise impure functions.
- [ ] I can isolate side effects.
