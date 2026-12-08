---
title: "Identifiers"
type: python-concept
level: 1
topic: 2
tags: [identifiers]
---

## 1. What is it?

**An identifier is the name you give to something in your program: a variable, function, class, module and so on.**

```python
student_name = "Asha"      # student_name is an identifier
def greet():               # greet is an identifier
    pass
class Car:                 # Car is an identifier
    pass
```

---

## 2. Why does it exist?

Names let you refer to things later. Instead of remembering a memory address, you just use a meaningful name like `total_price`.

---

## 3. When should I use it?

You create identifiers whenever you:

- Store a value in a variable.
- Define a function or class.
- Import a module with an alias.
- Name parameters or loop variables.

---

## 4. How does it work?

### Rules for valid identifiers

1. Can contain **letters**, **digits** and **underscores** `_`.
2. Must **not start with a digit**.
3. Cannot contain spaces or symbols like `-`, `$`, `@`, `%`.
4. Cannot be a keyword.
5. Are case-sensitive.

| Name | Valid? | Why |
|---|---|---|
| `age` | Yes | |
| `_count` | Yes | Starts with underscore |
| `total2` | Yes | Digit allowed after first character |
| `2total` | No | Starts with a digit |
| `first-name` | No | Hyphen not allowed |
| `my name` | No | Space not allowed |
| `class` | No | Keyword |
| `Age` and `age` | Different names | Case-sensitive |

### Check with Python

```python
print("name_1".isidentifier())
print("1name".isidentifier())
```

Output:

```text
True
False
```

---

## 5. Syntax and rules

```text
identifier ::= (letter | "_") (letter | digit | "_")*
```

Rules in plain words:

- First character: a letter or underscore.
- Other characters: letters, digits or underscores.
- Python 3 allows many Unicode letters (like `नाम`), but plain English names are easier to share.

---

## 6. Parameters and return values

`str.isidentifier()` returns `True` if the string is a valid identifier, otherwise `False`. It does not check for keywords, so combine it with `keyword.iskeyword()`.

---

## 7. My practical examples

### Example 1: Valid names

```python
user_id = 101
_temp = 36.6
total2 = 40
print(user_id, _temp, total2)
```

### Example 2: Case sensitivity

```python
score = 10
Score = 20
print(score, Score)
```

Output:

```text
10 20
```

### Example 3: A check function

```python
import keyword

def valid_name(text):
    return text.isidentifier() and not keyword.iskeyword(text)

print(valid_name("data"))
print(valid_name("for"))
print(valid_name("9lives"))
```

Output:

```text
True
False
False
```

### Example 4: Practice

Write five valid and five invalid identifiers and test them with the function above.

---

## 8. Common mistakes

### Mistake 1: Starting a name with a digit

`1st_place` is invalid. Write `first_place`.

### Mistake 2: Using spaces or hyphens

Use underscores: `total_marks`.

### Mistake 3: Using unclear names

`x1` and `temp2` do not explain what they hold.

### Mistake 4: Shadowing built-ins

Naming a variable `list`, `str` or `sum` hides the real function.

---

## 9. Edge cases

### 1. Leading underscores have meaning

`_name` means "internal use." `__name` triggers name mangling in classes.

### 2. Unicode names are allowed

`π = 3.14` works, but may confuse teammates.

### 3. Names are normalised

Some look-alike Unicode characters are treated as the same identifier.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Variable | A named value |
| Keyword | Reserved word that cannot be an identifier |
| Naming Conventions | Style rules for identifiers |
| Namespace | Where names are stored |
| str.isidentifier() | Tests whether text is a valid name |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can tell valid names from invalid ones.
- [ ] I know names are case-sensitive.
- [ ] I can test a name with `isidentifier()`.
