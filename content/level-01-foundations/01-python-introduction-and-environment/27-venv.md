---
title: "venv"
type: python-concept
level: 1
topic: 1
tags: [venv]
---

## 1. What is it?

**`venv` is the module in Python's standard library that creates virtual environments.**

It comes with Python, so you do not need to install anything.

The basic command is:

```text
python -m venv .venv
```

This makes a folder called `.venv` containing a copy (or link) of Python and an empty `site-packages` folder.

---

## 2. Why does it exist?

Before `venv` was included, people used separate tools. Since Python 3.3, `venv` ships with Python, so every project can easily have an isolated setup.

---

## 3. When should I use it?

Use `venv`:

- At the start of every new project.
- When you clone a project and need its dependencies.
- When testing a package without disturbing other work.

If you need extra features (like very fast creation or managing Python versions), other tools such as `virtualenv`, `pipenv`, `poetry` or `uv` exist.

---

## 4. How does it work?

### What is inside `.venv`

```text
.venv/
├── bin/ (Scripts on Windows)   <- python, pip, activate scripts
├── lib/                        <- site-packages (installed libraries)
├── include/
└── pyvenv.cfg                  <- settings file
```

### Create

```text
python -m venv .venv
```

### Activate

| System | Command |
|---|---|
| Windows (Command Prompt) | `.venv\Scripts\activate.bat` |
| Windows (PowerShell) | `.venv\Scripts\Activate.ps1` |
| macOS / Linux | `source .venv/bin/activate` |

After activation your prompt often shows `(.venv)` at the start.

### Deactivate

```text
deactivate
```

### Without activation

You can run Python directly from the environment:

```text
.venv/bin/python script.py
```

---

## 5. Syntax and rules

```text
python -m venv [options] ENV_DIR
```

Useful options:

| Option | Meaning |
|---|---|
| `--system-site-packages` | Let the environment see global packages |
| `--clear` | Delete existing contents first |
| `--upgrade-deps` | Upgrade pip in the new environment |
| `--without-pip` | Do not install pip |

---

## 6. Parameters and return values

`venv` can also be used from Python code:

```python
import venv

venv.create(".venv", with_pip=True)
```

- First argument: the folder to create.
- `with_pip=True`: also install pip.
- It returns `None`.

---

## 7. My practical examples

### Example 1: Create from the terminal

```text
python -m venv .venv
```

### Example 2: Create from Python

```python
import venv

venv.create("demo_env", with_pip=True)
print("Created!")
```

### Example 3: Recreate an environment

```text
python -m venv --clear .venv
```

### Example 4: Practice

Create `.venv`, activate it, run `pip list` (it should be nearly empty), install one package, and run `pip list` again.

---

## 8. Common mistakes

### Mistake 1: Naming the folder with spaces

It can break scripts. Use `.venv` or `venv`.

### Mistake 2: Creating the environment inside a synced cloud folder

Many small files can slow syncing.

### Mistake 3: Forgetting `-m`

The correct form is `python -m venv`, not `python venv`.

---

## 9. Edge cases

### 1. Linux packages

Some Linux systems need a package such as `python3-venv` installed first.

### 2. Copying breaks paths

Recreate the environment on a new machine.

### 3. Deleting

Just delete the folder to remove an environment. Nothing else is affected.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Virtual Environments | The concept |
| pip | Installer used inside the environment |
| site-packages | Where libraries go |
| pyvenv.cfg | Configuration file in the environment |
| virtualenv | Older third-party tool |
| requirements.txt | Dependency list |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can create and activate an environment with `venv`.
- [ ] I know the folder layout.
- [ ] I can delete and recreate an environment.
