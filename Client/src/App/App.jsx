import { useState } from 'react'
import { Button } from '@/Components/ui/button'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1 className="text-3xl font-bold underline">
        <Button onClick={() => {
          setCount((prev) => prev + 1)
        }}>{count}</Button>
      </h1>
    </>
  )
}

export default App
