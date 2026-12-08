---
title: "PyPy"
type: python-concept
level: 1
topic: 1
tags: [pypy]
---

## 1. What is it?

**PyPy is an alternative Python implementation that is often faster than CPython for long-running programs.**

It follows the same language rules, so most normal Python code runs on it without changes.

### Why is PyPy fast?

PyPy has a **JIT compiler** (Just-In-Time compiler). While your program runs, PyPy notices code that is used again and again (a "hot" loop) and turns it into fast machine code.

Simple picture:

- CPython: reads each instruction one at a time every time.
- PyPy: learns your busy loops and speeds them up while running.

---

## 2. Why does it exist?

Python is easy, but plain interpretation can be slow for heavy loops. PyPy was created to give Python programmers more speed **without** forcing them to rewrite code in C.

It is itself written in a restricted style of Python called **RPython**, which makes it easier to experiment with new ideas.

---

## 3. When should I use it?

PyPy is a good fit for:

- Long-running programs (servers, simulations, parsers).
- Code with many pure-Python loops and function calls.
- Projects without heavy dependence on C extension libraries.

It is a weaker fit for:

- Very short scripts (the JIT needs time to warm up).
- Programs that depend on libraries built specially for CPython.

---

## 4. How does it work?

Steps inside PyPy:

1. It starts by interpreting your code, like CPython.
2. It watches which parts run many times.
3. It compiles those hot parts to machine code.
4. Later runs of that code are much quicker.

```text
Start ---> interpret ---> detect hot loop ---> compile ---> run fast
```

### A speed test you can try

```python
import time

start = time.perf_counter()

total = 0
for i in range(20_000_000):
    total += i

print(total)
print("Time:", round(time.perf_counter() - start, 2), "seconds")
```

Run it with `python` and with `pypy3`. On many machines PyPy finishes much faster.

---

## 5. Syntax and rules

You use PyPy by replacing the command:

```text
pypy3 my_script.py
```

You can create a virtual environment for it too:

```text
pypy3 -m venv pypy-env
```

Rules:

1. Use `pypy3` for Python 3 code.
2. Install packages with `pypy3 -m pip install package_name`.
3. Check library compatibility first.

---

## 6. Parameters and return values

Not applicable. PyPy is a program, not a function.

---

## 7. My practical examples

### Example 1: Confirm you are on PyPy

```python
import platform

print(platform.python_implementation())
```

Expected on PyPy:

```text
PyPy
```

### Example 2: Simple benchmark helper

```python
import time

def run(n):
    s = 0
    for i in range(n):
        s += i * i
    return s

t = time.perf_counter()
run(5_000_000)
print("Seconds:", round(time.perf_counter() - t, 3))
```

### Example 3: Practice

Run Example 2 several times in a row. On PyPy the first run is slower (warm-up), later runs are faster.

---

## 8. Common mistakes

### Mistake 1: Expecting PyPy to speed up everything

Code that spends its time in C libraries or waiting for the network will not improve much.

### Mistake 2: Benchmarking with tiny programs

The JIT needs time to warm up, so a two-second script may show no gain.

### Mistake 3: Installing packages with the wrong pip

Use `pypy3 -m pip`, not the pip of another Python.

---

## 9. Edge cases

### 1. Memory use can be higher

The JIT and tracking data can use more memory.

### 2. C-extension libraries

Some (like parts of NumPy) work through a compatibility layer and may be slower or limited.

### 3. Garbage collection timing is different

Objects may be cleaned up later than in CPython, so relying on `__del__` timing is risky.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| CPython | The standard implementation |
| JIT | Compiles hot code while the program runs |
| RPython | Restricted Python used to build PyPy |
| Benchmark | A test that measures speed |
| C extension | A Python module written in C |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can explain JIT in simple words.
- [ ] I know when PyPy helps and when it does not.
- [ ] I can run a script with `pypy3`.
