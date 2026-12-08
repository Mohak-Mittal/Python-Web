---
title: "partial()"
type: python-function
level: 3
topic: 15
tags: [partial]
---

## 1. What is it?

**`functools.partial` creates a new function from an existing one by fixing some of its arguments in advance.**

```python
from functools import partial

def power(base, exp):
    return base ** exp

square = partial(power, exp=2)
cube = partial(power, exp=3)
print(square(5), cube(2))
```

Output:

```text
25 8
```

---

## 2. Why does it exist?

It adapts a function to a simpler interface, for example to pass it as a callback that takes fewer arguments.

---

## 3. When should I use it?

Use it to specialise functions, prefill options and adapt signatures for `map`, `sorted(key=...)` or callbacks.

---

## 4. How does it work?

```python
from functools import partial

int_base2 = partial(int, base=2)
print(int_base2("1010"))                    # 10

print(list(map(partial(pow, 2), range(5)))) # [1, 2, 4, 8, 16]  (pow(2, n))
```

### Positional and keyword

```python
p = partial(print, "LOG:", sep=" | ")
p("started")                   # LOG: | started
```

### Inspect

```python
print(square.func, square.args, square.keywords)
```

### Compared with lambda

```python
square = lambda x: power(x, 2)
```

`partial` objects are picklable, have readable reprs and are faster to call.

### Callbacks

```python
button.on_click(partial(handle, user_id=5))
```

---

## 5. Syntax and rules

```text
functools.partial(func, *args, **keywords)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Prefill

```python
from functools import partial
add10 = partial(lambda a, b: a + b, 10)
print(add10(5))
```

### Example 2: Sort key

```python
from functools import partial
words = ["bb", "a"]
print(sorted(words, key=partial(len)))
```

### Example 3: Print helper

```python
warn = partial(print, "WARNING:")
warn("low disk")
```

### Example 4: Practice

Create `to_hex = partial(int, base=16)` style converters for base 2, 8 and 16.

---

## 8. Common mistakes

### Mistake 1: Wrong order of prefilled positional arguments.

### Mistake 2: Passing a duplicate keyword later.

### Mistake 3: Forgetting that the result is not a real function (it is a `partial` object).

---

## 9. Edge cases

### 1. Later keyword arguments can override earlier ones.

### 2. `partial` objects have no `__name__` by default.

### 3. Use `partialmethod` inside classes.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| partialmethod() | For methods |
| Closures | Another way |
| Early Binding | Fixed values |
| Higher-Order Functions | partial is one |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can create functions with `partial`.
- [ ] I use it to adapt callbacks.
