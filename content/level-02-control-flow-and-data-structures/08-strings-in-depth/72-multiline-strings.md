---
title: "Multiline Strings"
type: python-concept
level: 2
topic: 8
tags: [multiline-strings]
---

## 1. What is it?

**Multiline strings hold text across several lines. Triple quotes (`"""` or `'''`) make them.**

```python
poem = """Roses are red,
Violets are blue,
Python is fun"""
print(poem)
```

---

## 2. Why does it exist?

Long text, SQL, HTML and docstrings are awkward with `\n` escapes. Triple quotes keep the layout as you type it.

---

## 3. When should I use it?

Use them for docstrings, long messages, templates, SQL and HTML snippets.

---

## 4. How does it work?

### Line breaks are kept

```python
s = """line 1
line 2"""
print(repr(s))          # 'line 1\nline 2'
```

### Leading new line

```python
s = """
first
second
"""
print(repr(s))          # '\nfirst\nsecond\n'
print(s.strip())
```

### Indentation becomes part of the text

Use `textwrap.dedent` to remove common indentation:

```python
import textwrap

def show():
    text = textwrap.dedent("""\
        Hello
          indented
        bye""")
    print(text)
```

The backslash after the opening quotes removes the first new line.

### Other ways

```python
a = ("one "
     "two "
     "three")                  # adjacent literals in brackets
b = "line1\nline2"             # \n escape
c = "\n".join(["x", "y"])       # join lines
```

### With f-strings

```python
name = "Asha"
msg = f"""Dear {name},
Welcome!"""
```

---

## 5. Syntax and rules

```text
'''text'''
"""text"""
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: SQL

```python
query = """
SELECT name, age
FROM students
WHERE age > 18
"""
print(query.strip())
```

### Example 2: Count lines

```python
text = """a
b
c"""
print(len(text.splitlines()))
```

Output:

```text
3
```

### Example 3: Docstring

```python
def greet():
    """Print a greeting."""
    print("Hi")
```

### Example 4: Practice

Make a three-line address in a triple-quoted string and print each line numbered.

---

## 8. Common mistakes

### Mistake 1: Unwanted leading/trailing new lines

Use `.strip()`.

### Mistake 2: Indentation inside the text

Use `textwrap.dedent`.

### Mistake 3: Using three quotes of the wrong kind

Must match.

---

## 9. Edge cases

### 1. Escapes still work (unless raw).

### 2. A triple-quoted string alone on a line is just an unused string, not a comment.

### 3. `"""` inside `"""` needs escaping.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| String Creation | Other literals |
| Docstrings | Documentation use |
| textwrap | Dedent and wrap |
| splitlines() | Break into lines |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write multi-line strings.
- [ ] I can clean them with `strip` and `dedent`.
