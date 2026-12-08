---
title: "Tail Recursion Concepts"
type: python-concept
level: 3
topic: 13
tags: [tail-recursion-concepts]
---

## 1. What is it?

**Tail recursion is a recursive call that is the very last action of the function. Some languages optimise it into a loop; Python does not.**

```python
def fact_tail(n, acc=1):
    if n <= 1:
        return acc
    return fact_tail(n - 1, acc * n)      # last action: the call

print(fact_tail(5))
```

---

## 2. Why does it exist?

In languages with tail-call optimisation, tail recursion uses constant memory. Understanding the idea helps you convert recursion to loops.

---

## 3. When should I use it?

In Python, **convert tail recursion to a loop** when depth could be large.

---

## 4. How does it work?

### Not tail recursive

```python
def fact(n):
    return 1 if n <= 1 else n * fact(n - 1)    # multiplication happens AFTER the call
```

### Tail recursive (accumulator)

```python
def fact_tail(n, acc=1):
    return acc if n <= 1 else fact_tail(n - 1, acc * n)
```

### Python keeps every frame

```python
import sys
print(sys.getrecursionlimit())
# fact_tail(5000)         # RecursionError
```

### The loop version

```python
def fact_loop(n):
    acc = 1
    while n > 1:
        acc *= n
        n -= 1
    return acc

print(len(str(fact_loop(3000))))
```

### Trampolines (advanced)

Return a function instead of calling it, and run them in a loop.

```python
def trampoline(f, *args):
    result = f(*args)
    while callable(result):
        result = result()
    return result

def tail_sum(n, acc=0):
    return acc if n == 0 else (lambda: tail_sum(n - 1, acc + n))

print(trampoline(tail_sum, 10000))
```

---

## 5. Syntax and rules

```text
def f(n, acc):
    ...
    return f(smaller, new_acc)      # tail position
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Sum list

```python
def total(items, acc=0):
    return acc if not items else total(items[1:], acc + items[0])
print(total([1, 2, 3]))
```

### Example 2: To loop

```python
def total_loop(items):
    acc = 0
    for x in items:
        acc += x
    return acc
print(total_loop([1, 2, 3]))
```

### Example 3: Limit

```python
import sys
sys.setrecursionlimit(3000)
```

### Example 4: Practice

Convert a tail-recursive GCD into a loop.

---

## 8. Common mistakes

### Mistake 1: Assuming Python optimises tail calls.

### Mistake 2: Raising the recursion limit too high

Can crash.

### Mistake 3: Using recursion for long loops.

---

## 9. Edge cases

### 1. Python deliberately has no tail-call optimisation.

### 2. `setrecursionlimit` is not a fix.

### 3. Accumulator style helps conversion to loops.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Recursion | Basics |
| return Statement | Tail position |
| Loops | Alternative |
| functools.lru_cache | Another speed-up |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can spot tail recursion.
- [ ] I can convert it to loops.
