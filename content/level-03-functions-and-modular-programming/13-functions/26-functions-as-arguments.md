---
title: "Functions as Arguments"
type: python-concept
level: 3
topic: 13
tags: [functions-as-arguments]
---

## 1. What is it?

**Passing functions as arguments lets the caller decide part of the behaviour.**

```python
def apply_twice(f, x):
    return f(f(x))

print(apply_twice(lambda n: n * 3, 2))
```

Output:

```text
18
```

---

## 2. Why does it exist?

It makes functions flexible. `sorted` does not know how you want to sort; you tell it with a function.

---

## 3. When should I use it?

Use it for callbacks, sort keys, filters, validators and strategies.

---

## 4. How does it work?

```python
def process(items, rule):
    return [rule(i) for i in items]

print(process([1, 2, 3], lambda x: x * x))
print(process(["a", "b"], str.upper))
```

### Pass the function, do not call it

```python
process(items, rule)         # right
process(items, rule())       # wrong: passes the result of calling rule
```

### Pass extra arguments

```python
from functools import partial

def power(base, exp):
    return base ** exp

square = partial(power, exp=2)
print(list(map(square, [1, 2, 3])))
```

### Callbacks

```python
def download(url, on_done):
    on_done(f"downloaded {url}")

download("x.com", print)
```

---

## 5. Syntax and rules

```text
def run(func, data): return func(data)
run(len, "abc")
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Custom sort

```python
words = ["pear", "fig", "banana"]
print(sorted(words, key=lambda w: (len(w), w)))
```

### Example 2: Validator

```python
def check(value, rules):
    return all(rule(value) for rule in rules)
print(check(7, [lambda x: x > 0, lambda x: x % 2 == 1]))
```

### Example 3: Event handler

```python
handlers = []
handlers.append(lambda e: print("got", e))
for h in handlers:
    h("click")
```

### Example 4: Practice

Write `transform(items, *funcs)` that applies each function in turn.

---

## 8. Common mistakes

### Mistake 1: Calling the function while passing it.

### Mistake 2: Wrong number of parameters in the callback.

### Mistake 3: Forgetting arguments the callback needs.

---

## 9. Edge cases

### 1. Methods like `str.upper` can be passed.

### 2. `partial` pre-fills arguments.

### 3. Lambdas are handy but limited to one expression.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Higher-Order Functions | Concept |
| Lambda Functions | Short functions |
| partial() | Pre-filled arguments |
| Callbacks | Common pattern |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can pass functions as arguments.
- [ ] I can use `partial`.
