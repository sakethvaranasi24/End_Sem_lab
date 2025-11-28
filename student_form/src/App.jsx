import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import StudentRegistration from './Student_Registration.jsx';
function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <StudentRegistration />
    </div>
  )
}

export default App
