---
title: "return Statement"
type: python-concept
level: 3
topic: 13
tags: [return-statement]
---

## 1. What is it?

**The `return` statement ends a function and sends a value back to the caller.**

```python
def square(n):
    return n * n

print(square(5) + 1)
```

Output:

```text
26
```

---

## 2. Why does it exist?

Results must come out of a function so they can be stored, printed, compared and passed to other code.

---

## 3. When should I use it?

Use `return` for computed results. Use early `return` to stop as soon as the answer is known.

---

## 4. How does it work?

- `return value` stops the function immediately.
- `return` alone, or reaching the end, returns `None`.
- Code after `return` in the same block never runs.

```python
def first_negative(nums):
    for n in nums:
        if n < 0:
            return n          # early exit
    return None

print(first_negative([3, -1, 4]))      # -1
```

### Guard clauses

```python
def divide(a, b):
    if b == 0:
        return None
    return a / b
```

### Return vs print

`print` shows text. `return` gives a value to the caller. A function that only prints returns `None`.

### With `finally`

```python
def f():
    try:
        return "try"
    finally:
        print("cleanup")
```

---

## 5. Syntax and rules

```text
return
return expression
return a, b            # a tuple
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Abs by hand

```python
def my_abs(x):
    if x < 0:
        return -x
    return x
print(my_abs(-5))
```

### Example 2: Early exit

```python
def has_even(nums):
    for n in nums:
        if n % 2 == 0:
            return True
    return False
print(has_even([1, 3, 4]))
```

### Example 3: No return

```python
def noisy():
    print("hi")
print(noisy())
```

### Example 4: Practice

Write `index_of(items, target)` returning the position or `-1`.

---

## 8. Common mistakes

### Mistake 1: Using `print` when you need `return`.

### Mistake 2: Unreachable code after `return`.

### Mistake 3: Forgetting to return in some branches

Returns `None`.

---

## 9. Edge cases

### 1. `return` inside a loop ends the whole function.

### 2. `finally` runs before the function really returns.

### 3. Generators use `yield`, not `return`, for values.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Multiple Return Values | Tuples |
| Returning None | Default result |
| Function Calling | Where results go |
| Generators | `yield` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can return values and exit early.
- [ ] I can spot missing-return bugs.
