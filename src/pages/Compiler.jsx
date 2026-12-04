import { useState } from 'react'
import { Code2, RotateCcw, ShieldCheck } from 'lucide-react'
import { clearSnippet } from 'code-playpad'
import { CodePlayPad } from 'code-playpad/react'

const languages = [
  {
    id: 'javascript',
    name: 'JavaScript',
    file: 'main.js',
    starter: 'const values = [9, 3, 7, 1];\nconsole.log("Sorted output:", values.slice().sort((a, b) => a - b));',
    note: 'Runs in a browser worker. Modern JavaScript syntax is supported.',
  },
  {
    id: 'python',
    name: 'Python',
    file: 'main.py',
    starter: 'values = [9, 3, 7, 1]\nprint("Sorted output:", sorted(values))',
    note: 'Runs locally with Pyodide; the Python runtime downloads on first use.',
  },
  {
    id: 'java',
    name: 'Java',
    file: 'Main.java',
    starter: 'import java.util.Arrays;\n\nvoid main() {\n    int[] values = {9, 3, 7, 1};\n    Arrays.sort(values);\n    IO.println("Sorted output: " + Arrays.toString(values));\n}',
    note: 'Runs in the browser using a Java subset; some JVM features and libraries are not available.',
  },
  {
    id: 'c',
    name: 'C',
    file: 'main.c',
    starter: '#include <stdio.h>\n\nint main(void) {\n    int values[] = {9, 3, 7, 1};\n    size_t count = sizeof(values) / sizeof(values[0]);\n    for (size_t i = 0; i < count; i++) {\n        for (size_t j = 0; j + 1 < count - i; j++) {\n            if (values[j] > values[j + 1]) {\n                int temp = values[j];\n                values[j] = values[j + 1];\n                values[j + 1] = temp;\n            }\n        }\n    }\n    for (size_t i = 0; i < count; i++) printf("%d ", values[i]);\n    printf("\\n");\n    return 0;\n}',
    note: 'Experimental C17 mode. Clang downloads on first use; threads and exception-like extensions are unavailable.',
  },
  {
    id: 'cpp',
    name: 'C++',
    file: 'main.cpp',
    starter: '#include <algorithm>\n#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> values{9, 3, 7, 1};\n    std::sort(values.begin(), values.end());\n    for (int value : values) std::cout << value << " ";\n    std::cout << "\\n";\n}',
    note: 'Experimental C++20 mode. Clang downloads on first use; threads and exception handling are unavailable.',
  },
  {
    id: 'csharp',
    name: 'C#',
    file: 'Program.cs',
    starter: 'int[] values = { 9, 3, 7, 1 };\nArray.Sort(values);\nConsole.WriteLine($"Sorted output: {string.Join(", ", values)}");',
    note: 'Experimental C# mode using Roslyn and .NET WebAssembly; some platform APIs are unavailable.',
  },
]

export default function Compiler() {
  const [language, setLanguage] = useState('javascript')
  const [status, setStatus] = useState('ready')
  const [runTime, setRunTime] = useState(null)
  const [runtimeError, setRuntimeError] = useState('')
  const [revision, setRevision] = useState(0)
  const selected = languages.find((item) => item.id === language) ?? languages[0]
  const persistKey = `sortify-compiler-${language}`

  const reset = async () => {
    try {
      await clearSnippet(persistKey)
      setRevision((value) => value + 1)
      setStatus('ready')
      setRunTime(null)
      setRuntimeError('')
    } catch (error) {
      setRuntimeError(`Could not reset the local example: ${error.message}`)
      setStatus('error')
    }
  }

  const handleLanguageChange = (event) => {
    setLanguage(event.target.value)
    setStatus('ready')
    setRunTime(null)
    setRuntimeError('')
  }

  const handleOutput = (result) => {
    setStatus(result.failed ? 'error' : 'success')
    setRunTime(result.durationMs)
    setRuntimeError(result.failed ? result.problem?.message || result.stderr || 'The program reported an error.' : '')
  }

  const handleError = (error) => {
    const location = error.file ? ` (${error.file}${error.line ? `:${error.line}` : ''})` : ''
    setRuntimeError(`${error.message}${location}${error.hint ? `\n${error.hint}` : ''}`)
    setStatus('error')
  }

  return <div className="page compiler-page">
    <div className="page-heading">
      <div><p className="eyebrow">LOCAL BROWSER PLAYGROUND</p><h1>Write. Run. Learn.</h1><p>Practice DSA in six languages, with your code executing in your browser.</p></div>
      <span className="sandbox-badge"><ShieldCheck size={15} /> RUNS IN YOUR BROWSER</span>
    </div>
    <section className="compiler-workspace card">
      <div className="compiler-toolbar">
        <label className="compiler-language-label" htmlFor="compiler-language"><Code2 size={15} /> Language</label>
        <select id="compiler-language" value={language} onChange={handleLanguageChange}>
          {languages.map((item) => <option value={item.id} key={item.id}>{item.name}</option>)}
        </select>
        <span className={`compiler-run-state ${status}`} role="status">{status === 'running' ? 'RUNNING' : status === 'success' ? 'LAST RUN OK' : status === 'error' ? 'RUN ERROR' : 'READY'}</span>
        <button className="text-link" onClick={reset}><RotateCcw size={13} /> Reset example</button>
      </div>
      <div className="compiler-language-summary"><strong>{selected.file}</strong><span>{selected.note}</span></div>
      <CodePlayPad
        key={`${language}-${revision}`}
        language={language}
        code={selected.starter}
        height="auto"
        minHeight={440}
        maxHeight={760}
        theme="auto"
        themeControls={false}
        persist={persistKey}
        onReady={() => setStatus('ready')}
        onRun={() => { setStatus('running'); setRuntimeError('') }}
        onOutput={handleOutput}
        onError={handleError}
      />
      <div className="compiler-run-details" aria-live="polite">
        {runTime !== null && <span>Last run: {runTime.toFixed(1)} ms <small>(runtime-reported wall time; includes compilation where applicable)</small></span>}
        {runtimeError && <p className="compiler-error">{runtimeError}</p>}
      </div>
      <div className="sandbox-note"><ShieldCheck size={14} /><p>SORTIFY does not submit your source to a compiler API. Code executes in local browser runtimes; runtime files may download once and be cached. Java is a subset, while C, C++, and C# are experimental browser toolchains.</p></div>
    </section>
  </div>
}
