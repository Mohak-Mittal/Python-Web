---
title: "Functions as Return Values"
type: python-concept
level: 3
topic: 13
tags: [functions-as-return-values]
---

## 1. What is it?

**A function can return another function. The returned function can remember values from the outer one (a closure).**

```python
def make_adder(n):
    def add(x):
        return x + n
    return add

add5 = make_adder(5)
print(add5(10))
```

Output:

```text
15
```

---

## 2. Why does it exist?

It builds specialised functions from general ones: multipliers, validators, loggers, counters.

---

## 3. When should I use it?

Use it when you need many similar functions that differ in one value, or to keep private state.

---

## 4. How does it work?

```python
def make_counter():
    count = 0
    def counter():
        nonlocal count
        count += 1
        return count
    return counter

c1 = make_counter()
c2 = make_counter()
print(c1(), c1(), c2())         # 1 2 1
```

Each call to the outer function makes a **new** inner function with its **own** variables.

### Factory

```python
def power_of(exp):
    return lambda base: base ** exp

square, cube = power_of(2), power_of(3)
print(square(4), cube(2))       # 16 8
```

### Decorators return functions

```python
def shout(f):
    def wrapper(*a, **k):
        return f(*a, **k).upper()
    return wrapper
```

---

## 5. Syntax and rules

```text
def outer(arg):
    def inner(...):
        use arg
    return inner      # no brackets
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Greeter

```python
def greeter(greeting):
    return lambda name: f"{greeting}, {name}!"
hi = greeter("Hi")
print(hi("Asha"))
```

### Example 2: Accumulator

```python
def accumulator():
    total = 0
    def add(x):
        nonlocal total
        total += x
        return total
    return add
acc = accumulator()
print(acc(5), acc(10))
```

### Example 3: Late binding trap

```python
fs = [lambda: i for i in range(3)]
print([f() for f in fs])        # [2, 2, 2]
fs = [lambda i=i: i for i in range(3)]
print([f() for f in fs])        # [0, 1, 2]
```

### Example 4: Practice

Write `make_range_checker(low, high)` that returns a function testing a value.

---

## 8. Common mistakes

### Mistake 1: Returning `inner()` instead of `inner`.

### Mistake 2: Forgetting `nonlocal` when changing outer variables.

### Mistake 3: Late-binding surprises in loops.

---

## 9. Edge cases

### 1. Closures keep variables alive.

### 2. Each outer call has separate state.

### 3. `__closure__` holds the cells.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Closures | Memory of the outer scope |
| nonlocal Keyword | Update outer variables |
| Late Binding | Loop trap |
| Decorators | Return wrapper functions |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write function factories.
- [ ] I can fix late-binding in loops.
