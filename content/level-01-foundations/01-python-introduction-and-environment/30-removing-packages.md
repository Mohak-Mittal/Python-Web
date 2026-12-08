---
title: "Removing Packages"
type: python-concept
level: 1
topic: 1
tags: [removing-packages]
---

## 1. What is it?

**Removing packages means uninstalling Python libraries you no longer need.**

The command is:

```text
python -m pip uninstall package_name
```

pip asks for confirmation, then deletes the package files from `site-packages`.

---

## 2. Why does it exist?

Over time, environments fill up with unused packages. Removing them:

- Frees disk space.
- Reduces security risks from old code.
- Makes `requirements.txt` cleaner.
- Helps you find which packages your project really needs.

---

## 3. When should I use it?

Remove a package when:

- You tried a library and no longer use it.
- A package version is broken and you want a clean reinstall.
- You are cleaning a project before sharing it.

---

## 4. How does it work?

### Steps

1. Activate the right environment.
2. Run `python -m pip uninstall name`.
3. Type `y` to confirm.

```text
$ python -m pip uninstall colorama
Found existing installation: colorama 0.4.6
Uninstalling colorama-0.4.6:
  Would remove:
    ...
Proceed (Y/n)? y
  Successfully uninstalled colorama-0.4.6
```

### Important: dependencies are not removed

If you installed `requests`, pip also installed `urllib3`, `idna` and others. Uninstalling `requests` does **not** remove them automatically.

### Remove many at once

```text
python -m pip uninstall -r requirements.txt -y
```

`-y` skips the confirmation question.

---

## 5. Syntax and rules

```text
python -m pip uninstall [options] package_name [package_name ...]
```

| Option | Meaning |
|---|---|
| `-y` | Do not ask for confirmation |
| `-r file` | Uninstall all packages in the file |

---

## 6. Parameters and return values

Not a function. The command prints what it removes and ends with success or an error message.

---

## 7. My practical examples

### Example 1: Remove one package

```text
python -m pip uninstall requests
```

### Example 2: Remove two packages

```text
python -m pip uninstall -y numpy pandas
```

### Example 3: Start clean

```text
python -m pip freeze > all.txt
python -m pip uninstall -r all.txt -y
```

### Example 4: Practice

Install `rich`, import it, uninstall it, and see the `ModuleNotFoundError` when you import again.

---

## 8. Common mistakes

### Mistake 1: Uninstalling from the wrong environment

Check that your prompt shows the correct environment first.

### Mistake 2: Thinking dependencies are removed too

Leftover dependencies remain.

### Mistake 3: Removing a package other tools need

Another installed package might stop working.

---

## 9. Edge cases

### 1. Packages not installed by pip

pip cannot remove packages installed by your OS package manager.

### 2. Editable installs

Packages installed with `pip install -e .` are removed but your source folder stays.

### 3. Not found warning

If the name is wrong, pip says it is not installed.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| pip uninstall | The removal command |
| Dependency | A package required by another |
| site-packages | Where packages are stored |
| pip freeze | Lists exact versions |
| Virtual environment | Easiest way to start clean |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can uninstall a package safely.
- [ ] I know dependencies stay behind.
- [ ] I can clean an environment.
