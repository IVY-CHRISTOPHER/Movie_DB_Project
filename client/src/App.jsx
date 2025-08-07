import './css/App.css'
import { Routes, Route } from 'react-router-dom'

import NavBar from './components/NavBar'
import Favorites from './pages/Favorites'
import Home from './pages/Home'
import { MovieProvider } from './context/MovieContext'

function App() {

  return (
    <MovieProvider>
      <div>
        <NavBar />
        <main className='main-content'>
          <Routes>
            <Route path='/' element={<Home />}/>
            <Route path='/favorites' element={<Favorites />}/>
          </Routes>
        </main>
      </div>
    </MovieProvider>
    )
}

export default App
