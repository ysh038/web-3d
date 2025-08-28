import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { App as Box } from './routes/Box'

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Box />} />
        </Routes>
      </Router>
    </>
  )
}

export default App
