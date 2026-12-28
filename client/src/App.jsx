import { useState } from 'react'
import './App.css';
import CommentSection from './components/commentSection/commentSection.jsx';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <p>React Comment section</p>
     <CommentSection />
    </>
  )
}

export default App
