---
title: "StrEnum"
type: python-concept
level: 5
topic: 24
tags: [strenum]
---

## 1. What is it?

**`StrEnum` (Python 3.11+) is an enumeration whose members are also real strings, so they can be used wherever a `str` is expected.**

```python
from enum import StrEnum, auto

class Color(StrEnum):
    RED = "red"
    GREEN = "green"

print(Color.RED, Color.RED == "red", Color.RED.upper())
print(f"color is {Color.GREEN}")
```

```text
red True RED
color is green
```

---

## 2. Why does it exist?

Many APIs, files and databases use strings (`"pending"`, `"done"`). `StrEnum` keeps you safe from typos while members still behave like text.

---

## 3. When should I use it?

Use it for string-valued choices that must be sent to JSON, databases, HTTP APIs or compared with text input.

---

## 4. How does it work?

### Strings everywhere

```python
import json
print(json.dumps({"c": Color.RED}), "red" in [Color.RED], {"red": 1}[Color.RED])
```

```text
{"c": "red"} True 1
```

### `str()` gives the value

Unlike plain `Enum`, `str(member)` returns the **value**, not `ClassName.NAME`.

### `auto()` lower-cases the name

```python
class Mode(StrEnum):
    READ = auto()
    WRITE = auto()
print(list(Mode), Mode.READ.value)
```

```text
[<Mode.READ: 'read'>, <Mode.WRITE: 'write'>] read
```

### Lookup by value

```python
print(Color("green"), Color["GREEN"])
```

```text
green green
```

### Values must be strings

```python
class Bad(StrEnum):
    A = 1
```

```text
TypeError: 1 is not a string
```

### Before Python 3.11

Use `class Color(str, Enum)`; the printing behaviour differs (`str()` returns `Color.RED` in older versions).

---

## 5. Syntax and rules

```python
from enum import StrEnum, auto
class Name(StrEnum):
    A = "a"
    B = auto()          # "b"
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Parsing user input

```python
def parse(text):
    try:
        return Color(text.lower())
    except ValueError:
        return None
print(parse("RED"), parse("blue"))
```

```text
red None
```

### Example 2: As dict keys interchangeably

```python
d = {Color.RED: 1}
print(d["red"], d[Color.RED])
```

```text
1 1
```

### Example 3: String methods

```python
print(Color.GREEN.title(), len(Color.GREEN), Color.GREEN + "!")
```

```text
Green 5 green!
```

### Example 4: Practice

Create `Env(StrEnum)` with `DEV`, `TEST`, `PROD` (using `auto()`) and read the environment from a string.

---

## 8. Common mistakes

### Mistake 1: Using it on Python 3.10 or older.

`StrEnum` does not exist; `ImportError`. Use `class X(str, Enum)`.

### Mistake 2: Non-string values.

`A = 1` raises `TypeError: 1 is not a string`.

### Mistake 3: Expecting case-insensitive lookup.

`Color("RED")` raises `ValueError`. Normalise input first.

### Mistake 4: Forgetting that `auto()` lower-cases.

`READ = auto()` gives `"read"`, not `"READ"`.

---

## 9. Edge cases

### 1. Equality with strings.

`Color.RED == "red"` is `True` and hashes are equal.

### 2. Mixing with other StrEnums.

Two StrEnums with the same text compare equal.

### 3. `_missing_` hook.

Override `_missing_(cls, value)` to support case-insensitive lookup.

### 4. `str` subclass checks.

`isinstance(Color.RED, str)` is `True`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Enum | Base class |
| IntEnum | Int variant |
| enum Module | Overview |
| str | Parent type |
| json module | Serialising |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `StrEnum` for string-valued choices.
- [ ] I can parse text into members safely.
