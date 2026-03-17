import { useState } from 'react'
import AddEmp from './components/AddEmp'
import EmpList from './components/EmpList'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <AddEmp></AddEmp>
      <EmpList></EmpList>
    </div>

  )
}

export default App
