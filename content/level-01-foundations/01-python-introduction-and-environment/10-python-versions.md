---
title: "Python Versions"
type: python-concept
level: 1
topic: 1
tags: [python-versions]
---

## 1. What is it?

**A Python version is a number that tells you which release of Python you are using, such as 3.12 or 3.14.**

A version looks like this:

```text
3.12.4
│ │  └── micro (bug-fix) release
│ └───── minor release (new features)
└─────── major release (big changes)
```

- **Major (3):** Python 3 is the current family. Python 2 is retired.
- **Minor (12):** Adds new features and removes old ones. A new minor version comes out about once a year.
- **Micro (4):** Bug and security fixes only.

---

## 2. Why does it exist?

Software changes over time. Versions let everyone talk clearly about *which* Python they mean.

For example, a library may say "requires Python 3.9 or newer." Without version numbers you could not know whether your Python can run it.

Python 3.0 (released in 2008) fixed old design problems but was **not** compatible with Python 2. Python 2 stopped receiving support on 1 January 2020.

---

## 3. When should I use it?

Check your Python version when:

- Installing a package or a framework.
- Following a tutorial that uses new syntax.
- Debugging an error that mentions an unknown feature.
- Setting up a project for a team.

A good habit: use a Python version that is still supported (usually the newest or one before it).

---

## 4. How does it work?

### Check from the terminal

```text
python --version
```

Example output:

```text
Python 3.12.4
```

On some systems use `python3 --version` or `py --version`.

### Check inside a program

```python
import sys

print(sys.version)
print(sys.version_info)
```

### Compare versions in code

```python
import sys

if sys.version_info >= (3, 10):
    print("match statement is available")
else:
    print("please upgrade Python")
```

### Release cycle

- A new minor version is released each year, usually in October.
- Each minor version gets bug fixes for about two years, and security fixes up to five years after its release.

---

## 5. Syntax and rules

Rules for reading versions:

1. `major.minor.micro` is the usual form.
2. `sys.version_info` is a tuple-like object, so it can be compared with tuples such as `(3, 9)`.
3. Pre-release builds use labels such as `a1` (alpha), `b2` (beta) and `rc1` (release candidate).

---

## 6. Parameters and return values

Useful values:

| Expression | Returns |
|---|---|
| `sys.version` | A long string with version and build info |
| `sys.version_info` | A named tuple: `major`, `minor`, `micro`, `releaselevel`, `serial` |
| `platform.python_version()` | A string like `"3.12.4"` |

---

## 7. My practical examples

### Example 1: Print version parts

```python
import sys

v = sys.version_info
print("Major:", v.major)
print("Minor:", v.minor)
print("Micro:", v.micro)
```

### Example 2: Using platform

```python
import platform

print(platform.python_version())
```

### Example 3: Version guard at the top of a script

```python
import sys

if sys.version_info < (3, 8):
    raise SystemExit("This program needs Python 3.8 or newer")

print("Version OK")
```

### Example 4: Practice

Find out which Python version each of your projects uses and write it down.

---

## 8. Common mistakes

### Mistake 1: Comparing versions as text

`"3.10" < "3.9"` is `True` for strings. Use `sys.version_info` and tuples instead.

### Mistake 2: Mixing Python 2 and Python 3

Code like `print "hi"` is Python 2 and fails in Python 3.

### Mistake 3: Not knowing which python the terminal uses

You may have several installed. Check with `python --version` and `where python` (Windows) or `which python` (macOS/Linux).

### Mistake 4: Using an out-of-support version

It no longer gets security fixes.

---

## 9. Edge cases

### 1. Version 3.10 is higher than 3.9

Reading `3.10` as `3.1` is a common mistake. Minor numbers are separate integers.

### 2. Pre-release versions

A release candidate may behave differently from the final release.

### 3. Multiple versions side by side

Different projects can use different versions with virtual environments.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| sys.version_info | Tuple-like version info |
| Python 2 | Retired older generation |
| Python 3 | Current generation |
| Virtual environment | Lets a project have its own Python version and packages |
| Release candidate | Last test build before release |
| Python Version Compatibility | Whether code works across versions |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can read a version number correctly.
- [ ] I can check my version in two ways.
- [ ] I can write a version guard using `sys.version_info`.
