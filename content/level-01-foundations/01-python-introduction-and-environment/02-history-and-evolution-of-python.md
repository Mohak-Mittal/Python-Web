---
title: "History and Evolution of Python"
type: python-concept
level: 1
topic: 1
tags: [python-history]
---

## 1. What is it?

**The history and evolution of Python describes how the Python programming language was created, developed, improved, and adopted around the world.**

Python was created by **Guido van Rossum**, a Dutch programmer.

He began working on Python during the Christmas holidays of 1989 at a research institute called CWI (Centrum Wiskunde & Informatica) in the Netherlands.

The first public release, Python 0.9.0, appeared in 1991.

Python was designed to be:

- Easy to read and understand.
- Easy to learn and write.
- Powerful enough for real-world programming.
- Extensible through modules and libraries.
- Suitable for both small scripts and large applications.

### Who is Guido van Rossum?

<https://www.python.org/community/awards/psf-awards/>

Guido van Rossum is the original creator of Python.

He is often referred to as the **Benevolent Dictator For Life (BDFL)** because he guided major Python language decisions for many years.

In 2018, he stepped down from that leadership role. Python development is now guided by a community-based governance system, including the Python Steering Council.

### Why is it called Python?

The name Python does not come from the snake.

Guido was reading scripts from a British comedy television series called **Monty Python's Flying Circus** when he was developing the language.

He wanted a short, unique, and slightly mysterious name, so he chose Python.

### What influenced Python?

Python was developed as a successor to the ABC programming language.

ABC influenced Python's emphasis on readability and simplicity.

Python also incorporated ideas from other programming languages, making it practical for more general-purpose programming.

---

## 2. Why does it exist?

Python was created to make programming easier, more readable, and more productive.

At the time, many programming languages required more complicated syntax and additional code to perform common tasks.

Guido wanted a language that combined simplicity with the ability to build practical software.

### Main goals behind Python

1. **Readability:** Code should be easy for humans to understand.
2. **Simplicity:** Common programming tasks should require less unnecessary code.
3. **Productivity:** Developers should be able to build software efficiently.
4. **Extensibility:** Developers should be able to add new functionality through modules and libraries.
5. **Portability:** Python programs should be usable across different operating systems, subject to compatibility requirements.
6. **General-purpose programming:** Python should support many types of software development.

### Example: Readability

Python:

```python
name = "Mohak"

if name == "Mohak":
    print("Welcome!")
```

The code is relatively simple and easy to read.

Python's design philosophy encourages code that is understandable rather than unnecessarily complicated.

This is one reason Python became popular in education, automation, data science, and software development.

---

## 3. When should I use it?

You do not use the history of Python directly when writing a program.

Instead, understanding its history helps you understand:

- Why Python was designed the way it was.
- Why Python has different major versions.
- Why Python 2 and Python 3 are different.
- Why Python has a large open-source community.
- How the language developed into a major technology.

### Why is this knowledge useful?

Imagine you are working on an old Python project.

You discover that it uses:

```python
print "Hello"
```

This is Python 2 syntax.

Your current Python 3 installation will not accept that statement.

Understanding Python's evolution helps you recognize why older projects may use different syntax.

### Practical relevance

| Situation | Why Python history helps |
|---|---|
| Learning Python | Understand the language's development |
| Reading old projects | Recognize Python 2 syntax |
| Updating old software | Understand compatibility changes |
| Choosing a version | Understand why Python 3 is used today |
| Working with libraries | Understand the importance of version compatibility |

**Important:** For new projects, use a currently supported Python 3 version rather than Python 2.

---

## 4. How does it work?

Python's evolution can be understood through its major development milestones.

### Python's historical timeline

| Year | Milestone | Importance |
|---|---|---|
| 1989 | Development begins | Guido starts creating Python at CWI |
| 1991 | Python 0.9.0 | First public release |
| 1994 | Python 1.0 | First official 1.0 release |
| 2000 | Python 2.0 | Major improvements, including list comprehensions |
| 2001 | Python Software Foundation | Established to support Python and its community |
| 2008 | Python 3.0 | Major redesign with intentional incompatibilities |
| 2010 | Python 2.7 | Final major Python 2 release |
| 2018 | Guido steps down as BDFL | Python adopts a new leadership structure |
| 2020 | Python 2 reaches end of life | Official Python 2 support ends |

### Stage 1: Python's creation (1989–1991)

Guido van Rossum began developing Python in December 1989.

His goal was to create a language that was easy to read and practical to use.

In February 1991, Python 0.9.0 was publicly released.

It already included important programming features:

- Functions.
- Classes.
- Exception handling.
- Lists.
- Dictionaries.
- Strings.
- Modules.

This means Python had many of its important foundations from its earliest public release.

