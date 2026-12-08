---
title: "First-Class Functions"
type: python-concept
level: 3
topic: 13
tags: [first-class-functions]
---

## 1. What is it?

**First-class functions means functions are treated like any other value: they can be assigned, passed, returned and stored.**

```python
def shout(text):
    return text.upper()

yell = shout
print(yell("hey"))
```

Output:

```text
HEY
```

---

## 2. Why does it exist?

It makes powerful patterns possible: callbacks, decorators, strategies and functional pipelines.

---

## 3. When should I use it?

Use it whenever behaviour should be a parameter: sorting rules, event handlers, validation steps.

---

## 4. How does it work?

First-class means functions can be:

1. Assigned to variables.
2. Stored in data structures.
3. Passed as arguments.
4. Returned from other functions.
5. Created at run time (nested `def`, `lambda`).

```python
def make_multiplier(n):
    def times(x):
        return x * n
    return times

double = make_multiplier(2)
print(double(8))                   # 16
```

### Compare with languages where they are not first-class

In such languages you need classes or special pointers to pass behaviour around.

### Typical uses

```python
sorted(words, key=len)             # behaviour as argument
button_handlers = {"ok": print}    # stored callbacks
```

---

## 5. Syntax and rules

```text
f = other_function
g(f)
return inner_function
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Apply twice

```python
def twice(f, x):
    return f(f(x))
print(twice(lambda n: n + 3, 10))
```

### Example 2: Choose behaviour

```python
def calc(op):
    return {"add": lambda a, b: a + b, "mul": lambda a, b: a * b}[op]
print(calc("mul")(3, 4))
```

### Example 3: Callbacks

```python
def run(callback):
    callback("done")
run(print)
```

### Example 4: Practice

Write a function that returns different greeting functions for different languages.

---

## 8. Common mistakes

### Mistake 1: Calling the function when you meant to pass it.

### Mistake 2: Forgetting that names can be rebound.

### Mistake 3: Hiding too much behaviour in lambdas.

---

## 9. Edge cases

### 1. Methods can be passed too (`str.upper`).

### 2. Classes are callables.

### 3. Closures capture variables.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Function Objects | The basics |
| Higher-Order Functions | Using the idea |
| Closures | Returned functions with memory |
| Decorators | Built on first-class functions |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can pass and return functions.
- [ ] I understand why they are first-class.
