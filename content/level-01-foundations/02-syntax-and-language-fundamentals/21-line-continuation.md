---
title: "Line Continuation"
type: python-concept
level: 1
topic: 2
tags: [line-continuation]
---

## 1. What is it?

**Line continuation is how you split one long statement across several lines.**

Two ways:

1. **Implicit:** inside brackets `()`, `[]` or `{}`, Python lets the statement continue on the next line.
2. **Explicit:** put a backslash `\` at the end of the line.

```python
total = (10 +
         20 +
         30)
```

---

## 2. Why does it exist?

PEP 8 suggests keeping lines to about 79 characters. Long expressions, lists and function calls need to be split to stay readable.

---

## 3. When should I use it?

Use continuation for:

- Long lists and dictionaries.
- Function calls with many arguments.
- Long conditions.
- Long strings or calculations.

The implicit way (with brackets) is preferred.

---

## 4. How does it work?

### Implicit: inside brackets

```python
numbers = [
    10, 20, 30,
    40, 50, 60,
]

message = (
    "This is a long message "
    "joined across lines."
)
```

Adjacent string literals are joined automatically.

### Explicit: backslash

```python
total = 100 + \
        200 + \
        300
```

The backslash must be the **last** character on the line.

### Long conditions

```python
if (age >= 18
        and has_id
        and not banned):
    print("Allowed")
```

### Function calls

```python
result = calculate(
    price=100,
    tax=0.18,
    discount=0.05,
)
```

---

## 5. Syntax and rules

Rules:

1. Inside `()`, `[]`, `{}` you can break lines anywhere between items.
2. A backslash continues a line but must be followed immediately by a new line (no spaces after it).
3. Break **before** binary operators for easier reading (PEP 8 recommendation).
4. A trailing comma in a multi-line list is allowed and helpful.

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: A long sum in brackets

```python
total = (
    120
    + 340
    + 560
)
print(total)
```

Output:

```text
1020
```

### Example 2: Long string

```python
text = (
    "Python is simple, "
    "readable and powerful."
)
print(text)
```

Output:

```text
Python is simple, readable and powerful.
```

### Example 3: Dictionary

```python
student = {
    "name": "Asha",
    "marks": 91,
    "city": "Delhi",
}
print(student["name"])
```

### Example 4: Practice

Take a function call with five arguments and put each argument on its own line.

---

## 8. Common mistakes

### Mistake 1: Spaces after the backslash

Causes a `SyntaxError`.

### Mistake 2: Using backslash when brackets would work

Brackets are safer and cleaner.

### Mistake 3: Forgetting commas in a multi-line list

`["a" "b"]` joins into one string `"ab"`.

---

## 9. Edge cases

### 1. Comments cannot follow a backslash

Put the comment before or use brackets.

### 2. Triple-quoted strings span lines naturally

They keep the new lines as part of the text.

### 3. Tools like `black` format this for you

They choose a consistent style.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Statement | What is being split |
| PEP 8 | Recommends a 79-character line limit |
| Brackets | Allow implicit continuation |
| Triple-quoted string | Multi-line text |
| Black / ruff format | Auto-formatters |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can split long statements cleanly.
- [ ] I know implicit versus explicit continuation.
- [ ] I follow the 79-character guideline.
