---
title: "pathlib Module"
type: python-concept
level: 4
topic: 19
tags: [pathlib-module]
---

## 1. What is it?

**`pathlib` provides object-oriented paths. A `Path` object has methods to build, inspect, read, write and list files and folders.**

```python
from pathlib import Path

p = Path("data") / "notes.txt"
p.parent.mkdir(parents=True, exist_ok=True)
p.write_text("hello", encoding="utf-8")
print(p.read_text(encoding="utf-8"))
```

---

## 2. Why does it exist?

Paths as objects are clearer and more portable than string manipulation and `os.path` calls.

---

## 3. When should I use it?

Use `pathlib` for new code involving files and paths.

---

## 4. How does it work?

### Building and parts

```python
p = Path("/home/asha/docs/report.tar.gz")
print(p.name, p.stem, p.suffix, p.suffixes, p.parent, p.parts)
print(p.with_suffix(".zip"), p.with_name("other.txt"))
print(Path.home(), Path.cwd())
```

### Checks

```python
p.exists()   p.is_file()   p.is_dir()   p.is_absolute()
```

### Reading and writing

```python
p.read_text(encoding="utf-8")      p.write_text("x", encoding="utf-8")
p.read_bytes()                     p.write_bytes(b"...")
with p.open("a", encoding="utf-8") as f: ...
```

### Folders

```python
p.mkdir(parents=True, exist_ok=True)
list(p.iterdir())
list(p.glob("*.txt"))     list(p.rglob("*.py"))
p.rmdir()                 p.unlink(missing_ok=True)
p.rename("new")           p.replace("new")
```

### Information

```python
p.stat().st_size          p.resolve()          p.relative_to("/home")
p.expanduser()            p.samefile(other)
```

### Classes

`Path` (concrete), `PurePath` (no I/O), `PosixPath`, `WindowsPath`.

### With `os` functions

`os.fspath(p)` or `str(p)`; most functions accept `Path` objects directly.

---

## 5. Syntax and rules

```text
from pathlib import Path   Path / "name"   Path.read_text()
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Round trip

```python
from pathlib import Path
p = Path("pl_demo.txt")
p.write_text("abc", encoding="utf-8")
print(p.read_text(encoding="utf-8"), p.stat().st_size)
```

### Example 2: Find files

```python
print(sorted(x.name for x in Path(".").glob("pl_*.txt")))
```

### Example 3: Transform

```python
print(Path("a/b/c.txt").with_suffix(".md").as_posix())
```

### Example 4: Practice

Use `rglob` to list all Python files under a folder, with their sizes.

---

## 8. Common mistakes

### Mistake 1: Mixing `Path` and string concatenation.

### Mistake 2: Forgetting `encoding`.

### Mistake 3: Using `/` with two absolute paths (the right one wins).

---

## 9. Edge cases

### 1. `Path('/a') / '/b'` gives `/b`.

### 2. `PurePath` classes do no I/O.

### 3. `Path.walk()` exists in 3.12+.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| File Paths | Concepts |
| os Module | Older API |
| glob / fnmatch | Patterns |
| shutil Module | Copy and move |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `Path` for common tasks.
- [ ] I avoid string-based path code.
