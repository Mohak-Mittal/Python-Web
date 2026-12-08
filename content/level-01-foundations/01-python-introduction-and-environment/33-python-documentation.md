---
title: "Python Documentation"
type: python-concept
level: 1
topic: 1
tags: [python-documentation]
---

## 1. What is it?

**Python documentation is the official guide that explains the language, the standard library and how to use Python.**

The official site is **docs.python.org**. It has several parts:

| Part | What you find |
|---|---|
| Tutorial | A step-by-step introduction |
| Library Reference | Every standard module, function and class |
| Language Reference | Exact rules of the language |
| HOWTOs | Guides on specific topics |
| What's New | Changes in each release |
| FAQ | Common questions |

---

## 2. Why does it exist?

Good programmers read documentation. It is the most accurate and up-to-date source because it is written by the people who build Python.

Books and videos can be outdated. The documentation is always matched to a specific version.

---

## 3. When should I use it?

Open the documentation when:

- You want to know how a function works.
- You need the list of parameters and return values.
- You see a new keyword or module.
- You want to check which version added a feature.

---

## 4. How does it work?

### Reading a function page

A typical entry shows:

1. The **signature**: `len(s)`
2. A short **description**.
3. Details about **parameters** and the **return value**.
4. **Notes** and "Changed in version X" messages.
5. Often **examples**.

### Tips

- Use the version selector at the top to match your Python version.
- Use the search box for names like `str.split`.
- Start with the Tutorial; use the Library Reference as a dictionary.
- Read "Changed in version" notes to avoid version surprises.

### PEPs

**PEPs** (Python Enhancement Proposals) explain why features were added. For example, PEP 8 is the style guide and PEP 20 is the Zen of Python.

---

## 5. Syntax and rules

Documentation pages follow a pattern:

```text
function_name(parameter1, parameter2=default)
```

- A parameter with `=` has a default value.
- `/` and `*` in a signature mark position-only and keyword-only parameters.
- Square brackets in older docs mean "optional."

---

## 6. Parameters and return values

Not applicable. But these built-ins link to documentation from inside Python: `help()` and `pydoc`.

---

## 7. My practical examples

### Example 1: Read docs inside Python

```python
help(str.split)
```

### Example 2: Read a docstring

```python
print(len.__doc__)
```

### Example 3: Start a local documentation server

```text
python -m pydoc -b
```

This opens a browser with documentation for installed modules.

### Example 4: Practice

Open the documentation page for `random.choice`, read the parameters, and write a program that picks a random colour from a list.

---

## 8. Common mistakes

### Mistake 1: Reading the wrong version

A feature may not exist in an older Python.

### Mistake 2: Skipping the examples

Short examples are the fastest way to understand.

### Mistake 3: Only watching videos

They are useful, but the docs are the final truth.

---

## 9. Edge cases

### 1. Docs can be dense

Start with the Tutorial and return to the Library Reference later.

### 2. Third-party packages have their own docs

They are not on docs.python.org.

### 3. Some details are implementation-specific

The docs say so when behaviour differs between CPython and other implementations.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| help() | Built-in interactive help |
| Docstring | Documentation text inside code |
| pydoc | Tool to view documentation |
| PEP | Python Enhancement Proposal |
| Library Reference | Documentation of the standard library |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can find a function in the library reference.
- [ ] I can read a function signature.
- [ ] I can use `help()` in a shell.
