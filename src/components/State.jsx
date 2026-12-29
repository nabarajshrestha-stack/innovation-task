import { useState } from 'react'
import './State.css'

export default function State() {
  const [count, setCount] = useState(0)
  const [step, setStep] = useState(1)
  const [name , setName] = useState('')
  const [email, setEmail] = useState('')
  const [age, setAge] = useState(18)
  const [visible, setVisible] = useState(true)

  return (
    <div className="detail-page state-page">
      <h2>Counter</h2>
      <p>Count: {count}</p>
      <input type="number" value={step} min="1" onChange={(e) => setStep(Math.max(1, Number(e.target.value) || 1))} />
      <br />
      <button onClick={() => setCount(count + step)}>Increase</button>
      <button onClick={() => setCount(count - step)}>Decrease</button>
      <button onClick={() => setCount(0)}>Reset</button>

      <h2>Name</h2>
      <input type="text" value={name} placeholder="Enter your name" onChange={(e) => setName(e.target.value)} />
      <h1>Name:{name}</h1>

      <h2>Email</h2>
      <input type="email" value={email} placeholder="Enter your email" onChange={(e) => setEmail(e.target.value)} />
      <p>Email: {email}</p>

      <h2>Age</h2>
      <p>Age: {age}</p>
      <button onClick={() => setAge(age + 1)}>Older</button>
      <button onClick={() => setAge(Math.max(0, age - 1))}>Younger</button>
      <button onClick={() => setAge(18)}>Reset Age</button>

      <h2>Visibility</h2>
      <button onClick={() => setVisible(!visible)}>{visible ? 'Hide' : 'Show'} Details</button>
      {visible && <p>Name: {name || 'Guest'} | Email: {email || 'Not added'} | Age: {age}</p>}
    </div>
  )
}
