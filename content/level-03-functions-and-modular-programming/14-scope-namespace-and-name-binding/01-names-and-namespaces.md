---
title: "Names and Namespaces"
type: python-concept
level: 3
topic: 14
tags: [names-and-namespaces]
---

## 1. What is it?

**A namespace is a mapping from names to objects. A name is the label (like `x`); the namespace stores which object it points to.**

```python
x = 10
print(globals()["x"])
```

Output:

```text
10
```

---

## 2. Why does it exist?

Programs use thousands of names. Namespaces keep them organised so the same name in different places does not clash.

---

## 3. When should I use it?

Understand namespaces to avoid name clashes, debug `NameError`, and understand imports, functions and classes.

---

## 4. How does it work?

### Kinds of namespaces

| Namespace | Holds | Created when |
|---|---|---|
| Built-in | `print`, `len`, ... | Python starts |
| Global (module) | Names at the top of a file | Module is loaded |
| Enclosing | Names of outer functions | Outer function runs |
| Local | Parameters and variables in a function | Function is called |
| Class | Class attributes | Class body runs |

### Look inside

```python
def f():
    y = 5
    print(locals())          # {'y': 5}

f()
print("x" in globals())
print(dir())                 # names in the current scope
```

### Modules and objects are namespaces too

```python
import math
print(math.pi)               # name `pi` in math's namespace
```

### The same name in different namespaces

```python
x = "global"
def f():
    x = "local"
    return x
print(f(), x)                # local global
```

---

## 5. Syntax and rules

```text
globals()    locals()    dir()    vars(obj)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Look at globals

```python
a = 1
print("a" in globals())
```

### Example 2: Locals inside a function

```python
def f(p):
    q = p * 2
    return sorted(locals())
print(f(3))
```

### Example 3: Module namespace

```python
import math
print("sqrt" in dir(math))
```

### Example 4: Practice

Print the names in `globals()` that do not start with an underscore.

---

## 8. Common mistakes

### Mistake 1: Confusing names with objects.

### Mistake 2: Reusing built-in names.

### Mistake 3: Assuming names are shared between functions.

---

## 9. Edge cases

### 1. Each function call has a fresh local namespace.

### 2. Modules are separate namespaces.

### 3. Namespaces are implemented as dictionaries.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| LEGB Rule | Lookup order |
| Local / Global / Enclosing / Built-in Scope | The layers |
| Name Binding | Attaching names |
| Modules | Namespaces from files |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can explain namespaces.
- [ ] I can inspect them with `globals()` and `locals()`.
