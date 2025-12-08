import { useState } from 'react'

export default function Button({ onClick }) {
  const [count, setCount] = useState(0)

  return (
    <button
      onClick={(e) => {
        setCount((count) => count+ 1)
        if (onClick) onClick(e)
      }}
    >
      onclick {count}
    </button>
  )
}
