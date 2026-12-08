---
title: "repr() versus str()"
type: python-concept
level: 1
topic: 5
tags: [repr-versus-str]
---

## 1. What is it?

**`repr()` returns a text form of an object meant for programmers (unambiguous, often looks like code). `str()` returns a text form meant for readers (friendly).**

```python
text = "hello\nworld"
print(str(text))
print(repr(text))
```

Output:

```text
hello
world
'hello\nworld'
```

---

## 2. Why does it exist?

When debugging, you need to see exactly what a value is: quotes, escapes and type clues. When showing users, you want clean, readable text. Python provides both.

---

## 3. When should I use it?

Use `str()` (or `print`) for user-facing messages. Use `repr()` for debugging, logs and error messages, and in the REPL where it is used automatically.

---

## 4. How does it work?

### Compare

```python
from datetime import date

d = date(2025, 8, 5)
print(str(d))       # 2025-08-05
print(repr(d))      # datetime.date(2025, 8, 5)

print(str("hi"))    # hi
print(repr("hi"))   # 'hi'

print(str(5), repr(5))      # 5 5
print(str([1, "a"]))        # [1, 'a']  (lists use repr for their items)
```

### Where each is used

| Situation | Uses |
|---|---|
| `print(x)` | `str(x)` |
| `f"{x}"` | `str(x)` |
| REPL echo (typing `x`) | `repr(x)` |
| `f"{x!r}"` | `repr(x)` |
| Items inside list/dict printing | `repr` of each item |
| `logging` with `%r` | `repr` |

### Why `repr` helps debugging

```python
name = "Asha "
print(name)         # Asha          (trailing space invisible)
print(repr(name))   # 'Asha '       (space visible)
```

### Writing your own

```python
class Point:
    def __init__(self, x, y):
        self.x, self.y = x, y

    def __repr__(self):
        return f"Point({self.x}, {self.y})"

    def __str__(self):
        return f"({self.x}, {self.y})"

p = Point(1, 2)
print(p)                 # (1, 2)
print(repr(p))           # Point(1, 2)
print([p])               # [Point(1, 2)]
```

### Fallback

If a class defines only `__repr__`, `str()` uses it. If it defines only `__str__`, `repr()` does **not** use it.

### Goal of repr

Ideally `eval(repr(x)) == x` for simple objects.

---

## 5. Syntax and rules

```text
str(object)
repr(object)
f"{x!s}"    f"{x!r}"
class C:
    def __str__(self): ...
    def __repr__(self): ...
```

---

## 6. Parameters and return values

Both return a `str`. They call the object's `__str__` and `__repr__` special methods.

---

## 7. My practical examples

### Example 1: Hidden characters

```python
data = ["Asha\n", "Ravi\t"]
for item in data:
    print(item, "->", repr(item))
```

### Example 2: Debug message

```python
value = "42"
print(f"Got {value!r} of type {type(value).__name__}")
```

Output:

```text
Got '42' of type str
```

### Example 3: Good repr for a class

```python
class Book:
    def __init__(self, title, pages):
        self.title, self.pages = title, pages

    def __repr__(self):
        return f"Book(title={self.title!r}, pages={self.pages})"

print(Book("Python", 300))
```

Output:

```text
Book(title='Python', pages=300)
```

### Example 4: Practice

Add `__repr__` and `__str__` to a class `Student` and compare `print(s)`, `print([s])` and `repr(s)`.

---

## 8. Common mistakes

### Mistake 1: Defining only `__str__`

Debug views (lists, REPL) then show an ugly default.

### Mistake 2: Confusing the two in output

`print(repr(x))` shows quotes.

### Mistake 3: Making `__repr__` vague

It should help identify the object.

---

## 9. Edge cases

### 1. Containers use `repr` of their items

`print(["a"])` shows `['a']`.

### 2. `ascii()` is like `repr`

But escapes non-ASCII characters.

### 3. Default repr

`<__main__.Book object at 0x...>`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| __repr__ / __str__ | Special methods |
| print() | Uses `str` |
| F-Strings | `!r` and `!s` |
| ascii() | ASCII-only repr |
| Debugging | Where repr helps most |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can explain `str` versus `repr`.
- [ ] I can write `__repr__` and `__str__`.
- [ ] I use `!r` in debug messages.
