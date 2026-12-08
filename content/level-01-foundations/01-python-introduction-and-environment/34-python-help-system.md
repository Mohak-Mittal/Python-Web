---
title: "Python Help System"
type: python-concept
level: 1
topic: 1
tags: [python-help-system]
---

## 1. What is it?

**The Python help system is the built-in way to read documentation from inside Python.**

The main tools are:

- `help()` – shows documentation for an object.
- `dir()` – lists the names an object has.
- `__doc__` – the documentation string stored in an object.
- `pydoc` – a command-line tool to browse documentation.

---

## 2. Why does it exist?

You can look things up **without leaving your terminal**. This is faster than switching to a browser and always matches the Python version you are running.

---

## 3. When should I use it?

Use the help system when you:

- Forget what a function does.
- Want to see which methods a type has.
- Need to know the parameters of a function.
- Are offline.

---

## 4. How does it work?

### `help()`

```python
>>> help(len)
Help on built-in function len in module builtins:

len(obj, /)
    Return the number of items in a container.
```

Press `q` to leave a long help page.

### `dir()`

```python
>>> dir("abc")      # long list of string methods
```

Filter out the special names:

```python
names = [n for n in dir("abc") if not n.startswith("_")]
print(names[:5])
```

Output:

```text
['capitalize', 'casefold', 'center', 'count', 'encode']
```

### `__doc__`

```python
print(print.__doc__[:40])
```

### Interactive help

Typing `help()` alone opens an interactive help prompt. Type a name or `quit` to leave.

---

## 5. Syntax and rules

```python
help(object)       # documentation page
dir(object)        # list of names
object.__doc__     # raw documentation text
```

Rules:

1. Pass the object itself, not a string, for example `help(str)` not `help("str")` (a string name also works in some cases for modules and keywords).
2. For keywords, use quotes: `help("if")`.
3. Works for your own functions if you write docstrings.

---

## 6. Parameters and return values

| Function | Argument | Returns |
|---|---|---|
| `help(obj)` | Any object | Prints help, returns `None` |
| `dir(obj)` | Any object (optional) | A sorted list of names |

---

## 7. My practical examples

### Example 1: Help for a function

```python
help(sorted)
```

### Example 2: Methods of a list

```python
methods = [m for m in dir(list) if not m.startswith("_")]
print(methods)
```

### Example 3: Document your own function

```python
def area(width, height):
    """Return the area of a rectangle."""
    return width * height

help(area)
print(area.__doc__)
```

### Example 4: Practice

Use `dir(dict)` and `help(dict.get)` to learn how `get` works, then write a short program using it.

---

## 8. Common mistakes

### Mistake 1: Expecting `help()` to return text

It prints and returns `None`. Use `__doc__` to get a string.

### Mistake 2: Writing `help(len())`

This calls `len` first and fails. Use `help(len)` without parentheses.

### Mistake 3: Not leaving the pager

Press `q` to exit long help pages.

---

## 9. Edge cases

### 1. Missing docstrings

Functions without docstrings show little help.

### 2. `dir()` without arguments

Lists the names in the current scope.

### 3. Keywords need quotes

`help(if)` is a syntax error; use `help("if")`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| help() | Shows documentation |
| dir() | Lists attributes |
| __doc__ | Docstring attribute |
| pydoc | Documentation tool |
| Docstring | Text describing a function, class or module |
| Python Documentation | Official online docs |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `help()` and `dir()`.
- [ ] I can read a docstring with `__doc__`.
- [ ] I can write a docstring for my function.
