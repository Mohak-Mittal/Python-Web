---
title: "Exception Attributes"
type: python-concept
level: 4
topic: 18
tags: [exception-attributes]
---

## 1. What is it?

**Exception attributes are the fields on every exception object: `args`, `__cause__`, `__context__`, `__traceback__`, `__notes__`, and type-specific ones like `errno` or `filename`.**

```python
try:
    open("missing.txt")
except OSError as e:
    print(e.args)
    print(e.errno, e.strerror, e.filename)
```

---

## 2. Why does it exist?

Handlers can inspect details instead of parsing messages.

---

## 3. When should I use it?

Use attributes to make decisions, produce better messages and debug.

---

## 4. How does it work?

### Common attributes

| Attribute | Meaning |
|---|---|
| `args` | Tuple of constructor arguments |
| `__cause__` | Explicit cause (`raise ... from`) |
| `__context__` | Implicit context |
| `__suppress_context__` | Hide context? |
| `__traceback__` | Traceback object |
| `__notes__` | List of notes added with `add_note` (3.11+) |

### Type-specific

| Exception | Attributes |
|---|---|
| `OSError` | `errno`, `strerror`, `filename` |
| `KeyError` | key in `args[0]` |
| `SyntaxError` | `msg`, `lineno`, `offset`, `text` |
| `UnicodeDecodeError` | `encoding`, `object`, `start`, `end`, `reason` |
| `StopIteration` | `value` |
| `ImportError` | `name`, `path` |
| `AttributeError` | `name`, `obj` (3.10+) |
| `NameError` | `name` |

### Notes (3.11+)

```python
try:
    try:
        int("x")
    except ValueError as e:
        e.add_note("while parsing the age field")
        raise
except ValueError as e:
    print(e.__notes__)
```

### Traceback info

```python
import traceback
traceback.print_exception(e)
```

---

## 5. Syntax and rules

```text
e.args   e.__cause__   e.__traceback__   e.errno
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: OSError

```python
try:
    open("nothing.txt")
except OSError as e:
    print(e.errno, e.filename)
```

### Example 2: KeyError

```python
try:
    {}["id"]
except KeyError as e:
    print(e.args[0])
```

### Example 3: Syntax

```python
try:
    compile("x = ", "<s>", "exec")
except SyntaxError as e:
    print(e.lineno, e.msg)
```

### Example 4: Practice

Print every non-dunder attribute of an exception from `dir(e)`.

---

## 8. Common mistakes

### Mistake 1: Parsing `str(e)` for details.

### Mistake 2: Assuming all exceptions have `errno`.

### Mistake 3: Keeping tracebacks alive (memory).

---

## 9. Edge cases

### 1. `__traceback__` references frames (can keep objects alive).

### 2. `add_note` needs Python 3.11+.

### 3. Subclass attributes vary.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Exception Classes | Adding fields |
| Tracebacks | `__traceback__` |
| Exception Chaining | `__cause__` |
| OSError (built-in note) | errno |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can read exception attributes.
- [ ] I know the common type-specific ones.
