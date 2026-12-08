---
title: "Assignment Expression (:=)"
type: python-operator
level: 1
topic: 4
tags: [assignment-expression]
---

## 1. What is it?

**The assignment expression (walrus operator) `:=` assigns a value to a name and returns that value, inside a larger expression.**

```python
if (n := len("python")) > 5:
    print("long word of", n, "letters")
```

Introduced in Python 3.8. It looks like a walrus lying on its side: `:=`.

---

## 2. Why does it exist?

Without it you often compute a value twice or write extra lines. The walrus lets you store the value as you test it.

---

## 3. When should I use it?

Use it:

- In `while` loops that read data until it is empty.
- In `if` conditions where you need the value afterward.
- In comprehensions to avoid repeated calls.

---

## 4. How does it work?

### Without and with

```python
# without
line = input("Type: ")
while line != "quit":
    print(line)
    line = input("Type: ")

# with
while (line := input("Type: ")) != "quit":
    print(line)
```

### In conditions

```python
import re

if (match := re.search(r"\d+", "order 4521")):
    print(match.group())
```

### In comprehensions

```python
data = [1, 2, 3, 4]
results = [y for x in data if (y := x * x) > 5]
print(results)
```

Output:

```text
[9, 16]
```

### Reading in chunks

```python
with open("data.bin", "rb") as f:
    while chunk := f.read(1024):
        process(chunk)
```

### Rules

- Needs brackets in most places: `(x := 5)`.
- Cannot be used as a standalone statement without brackets: `x := 5` alone is a syntax error.
- Cannot assign to attributes or items: `(a.b := 1)` is invalid.

---

## 5. Syntax and rules

```text
(name := expression)
```

---

## 6. Parameters and return values

Returns the assigned value.

---

## 7. My practical examples

### Example 1: Reuse a computed value

```python
text = "hello world"
if (n := len(text)) > 5:
    print(f"Text has {n} characters")
```

### Example 2: Filter and keep

```python
values = [3, 8, 1, 9]
big = [v for v in values if (double := v * 2) > 10]
print(big)
```

### Example 3: Loop with a sentinel

```python
numbers = iter([4, 5, 0, 6])
while (n := next(numbers)) != 0:
    print(n)
```

### Example 4: Practice

Use `:=` to read lines from a list until you meet an empty string.

---

## 8. Common mistakes

### Mistake 1: Using it where plain `=` is clearer

Do not overuse.

### Mistake 2: Forgetting brackets

`x := 5` alone is a syntax error.

### Mistake 3: Using it for attributes

Not allowed.

---

## 9. Edge cases

### 1. Scope in comprehensions

The name binds in the surrounding scope.

### 2. Version needed

Python 3.8 or newer.

### 3. Readability

Avoid in complicated conditions.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| = Assignment | Statement version |
| Conditional Expressions | Often combined |
| while loop | Common use |
| Comprehensions | Avoid repeated calls |
| PEP 572 | Proposal that introduced it |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `:=` in `while` and `if`.
- [ ] I know its limits.
- [ ] I use it sparingly.