### Stage 2: Python 1.0 (1994)

Python 1.0 was released in January 1994.

It introduced additional features, including:

- `lambda`
- `map()`
- `filter()`
- `reduce()`

These features provided more ways to work with functions and collections of data.

### Stage 3: Python 2.0 (2000)

Python 2.0 was a major milestone.

Some important improvements included:

- List comprehensions.
- Unicode support.
- Improved garbage collection.

Example of a list comprehension:

```python
numbers = [1, 2, 3, 4, 5]

squares = [number ** 2 for number in numbers]

print(squares)
```

Output:

```text
[1, 4, 9, 16, 25]
```

List comprehensions made it easier to create lists using concise expressions.

### Stage 4: Python Software Foundation (2001)

The Python Software Foundation (PSF) was established in 2001.

It is a non-profit organization that supports Python's development and community.

Its work includes:

- Supporting Python development.
- Managing Python-related intellectual property.
- Supporting community activities and events.
- Helping maintain the Python ecosystem.

Official website:

<https://www.python.org/psf/>

### Stage 5: Python 3.0 (2008)

Python 3.0 was released on December 3, 2008.

This was one of the most important changes in Python's history.

Python 3 introduced improvements and removed some older language behaviours.

However, it was intentionally not fully compatible with Python 2.

This meant that some Python 2 programs needed modifications before they could run in Python 3.

Example:

Python 2:

```python
print "Hello World"
```

Python 3:

```python
print("Hello World")
```

Another important difference:

Python 2:

```python
print 5 / 2
```

Output:

```text
2
```

Python 3:

```python
print(5 / 2)
```

Output:

```text
2.5
```

Python 3 introduced true division using `/`.

### Stage 6: Python 2.7 (2010)

Python 2.7 was released in 2010.

It became the final major release in the Python 2 series.

Developers continued using Python 2 for many years because older applications depended on it.

However, Python 2 eventually reached its official end of life on January 1, 2020.

This means it no longer receives official Python core support or security updates.

### Stage 7: Modern Python

Python 3 continued evolving through regular releases.

Modern Python has gained improvements in areas such as:

- Performance.
- Type hints.
- Error messages.
- Asynchronous programming.
- Pattern matching.
- Developer productivity.
- Standard library functionality.

You are currently learning Python 3.14, which belongs to this modern Python 3 generation.

The language continues to evolve while maintaining a strong focus on readability and compatibility.

### Overall evolution

```text
1989
  |
  v
Python Development Begins
  |
  v
1991 - Python 0.9.0
  |
  v
1994 - Python 1.0
  |
  v
2000 - Python 2.0
  |
  v
2001 - Python Software Foundation
  |
  v
2008 - Python 3.0
  |
  v
2010 - Python 2.7
  |
  v
2020 - Python 2 End of Life
  |
  v
Modern Python 3
```

---

## 5. Syntax and rules

History itself does not have programming syntax.

However, Python's evolution introduced syntax and behaviour changes between versions.

Understanding these differences is useful when working with older code.

### 1. Print statement vs print function

Python 2:

```python
print "Hello"
```

Python 3:

```python
print("Hello")
```

In Python 3, `print()` is a built-in function.

### 2. Division behaviour

Python 2:

```python
print 7 / 2
```

Output:

```text
3
```

Python 3:

```python
print(7 / 2)
```

Output:

```text
3.5
```

For integer division in modern Python:

```python
print(7 // 2)
```

Output:

```text
3
```

### 3. Unicode and strings

Python 3 uses Unicode strings by default.

This makes working with text from different languages more straightforward.

Example:

```python
message = "Hello नमस्ते"

print(message)
```

### 4. Checking your Python version

You can inspect the version currently running your program.

```python
import sys

print(sys.version)
```

You can also get the version components:

```python
import sys

print(sys.version_info)
```

### 5. Checking the major version

```python
import sys

if sys.version_info.major == 3:
    print("You are using Python 3")
else:
    print("You are not using Python 3")
```

### Important rules

- Python 2 and Python 3 are different major versions.
- Python 2 is no longer officially supported.
- New Python projects should generally use supported Python 3 releases.
- Code compatibility can depend on the Python version and third-party libraries.

---

## 6. Parameters and return values

History and evolution is not a Python function, so it does not have parameters or return values.

However, Python provides built-in ways to inspect its version.

### A. sys.version

```python
import sys

print(sys.version)
```

- Parameters: None.
- Return value: A string containing the Python version and build information.

### B. sys.version_info

```python
import sys

print(sys.version_info.major)
print(sys.version_info.minor)
print(sys.version_info.micro)
```

- Parameters: None.
- Return value: A structured version-information object.

For example, a version such as Python 3.14.0 has:

