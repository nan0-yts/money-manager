import { useState, type FormEvent } from 'react'
import './App.css'

function App() {
  const [inputValue, setInputValue] = useState('')
  const [displayValue, setDisplayValue] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setDisplayValue(inputValue)
  }

  return (
    <main className="app">
      <section className="card">
        <h1>家計簿</h1>
        <p>金額を入力してください</p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="amount">金額</label>

          <input
            id="amount"
            type="number"
            min="0"
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
            placeholder="例：1000"
          />

          <button type="submit" disabled={inputValue === ''}>
            表示する
          </button>
        </form>

        {displayValue !== '' && (
          <p className="result">
            入力した金額：
            <strong>
              {Number(displayValue).toLocaleString('ja-JP')}円
            </strong>
          </p>
        )}
      </section>
    </main>
  )
}

export default App