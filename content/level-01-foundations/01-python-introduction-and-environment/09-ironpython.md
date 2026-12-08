---
title: "IronPython"
type: python-concept
level: 1
topic: 1
tags: [ironpython]
---

## 1. What is it?

**IronPython is an implementation of Python that runs on the .NET platform.**

It lets Python code use .NET libraries written in C# and other .NET languages.

### Quick example idea

```python
import clr
clr.AddReference("System.Windows.Forms")

from System.Windows.Forms import MessageBox
MessageBox.Show("Hello from IronPython")
```

This shows a Windows message box using a .NET class. It works only in IronPython.

---

## 2. Why does it exist?

Microsoft's .NET has a huge library. IronPython allows people who like Python to:

- Script .NET applications.
- Use .NET classes without writing C#.
- Embed Python inside a .NET program as a scripting language.

---

## 3. When should I use it?

IronPython is useful when:

- You are working inside a .NET application and want Python scripting.
- You need to call .NET libraries from a Python-style script.

For most other work, CPython is simpler and has far more libraries.

---

## 4. How does it work?

```text
Python code --> IronPython --> .NET runtime (CLR) --> Output
```

IronPython uses the **Dynamic Language Runtime (DLR)** on top of .NET. This lets Python objects and .NET objects talk to each other.

### Using .NET classes

```python
import clr
from System import DateTime

now = DateTime.Now
print(now.Year)
```

### Limitations

- Libraries that need CPython's C API do not work.
- Updates have followed new Python versions slowly.

---

## 5. Syntax and rules

Run a script with:

```text
ipy script.py
```

Rules:

1. Use `import clr` to reach .NET assemblies.
2. Use `clr.AddReference("AssemblyName")` before importing from it.
3. .NET method names keep their capital letters (for example `ToString()`).

---

## 6. Parameters and return values

Not applicable. IronPython is a program, not a function.

---

## 7. My practical examples

### Example 1: Check the implementation

```python
import platform

print(platform.python_implementation())
```

Expected:

```text
IronPython
```

### Example 2: Use a .NET collection

```python
import clr
from System.Collections.Generic import List

numbers = List[int]()
numbers.Add(10)
numbers.Add(20)
print(numbers.Count)
```

Output:

```text
2
```

### Example 3: Practice

List three differences you can think of between a Python `list` and a .NET `List<int>`.

---

## 8. Common mistakes

### Mistake 1: Expecting full Python 3 support instantly

IronPython support for newer Python versions has been slower than CPython.

### Mistake 2: Using CPython-only libraries

Packages with C extensions will not load.

### Mistake 3: Forgetting `clr.AddReference`

.NET assemblies must be referenced before use.

---

## 9. Edge cases

### 1. Name case matters for .NET members

`Count` works but `count` does not.

### 2. Type conversion

Python ints, strings and .NET types are converted in many cases but not all.

### 3. Platform support

Check which operating systems your IronPython version supports.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| .NET | Microsoft's software platform |
| CLR | Common Language Runtime |
| DLR | Dynamic Language Runtime |
| Jython | Python on the JVM |
| CPython | Standard implementation |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can explain what IronPython is.
- [ ] I can name its main limitation.
- [ ] I know the role of `clr`.
