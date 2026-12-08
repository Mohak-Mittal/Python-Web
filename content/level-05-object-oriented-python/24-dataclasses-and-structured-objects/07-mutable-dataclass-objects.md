---
title: "Mutable Dataclass Objects"
type: python-concept
level: 5
topic: 24
tags: [mutable-dataclass-objects]
---

## 1. What is it?

**By default dataclass instances are mutable: you can change fields after creation. That is convenient, but it brings the usual risks of shared state and unhashability.**

```python
from dataclasses import dataclass

@dataclass
class Player:
    name: str
    score: int = 0

p = Player("Asha")
p.score += 10
print(p)
```

```text
Player(name='Asha', score=10)
```

---

## 2. Why does it exist?

Many records change over time (a score, a status). Mutability keeps such code simple and fast; you only need to know where it can cause trouble.

---

## 3. When should I use it?

Use mutable dataclasses for state that evolves: shopping carts, game objects, form data. Choose `frozen=True` for values that must not change.

---

## 4. How does it work?

### Mutable means unhashable (by default)

```python
try:
    hash(p)
except TypeError as e:
    print(e)
```

```text
unhashable type: 'Player'
```

Because `eq=True` and `frozen=False`, `__hash__` is set to `None`, so mutable dataclass objects cannot be set members or dict keys.

### Shared references

```python
a = Player("A")
b = a
b.score = 5
print(a.score, a is b)
```

```text
5 True
```

### Shared nested mutables

```python
from dataclasses import field
@dataclass
class Team:
    members: list = field(default_factory=list)

t1 = Team()
t2 = Team(members=t1.members)       # shares the same list
t2.members.append("X")
print(t1.members)
```

```text
['X']
```

### Safe copying

```python
import copy
t3 = copy.deepcopy(t1)
t3.members.append("Y")
print(t1.members, t3.members)
```

```text
['X'] ['X', 'Y']
```

### Changing a field in a loop over sorted data

Mutating a field used in `order=True` comparisons inside a sorted list leaves the list out of order. Re-sort after changes.

---

## 5. Syntax and rules

```python
@dataclass
class C:
    a: int
c = C(1)
c.a = 2
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Updating in a loop

```python
players = [Player("A", 1), Player("B", 2)]
for pl in players:
    pl.score *= 10
print(players)
```

```text
[Player(name='A', score=10), Player(name='B', score=20)]
```

### Example 2: Copy with replace

```python
from dataclasses import replace
q = replace(p, score=0)
print(p.score, q.score)
```

```text
10 0
```

### Example 3: Mutating a key breaks hashing

```python
@dataclass(unsafe_hash=True)
class K:
    v: int
k = K(1)
d = {k: "found"}
k.v = 2
print(k in d)
```

```text
False
```

### Example 4: Practice

Create a `Cart` dataclass with items and a total property; show how two carts can accidentally share one list and fix it.

---

## 8. Common mistakes

### Mistake 1: Using mutable objects as dict keys.

Default dataclasses with `eq=True` are unhashable. `unsafe_hash=True` works but breaks if fields change.

### Mistake 2: Sharing nested lists.

Passing the same list to two objects makes them change together. Copy the list in `__post_init__`.

### Mistake 3: Expecting `==` to compare identity.

Dataclass `==` compares fields; two different objects with equal data are equal.

### Mistake 4: Mutating default instances.

A class attribute default object is shared; use factories.

---

## 9. Edge cases

### 1. Equality changes when fields change.

Sets of such objects can contain duplicates after mutation.

### 2. Thread safety.

Mutable dataclasses are not thread-safe without locks.

### 3. `__eq__` ignores class differences.

Only objects of exactly the same class compare equal.

### 4. Alternatives.

`frozen=True`, tuples, or `NamedTuple` for immutable data.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Frozen Dataclasses | Immutable option |
| default_factory | Avoid sharing |
| Object References | Aliasing |
| __hash__() | Hashing rules |
| replace() | Copy with changes |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can explain the risks of mutability in dataclasses.
- [ ] I can copy or freeze when needed.
