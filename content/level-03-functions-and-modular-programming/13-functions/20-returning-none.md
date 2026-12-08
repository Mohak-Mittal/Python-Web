---
title: "Returning None"
type: python-concept
level: 3
topic: 13
tags: [returning-none]
---

## 1. What is it?

**A function that has no `return` statement, or just `return`, gives back `None`.**

```python
def say_hi():
    print("Hi")

result = say_hi()
print(result)
```

Output:

```text
Hi
None
```

---

## 2. Why does it exist?

Not every function computes a value. Some perform an action (print, save, change a list). `None` is Python's way to say "nothing to return".

---

## 3. When should I use it?

Return `None` implicitly for functions that act, and explicitly for "not found" results.

---

## 4. How does it work?

```python
def add_item(lst, item):
    lst.append(item)         # modifies in place, returns None

data = []
x = add_item(data, 5)
print(x, data)               # None [5]
```

### Common bug

```python
nums = [3, 1, 2]
nums = nums.sort()           # sort() returns None!
print(nums)                  # None
```

### Check for None with `is`

```python
def find(items, target):
    for i, v in enumerate(items):
        if v == target:
            return i
    return None

pos = find([5, 6], 9)
if pos is None:
    print("not found")
```

### Mixed return types

A function that sometimes returns a number and sometimes `None` forces callers to check.

---

## 5. Syntax and rules

```text
return
return None
(no return statement)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Action function

```python
def log(msg):
    print("LOG:", msg)
print(log("x"))
```

### Example 2: In-place methods

```python
x = [1]
print(x.append(2), x.reverse(), x)
```

### Example 3: Search

```python
def first_even(nums):
    for n in nums:
        if n % 2 == 0:
            return n
print(first_even([1, 3]))
```

### Example 4: Practice

Find three built-in methods that return `None` and note why.

---

## 8. Common mistakes

### Mistake 1: Assigning the result of in-place methods.

### Mistake 2: Using `None` in arithmetic

`TypeError`.

### Mistake 3: Forgetting `return` in one branch.

---

## 9. Edge cases

### 1. Functions that end without return give `None`.

### 2. REPL does not print `None` results.

### 3. `-> None` annotation documents it.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Falsy Values | `None` is falsy |
| return Statement | Basics |
| Mutable Data Types | In-place changes |
| NoneType | The type of None |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I know when functions return None.
- [ ] I avoid the `x = x.sort()` bug.
