---
title: "__bool__()"
type: python-method
level: 5
topic: 23
tags: [bool]
---

## 1. What is it?

**`__bool__` decides whether an object counts as `True` or `False` in conditions such as `if obj:`, `while obj:`, `not obj` and `bool(obj)`.**

```python
class Basket:
    def __init__(self, items): self.items = items
    def __bool__(self):
        return len(self.items) > 0

print(bool(Basket([])), bool(Basket(["apple"])))
if Basket([]):
    print("has items")
else:
    print("empty basket")
```

```text
False True
empty basket
```

---

## 2. Why does it exist?

Python code often writes `if items:` instead of `if len(items) > 0:`. `__bool__` lets your own objects join that style.

---

## 3. When should I use it?

Define it when your object has a natural "empty / not empty" or "valid / invalid" meaning. If your class already has `__len__`, you often do not need it.

---

## 4. How does it work?

### Truthiness order

1. If the class defines `__bool__`, use it (must return a real `bool`).
2. Otherwise, if it defines `__len__`, the object is false when the length is 0.
3. Otherwise the object is always true.

```python
class OnlyLen:
    def __len__(self): return 0
class Plain: pass

print(bool(OnlyLen()), bool(Plain()))
```

```text
False True
```

### `__bool__` wins over `__len__`

```python
class Both:
    def __bool__(self): return True
    def __len__(self): return 0
print(bool(Both()))
```

```text
True
```

---

## 5. Syntax and rules

```python
def __bool__(self) -> bool:
    return ...
```

---

## 6. Parameters and return values

- Only `self`.
- Must return exactly `True` or `False`.

---

## 7. My practical examples

### Example 1: Result object

```python
class Result:
    def __init__(self, ok, data=None): self.ok, self.data = ok, data
    def __bool__(self): return self.ok

for r in (Result(True, 5), Result(False)):
    print("success" if r else "failure")
```

```text
success
failure
```

### Example 2: Non-bool return

```python
class Bad:
    def __bool__(self): return 1
bool(Bad())
```

```text
TypeError: __bool__ should return bool, returned int
```

### Example 3: Common falsy built-ins

```python
print([bool(x) for x in (0, 0.0, "", [], {}, None, set(), 0j)])
```

```text
[False, False, False, False, False, False, False, False]
```

### Example 4: Practice

Create a `Wallet` that is falsy when its balance is zero and use it in `if wallet:`.

---

## 8. Common mistakes

### Mistake 1: Returning an int.

`return 1` raises `TypeError: __bool__ should return bool, returned int`. Return `True` or `False`.

### Mistake 2: Checking truthiness when `None` is meant.

`if obj:` is false for empty or zero-like objects, not only for `None`. Use `if obj is not None` when you need that distinction.

### Mistake 3: Making `__bool__` slow or error-prone.

It runs in every `if`. Keep it cheap and never raise.

### Mistake 4: Forgetting `__len__` fallback side effects.

A class that defines `__len__` becomes falsy when empty, which may surprise code testing `if obj:` for existence.

---

## 9. Edge cases

### 1. `any()` and `all()` use truthiness.

They call `bool()` on each element.

### 2. Numpy arrays refuse.

`bool(np.array([1, 2]))` raises because the truth value is ambiguous; this is a deliberate `__bool__` design.

### 3. `and` / `or` return operands.

`x or y` returns `x` if `bool(x)` is true, else `y`; it does not return a `bool`.

### 4. Python 2 name.

It was `__nonzero__` before Python 3.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| __len__() | Fallback |
| Truthy and Falsy | Built-in rules |
| Conditionals | `if` uses it |
| Dunder Methods Overview | Conversions |
| Python Data Model | Protocols |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can define truthiness for my class.
- [ ] I can explain the lookup order.
