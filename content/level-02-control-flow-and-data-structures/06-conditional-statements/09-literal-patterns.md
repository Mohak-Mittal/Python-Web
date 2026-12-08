---
title: "Literal Patterns"
type: python-concept
level: 2
topic: 6
tags: [literal-patterns]
---

## 1. What is it?

**A literal pattern matches a case when the subject equals a fixed value: a number, string, `True`, `False` or `None`.**

```python
code = 404
match code:
    case 200:
        print("OK")
    case 404:
        print("Not found")
```

Output:

```text
Not found
```

---

## 2. Why does it exist?

The simplest use of `match` is comparing one value against several known constants, like a clean replacement for `if x == ...` chains.

---

## 3. When should I use it?

Use literal patterns for status codes, commands, menu choices and flags.

---

## 4. How does it work?

Matching uses `==` for numbers and strings, and `is` for `None`, `True` and `False`.

```python
def describe(x):
    match x:
        case 0:
            return "zero"
        case "hi":
            return "greeting"
        case True:
            return "true"
        case None:
            return "nothing"
        case _:
            return "other"

print(describe(0), describe("hi"), describe(None))
```

Output:

```text
zero greeting nothing
```

Note: `1` and `True` compare equal with `==`, but `case True` uses identity so `1` does not match it.

You can use negative numbers, floats and complex numbers (`case -1:`, `case 2.5:`), and f-strings are **not** allowed as patterns.

---

## 5. Syntax and rules

```text
case 42:
case "text":
case None:
case True:
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Menu

```python
choice = "2"
match choice:
    case "1":
        print("New game")
    case "2":
        print("Load game")
    case _:
        print("Invalid")
```

### Example 2: Boolean flag

```python
flag = False
match flag:
    case True:
        print("on")
    case False:
        print("off")
```

### Example 3: Several values via OR

```python
day = "Sun"
match day:
    case "Sat" | "Sun":
        print("Weekend")
    case _:
        print("Weekday")
```

### Example 4: Practice

Match a month number to the number of days (ignore leap years).

---

## 8. Common mistakes

### Mistake 1: Using a variable name as a literal

It captures instead. Use `==` in a guard or a dotted constant.

### Mistake 2: Forgetting `case _`

Unknown values do nothing.

### Mistake 3: Quoting numbers

`"1"` and `1` are different.

---

## 9. Edge cases

### 1. `None` uses identity

`case None:` matches only `None`.

### 2. Strings are case-sensitive.

### 3. Floats compare exactly

Avoid for computed values.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| match-case | Main statement |
| OR Patterns | Several literals in one case |
| Capture Patterns | Binds names |
| Wildcard Patterns | Default case |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can match literals.
- [ ] I know the `None`/`True`/`False` rule.
