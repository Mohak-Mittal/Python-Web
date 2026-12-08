---
title: "Built-in Scope"
type: python-concept
level: 3
topic: 14
tags: [built-in-scope]
---

## 1. What is it?

**Built-in scope holds the names Python provides everywhere: `print`, `len`, `int`, `Exception` and more.**

```python
import builtins
print(builtins.len is len)
print("print" in dir(builtins))
```

Output:

```text
True
True
```

---

## 2. Why does it exist?

Core tools must be available in every module without imports.

---

## 3. When should I use it?

Know it so you do not accidentally hide built-in names, and so you can see why `NameError` appears for misspelled names.

---

## 4. How does it work?

It is the **last** place searched in LEGB.

```python
def f():
    return len("abc")           # found in built-in scope
```

### Shadowing

```python
def g():
    len = 5                     # local name hides built-in
    # return len("abc")         # TypeError: 'int' object is not callable
    return len
```

```python
list = [1, 2]                   # global name hides built-in list
# list("abc")                   # TypeError
del list                        # restores access
print(list("abc"))
```

### Explicit access

```python
import builtins
list = [1]
print(builtins.list("ab"))      # still reachable
```

### Contents

```python
print(len(dir(builtins)))
print([n for n in dir(builtins) if n.endswith("Error")][:3])
```

---

## 5. Syntax and rules

```text
import builtins
dir(builtins)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Look at names

```python
import builtins
print([n for n in dir(builtins) if n in ("print", "sum", "max")])
```

### Example 2: Shadow and fix

```python
max = 3
del max
print(max(1, 5))
```

### Example 3: Access hidden

```python
import builtins
sum = "oops"
print(builtins.sum([1, 2]))
```

### Example 4: Practice

List all built-in exception classes.

---

## 8. Common mistakes

### Mistake 1: Using built-in names for variables.

### Mistake 2: Not realising a typo raises `NameError` after searching built-ins.

### Mistake 3: Modifying `builtins` globally.

---

## 9. Edge cases

### 1. `__builtins__` is a reference to the module.

### 2. You can add names to `builtins` (not recommended).

### 3. Keywords are not in built-in scope.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| LEGB Rule | Order |
| Variable Shadowing | Hiding names |
| Built-in Functions | What lives here |
| Name Resolution | How lookup works |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I know the contents and role of built-in scope.
- [ ] I avoid shadowing built-ins.
