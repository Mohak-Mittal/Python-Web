---
title: "Function Composition"
type: python-concept
level: 3
topic: 13
tags: [function-composition]
---

## 1. What is it?

**Function composition combines functions so that the output of one becomes the input of the next: `f(g(x))`.**

```python
def compose(f, g):
    return lambda x: f(g(x))

inc = lambda x: x + 1
double = lambda x: x * 2
print(compose(double, inc)(5))      # double(inc(5)) = 12
```

---

## 2. Why does it exist?

Small, single-purpose functions can be combined to build complex behaviour without loops and temporary variables.

---

## 3. When should I use it?

Use it for data pipelines, text cleaning and building reusable transformations.

---

## 4. How does it work?

### Compose two

```python
def compose(*funcs):
    def run(x):
        for f in reversed(funcs):       # right-to-left like maths
            x = f(x)
        return x
    return run

clean = compose(str.title, str.strip)
print(clean("  hello world  "))          # Hello World
```

### Pipeline (left-to-right)

```python
from functools import reduce

def pipe(*funcs):
    return lambda x: reduce(lambda acc, f: f(acc), funcs, x)

process = pipe(str.strip, str.lower, lambda s: s.replace(" ", "-"))
print(process("  Hello World "))          # hello-world
```

### With `map`

```python
steps = [str.strip, str.upper]
text = "  hi "
for step in steps:
    text = step(text)
```

---

## 5. Syntax and rules

```text
h = compose(f, g)     # h(x) == f(g(x))
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Two steps

```python
f = compose(len, str.strip)
print(f("  abc "))
```

### Example 2: Math

```python
square = lambda x: x * x
add1 = lambda x: x + 1
print(compose(square, add1)(3))
```

### Example 3: Pipeline of validators

```python
steps = [str.strip, str.lower]
value = "  ABC "
for s in steps:
    value = s(value)
print(value)
```

### Example 4: Practice

Build a `slugify` pipeline: strip, lower, replace spaces with hyphens.

---

## 8. Common mistakes

### Mistake 1: Wrong order of composition.

### Mistake 2: Functions with different numbers of arguments.

### Mistake 3: Over-engineering simple code.

---

## 9. Edge cases

### 1. Order: `compose(f, g)(x) = f(g(x))`.

### 2. Each function should take one argument.

### 3. `functools.reduce` helps compose many.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Higher-Order Functions | The basis |
| reduce() | Combining steps |
| Pure Functions | Best for composition |
| Functional Collection Processing | Pipelines |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can compose and pipe functions.
- [ ] I know the order of application.
