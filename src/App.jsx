import { useState } from 'react';

export default function App() {
  const [amount, setAmount] = useState(1);
  const [from, setFrom] = useState('USD');
  const [to, setTo] = useState('EUR');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const convert = async (event) => {
    event.preventDefault();
    setError('');

    try {
      const response = await fetch(`https://api.exchangerate.host/convert?from=${from}&to=${to}&amount=${amount}`);
      const data = await response.json();
      setResult(data.result);
    } catch (err) {
      setError('Conversion failed.');
      setResult(null);
    }
  };

  return (
    <main className="wrapper">
      <section className="card">
        <h1>Currency Converter</h1>
        <form onSubmit={convert} className="form">
          <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} />
          <select value={from} onChange={(e) => setFrom(e.target.value)}>
            <option>USD</option>
            <option>EUR</option>
            <option>GBP</option>
            <option>JPY</option>
          </select>
          <select value={to} onChange={(e) => setTo(e.target.value)}>
            <option>EUR</option>
            <option>USD</option>
            <option>GBP</option>
            <option>JPY</option>
          </select>
          <button type="submit">Convert</button>
        </form>
        {result !== null && <p className="result">Converted Amount: {result}</p>}
        {error && <p className="error">{error}</p>}
      </section>
    </main>
  );
}
