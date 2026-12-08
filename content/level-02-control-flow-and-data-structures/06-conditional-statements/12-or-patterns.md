---
title: "OR Patterns"
type: python-concept
level: 2
topic: 6
tags: [or-patterns]
---

## 1. What is it?

**An OR pattern matches if any one of several patterns matches. The patterns are joined with `|`.**

```python
day = "Sun"
match day:
    case "Sat" | "Sun":
        print("Weekend")
    case _:
        print("Weekday")
```

Output:

```text
Weekend
```

---

## 2. Why does it exist?

Without it you would repeat the same block for each value.

---

## 3. When should I use it?

Use it when several values should lead to the same action.

---

## 4. How does it work?

Try each alternative from left to right. The case matches when one fits.

```python
status = 301
match status:
    case 200 | 201 | 204:
        print("success")
    case 301 | 302:
        print("redirect")
    case _:
        print("other")
```

Output:

```text
redirect
```

### With structures

```python
match (0, 5):
    case (0, y) | (y, 0):
        print("on an axis, other value is", y)
```

Every alternative must bind the **same names**.

### Combine with `as`

```python
match "yes":
    case ("yes" | "y") as answer:
        print("confirmed:", answer)
```

---

## 5. Syntax and rules

```text
case pattern1 | pattern2 | pattern3:
case (a | b) as name:
```

This `|` is pattern syntax, not the bitwise OR.

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Vowel

```python
ch = "e"
match ch:
    case "a" | "e" | "i" | "o" | "u":
        print("vowel")
    case _:
        print("consonant")
```

### Example 2: Commands

```python
cmd = "exit"
match cmd:
    case "quit" | "exit" | "q":
        print("Bye")
```

### Example 3: Types of numbers

```python
match 2.5:
    case int() | float():
        print("a number")
```

### Example 4: Practice

Match the numbers 1, 3, 5, 7, 9 as "odd digit".

---

## 8. Common mistakes

### Mistake 1: Different names in alternatives

`case (x, 0) | (0, y):` is an error.

### Mistake 2: Using `or`

Use `|` in patterns.

### Mistake 3: Expecting a variable value

Names capture, they do not compare.

---

## 9. Edge cases

### 1. First match wins

Left to right.

### 2. Cannot mix with captures easily

A bare capture matches everything.

### 3. Works inside nested patterns too.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Literal Patterns | Used inside OR |
| Capture Patterns | Names in alternatives |
| Bitwise OR | Different `|` |
| Guards | Extra conditions |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can group values with `|`.
- [ ] I know all alternatives must bind the same names.
