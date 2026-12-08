---
title: "requirements.txt"
type: python-concept
level: 1
topic: 1
tags: [requirements-txt]
---

## 1. What is it?

**`requirements.txt` is a plain text file that lists the packages a project needs.**

Each line holds one package, often with a version:

```text
requests==2.31.0
numpy>=1.26
rich
```

Anyone can then install the same packages with one command:

```text
python -m pip install -r requirements.txt
```

---

## 2. Why does it exist?

Your project works on your computer because of the packages you installed. Another computer does not have them. A `requirements.txt` file makes your setup **repeatable** and **shareable**.

---

## 3. When should I use it?

Create a `requirements.txt` for:

- Every project you share or deploy.
- Team projects.
- Anything you might rebuild later.

---

## 4. How does it work?

### Create it from your environment

```text
python -m pip freeze > requirements.txt
```

`pip freeze` lists every installed package with its exact version.

### Install from it

```text
python -m pip install -r requirements.txt
```

### Example content

```text
# Web
flask==3.0.3
requests>=2.31,<3

# Tools
pytest==8.2.0
```

Lines starting with `#` are comments.

### Pinned vs loose versions

| Style | Example | Meaning |
|---|---|---|
| Pinned | `flask==3.0.3` | Always this exact version (repeatable) |
| Loose | `flask>=3.0` | Any newer version (flexible, less predictable) |

---

## 5. Syntax and rules

Rules:

1. One requirement per line.
2. Use `==` to pin a version.
3. Use `#` for comments.
4. `-r other.txt` includes another requirements file.
5. Keep it in the project's root folder.

---

## 6. Parameters and return values

Not applicable. It is a file format.

---

## 7. My practical examples

### Example 1: A small file

```text
requests==2.31.0
colorama==0.4.6
```

### Example 2: Read the file with Python

```python
with open("requirements.txt", encoding="utf-8") as f:
    for line in f:
        line = line.strip()
        if line and not line.startswith("#"):
            print("Needs:", line)
```

### Example 3: Separate development tools

```text
# requirements-dev.txt
-r requirements.txt
pytest==8.2.0
```

### Example 4: Practice

Create a virtual environment, install two packages, run `pip freeze`, and save the result to a file. Delete the environment, recreate it, and install from the file.

---

## 8. Common mistakes

### Mistake 1: Freezing a global environment

You get lots of unrelated packages. Use a virtual environment.

### Mistake 2: Not pinning versions for deployment

A new release may break your app later.

### Mistake 3: Forgetting to update the file

After installing a new package, regenerate it.

---

## 9. Edge cases

### 1. `pip freeze` includes sub-dependencies

The file may be longer than you expect.

### 2. Platform-specific packages

Some packages exist only on certain operating systems.

### 3. Modern alternative

Newer projects often use `pyproject.toml` and tools like Poetry or uv.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| pip freeze | Writes installed packages with versions |
| pip install -r | Installs from a requirements file |
| Pinning | Fixing an exact version |
| pyproject.toml | Modern project configuration file |
| Dependency | A package your project needs |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can create a requirements file.
- [ ] I can install from it.
- [ ] I understand pinned and loose versions.
