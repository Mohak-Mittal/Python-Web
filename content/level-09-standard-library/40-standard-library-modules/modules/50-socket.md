---
title: "socket"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`socket` is the low-level network interface for TCP and UDP connections.**

```python
import socket

# Server (one process)
srv = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
srv.bind(("127.0.0.1", 5000)); srv.listen()
conn, addr = srv.accept()
print(conn.recv(1024)); conn.sendall(b"pong")

# Client (another process)
c = socket.create_connection(("127.0.0.1", 5000))
c.sendall(b"ping"); print(c.recv(1024))
```

---

## 2. Why does it exist?
Every network library (HTTP, email, databases) sits on sockets. Data moves as bytes, so encode and decode text.

---

## 4. How does it work?
TCP (`SOCK_STREAM`) is reliable and ordered; UDP (`SOCK_DGRAM`) is fast but may lose packets. `recv` may return fewer bytes than sent, so loop until a message is complete. Use `with` or `close()`.
> ⚠️ **Watch out:** TCP is a byte stream, not messages: you must frame them yourself.

---

## 8. Common mistakes
### Mistake 1: Assuming one `send` equals one `recv`
Add length prefixes or delimiters.

---

## 10. Related concepts
- ssl
- Networking and Communication
- asyncio

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
