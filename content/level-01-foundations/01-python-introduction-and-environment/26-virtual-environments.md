---
title: "Virtual Environments"
type: python-concept
level: 1
topic: 1
tags: [virtual-environments]
---

## 1. What is it?

**A virtual environment is a private folder that holds a Python interpreter and its own set of installed packages for one project.**

Imagine each project has its own toolbox. Project A can use version 1 of a library, and project B can use version 2, and they never clash.

Without virtual environments, all packages go into one shared place, and different projects fight over versions.

---

## 2. Why does it exist?

Problems virtual environments solve:

1. **Version conflicts:** two projects need different versions of the same package.
2. **Messy system Python:** installing everything globally can break tools your system relies on.
3. **Sharing:** you can list exactly which packages a project needs.
4. **Clean testing:** start with a clean toolbox any time.

---

## 3. When should I use it?

Create a virtual environment for **every** project, even small ones.

The habit costs a few seconds and saves hours of trouble. Delete the folder when you no longer need it.

---

## 4. How does it work?

### The idea

```text
my_project/
├── .venv/            <- private Python + packages
├── main.py
└── requirements.txt
```

When you *activate* the environment, your terminal uses the Python and `pip` inside `.venv` instead of the global ones.

### Steps (using `venv`)

```text
python -m venv .venv          # create
.venv\Scripts\activate        # activate on Windows
source .venv/bin/activate     # activate on macOS/Linux
pip install requests          # installs only in .venv
deactivate                    # leave
```

### Check you are inside

```python
import sys

print(sys.prefix)
print(sys.base_prefix)
```

Inside a virtual environment these two paths are different.

---

## 5. Syntax and rules

Rules:

1. Create it once per project.
2. Activate it every time you open a new terminal for that project.
3. Do not copy the `.venv` folder to another computer. Share `requirements.txt` instead.
4. Add `.venv/` to `.gitignore` so it is not uploaded.

---

## 6. Parameters and return values

Not applicable. See the `venv` note for command details.

---

## 7. My practical examples

### Example 1: Create and use

```text
python -m venv .venv
source .venv/bin/activate
pip install requests
pip list
```

### Example 2: Check inside Python

```python
import sys

in_venv = sys.prefix != sys.base_prefix
print("Inside virtual environment:", in_venv)
```

### Example 3: Save and restore packages

```text
pip freeze > requirements.txt
pip install -r requirements.txt
```

### Example 4: Practice

Make two virtual environments, install a different version of the same package in each, and compare with `pip show`.

---

## 8. Common mistakes

### Mistake 1: Forgetting to activate

Packages get installed globally instead.

### Mistake 2: Committing `.venv` to Git

It is large and machine-specific.

### Mistake 3: Moving the folder

Virtual environments contain absolute paths and can break when moved.

### Mistake 4: Using sudo with pip

This installs into the system Python and can cause damage.

---

## 9. Edge cases

### 1. PowerShell script policy

On Windows PowerShell, activation can be blocked by execution policy settings.

### 2. Different Python versions

A virtual environment uses the Python that created it.

### 3. IDE detection

Some IDEs need you to select the `.venv` interpreter manually.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| venv | Standard library module for creating environments |
| pip | Package installer |
| requirements.txt | List of packages for a project |
| Activate | Switch the terminal to the environment |
| site-packages | Folder where installed packages live |
| virtualenv | A third-party alternative tool |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can create and activate a virtual environment.
- [ ] I can freeze and install requirements.
- [ ] I can check from code whether I am inside one.
