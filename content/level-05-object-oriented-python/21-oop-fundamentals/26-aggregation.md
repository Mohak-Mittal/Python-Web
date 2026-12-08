---
title: "Aggregation"
type: python-concept
level: 5
topic: 21
tags: [aggregation]
---

## 1. What is it?

**Aggregation is a "has-a" relationship where the parts can exist on their own. The whole holds references to parts that are created elsewhere.**

```python
class Student:
    def __init__(self, name):
        self.name = name

class Classroom:
    def __init__(self):
        self.students = []
    def add(self, s):
        self.students.append(s)

ali = Student("Ali")
room = Classroom()
room.add(ali)
del room
print(ali.name)             # Ali still exists
```

```text
Ali
```

---

## 2. Why does it exist?

Many relationships are loose: a team has players, but players exist without the team. Aggregation models that, so deleting the whole does not delete the parts.

---

## 3. When should I use it?

Use aggregation when parts are shared, created before the whole, or must outlive it (a library's books, a department's employees).

---

## 4. How does it work?

### Composition vs aggregation

| | Composition | Aggregation |
|---|---|---|
| Parts created by | the whole | outside code |
| Parts live without whole? | No | Yes |
| Typical code | `self.part = Part()` | `self.part = part` (passed in) |

### Sharing

```python
class Player:
    def __init__(self, n): self.n = n
class Team:
    def __init__(self, name): self.name, self.players = name, []
    def add(self, p): self.players.append(p)

p = Player("Ravi")
a, b = Team("A"), Team("B")
a.add(p); b.add(p)
print(a.players[0] is b.players[0])
```

```text
True
```

Both teams hold **the same** player object.

### Python does not enforce the difference

It is a design idea. The code looks the same; only who creates the part and who controls its life changes.

---

## 5. Syntax and rules

```python
class Whole:
    def __init__(self):
        self.parts = []
    def add(self, part):          # part comes from outside
        self.parts.append(part)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Library and books

```python
class Book:
    def __init__(self, title): self.title = title
class Library:
    def __init__(self): self.books = []
    def add(self, book): self.books.append(book)
    def titles(self): return [b.title for b in self.books]

b1 = Book("Dune")
lib = Library()
lib.add(b1)
print(lib.titles())
```

```text
['Dune']
```

### Example 2: Removing a part keeps it alive

```python
lib.books.remove(b1)
print(b1.title, lib.titles())
```

```text
Dune []
```

### Example 3: Part shared by two wholes

```python
lib2 = Library()
lib2.add(b1); lib.add(b1)
print(len(lib.books), len(lib2.books))
```

```text
1 1
```

### Example 4: Practice

Create `Department` and `Employee`. Move an employee between two departments and show the object is the same.

---

## 8. Common mistakes

### Mistake 1: Creating the part inside when it should be shared.

If `Team.__init__` creates its own `Player` objects, they cannot be shared and you have composition by accident.

### Mistake 2: Mutating shared parts without noticing.

Because the part is shared, a change through one whole is visible through the others. Document this.

### Mistake 3: Forgetting to remove references.

Deleting a `Library` does not free its books if another list still references them. That is expected, but surprising if you thought they were owned.

### Mistake 4: Using aggregation when strict ownership is needed.

If a part must be removed with the whole (like a file's temporary handles), use composition and clean up.

---

## 9. Edge cases

### 1. Parts can belong to several wholes.

Nothing stops `b1` from being in many libraries, which is the point of aggregation.

### 2. Equality of parts.

Two wholes sharing the same part are not the same object. Compare parts with `is` to check sharing.

### 3. Weak references.

Use `weakref.WeakSet` if the whole should not keep parts alive.

### 4. Copying the whole.

`copy.copy(team)` copies the list container but shares the part objects. Use `deepcopy` only if parts should be duplicated.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Composition | Strong ownership |
| Association | Basic link |
| Object References | Sharing |
| weakref | Non-owning links |
| Inheritance | Is-a instead |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can model a shared part with aggregation.
- [ ] I can explain the difference between aggregation and composition.
