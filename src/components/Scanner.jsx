import { useState } from 'react';
import { checkUrl } from '../utils/checkUrl.js';

export default function Scanner() {
  const [value, setValue] = useState('http://paypa1-login.secure-verify.xyz');
  const [result, setResult] = useState('Try the idea with this small demo. It is not a safety guarantee.');

  function onSubmit(e) {
    e.preventDefault();
    const found = checkUrl(value.trim());
    if (!found) return setResult('Enter a full web address, such as example.com.');
    const label = found.length > 2 ? 'Likely phishing' : found.length ? 'Suspicious' : 'No warning signs found by these rules';
    setResult(label + (found.length ? ': ' + found.join(', ') : '') + '.');
  }

  return (
    <>
      <form onSubmit={onSubmit}>
        <input aria-label="Web address" value={value} onChange={(e) => setValue(e.target.value)} />
        <button>Check link</button>
      </form>
      <p role="status">{result}</p>
    </>
  );
}
