---
title: "Function Concepts"
type: python-concept
level: 3
topic: 13
tags: [function-concepts]
---

## 1. What is it?

**A function is a named block of code that does one job. You write it once and use it as many times as you like.**

```python
def greet(name):
    return "Hello, " + name

print(greet("Asha"))
print(greet("Ravi"))
```

Output:

```text
Hello, Asha
Hello, Ravi
```

---

## 2. Why does it exist?

Without functions you would copy and paste the same code again and again. Functions remove repetition, give names to ideas and make programs easier to test.

---

## 3. When should I use it?

Use a function when a piece of logic is used more than once, or when giving it a name makes the program easier to read.

---

## 4. How does it work?

A function has three parts:

1. **Definition:** `def name(parameters):` creates it.
2. **Call:** `name(arguments)` runs it.
3. **Result:** `return value` sends something back (or `None` if there is no `return`).

```python
def area(width, height):      # definition
    return width * height     # result

print(area(3, 4))             # call -> 12
```

Python functions are **objects**: you can store them in variables, pass them to other functions and return them.

```python
f = area
print(f(2, 5))                # 10
```

### Kinds of functions

| Kind | Example |
|---|---|
| Built-in | `len`, `print`, `sum` |
| Standard library | `math.sqrt` |
| User-defined | `def greet(): ...` |
| Anonymous | `lambda x: x + 1` |
| Methods | `"hi".upper()` |

---

## 5. Syntax and rules

```text
def function_name(parameters):
    statements
    return value
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: No input, no output

```python
def hello():
    print("Hello!")

hello()
```

### Example 2: Input and output

```python
def square(n):
    return n * n

print(square(7))
```

### Example 3: Reuse

```python
for n in (2, 3, 4):
    print(n, square(n))
```

### Example 4: Practice

Write a function that returns the larger of two numbers.

---

## 8. Common mistakes

### Mistake 1: Defining but never calling

Nothing runs until you call it.

### Mistake 2: Forgetting `return`

The result is `None`.

### Mistake 3: Using a name before the `def` has run

`NameError`.

---

## 9. Edge cases

### 1. Functions can call themselves (recursion).

### 2. A function defined twice with the same name keeps the last one.

### 3. Functions are objects with attributes.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Function Definition | The `def` statement |
| Function Calling | Running a function |
| return Statement | Sending results back |
| Lambda Functions | One-line functions |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can define and call a function.
- [ ] I know functions are objects.
