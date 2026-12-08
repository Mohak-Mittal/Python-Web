---
title: "pip"
type: python-concept
level: 1
topic: 1
tags: [pip]
---

## 1. What is it?

**`pip` is the tool that installs, upgrades and removes Python packages.**

A **package** is code written by someone else that you can use in your own projects. Most packages are stored on **PyPI**, the Python Package Index (pypi.org).

The name `pip` is a short form of "Pip Installs Packages."

---

## 2. Why does it exist?

Writing everything yourself would take forever. With `pip` you can add power to your project in one line:

```text
pip install requests
```

Now you can download web pages with a few lines of code.

---

## 3. When should I use it?

Use `pip` when you need:

- A third-party library (requests, pandas, numpy, flask).
- A specific version of a package.
- To save or restore project dependencies.
- To see what is installed.

---

## 4. How does it work?

### What happens when you run `pip install requests`

1. `pip` contacts PyPI.
2. It finds the right package version for your Python.
3. It also finds and installs the packages that `requests` needs (dependencies).
4. It places everything in `site-packages`.

### Most-used commands

| Command | What it does |
|---|---|
| `pip install name` | Install a package |
| `pip install name==2.0.0` | Install an exact version |
| `pip install -U name` | Upgrade a package |
| `pip uninstall name` | Remove a package |
| `pip list` | Show installed packages |
| `pip show name` | Show details of one package |
| `pip freeze` | Print packages with exact versions |
| `pip install -r requirements.txt` | Install everything from a file |

### Safe way to call pip

```text
python -m pip install requests
```

This makes sure pip belongs to the same Python you are using.

---

## 5. Syntax and rules

```text
python -m pip <command> [options]
```

Version specifiers:

| Written | Meaning |
|---|---|
| `requests` | Any version |
| `requests==2.31.0` | Exactly this version |
| `requests>=2.0` | This or newer |
| `requests<3` | Older than 3 |
| `requests~=2.31` | Compatible release |

---

## 6. Parameters and return values

Important options:

- `-r file`: read package names from a file.
- `-U` or `--upgrade`: upgrade to the newest version.
- `--user`: install for your user only.
- `-q`: quiet output.

---

## 7. My practical examples

### Example 1: Install and use a package

```text
python -m pip install requests
```

```python
import requests

response = requests.get("https://example.com")
print(response.status_code)
```

### Example 2: List and inspect

```text
python -m pip list
python -m pip show requests
```

### Example 3: Upgrade pip itself

```text
python -m pip install --upgrade pip
```

### Example 4: Practice

Install `colorama`, import it in a script, print one coloured line, then uninstall it.

---

## 8. Common mistakes

### Mistake 1: Using `pip` from a different Python

Always prefer `python -m pip`.

### Mistake 2: Installing globally for every project

Use a virtual environment.

### Mistake 3: Typing a wrong package name

Typo-squatting packages exist. Check the exact name on pypi.org.

### Mistake 4: Ignoring error messages

The final lines of a pip error usually explain the problem.

---

## 9. Edge cases

### 1. Dependency conflicts

Two packages may need different versions of a third package.

### 2. Compiled packages

Some need a compiler if no ready-made wheel exists for your system.

### 3. Package name vs import name

You install `pillow` but import `PIL`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| PyPI | The online package index |
| Package | Reusable code you install |
| Wheel (.whl) | A ready-to-install package file |
| requirements.txt | List of dependencies |
| Virtual environment | Where packages should be installed |
| Dependency | A package that another package needs |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can install, upgrade and uninstall a package.
- [ ] I can list and show installed packages.
- [ ] I can read and write version specifiers.
