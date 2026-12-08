---
title: "File Locking Concepts"
type: python-concept
level: 4
topic: 19
tags: [file-locking-concepts]
---

## 1. What is it?

**File locking prevents two programs (or threads) from changing the same file at the same time and corrupting it.**

```python
# Unix only
import fcntl

with open("data.txt", "a") as f:
    fcntl.flock(f, fcntl.LOCK_EX)     # wait for exclusive lock
    f.write("safe write\n")
    fcntl.flock(f, fcntl.LOCK_UN)
```

---

## 2. Why does it exist?

When several processes write the same file, their writes can interleave or overwrite each other.

---

## 3. When should I use it?

Use locks when multiple processes access shared files. Prefer databases or queues for heavy concurrent work.

---

## 4. How does it work?

### Kinds

| Kind | Description |
|---|---|
| Advisory lock | Only cooperating programs obey it (Unix `fcntl.flock`) |
| Mandatory lock | OS enforces it (Windows file sharing, `msvcrt.locking`) |
| Lock file | A separate file whose existence means "locked" |

### Unix

```python
import fcntl
fcntl.flock(f, fcntl.LOCK_EX | fcntl.LOCK_NB)   # non-blocking; raises BlockingIOError if busy
```

### Windows

```python
import msvcrt
msvcrt.locking(f.fileno(), msvcrt.LK_LOCK, 1)
```

### Cross-platform

Third-party `portalocker` and `filelock` give one API:

```python
from filelock import FileLock
with FileLock("data.lock"):
    with open("data.txt", "a") as f:
        f.write("x\n")
```

### Lock file with `x` mode

```python
try:
    open("job.lock", "x").close()
except FileExistsError:
    print("busy")
else:
    try:
        ...  # do the work
    finally:
        os.remove("job.lock")
```

### Within one program

Use `threading.Lock` for threads.

### Alternatives

SQLite (built in) handles locking for you; atomic `os.replace` for whole-file updates.

---

## 5. Syntax and rules

```text
fcntl.flock()   msvcrt.locking()   filelock.FileLock   open(..., "x")
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Lock file with `x`

```python
import os
def try_lock(name):
    try:
        open(name, "x").close()
        return True
    except FileExistsError:
        return False
print(try_lock("demo.lock"), try_lock("demo.lock"))
os.remove("demo.lock")
```

### Example 2: Thread lock

```python
import threading
lock = threading.Lock()
with lock:
    print("critical section")
```

### Example 3: Atomic replace

```python
import os
open("tmp.txt", "w").write("new")
os.replace("tmp.txt", "final.txt")
```

### Example 4: Practice

Write a counter file that several runs can increment safely using a lock file.

---

## 8. Common mistakes

### Mistake 1: Assuming locks stop other programs that ignore them.

### Mistake 2: Leaving lock files after crashes.

### Mistake 3: Deadlocks.

---

## 9. Edge cases

### 1. Advisory locks work only between cooperating processes.

### 2. NFS locking is unreliable.

### 3. Locks are released when the file closes (Unix `flock`).

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Exclusive Creation Mode | Lock files |
| Temporary Files | Atomic replace |
| threading (Level 08) | Thread locks |
| sqlite3 (Level 09) | Safe shared storage |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I understand why and how to lock files.
- [ ] I know the alternatives.
