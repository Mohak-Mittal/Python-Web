---
title: "assert"
type: python-concept
level: 4
topic: 18
tags: [assert]
---

## 1. What is it?

**`assert` checks that a condition is true. If it is false, it raises `AssertionError`. It is meant for catching programmer mistakes.**

```python
def average(nums):
    assert len(nums) > 0, "list must not be empty"
    return sum(nums) / len(nums)

average([])
```

```text
AssertionError: list must not be empty
```

---

## 2. Why does it exist?

Assertions document and check assumptions while developing, so bugs show up where they start.

---

## 3. When should I use it?

Use for internal sanity checks and invariants. Do **not** use for validating user input or conditions that must always be checked.

---

## 4. How does it work?

### Syntax

```python
assert condition
assert condition, "message shown if it fails"
```

### Can be turned off

Running Python with `-O` removes assertions:

```text
python -O script.py
```

So never put required logic or validation in `assert`:

```python
# bad: skipped with -O
assert user_is_admin, "forbidden"
# good
if not user_is_admin:
    raise PermissionError("forbidden")
```

### Never side effects

```python
assert items.pop() == 3       # bad: the pop disappears with -O
```

### Good uses

```python
assert 0 <= index < len(items)
assert isinstance(x, int), type(x)
assert total == sum(parts)    # invariant
```

### In tests

Test frameworks (pytest) rewrite `assert` to show detailed failure messages.

### Tuples trap

```python
assert (x > 0, "message")     # always true (non-empty tuple)! SyntaxWarning
```

---

## 5. Syntax and rules

```text
assert expression
assert expression, message
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Invariant

```python
balance = 100
assert balance >= 0
print("ok")
```

### Example 2: Message

```python
try:
    assert 1 == 2, "math is broken"
except AssertionError as e:
    print(e)
```

### Example 3: Test style

```python
def square(n): return n * n
assert square(4) == 16
assert square(-3) == 9
print("all passed")
```

### Example 4: Practice

Add assertions to a function that merges two sorted lists, checking the result is sorted.

---

## 8. Common mistakes

### Mistake 1: Using `assert` for user input validation.

### Mistake 2: Side effects inside assertions.

### Mistake 3: Writing `assert (cond, msg)`.

---

## 9. Edge cases

### 1. Disabled by `-O`.

### 2. `AssertionError` is a normal exception.

### 3. `__debug__` is `False` under `-O`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| AssertionError (built-in note) | The exception |
| raise Statement | For real validation |
| Testing (Level 10) | Test assertions |
| Logical Errors | What assertions catch |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I use `assert` for internal checks only.
- [ ] I know it can be disabled.
