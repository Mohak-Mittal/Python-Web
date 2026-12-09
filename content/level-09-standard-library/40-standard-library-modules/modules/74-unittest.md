---
title: "unittest"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`unittest` is the built-in testing framework: write classes with `test_*` methods and use assertions.**

```python
import unittest

def clamp(x, lo, hi): return max(lo, min(x, hi))

class TestClamp(unittest.TestCase):
    def test_inside(self): self.assertEqual(clamp(5, 0, 10), 5)
    def test_low(self): self.assertEqual(clamp(-1, 0, 10), 0)
    def test_error(self):
        with self.assertRaises(TypeError):
            clamp("a", 0, 10)

suite = unittest.defaultTestLoader.loadTestsFromTestCase(TestClamp)
import io
result = unittest.TextTestRunner(stream=io.StringIO()).run(suite)
print(result.testsRun, result.wasSuccessful())
```

```text
3 True
```
```bash
python -m unittest discover
```

---

## 2. Why does it exist?
It includes fixtures (`setUp`, `tearDown`), many assertion methods, mocking (`unittest.mock`) and test discovery.

---

## 4. How does it work?
Use `assertEqual`, `assertTrue`, `assertIn`, `assertRaises`, `assertAlmostEqual`. `subTest` runs a loop of cases separately. Many projects use `pytest`, which also runs unittest tests.
> 💡 **Tip:** each test should check one thing and not depend on other tests.

---

## 8. Common mistakes
### Mistake 1: Tests that depend on order
Each test must stand alone.

---

## 10. Related concepts
- doctest
- Testing
- pytest

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
