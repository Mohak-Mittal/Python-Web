---
title: "Async I/O"
type: python-concept
level: 8
topic: 37
tags: []
---

## 1. What is it?
**Async I/O is reading and writing data (network, files, pipes) without blocking the thread while waiting.**

```python
import asyncio

async def main():
    reader = asyncio.StreamReader()
    reader.feed_data(b"hello\nworld\n")   # pretend this arrived from a socket
    reader.feed_eof()
    print(await reader.readline())
    print(await reader.read())

asyncio.run(main())
```

```text
b'hello\n'
b'world\n'
```

---

## 2. Why does it exist?
One thread can serve thousands of sockets, because it only works on the ones that have data ready.

---

## 4. How does it work?
`asyncio` offers streams (`open_connection`, `start_server`), subprocess support and low-level transports. Third-party libraries such as `aiohttp` and `httpx` give async HTTP.
> 🎯 **Real world:** chat servers, web crawlers, API gateways.

---

## 8. Common mistakes
### Mistake 1: Using async for plain local files
The OS gives no true async file I/O; use `asyncio.to_thread` or `aiofiles`.

---

## 10. Related concepts
- Asynchronous Programming
- Event Loops
- Blocking Code in Threads

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
