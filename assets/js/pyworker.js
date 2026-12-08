// Runs Python (Pyodide) off the main thread so a runaway loop can be stopped.
const PYODIDE = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";
let py, ready;
const BOOT = `
import sys, io, ast, traceback, builtins, asyncio, inspect

class _AwaitRun(ast.NodeTransformer):
    """asyncio.run(x) -> await x   (Pyodide already runs inside an event loop)"""
    def visit_Call(self, node):
        self.generic_visit(node)
        f = node.func
        if isinstance(f, ast.Attribute) and f.attr == "run" and isinstance(f.value, ast.Name) and f.value.id == "asyncio" and node.args:
            return ast.copy_location(ast.Await(value=node.args[0]), node)
        return node

async def run_user(code, stdin_text):
    ns = {"__name__": "__main__", "__builtins__": builtins}
    sys.stdin = io.StringIO(stdin_text)
    def _input(prompt=""):
        sys.stdout.write(str(prompt)); line = sys.stdin.readline()
        if not line: raise EOFError("EOF when reading a line (type your input in the Input box first)")
        line = line.rstrip("\\n"); sys.stdout.write(line + "\\n"); return line
    builtins.input = _input
    try:
        tree = ast.parse(code, "<your code>", "exec")
        if "asyncio.run" in code: tree = ast.fix_missing_locations(_AwaitRun().visit(tree))
        co = compile(tree, "<your code>", "exec", flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT)
        res = eval(co, ns)
        if inspect.isawaitable(res): await res
    except SystemExit:
        pass
    except BaseException as e:
        frames = traceback.extract_tb(e.__traceback__)[1:]
        msg = ""
        if frames: msg += "Traceback (most recent call last):\\n" + "".join(traceback.format_list(frames))
        msg += "".join(traceback.format_exception_only(type(e), e))
        sys.stderr.write(msg)
`;
async function boot() {
  importScripts(PYODIDE + "pyodide.js");
  py = await loadPyodide({ indexURL: PYODIDE });
  py.setStdout({ batched: s => postMessage({ type: "out", text: s + "\n" }) });
  py.setStderr({ batched: s => postMessage({ type: "err", text: s + "\n" }) });
  py.runPython(BOOT);
}
onmessage = async e => {
  const { id, code, stdin } = e.data;
  try {
    postMessage({ type: "status", id, text: "Loading Python…" });
    ready ||= boot(); await ready;
    postMessage({ type: "status", id, text: "Running…" });
    try { await py.loadPackagesFromImports(code); } catch { /* optional packages */ }
    py.globals.set("_code", code); py.globals.set("_stdin", stdin || "");
    await py.runPythonAsync("await run_user(_code, _stdin)");
  } catch (err) { postMessage({ type: "err", text: String(err.message || err) + "\n" }); }
  postMessage({ type: "done", id });
};
