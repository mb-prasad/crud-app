import { Link, NavLink, Route, Routes } from 'react-router-dom'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Login from './pages/Login.jsx'
import Counter from './pages/Counter.jsx'

function App() {
  return (
    <>
      <nav>
        <NavLink to="/">Home</NavLink> | <NavLink to="/about">About</NavLink> |{' '}
        <NavLink to="/login">Login</NavLink> |{' '}
        <NavLink to="/counter">Counter</NavLink>
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/counter" element={<Counter />} />
        </Routes>
      </main>
    </>
  )
}

export default App
