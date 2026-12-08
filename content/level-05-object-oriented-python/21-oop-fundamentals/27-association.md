---
title: "Association"
type: python-concept
level: 5
topic: 21
tags: [association]
---

## 1. What is it?

**Association is the general idea that two classes know about each other and work together, without one owning the other.**

```python
class Doctor:
    def __init__(self, name): self.name = name
    def treat(self, patient): return f"Dr. {self.name} treats {patient.name}"

class Patient:
    def __init__(self, name): self.name = name

d, p = Doctor("Rao"), Patient("Meera")
print(d.treat(p))
```

```text
Dr. Rao treats Meera
```

---

## 2. Why does it exist?

Real systems are full of links: teachers and students, customers and orders. Naming the kind of link (association, aggregation, composition) makes designs clearer.

---

## 3. When should I use it?

Use plain association when objects only *use* each other temporarily or have a loose link, such as a method that receives another object as an argument.

---

## 4. How does it work?

### Strength of relationships (weakest to strongest)

1. **Association** - uses or knows another object.
2. **Aggregation** - holds shared parts.
3. **Composition** - owns its parts.

### Directions and counts

- One-way: `Order` knows `Customer`.
- Two-way: `Customer` also knows its `orders` (keep both sides in sync).
- Multiplicity: one-to-one, one-to-many, many-to-many.

```python
class Student:
    def __init__(self, name):
        self.name, self.courses = name, []

class Course:
    def __init__(self, title):
        self.title, self.students = title, []

def enroll(student, course):
    student.courses.append(course)
    course.students.append(student)

a, py = Student("Asha"), Course("Python")
enroll(a, py)
print([c.title for c in a.courses], [s.name for s in py.students])
```

```text
['Python'] ['Asha']
```

---

## 5. Syntax and rules

```python
class A:
    def use(self, b):         # temporary link through an argument
        return b.work()

class C:
    def __init__(self, other):
        self.other = other    # stored link
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Temporary use

```python
class Printer:
    def print_doc(self, doc): return f"printing {doc.title}"
class Document:
    def __init__(self, t): self.title = t

print(Printer().print_doc(Document("Report")))
```

```text
printing Report
```

### Example 2: Many-to-many

```python
b = Student("Ravi")
enroll(b, py)
print(len(py.students))
```

```text
2
```

### Example 3: Two-way link with a helper

```python
class Author:
    def __init__(self, n): self.n, self.books = n, []
class Book:
    def __init__(self, t, author):
        self.t, self.author = t, author
        author.books.append(self)

au = Author("Orwell")
Book("1984", au)
print([bk.t for bk in au.books])
```

```text
['1984']
```

### Example 4: Practice

Create `Teacher` and `Class` objects with a many-to-many association and print who teaches what.

---

## 8. Common mistakes

### Mistake 1: Mixing up association and inheritance.

A `Doctor` uses a `Patient`; it is not a patient. Link them with attributes or arguments, not subclassing.

### Mistake 2: Keeping only one side of a two-way link updated.

If you add a student to a course but forget to add the course to the student, the data disagrees. Use one helper function or method to update both.

### Mistake 3: Creating cycles that never free.

Two-way links form a cycle. This is fine for the garbage collector but heavy for large graphs; use weak references where needed.

### Mistake 4: Storing links when an argument is enough.

If a method needs another object once, pass it as an argument instead of storing it forever.

---

## 9. Edge cases

### 1. Self-association.

A class can link to itself, like `Employee.manager` pointing to another `Employee`.

### 2. Association classes.

Sometimes the link itself has data (grade, date). Make a small class for it (`Enrollment`) instead of a list.

### 3. Lazy links.

You can store only an id and look the object up later, which avoids cycles in saved data.

### 4. Order of creation.

In two-way links one object must exist first, so creation code may need `None` placeholders.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Aggregation | Shared parts |
| Composition | Owned parts |
| Dependency Injection Concepts | Passing links in |
| Object References | How links work |
| Inheritance | Different relationship |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can model a many-to-many association.
- [ ] I can rank association, aggregation and composition by strength.