| Component | Value |
|---|---|
| Major | 3 |
| Minor | 14 |
| Micro | 0 |

### C. platform.python_version()

```python
import platform

print(platform.python_version())
```

- Parameters: None.
- Return value: A string containing the Python version.

---

## 7. My practical examples

### Example 1: Display your Python version

```python
import sys

print("Python Version:")
print(sys.version)
```

### Example 2: Display major, minor, and micro versions

```python
import sys

print("Major:", sys.version_info.major)
print("Minor:", sys.version_info.minor)
print("Micro:", sys.version_info.micro)
```

### Example 3: Check whether your Python version is 3.14 or newer

```python
import sys

if sys.version_info >= (3, 14):
    print("You are using Python 3.14 or newer")
else:
    print("Your Python version is older than 3.14")
```

This is a version comparison, not a check for whether your version is currently supported.

### Example 4: Display Python version using platform

```python
import platform

version = platform.python_version()

print("Installed Python version:", version)
```

### Example 5: Create a simple version report

```python
import sys
import platform

print("PYTHON VERSION REPORT")
print("---------------------")

print("Version:", platform.python_version())
print("Implementation:", platform.python_implementation())
print("Major Version:", sys.version_info.major)
print("Minor Version:", sys.version_info.minor)
print("Micro Version:", sys.version_info.micro)
```

---

## 8. Common mistakes

### Mistake 1: Thinking Python was created in 1991

Python development began in 1989.

Its first public release appeared in 1991.

### Mistake 2: Thinking Python was named after a snake

The name came from the comedy series Monty Python's Flying Circus.

### Mistake 3: Thinking Guido van Rossum still controls every Python decision

Guido stepped down from the BDFL role in 2018.

Python now uses a community-based governance structure.

### Mistake 4: Thinking Python 2 and Python 3 are fully compatible

They contain important differences in syntax and behaviour.

Some older programs require modifications to work with Python 3.

### Mistake 5: Thinking Python 2 is still officially supported

Python 2 reached end of life in January 2020.

It should not be selected for new projects.

### Mistake 6: Thinking every Python version introduces completely new syntax

Many releases focus on performance, bug fixes, improvements, and standard library changes.

Not every release changes how beginners write basic Python programs.

### Mistake 7: Confusing Python version numbers

Python 3.14 means:

- `3` is the major version.
- `14` is the minor version.
- A third number, such as `0`, is the micro version.

Python 3.14 is not Python 3.1.

---

## 9. Edge cases

### 1. Old Python projects

An old project may depend on Python 2 or an older Python 3 release.

You may need to identify its required version before running it.

### 2. Third-party library compatibility

A library may not support every Python version.

For example, a library designed for an older Python release may not work with a newer release until its maintainers update it.

### 3. Syntax compatibility

Code written using newer Python syntax may not run on older Python versions.

Example:

The `match` statement was introduced in Python 3.10.

```python
status = 200

match status:
    case 200:
        print("Success")
    case 404:
        print("Not Found")
```

This code requires Python 3.10 or newer.

### 4. Version checking

Do not check versions by comparing strings.

Avoid:

```python
if sys.version >= "3.9":
    print("Supported")
```

String comparisons do not correctly represent every version comparison.

Use:

```python
import sys

if sys.version_info >= (3, 9):
    print("Version requirement satisfied")
```

### 5. Python language vs Python implementation

Python is the language.

CPython, PyPy, and other implementations are different ways of implementing that language.

Python's history includes the development of both the language and its implementations.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Guido van Rossum | Creator of Python |
| ABC Language | Language that influenced Python's design |
| Python 0.9.0 | First public Python release |
| Python 1.0 | First official 1.0 release |
| Python 2 | Older major generation of Python |
| Python 3 | Modern major generation of Python |
| Python Software Foundation | Organization supporting Python |
| BDFL | Former leadership role associated with Guido |
| Open Source | Software whose source is available under an open-source licence |
| Backward Compatibility | Ability of newer software versions to support older interfaces or behaviour |
| Versioning | System used to identify software releases |
| CPython | Standard Python implementation |
| PyPy | Alternative Python implementation |

### Important websites

- Official Python website: https://www.python.org/
- Python documentation: https://docs.python.org/3/
- Python Software Foundation: https://www.python.org/psf/
- Python release history: https://www.python.org/downloads/

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I know who created Python.
- [ ] I know when Python development began.
- [ ] I know when Python's first public release appeared.
- [ ] I understand why Python was created.
- [ ] I understand the difference between Python 2 and Python 3.
- [ ] I know why Python 2 is no longer recommended.
- [ ] I can check my Python version using `sys` and `platform`.
- [ ] I understand how Python has evolved over time.

**---
