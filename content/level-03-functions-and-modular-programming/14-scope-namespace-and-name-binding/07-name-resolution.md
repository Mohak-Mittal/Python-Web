---
title: "Name Resolution"
type: python-concept
level: 3
topic: 14
tags: [name-resolution]
---

## 1. What is it?

**Name resolution is the process Python uses to find the object a name refers to when code runs.**

```python
def f():
    return total + 1

total = 10
print(f())
```

Output:

```text
11
```

---

## 2. Why does it exist?

Understanding resolution explains when errors occur and why late changes to globals affect functions.

---

## 3. When should I use it?

Use it to debug `NameError`, `UnboundLocalError` and surprising behaviour when names change after a function is defined.

---

## 4. How does it work?

### When does it happen?

Lookup happens **when the line runs**, not when the function is defined.

```python
def f():
    return total          # looked up at call time

total = 10                # defined after f, before the call
print(f())                # fine
```

### Steps

1. Look in the local scope.
2. Then enclosing scopes.
3. Then global.
4. Then built-ins.
5. Not found: `NameError`.

### Attributes use a different rule

```python
obj.attr      # instance, then class, then base classes
```

### Compile-time decisions

Python decides at compile time whether a name in a function is local (it is assigned anywhere in the function). That is why `UnboundLocalError` exists.

### See it

```python
import dis
dis.dis(f)       # LOAD_GLOBAL total
```

`LOAD_FAST` = local, `LOAD_DEREF` = enclosing, `LOAD_GLOBAL` = global/built-in.

---

## 5. Syntax and rules

```text
name lookup: L -> E -> G -> B
obj.attr lookup: instance -> class -> bases
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Run-time lookup

```python
def show():
    return value
value = "late"
print(show())
```

### Example 2: NameError

```python
try:
    undefined_name
except NameError as e:
    print(e)
```

### Example 3: Bytecode

```python
import dis
def g(a):
    b = 1
    return a + b + len("x")
dis.dis(g)
```

### Example 4: Practice

Use `dis` to find which names in a function are local, global or built-in.

---

## 8. Common mistakes

### Mistake 1: Assuming lookup happens at definition time.

### Mistake 2: Using a name before it exists.

### Mistake 3: Confusing attribute lookup with name lookup.

---

## 9. Edge cases

### 1. Globals can change between calls.

### 2. `LOAD_FAST` / `LOAD_GLOBAL` show the kind.

### 3. Deleted names raise `NameError` again.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| LEGB Rule | The order |
| Name Binding | Creating names |
| Early / Late Binding | When values are fixed |
| dis | Bytecode view |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I understand run-time name lookup.
- [ ] I can use `dis` to see lookup kinds.
