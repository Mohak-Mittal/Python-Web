---
title: "IntEnum"
type: python-concept
level: 5
topic: 24
tags: [intenum]
---

## 1. What is it?

**`IntEnum` is an enumeration whose members are also real integers, so they compare and calculate like `int`.**

```python
from enum import IntEnum

class Priority(IntEnum):
    LOW = 1
    MEDIUM = 2
    HIGH = 3

print(Priority.HIGH > Priority.LOW, Priority.MEDIUM == 2)
print(sorted([Priority.HIGH, Priority.LOW, Priority.MEDIUM]))
```

```text
True True
[<Priority.LOW: 1>, <Priority.MEDIUM: 2>, <Priority.HIGH: 3>]
```

---

## 2. Why does it exist?

Sometimes members must work where numbers are expected: sorting, comparing, indexing, or talking to systems that use integer codes (HTTP status codes, database enums, C libraries).

---

## 3. When should I use it?

Use it when the integer value is part of the meaning (priorities, status codes, levels). Use plain `Enum` when members should **not** be mixed with numbers.

---

## 4. How does it work?

### Behaves like an int

```python
class Status(IntEnum):
    OK = 200
    NOT_FOUND = 404

print(Status.OK + 1, Status.NOT_FOUND // 2, int(Status.OK))
print(Status(404), Status.OK.name, Status.OK.value)
print([10, 20, 30][Priority.MEDIUM - 1])
```

```text
201 202 200
404 OK 200
20
```

### Comparison with other enums

An `IntEnum` equals any integer with the same value, even members of a different `IntEnum`:

```python
class Size(IntEnum):
    SMALL = 1
print(Size.SMALL == Priority.LOW)
```

```text
True
```

That can hide bugs. Prefer plain `Enum` when different enums should never match.

### Printing (3.11+)

In Python 3.11 and later `str()` and `format()` of an `IntEnum` member show the number:

```python
print(str(Status.OK), f"{Status.OK}", repr(Status.OK))
```

```text
200 200 <Status.OK: 200>
```

### HTTP-style use

```python
import http
print(http.HTTPStatus.NOT_FOUND, http.HTTPStatus.NOT_FOUND.phrase, int(http.HTTPStatus.OK))
```

```text
404 Not Found 200
```

---

## 5. Syntax and rules

```python
class Name(IntEnum):
    A = 1
    B = 2
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Sorting and max

```python
tasks = [("a", Priority.LOW), ("b", Priority.HIGH), ("c", Priority.MEDIUM)]
print(max(tasks, key=lambda t: t[1])[0], [t[0] for t in sorted(tasks, key=lambda t: t[1])])
```

```text
b ['a', 'c', 'b']
```

### Example 2: Use as JSON values

```python
import json
print(json.dumps({"priority": Priority.HIGH}))
```

```text
{"priority": 3}
```

### Example 3: Non-member integer

```python
Priority(7)
```

```text
ValueError: 7 is not a valid Priority
```

### Example 4: Practice

Create `LogLevel(IntEnum)` with DEBUG=10, INFO=20, WARNING=30 and filter messages at or above a threshold.

---

## 8. Common mistakes

### Mistake 1: Mixing different IntEnums by accident.

`Size.SMALL == Priority.LOW` is `True`. Use plain `Enum` when types should stay separate.

### Mistake 2: Expecting an IntEnum to be strict about arithmetic.

`Priority.LOW + Priority.HIGH` gives `4`, a plain int, not a member.

### Mistake 3: Assuming `str()` shows the name.

Since 3.11 it shows the number. Use `.name` for the name.

### Mistake 4: Using it just for convenience.

If you do not need numeric behaviour, `Enum` prevents accidental comparisons with ints.

---

## 9. Edge cases

### 1. Truthiness.

Members with value `0` are falsy because they are ints.

### 2. Python 3.11 change.

`IntEnum` now inherits from `ReprEnum`, which changed `str()` and `format()` output.

### 3. Aliases.

Equal values still create aliases, as with `Enum`.

### 4. Hash equals int hash.

`{Priority.LOW: 'a'}[1]` finds the member by plain int.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Enum | Base class |
| IntFlag | Flags with ints |
| StrEnum | String variant |
| enum Module | Overview |
| int | Parent type |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can choose between `Enum` and `IntEnum`.
- [ ] I can use IntEnum members as numbers.
