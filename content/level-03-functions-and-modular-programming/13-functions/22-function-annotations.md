---
title: "Function Annotations"
type: python-concept
level: 3
topic: 13
tags: [function-annotations]
---

## 1. What is it?

**Function annotations are optional hints about the types of parameters and the return value.**

```python
def add(a: int, b: int) -> int:
    return a + b

print(add.__annotations__)
```

Output:

```text
{'a': <class 'int'>, 'b': <class 'int'>, 'return': <class 'int'>}
```

---

## 2. Why does it exist?

Annotations document intent and let tools (mypy, editors) find mistakes before the program runs.

---

## 3. When should I use it?

Use them in larger projects, public functions and team code. Python itself does **not** enforce them.

---

## 4. How does it work?

```python
def greet(name: str, times: int = 1) -> str:
    return (f"Hello, {name}! " * times).strip()
```

### Common types

```python
from typing import Optional, Union

def find(items: list[int], x: int) -> Optional[int]:
    ...                                 # int or None

def show(value: int | str) -> None:     # 3.10+ union syntax
    print(value)
```

### Not enforced

```python
print(add("a", "b"))          # works: 'ab' (no error)
```

### Tools

Run `mypy` or an editor's checker to find mismatches.

### Annotations are just data

```python
def f(x: "any text you like"): ...
print(f.__annotations__)
```

### Variables too

```python
count: int = 0
```

---

## 5. Syntax and rules

```text
def f(param: type = default) -> return_type:
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Basic

```python
def area(w: float, h: float) -> float:
    return w * h
print(area(2, 3.5))
```

### Example 2: Containers

```python
def total(nums: list[float]) -> float:
    return sum(nums)
print(total([1.5, 2.5]))
```

### Example 3: Read

```python
print(total.__annotations__)
```

### Example 4: Practice

Annotate three of your functions and check them with `mypy` if installed.

---

## 8. Common mistakes

### Mistake 1: Believing Python enforces them.

### Mistake 2: Wrong or outdated hints.

### Mistake 3: Over-complicated types.

---

## 9. Edge cases

### 1. `from __future__ import annotations` delays evaluation.

### 2. Stored in `__annotations__`.

### 3. Not checked at runtime.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Function Signatures | Include annotations |
| Function Attributes | `__annotations__` |
| typing module | Types |
| Duck Typing | Why hints are optional |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can annotate functions.
- [ ] I know they are not enforced.
