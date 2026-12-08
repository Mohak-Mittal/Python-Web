---
title: "Python Object Model"
type: python-concept
level: 5
topic: 22
tags: [python-object-model]
---

## 1. What is it?

**The Python object model is the set of rules that says how all values are stored and behave: every value is an object with an identity, a type and a value, and names are just references to objects.**

```python
x = 42
print(id(x) == id(x), type(x), x)

y = x                 # a second name for the same object
print(x is y)
```

```text
True <class 'int'> 42
True
```

---

## 2. Why does it exist?

Many "weird" Python behaviours (mutable defaults, aliasing, why `is` and `==` differ) disappear once you understand the object model. It is the foundation for everything advanced.

---

## 3. When should I use it?

Think about the object model whenever you pass objects to functions, copy data, compare values or debug surprising changes.

---

## 4. How does it work?

### The three parts of every object

| Part | Can it change? | Access |
|---|---|---|
| Identity | never during its life | `id(obj)`, `is` |
| Type | practically never | `type(obj)` |
| Value | only if the object is **mutable** | the data itself |

### Names are labels

Assignment attaches a name to an object. It never copies.

```python
a = [1, 2]
b = a
b.append(3)
print(a)
```

```text
[1, 2, 3]
```

### Mutable and immutable

```python
t = (1, 2)
s = "hello"
for obj in (t, s):
    print(type(obj).__name__, "can't change in place")

lst = [1]
lst.append(2)
print(lst)
```

```text
tuple can't change in place
str can't change in place
[1, 2]
```

### Objects have attributes and a class

Attribute access follows a defined lookup (see Attribute Lookup), and special methods (`__len__`, `__add__`) let objects join the language's syntax.

---

## 5. Syntax and rules

```python
id(obj)            # identity
type(obj)          # class
obj is other       # same identity?
obj == other       # equal value? (calls __eq__)
isinstance(obj, C) # instance of C?
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Name binding

```python
a = [1, 2, 3]
b = a
c = a.copy()
print(a is b, a is c, a == c)
```

```text
True False True
```

### Example 2: Mutability matters in functions

```python
def add_item(lst):
    lst.append("x")

def rebind(lst):
    lst = ["new"]

data = []
add_item(data)
rebind(data)
print(data)
```

```text
['x']
```

### Example 3: Immutable values cannot be changed

```python
text = "abc"
text[0] = "z"
```

```text
TypeError: 'str' object does not support item assignment
```

### Example 4: Practice

Write a function that takes a list and a tuple and tries to change both. Predict the result before running it.

---

## 8. Common mistakes

### Mistake 1: Believing assignment copies data.

`b = a` creates a second name for the same object. Changing the object through `b` changes what `a` sees. Use `copy` when you need independence.

### Mistake 2: Confusing rebinding with mutating.

`lst = []` points the name at a new list; `lst.append(1)` changes the existing list. Inside functions, rebinding does not affect the caller.

### Mistake 3: Using `is` for value comparison.

`is` compares identity. Two equal lists are different objects. Use `==` for values.

### Mistake 4: Thinking immutables are never shared.

Equal small ints and some strings are often the same object. That is harmless because they cannot change.

---

## 9. Edge cases

### 1. Identity is not memory address in every Python.

In CPython `id()` happens to be the address, but the language only promises a unique number while the object lives.

### 2. A tuple can contain mutable objects.

`(1, [2])` cannot change which objects it holds, but the inner list can still change.

### 3. Class and type are the same idea.

`type(obj)` and `obj.__class__` normally return the same class.

### 4. Objects can be deleted from namespaces but not forced out of memory.

`del name` removes a label; the object is freed only when no references remain.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Everything is an Object | Includes functions and classes |
| Object Identity | `id` and `is` |
| Object Equality | `==` |
| Object References | Names pointing to objects |
| Memory Management | How objects are freed |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can explain identity, type and value.
- [ ] I can predict aliasing results in short programs.
