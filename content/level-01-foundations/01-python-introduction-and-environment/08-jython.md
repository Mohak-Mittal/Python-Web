---
title: "Jython"
type: python-concept
level: 1
topic: 1
tags: [jython]
---

## 1. What is it?

**Jython is an implementation of Python that runs on the Java Virtual Machine (JVM).**

It turns your Python code into Java bytecode, so a Python program can work with Java classes directly.

### Quick example idea

```python
from java.util import ArrayList

items = ArrayList()
items.add("apple")
print(items)
```

This works in Jython because it can import Java libraries. It does **not** work in CPython.

---

## 2. Why does it exist?

Many companies have large Java systems. Jython let them use the friendly Python language **inside** that Java world, without leaving the JVM.

Typical goals were:

- Script Java applications with Python.
- Test Java code using Python tools.
- Mix Python and Java in one program.

---

## 3. When should I use it?

Jython is mostly for **older or special situations**:

- You must work inside an existing JVM application.
- You are maintaining a legacy Jython project.

For new work, most people use **CPython** and connect to Java through other tools (APIs, files or message systems).

Important: Jython has been slow to support newer Python 3 versions, so check the current status before choosing it.

---

## 4. How does it work?

```text
Python code  -->  Jython compiler  -->  Java bytecode  -->  JVM runs it
```

Because the final result is Java bytecode, your Python code can:

- Call Java classes.
- Be called from Java.
- Use Java threads and libraries.

### Sample session

```python
>>> from java.lang import System
>>> System.out.println("Hello from Java")
Hello from Java
```

### Python modules that need C

Libraries written in C for CPython (such as NumPy) do **not** work in Jython, because there is no CPython C API inside the JVM.

---

## 5. Syntax and rules

Start Jython with:

```text
jython script.py
```

Rules:

1. Java classes are imported with normal `import` statements.
2. Python strings and Java strings are converted for you in most cases.
3. Only pure-Python and Java libraries are available.

---

## 6. Parameters and return values

Not applicable. Jython is a tool, not a function.

---

## 7. My practical examples

### Example 1: Check you are in Jython

```python
import platform

print(platform.python_implementation())
```

Expected:

```text
Jython
```

### Example 2: Use a Java class

```python
from java.util import HashMap

scores = HashMap()
scores.put("Asha", 90)
scores.put("Ravi", 85)
print(scores.get("Asha"))
```

### Example 3: Practice idea

Read about how Java strings differ from Python strings and write down two differences.

---

## 8. Common mistakes

### Mistake 1: Trying to install NumPy or Pandas in Jython

They need CPython's C API and will not work.

### Mistake 2: Expecting the latest Python features

Jython releases lag behind CPython, so new syntax may be missing.

### Mistake 3: Assuming Jython is the same as running Python in Java

Jython is a full implementation, not a wrapper.

---

## 9. Edge cases

### 1. Threads behave differently

Jython has no GIL, so threads can run truly in parallel.

### 2. Java and Python naming collisions

A Java method called `print` may clash with Python names.

### 3. Project activity

Check the project page before starting a new project, as updates have been slow.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| JVM | Java Virtual Machine, runs Java bytecode |
| Bytecode | Low-level instructions for a virtual machine |
| CPython | The standard implementation |
| IronPython | Python on .NET, a similar idea |
| GIL | Global Interpreter Lock in CPython |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can explain what Jython is.
- [ ] I know its biggest limitation.
- [ ] I can compare Jython with CPython.
