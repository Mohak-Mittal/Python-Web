---
title: "match-case"
type: python-concept
level: 2
topic: 6
tags: [match-case]
---

## 1. What is it?

**`match-case` (structural pattern matching, Python 3.10+) compares a value against several patterns and runs the block of the first pattern that fits.**

```python
command = "stop"
match command:
    case "start":
        print("Starting")
    case "stop":
        print("Stopping")
    case _:
        print("Unknown")
```

Output:

```text
Stopping
```

---

## 2. Why does it exist?

Long `if/elif` chains that test one value (or the shape of data) get messy. `match` makes them clearer and can take data apart at the same time.

---

## 3. When should I use it?

Use it for commands, message types, parsing nested data, and tuples or lists with specific shapes. For simple two-way choices, `if` is better.

---

## 4. How does it work?

1. Python evaluates the subject (`command`).
2. It tries each `case` pattern from top to bottom.
3. The first matching pattern runs; the rest are skipped.
4. `case _` matches anything (the default).

### Pattern kinds (details in later notes)

| Pattern | Example |
|---|---|
| Literal | `case 404:` |
| Capture | `case x:` |
| Wildcard | `case _:` |
| OR | `case 1 \| 2:` |
| Sequence | `case [x, y]:` |
| Mapping | `case {"id": i}:` |
| Class | `case Point(x=0):` |
| Guard | `case n if n > 5:` |

### Example with data

```python
point = (0, 5)
match point:
    case (0, 0):
        print("origin")
    case (0, y):
        print("on y-axis at", y)
    case (x, 0):
        print("on x-axis at", x)
    case _:
        print("somewhere else")
```

Output:

```text
on y-axis at 5
```

---

## 5. Syntax and rules

```text
match subject:
    case pattern1:
        block
    case pattern2 if guard:
        block
    case _:
        block
```

`match` and `case` are soft keywords, so they can still be variable names elsewhere.

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: HTTP status

```python
status = 404
match status:
    case 200:
        print("OK")
    case 404:
        print("Not found")
    case 500:
        print("Server error")
    case _:
        print("Other")
```

### Example 2: Command with arguments

```python
cmd = ["move", 3, 4]
match cmd:
    case ["move", x, y]:
        print("moving to", x, y)
    case ["quit"]:
        print("bye")
```

### Example 3: No match

```python
match 5:
    case 1:
        print("one")
print("no case matched, nothing printed")
```

### Example 4: Practice

Write a `match` that prints a day name for numbers 1 to 7 and `"invalid"` otherwise.

---

## 8. Common mistakes

### Mistake 1: Expecting fall-through

Only one case runs. There is no `break`.

### Mistake 2: Using a plain name as a constant

`case RED:` captures; use `case Color.RED:` instead.

### Mistake 3: Using it on Python older than 3.10

`SyntaxError`.

---

## 9. Edge cases

### 1. No match, no error

If nothing matches and there is no `_`, nothing happens.

### 2. Order matters

Put `_` last.

### 3. Not a `switch`

Patterns can destructure data.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| if-elif-else | Older branching |
| Literal / Capture / Wildcard Patterns | Pattern kinds |
| Guards | Extra `if` in a case |
| Sequence / Mapping / Class Patterns | Matching structures |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write a basic `match` statement.
- [ ] I know patterns are tried in order.
