---
title: "Duck Typing"
type: python-concept
level: 1
topic: 2
tags: [duck-typing]
---

## 1. What is it?

**Duck typing means Python cares about what an object can *do*, not what its type *is*.**

The name comes from the saying: *"If it walks like a duck and quacks like a duck, then it is a duck."*

If an object has the method or behaviour you need, you can use it, no matter its class.

```python
def show_length(thing):
    print(len(thing))

show_length("hello")       # works: strings have length
show_length([1, 2, 3])     # works: lists have length
show_length({"a": 1})      # works: dictionaries have length
```

---

## 2. Why does it exist?

Duck typing makes code flexible and reusable. One function can work with many kinds of objects, as long as they behave the right way. You do not need complicated class hierarchies.

---

## 3. When should I use it?

Duck typing is the normal Python style. Use it for:

- Functions that accept "anything iterable" or "anything with `.read()`."
- Writing code that works with your own classes.
- Testing with simple fake objects.

---

## 4. How does it work?

### Behaviour over type

```python
class Duck:
    def speak(self):
        return "Quack"

class Dog:
    def speak(self):
        return "Woof"

def make_it_speak(animal):
    print(animal.speak())

make_it_speak(Duck())
make_it_speak(Dog())
```

Output:

```text
Quack
Woof
```

`make_it_speak` never checks the type. It just calls `.speak()`.

### EAFP style: Easier to Ask Forgiveness than Permission

```python
def safe_speak(animal):
    try:
        print(animal.speak())
    except AttributeError:
        print("This object cannot speak")

safe_speak(Duck())
safe_speak(42)
```

Output:

```text
Quack
This object cannot speak
```

### LBYL style: Look Before You Leap

```python
if hasattr(animal, "speak"):
    ...
```

Python programmers often prefer EAFP.

---

## 5. Syntax and rules

There is no special syntax. You simply call the method or use the operator you need.

Helpful tools:

- `hasattr(obj, "name")` checks for an attribute.
- `try / except AttributeError` handles missing behaviour.
- Special methods like `__len__` and `__iter__` let your class act like built-in types.

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Anything iterable

```python
def print_all(items):
    for item in items:
        print(item)

print_all([1, 2])
print_all("ab")
print_all((10, 20))
```

### Example 2: A file-like object

```python
class FakeFile:
    def read(self):
        return "pretend file content"

def show(source):
    print(source.read())

show(FakeFile())
```

### Example 3: Your class acts like a sized object

```python
class Playlist:
    def __init__(self, songs):
        self.songs = songs

    def __len__(self):
        return len(self.songs)

print(len(Playlist(["a", "b", "c"])))
```

Output:

```text
3
```

### Example 4: Practice

Write a function that calls `.area()` on any shape and make two classes (Square, Circle) that have that method.

---

## 8. Common mistakes

### Mistake 1: Checking types too much

`if type(x) == list` blocks other useful types. Prefer behaviour checks.

### Mistake 2: Not handling a missing method

A wrong object causes an `AttributeError`.

### Mistake 3: Assuming every object with the same method acts the same

Behaviour may differ in subtle ways.

---

## 9. Edge cases

### 1. Type hints can describe duck types

`typing.Protocol` lets you say "anything with these methods".

### 2. Errors appear late

A wrong object may fail deep inside a function.

### 3. `isinstance` still has uses

Use it when the exact kind truly matters.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Dynamic Typing | Types checked at run time |
| EAFP | Try first, handle errors after |
| LBYL | Check first, then act |
| Protocol | Type-hint way to describe behaviour |
| Polymorphism | Different objects responding to the same call |
| Special methods | `__len__`, `__iter__`, etc. |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can explain duck typing with an example.
- [ ] I can write a function that works with many types.
- [ ] I can compare EAFP and LBYL.
