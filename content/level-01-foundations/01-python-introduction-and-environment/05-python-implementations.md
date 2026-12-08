---
title: "Python Implementations"
type: python-concept
level: 1
topic: 1
tags: [python-implementations]
---

## 1. What is it?

**A Python implementation is a program that reads and runs Python code.**

Remember: **Python** is the *language* (the rules). An **implementation** is the *software* that follows those rules.

An easy comparison is a recipe and a cook. The recipe (language) is the same, but different cooks (implementations) may prepare it in different kitchens.

### Common implementations

| Name | Written in | Special idea |
|---|---|---|
| CPython | C | The standard, most used one |
| PyPy | Python (RPython) | Faster for many long-running programs thanks to a JIT |
| Jython | Java | Runs on the Java Virtual Machine |
| IronPython | C# | Runs on .NET |
| MicroPython | C | Small version for tiny devices |

---

## 2. Why does it exist?

Different projects have different needs.

- A normal desktop script is happy with CPython.
- A long-running server that does heavy calculations may run faster on PyPy.
- A team that already has Java code may want Jython-style integration.
- A tiny chip with little memory needs MicroPython.

Having several implementations lets Python work in many places.

---

## 3. When should I use it?

Most of the time you **do not choose**. You install Python from python.org and you get CPython.

Think about another implementation when:

- You need better speed for pure-Python loops (try PyPy).
- You must run on a microcontroller (MicroPython).
- You need to call Java or .NET libraries directly.

Always check that your libraries support the implementation you pick.

---

## 4. How does it work?

All implementations aim to read the same Python code and give the same results. They differ in *how* they do the work inside.

```text
            Python source code
                   |
   +---------------+---------------+
   |               |               |
CPython           PyPy          Jython
(bytecode + VM)   (JIT)         (JVM bytecode)
```

You can ask Python which implementation you are using:

```python
import platform

print(platform.python_implementation())
```

Output on a standard install:

```text
CPython
```

---

## 5. Syntax and rules

There is no special syntax. You run the same code with a different command, for example:

```text
python script.py     # usually CPython
pypy3 script.py      # PyPy, if installed
```

Rules:

1. Standard Python language rules stay the same.
2. Libraries written in C may not work on every implementation.
3. Speed and memory use can differ.

---

## 6. Parameters and return values

Not applicable. For checking details, `platform.python_implementation()` returns a string such as `"CPython"` or `"PyPy"`.

---

## 7. My practical examples

### Example 1: Check your implementation

```python
import platform

print(platform.python_implementation())
print(platform.python_version())
```

### Example 2: Detailed system info

```python
import sys

print(sys.implementation.name)
print(sys.implementation.version)
```

### Example 3: Branch on implementation

```python
import sys

if sys.implementation.name == "cpython":
    print("Using the standard implementation")
else:
    print("Using", sys.implementation.name)
```

### Example 4: Your practice

Run the same loop with 10 million additions in two implementations (if you have PyPy) and compare the time using `time.perf_counter()`.

---

## 8. Common mistakes

### Mistake 1: Thinking Python and CPython are identical

CPython is only one implementation of the language.

### Mistake 2: Expecting every package to work on PyPy

Packages that rely on CPython's C API can fail or run slowly.

### Mistake 3: Assuming newer implementations are always faster

PyPy helps some programs and not others.

---

## 9. Edge cases

### 1. Version numbers differ

PyPy 7.x supports a specific Python version. Check which one.

### 2. Behaviour differences in rare cases

Details such as object ids or garbage collection timing can vary.

### 3. Some implementations are inactive

Jython and IronPython have been slow to support new Python 3 versions.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| CPython | Reference implementation written in C |
| PyPy | JIT-based implementation |
| Jython | Python on the JVM |
| IronPython | Python on .NET |
| MicroPython | Python for microcontrollers |
| JIT | Just-in-time compilation |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can name four implementations.
- [ ] I can check my implementation with `platform`.
- [ ] I can explain when PyPy might be better.
