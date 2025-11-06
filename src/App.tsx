import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Login from "./pages/Login"

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/about" element={<div>About Page</div>} />
      </Routes>
    </Router>
  )
}

export default App