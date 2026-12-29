import { useEffect, useState } from 'react'

function TimerBox() {
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    console.log('Timer started')

    const timer = setInterval(() => {
      setSeconds((previous) => previous + 1)
    }, 1000)

    return () => {
      console.log('Timer stopped')
      clearInterval(timer)
    }
  }, [])

  return (
    <div>
      <p>Timer: {seconds} seconds</p>
      <button onClick={() => setSeconds(0)}>Reset Timer</button>
    </div>
  )
}

export default function UseEffect() {
  const [count, setCount] = useState(0)
  const [name, setName] = useState('')
  const [showTimer, setShowTimer] = useState(false)

  useEffect(() => {
    console.log('useEffect called, count = ' + count)
  }, [count])

  useEffect(() => {
    console.log('useEffect called once when the page opened')
    document.title = 'useEffect Demo'

    return () => {
      console.log('Page closed, cleanup ran')
      document.title = 'EduAdmin | Student Management System'
    }
  }, [])

  useEffect(() => {
    console.log('useEffect called, name = ' + name)
  }, [name])

  return (
    <div className="detail-page state-page">
      <h1>useEffect Demo</h1>
      <p>
        useEffect runs some code after the page renders. The dependency array
        decides when it runs again. Open the browser console to see each
        message.
      </p>

      <h2>1. Run when count changes</h2>
      <p>Count: {count}</p>
      <p>Effect ran for count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={() => setCount(count - 1)}>Decrease</button>
      <button onClick={() => setCount(0)}>Reset</button>

      <h2>2. Run when name changes</h2>
      <input
        type="text"
        value={name}
        placeholder="Enter your name"
        onChange={(event) => setName(event.target.value)}
      />
      <p>Effect ran for name: {name || 'empty'}</p>

      <h2>3. Run only once when the page opens</h2>
      <p>
        This effect changes the browser tab title to{' '}
        <strong>useEffect Demo</strong> and cleans up when you leave the page.
      </p>

      <h2>4. Timer with cleanup</h2>
      <button onClick={() => setShowTimer(!showTimer)}>
        {showTimer ? 'Hide Timer' : 'Show Timer'}
      </button>
      {showTimer && <TimerBox />}
    </div>
  )
}
