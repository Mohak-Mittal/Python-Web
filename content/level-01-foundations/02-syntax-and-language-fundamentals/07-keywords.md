---
title: "Keywords"
type: python-concept
level: 1
topic: 2
tags: [keywords]
---

## 1. What is it?

**Keywords are reserved words that have a special meaning in Python. You cannot use them as names for variables or functions.**

Examples: `if`, `else`, `for`, `while`, `def`, `class`, `return`, `import`, `True`, `False`, `None`.

```python
if True:
    print("keyword demo")
```

Here `if` and `True` are keywords.

---

## 2. Why does it exist?

Keywords form the **grammar** of the language. Python must know that `if` always means "start a condition." If you could use it as a variable name, the language would become confusing.

---

## 3. When should I use it?

You use keywords constantly. Remember them when:

- You choose names for variables (avoid keywords).
- You get a `SyntaxError` after naming something `class`, `from`, `lambda` and so on.
- You learn new statements.

---

## 4. How does it work?

### See the list in your Python

```python
import keyword

print(keyword.kwlist)
print(len(keyword.kwlist))
```

This prints the keywords for your version. In recent versions there are 35.

### Groups of keywords

| Group | Keywords |
|---|---|
| Values | `True`, `False`, `None` |
| Logic | `and`, `or`, `not`, `is`, `in` |
| Decisions | `if`, `elif`, `else` |
| Loops | `for`, `while`, `break`, `continue` |
| Functions | `def`, `return`, `lambda`, `yield` |
| Classes | `class` |
| Errors | `try`, `except`, `finally`, `raise`, `assert` |
| Imports | `import`, `from`, `as` |
| Scope | `global`, `nonlocal` |
| Other | `with`, `pass`, `del`, `async`, `await` |

### Soft keywords

`match`, `case` and `_` are **soft keywords**: they have special meaning only in certain places, so they can still be used as names elsewhere. (`type` also acts as a soft keyword in newer versions.)

---

## 5. Syntax and rules

Rules:

1. Keywords are case-sensitive: `True` is a keyword but `true` is not.
2. You cannot assign to a keyword.
3. Use `keyword.iskeyword("name")` to test a word.
4. If a good name is a keyword, add an underscore: `class_`, `from_`.

---

## 6. Parameters and return values

| Tool | Returns |
|---|---|
| `keyword.kwlist` | List of all keywords |
| `keyword.iskeyword(s)` | `True` if `s` is a keyword |
| `keyword.softkwlist` | List of soft keywords |

---

## 7. My practical examples

### Example 1: Test words

```python
import keyword

for word in ["if", "name", "True", "true", "class"]:
    print(word, keyword.iskeyword(word))
```

Output:

```text
if True
name False
True True
true False
class True
```

### Example 2: Avoiding a clash

```python
class_ = "Python 101"
from_ = "Delhi"
print(class_, from_)
```

### Example 3: Keywords in use

```python
def check(n):
    if n > 0 and n % 2 == 0:
        return "positive even"
    return "other"

print(check(4))
```

### Example 4: Practice

Print all keywords that start with the letter `i`.

---

## 8. Common mistakes

### Mistake 1: Using a keyword as a variable

`for = 5` is a `SyntaxError`.

### Mistake 2: Writing `true` or `none`

Python uses `True` and `None` with capital letters.

### Mistake 3: Confusing keywords with built-in functions

`print` and `len` are built-in names, not keywords. You *can* overwrite them (which is a bad idea).

---

## 9. Edge cases

### 1. The list changes over time

`async` and `await` became keywords in Python 3.7.

### 2. Built-in names can be shadowed

`list = [1, 2]` works but breaks the real `list`.

### 3. `print` was a keyword in Python 2

It is a function in Python 3.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Identifier | A name you choose |
| Soft keyword | Special only in some places |
| Built-in function | Function available everywhere but not a keyword |
| keyword module | Provides keyword lists |
| SyntaxError | Error from using a keyword wrongly |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can list the main keyword groups.
- [ ] I can use the `keyword` module.
- [ ] I avoid using keywords and built-ins as names.
