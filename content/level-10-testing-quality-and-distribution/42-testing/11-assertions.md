---
title: "Assertions"
type: python-concept
level: 10
topic: 42
tags: []
---

## 1. What is it?
**Assertions are checks that fail the test if something isn't true.**

```python
import unittest, io

class T(unittest.TestCase):
    def test_all(self):
        self.assertEqual(2 + 2, 4)
        self.assertNotEqual(1, 2)
        self.assertTrue(3 > 2)
        self.assertIn("a", "cat")
        self.assertIsNone(None)
        self.assertAlmostEqual(0.1 + 0.2, 0.3)
        self.assertListEqual([1, 2], [1, 2])
        with self.assertRaises(KeyError):
            {}["x"]

res = unittest.TextTestRunner(stream=io.StringIO()).run(unittest.defaultTestLoader.loadTestsFromTestCase(T))
print(res.wasSuccessful())
```

```text
True
```

---

## 2. Why does it exist?
Specific assertions give better failure messages than a plain `assert`: they show both values. With pytest a plain `assert` also gets rich output.

---

## 4. How does it work?
Common ones: `assertEqual`, `assertTrue`, `assertIs`, `assertIn`, `assertRaises`, `assertAlmostEqual`, `assertCountEqual`, `assertLogs`.
> ⚠️ **Watch out:** never compare floats with `assertEqual`; use `assertAlmostEqual`.

---

## 8. Common mistakes
### Mistake 1: `assertTrue(a == b)`
`assertEqual(a, b)` shows both values on failure.

---

## 10. Related concepts
- Test Cases
- unittest
- pytest

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
