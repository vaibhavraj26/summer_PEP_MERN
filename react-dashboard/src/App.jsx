import './App.css';
import { Route, Routes } from 'react-router-dom'
import Login from './pages/login/Login';
import Dashboard from './pages/dashboard/Dashboard';
import Signup from './pages/signup/Signup';
import About from './pages/about/About';
import Navbar from './components/navbar/Navbar';
import Footer from './components/footer/Footer';

function App() {

  return (
    <div className="app-shell">
      <Navbar />
      <main className="app-main">
        <Routes>
          <Route path='/' element={ <Dashboard />} />
          <Route path='/about' element={<About />} />
          <Route path='/login' element={<Login />} />
          <Route path='/signup' element={ <Signup />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
