import { useEffect, useState } from 'react'

export default function UseEffect() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    console.log('useEffect called')
  }, [count])

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>increase</button>
    </div>
  )
}
