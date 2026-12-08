---
title: "Python Version Management"
type: python-concept
level: 1
topic: 1
tags: [python-version-management]
---

## 1. What is it?

**Python version management means installing and switching between several Python versions on one computer.**

You may need Python 3.9 for an old project and Python 3.13 for a new one. Version management tools let you choose which one runs.

### Common tools

| Tool | Platform | Notes |
|---|---|---|
| `py` launcher | Windows | Comes with the official installer |
| `pyenv` | macOS / Linux | Installs and switches versions |
| `pyenv-win` | Windows | Port of pyenv |
| `uv` | All | Fast tool that can also install Pythons |
| Conda | All | Manages environments and Python versions |

---

## 2. Why does it exist?

Different projects need different Python versions. If you can only run one version, you have to upgrade everything at once.

Version managers make it easy to keep each project on a version that works.

---

## 3. When should I use it?

Use version management when:

- You maintain older and newer projects.
- You test a library against several Python versions.
- You want to try a new Python release without removing the old one.

---

## 4. How does it work?

### Windows: the `py` launcher

```text
py --list              # show installed versions
py -3.12 script.py     # run with 3.12
py -3.9 -m venv .venv  # make an environment with 3.9
```

### macOS / Linux: pyenv

```text
pyenv install 3.12.4   # install
pyenv versions         # list
pyenv global 3.12.4    # default version
pyenv local 3.9.19     # version for this folder only
```

### Combine with virtual environments

1. Choose the Python version.
2. Create `.venv` with that version.
3. Install the project's packages inside.

Each project then has its own Python version **and** its own packages.

---

## 5. Syntax and rules

Rules:

1. Install one tool and learn it well.
2. Record the Python version for each project (README or `.python-version` file).
3. Create the virtual environment **after** choosing the version.

---

## 6. Parameters and return values

Not applicable. These are command-line tools.

---

## 7. My practical examples

### Example 1: See which Python runs

```python
import sys

print(sys.version)
print(sys.executable)
```

### Example 2: Set a project's version with pyenv

```text
pyenv local 3.11.9
python --version
```

### Example 3: Use `py` to run with a specific version

```text
py -3.12 -c "import sys; print(sys.version_info[:2])"
```

### Example 4: Practice

Install two Python versions, create a virtual environment for each, and confirm each shows a different version.

---

## 8. Common mistakes

### Mistake 1: Changing the global version carelessly

Other tools on your system may rely on a particular version.

### Mistake 2: Forgetting which version a project uses

Write it in the README.

### Mistake 3: Creating the environment before switching version

The environment keeps the version that created it.

---

## 9. Edge cases

### 1. PATH order matters

The first `python` found on PATH wins.

### 2. Linux system Python

Never remove or replace the system Python your distribution uses.

### 3. Tools overlap

Using pyenv, conda and python.org installers together can cause confusion.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| py launcher | Windows tool to pick a Python version |
| pyenv | Version manager for macOS/Linux |
| PATH | List of folders searched for commands |
| Virtual environment | Isolated packages |
| .python-version | File that records a project's version |
| uv | Fast Python package and version manager |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can list installed Python versions.
- [ ] I can run a script with a chosen version.
- [ ] I know how to record a project's Python version.
