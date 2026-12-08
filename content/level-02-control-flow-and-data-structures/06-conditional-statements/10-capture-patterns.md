---
title: "Capture Patterns"
type: python-concept
level: 2
topic: 6
tags: [capture-patterns]
---

## 1. What is it?

**A capture pattern is a plain name in a `case`. It matches anything and stores the matched value in that name.**

```python
match 42:
    case x:
        print("got", x)
```

Output:

```text
got 42
```

---

## 2. Why does it exist?

Capturing lets you pull parts out of data while checking its shape, with no extra indexing code.

---

## 3. When should I use it?

Use captures inside sequence, mapping and class patterns to read values, or alone to grab the whole subject (usually as the last case).

---

## 4. How does it work?

A name that is not `_` is a capture. It binds the value for use inside the case block.

```python
point = (3, 7)
match point:
    case (x, y):
        print("x =", x, "y =", y)
```

Output:

```text
x = 3 y = 7
```

### Capture the rest

```python
match [1, 2, 3, 4]:
    case [first, *rest]:
        print(first, rest)
```

Output:

```text
1 [2, 3, 4]
```

### Capture the whole thing too (`as`)

```python
match (1, 2):
    case (a, b) as pair:
        print(a, b, pair)
```

### Important: a bare name always matches

A capture pattern cannot fail, so a case with only a name (`case x:`) must be the last one, or Python raises `SyntaxError: name capture 'x' makes remaining patterns unreachable`.

---

## 5. Syntax and rules

```text
case name:
case (a, b):
case [first, *rest]:
case pattern as name:
```

Dotted names like `Color.RED` are **not** captures; they are compared by value.

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Swap parts

```python
match ("Asha", 21):
    case (name, age):
        print(f"{name} is {age}")
```

### Example 2: Head and tail

```python
match [10, 20, 30]:
    case [head, *tail]:
        print(head, tail)
```

### Example 3: Constants vs captures

```python
from enum import Enum

class Color(Enum):
    RED = 1
    BLUE = 2

c = Color.RED
match c:
    case Color.RED:
        print("red")
    case Color.BLUE:
        print("blue")
```

### Example 4: Practice

Match a pair `(price, qty)` and print the total.

---

## 8. Common mistakes

### Mistake 1: Expecting a name to compare with a variable

`case limit:` captures; it does not compare to `limit`.

### Mistake 2: Putting a capture before other cases

It matches everything and blocks later cases.

### Mistake 3: Reusing a name twice

`case (x, x):` is an error.

---

## 9. Edge cases

### 1. The name stays after the match

It remains in the surrounding scope.

### 2. `_` is not captured

It is the wildcard.

### 3. Walrus-like feel

Captures assign like `=`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Wildcard Patterns | `_` does not bind |
| Sequence Patterns | Capture items |
| Mapping Patterns | Capture values |
| Class Patterns | Capture attributes |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can capture values from sequences.
- [ ] I know dotted names are not captures.
