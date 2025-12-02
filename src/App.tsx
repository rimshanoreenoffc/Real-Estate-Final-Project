import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom"
import { useEffect } from "react"
import UrbanEstateHub from "./pages/UrbanEstateHub"
import NewProjectsPage from "./pages/new-projects"
import LoginPage from "./pages/login"
import RegisterPage from "./pages/register"
import AreaGuidesPage from "./pages/area-guides"
import ConstructionCostCalculatorPage from "./pages/construction-cost-Calculator"
import TrendsPage from "./pages/trends"
import { AreaConverter } from "./pages/area-converter"
import  PropertyIndex  from "./pages/property-index"
import LahorePage from "./pages/lahore"


// ---------- ScrollToTop Component ----------
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

// ---------- App Component ----------
const App = () => {
  return (
    <Router>
      {/* Scroll to top on route change */}
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<UrbanEstateHub />} />
        <Route path="/new-projects" element={<NewProjectsPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/area-guides" element={<AreaGuidesPage />} />
        <Route path="/construction-cost-Calculator" element={<ConstructionCostCalculatorPage />} /> 
        <Route path="/trends" element={<TrendsPage />} />
        <Route path="/area-converter" element={<AreaConverter />} />
        <Route path="/property-index" element={<PropertyIndex />} />
        <Route path="/lahore" element={<LahorePage />} />
      </Routes>
    </Router>
  )
}

export default App
