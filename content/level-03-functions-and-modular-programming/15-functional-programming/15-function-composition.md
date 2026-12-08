---
title: "Function Composition"
type: python-concept
level: 3
topic: 15
tags: [function-composition]
---

## 1. What is it?

**Function composition combines functions so that the result of one is passed as input to the next: `compose(f, g)(x) = f(g(x))`.**

```python
from functools import reduce

def compose(*funcs):
    return reduce(lambda f, g: lambda x: f(g(x)), funcs)

clean = compose(str.title, str.strip)
print(clean("  hello world "))
```

Output:

```text
Hello World
```

---

## 2. Why does it exist?

Small functions become powerful when chained into pipelines.

---

## 3. When should I use it?

Use composition for data cleaning, parsing and transformation pipelines made from pure functions.

---

## 4. How does it work?

### Right-to-left (maths style)

```python
compose(f, g, h)(x) == f(g(h(x)))
```

### Left-to-right (pipe)

```python
def pipe(*funcs):
    def run(x):
        for f in funcs:
            x = f(x)
        return x
    return run

slug = pipe(str.strip, str.lower, lambda s: s.replace(" ", "-"))
print(slug("  My Blog Post "))        # my-blog-post
```

### With `map`

```python
steps = [str.strip, str.upper]
result = list(map(pipe(*steps), [" a ", " b "]))
print(result)                         # ['A', 'B']
```

### Types of functions

Each function should take one argument and return one value for easy composition. Use `partial` to adapt others.

```python
from functools import partial
add_tax = partial(lambda r, p: p * (1 + r), 0.18)
```

### Libraries

`toolz`, `funcy`, and `returns` offer more tools.

---

## 5. Syntax and rules

```text
compose(f, g)(x) == f(g(x))
pipe(f, g)(x) == g(f(x))
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Compose two

```python
compose2 = lambda f, g: lambda x: f(g(x))
print(compose2(len, str.strip)("  ab "))
```

### Example 2: Numbers

```python
inc = lambda x: x + 1
dbl = lambda x: x * 2
print(pipe(inc, dbl)(5), compose2(inc, dbl)(5))
```

### Example 3: Text pipeline

```python
print(pipe(str.split, len)("a b c"))
```

### Example 4: Practice

Build a pipeline that strips, lowercases and removes punctuation from text.

---

## 8. Common mistakes

### Mistake 1: Mixing up compose and pipe order.

### Mistake 2: Functions with several arguments.

### Mistake 3: Hard-to-debug long pipelines.

---

## 9. Edge cases

### 1. Composition is associative.

### 2. Debug by inserting a printing step.

### 3. Generators can be composed lazily.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Function Composition (Level 03 Functions) | Details |
| partial() | Adapt arguments |
| reduce() | Build composers |
| Pure Functions | Best for composition |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write compose and pipe.
- [ ] I can build text pipelines.
