---
title: "__str__()"
type: python-method
level: 5
topic: 23
tags: [str]
---

## 1. What is it?

**`__str__` returns the human-friendly text for an object. It is used by `print()`, `str()` and f-strings.**

```python
class Book:
    def __init__(self, title, author):
        self.title, self.author = title, author
    def __str__(self):
        return f"{self.title} by {self.author}"

b = Book("Dune", "Frank Herbert")
print(b)
print(f"Reading: {b}")
```

```text
Dune by Frank Herbert
Reading: Dune by Frank Herbert
```

---

## 2. Why does it exist?

The default output (`<__main__.Book object at 0x...>`) tells users nothing. `__str__` gives clean text for end users, messages and logs.

---

## 3. When should I use it?

Define it when objects are shown to people. Keep `__repr__` for developers and debugging.

---

## 4. How does it work?

### `str` vs `repr`

| | `__str__` | `__repr__` |
|---|---|---|
| Audience | users | developers |
| Goal | readable | unambiguous, ideally valid code |
| Used by | `print`, `str()`, `format` | shell echo, `repr()`, containers |

### Fallback

If `__str__` is missing, Python uses `__repr__`. The reverse is not true.

```python
class OnlyRepr:
    def __repr__(self): return "OnlyRepr()"
print(str(OnlyRepr()), [OnlyRepr()])
```

```text
OnlyRepr() [OnlyRepr()]
```

### Containers use `repr`

```python
class Pt:
    def __str__(self): return "point"
    def __repr__(self): return "Pt()"
print([Pt()], str(Pt()))
```

```text
[Pt()] point
```

### Must return a string

```python
class Bad:
    def __str__(self): return 42
str(Bad())
```

```text
TypeError: __str__ returned non-string (type int)
```

---

## 5. Syntax and rules

```python
def __str__(self) -> str:
    return "text"
```

---

## 6. Parameters and return values

- Only `self`.
- Must return a `str`.

---

## 7. My practical examples

### Example 1: Money formatting

```python
class Money:
    def __init__(self, amt, cur="INR"): self.amt, self.cur = amt, cur
    def __str__(self): return f"{self.cur} {self.amt:,.2f}"
    def __repr__(self): return f"Money({self.amt!r}, {self.cur!r})"

m = Money(12345.5)
print(m, repr(m))
```

```text
INR 12,345.50 Money(12345.5, 'INR')
```

### Example 2: In a join

```python
print(", ".join(str(x) for x in [Money(1), Money(2)]))
```

```text
INR 1.00, INR 2.00
```

### Example 3: A format spec needs __format__

```python
print(f"{m:>20}")
```

```text
TypeError: unsupported format string passed to Money.__format__
```

### Example 4: Practice

Give a `Temperature` class a `__str__` like `21.5 C` and a `__repr__` that could recreate it.

---

## 8. Common mistakes

### Mistake 1: Returning non-strings.

`return 42` raises `TypeError: __str__ returned non-string`. Convert with `str()` or an f-string.

### Mistake 2: Calling `print` inside `__str__`.

It should **return** text, not print it, or you get `None` returned errors.

### Mistake 3: Only defining `__str__`.

Debugging output and lists then show the unhelpful default `repr`. Define `__repr__` too.

### Mistake 4: Heavy computation or errors.

`__str__` is called in logging and debuggers; it must be cheap and must not raise.

---

## 9. Edge cases

### 1. `str()` is a type.

`str(obj)` calls `type(obj).__str__(obj)`; there is no instance-level override.

### 2. f-strings call `format()`.

`f"{obj}"` calls `__format__`, whose default delegates to `str(obj)` only when the format spec is empty.

### 3. `print` uses `str`, the REPL uses `repr`.

That is why an object looks different in the interactive prompt.

### 4. Dataclasses generate `__repr__` only.

`str()` then falls back to that `repr`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| __repr__() | Developer text |
| __format__() | Format specs |
| Dunder Methods Overview | Text family |
| Dataclasses | Generated repr |
| Strings | f-strings |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write both `__str__` and `__repr__` sensibly.
- [ ] I can explain the fallback order.
