---
title: "Recursion"
type: python-concept
level: 3
topic: 13
tags: [recursion]
---

## 1. What is it?

**Recursion is when a function calls itself to solve a smaller version of the same problem.**

```python
def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

print(factorial(5))
```

Output:

```text
120
```

---

## 2. Why does it exist?

Some problems (trees, nested data, divide-and-conquer) are naturally described in terms of smaller copies of themselves.

---

## 3. When should I use it?

Use recursion for tree and nested structures, backtracking and divide-and-conquer. Use loops for simple counting.

---

## 4. How does it work?

Every recursive function needs:

1. **Base case:** when to stop.
2. **Recursive case:** a call on a smaller input.

```text
factorial(3) = 3 * factorial(2)
                    = 2 * factorial(1)
                           = 1
```

### Fibonacci

```python
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

print([fib(i) for i in range(8)])      # [0, 1, 1, 2, 3, 5, 8, 13]
```

### Speed up with a cache

```python
from functools import lru_cache

@lru_cache(maxsize=None)
def fib2(n):
    return n if n < 2 else fib2(n - 1) + fib2(n - 2)

print(fib2(80))
```

### Depth limit

```python
import sys
print(sys.getrecursionlimit())          # usually 1000
```

Too deep raises `RecursionError`.

### Nested data

```python
def flatten(x):
    if not isinstance(x, list):
        return [x]
    return [y for item in x for y in flatten(item)]

print(flatten([1, [2, [3, 4]], 5]))
```

---

## 5. Syntax and rules

```text
def f(n):
    if base_case:
        return value
    return ... f(smaller) ...
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Sum of digits

```python
def digit_sum(n):
    return n if n < 10 else n % 10 + digit_sum(n // 10)
print(digit_sum(1234))
```

### Example 2: Power

```python
def power(b, e):
    return 1 if e == 0 else b * power(b, e - 1)
print(power(2, 10))
```

### Example 3: Palindrome

```python
def is_pal(s):
    return len(s) < 2 or (s[0] == s[-1] and is_pal(s[1:-1]))
print(is_pal("level"))
```

### Example 4: Practice

Write a recursive function for the length of a nested list (count all non-list items).

---

## 8. Common mistakes

### Mistake 1: Missing base case

`RecursionError`.

### Mistake 2: Not moving toward the base case.

### Mistake 3: Exponential time (naive Fibonacci).

---

## 9. Edge cases

### 1. Python has a recursion limit and no tail-call optimisation.

### 2. `lru_cache` removes repeated work.

### 3. Loops are usually faster for simple counting.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Tail Recursion Concepts | Optimisation idea |
| Nested Lists | Typical data |
| lru_cache | Memoisation |
| RecursionError | Too deep |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write recursive functions with base cases.
- [ ] I know the depth limit.
