import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

import './App.css'
import { Navbar } from './components/Navbar'
import { BoxProvider } from './context/BoxContext'
import { AddBoxView } from './views/AddBoxView'
import { BoxListView } from './views/BoxListView'

const App = () => (
  <BoxProvider>
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />
        <main className="app-content">
          <Routes>
            <Route path="/" element={<Navigate to="/add" replace />} />
            <Route path="/add" element={<AddBoxView />} />
            <Route path="/boxes" element={<BoxListView />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  </BoxProvider>
)

export default App
