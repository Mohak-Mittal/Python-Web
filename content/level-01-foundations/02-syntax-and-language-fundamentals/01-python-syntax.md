---
title: "Python Syntax"
type: python-concept
level: 1
topic: 2
tags: [python-syntax]
---

## 1. What is it?

**Python syntax is the set of rules that decide how Python code must be written so the interpreter can understand it.**

Just like English has grammar rules (a sentence starts with a capital letter and ends with a full stop), Python has rules about colons, indentation, brackets and quotes.

If you break a rule, Python stops and shows a `SyntaxError`.

```python
print("Hello")      # correct
print("Hello"       # wrong: missing closing bracket
```

---

## 2. Why does it exist?

Computers cannot guess what you mean. Clear rules make sure that:

- The same code always means the same thing.
- The interpreter can check your code before running it.
- Other programmers can read your code easily.

Python's syntax is deliberately small and clean, so you write less and read more.

---

## 3. When should I use it?

You use syntax in **every** line you write. Pay special attention to it when:

- You are learning a new statement (`if`, `for`, `def`).
- You get a `SyntaxError`.
- You copy code from the internet and it does not run.

---

## 4. How does it work?

### The main syntax ideas

| Idea | Rule |
|---|---|
| Statements | Usually one per line |
| Blocks | Made using indentation after a colon `:` |
| Comments | Start with `#` |
| Strings | Use single `'` or double `"` quotes |
| Brackets | `()` calls and groups, `[]` lists and indexes, `{}` dicts and sets |
| Case | `Name` and `name` are different |

### A small program showing the rules

```python
# check the age
age = 18

if age >= 18:           # colon starts a block
    print("Adult")      # indented line belongs to the if
else:
    print("Minor")
```

### How Python finds errors

Python reads the **whole file first**. If a syntax rule is broken anywhere, it reports the error before running any line.

---

## 5. Syntax and rules

Basic rules to remember:

1. End block headers (`if`, `for`, `while`, `def`, `class`, `try`) with a colon.
2. Indent the block body by the same amount (4 spaces is standard).
3. Open brackets and quotes must be closed.
4. Keywords are lowercase (except `True`, `False`, `None`).
5. Do not use a keyword as a variable name.

---

## 6. Parameters and return values

Not applicable. Syntax is a set of rules, not a function.

---

## 7. My practical examples

### Example 1: A valid program

```python
name = "Asha"
marks = 82

if marks >= 40:
    print(name, "passed")
```

Output:

```text
Asha passed
```

### Example 2: See a syntax error safely

```python
try:
    compile("if True print('x')", "<test>", "exec")
except SyntaxError as error:
    print("SyntaxError:", error.msg)
```

### Example 3: Brackets and quotes

```python
items = ["pen", "book"]
info = {"count": len(items)}
print(info["count"])
```

Output:

```text
2
```

### Example 4: Practice

Write five lines that break a syntax rule on purpose, run each, and read the error message.

---

## 8. Common mistakes

### Mistake 1: Forgetting the colon

`if x > 3` without `:` gives `SyntaxError: expected ':'`.

### Mistake 2: Unmatched brackets or quotes

Every `(`, `[`, `{` and quote needs its partner.

### Mistake 3: Using a keyword as a name

`class = 5` is invalid because `class` is a keyword.

### Mistake 4: Mixing up `=` and `==`

`=` assigns; `==` compares.

---

## 9. Edge cases

### 1. The reported line may not be the real mistake

A missing bracket on line 3 may be reported on line 4.

### 2. Syntax errors vs runtime errors

A syntax error stops everything before running. A runtime error happens while running.

### 3. Both quote styles work

`'hi'` and `"hi"` are the same. Use the other style to include a quote inside: `"It's fine"`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| SyntaxError | Error for breaking syntax rules |
| Indentation | Spaces that define blocks |
| Statement | A complete instruction |
| Keyword | A reserved word |
| Python Grammar | Formal description of the syntax |
| Linter | Tool that finds syntax and style problems |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can list five basic Python syntax rules.
- [ ] I can read and fix a SyntaxError.
- [ ] I can explain the difference between syntax and logic errors.
