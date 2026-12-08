---
title: "Higher-Order Functions"
type: python-concept
level: 3
topic: 13
tags: [higher-order-functions]
---

## 1. What is it?

**A higher-order function is a function that takes another function as an argument, returns a function, or both.**

```python
def apply(f, items):
    return [f(x) for x in items]

print(apply(str.upper, ["a", "b"]))
```

Output:

```text
['A', 'B']
```

---

## 2. Why does it exist?

They separate *what to do* from *how to loop*, leading to short, reusable code.

---

## 3. When should I use it?

Use them for transforming, filtering, sorting by rules, retry logic, timing and decorators.

---

## 4. How does it work?

### Built-in examples

```python
print(list(map(abs, [-1, 2])))                  # [1, 2]
print(list(filter(str.isdigit, ["1", "a"])))    # ['1']
print(sorted(["bb", "a"], key=len))             # ['a', 'bb']
print(max([3, 8, 5], key=lambda x: -x))         # 3
```

### Your own

```python
def repeat(n, f):
    def run(*args):
        return [f(*args) for _ in range(n)]
    return run

roll = repeat(3, lambda: 6)
print(roll())                                   # [6, 6, 6]
```

### Returns a function

```python
def adder(n):
    return lambda x: x + n
add5 = adder(5)
print(add5(10))
```

### Decorator (preview)

```python
def logged(f):
    def wrapper(*a, **k):
        print("calling", f.__name__)
        return f(*a, **k)
    return wrapper
```

---

## 5. Syntax and rules

```text
def higher(f, ...):  return f(...)
def maker(...):      return inner
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Apply to each

```python
def apply_all(f, items):
    return [f(i) for i in items]
print(apply_all(len, ["a", "bb"]))
```

### Example 2: Compose

```python
def compose(f, g):
    return lambda x: f(g(x))
inc_then_double = compose(lambda x: x * 2, lambda x: x + 1)
print(inc_then_double(3))
```

### Example 3: Sort rule

```python
people = [("A", 30), ("B", 20)]
print(sorted(people, key=lambda p: p[1]))
```

### Example 4: Practice

Write `retry(times, f)` that calls `f` until it succeeds.

---

## 8. Common mistakes

### Mistake 1: Calling the function argument too early.

### Mistake 2: Overly clever one-liners.

### Mistake 3: Forgetting to return the inner function.

---

## 9. Edge cases

### 1. `map`, `filter`, `sorted(key=)` are higher-order.

### 2. Decorators are higher-order functions.

### 3. Closures keep state.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| First-Class Functions | The idea |
| Functions as Arguments | Passing in |
| Functions as Return Values | Passing out |
| map() / filter() | Built-in examples |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write higher-order functions.
- [ ] I use `key=` with sorting.
