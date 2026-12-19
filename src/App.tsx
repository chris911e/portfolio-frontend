import { BrowserRouter, Route, Routes } from 'react-router'
import './App.css'
import Layout from './components/Layout/Layout'
import Home from './pages/Home'
import Experience from './pages/Experience'
import Chat from './pages/Chat'
import NotFound from './pages/NotFound'
import { useTheme } from './context/ThemeContext'
import Projects from './pages/Projects'

export default function App() {
  const { theme } = useTheme()

  return (
    <div className={`${theme.colors.primary} ${theme.text.primary} min-h-screen font-[Roboto_Mono]`}>
        <BrowserRouter>
            <Routes>
                <Route path='/' element={<Layout />}>
                  <Route path='*' element={<NotFound />} />
                  
                  <Route index element={<Home />} />
                  <Route path='/experience' element={<Experience />} />
                  <Route path='/chat' element={<Chat />} />
                  <Route path='/projects' element={<Projects />} />
                </Route>
            </Routes>
        </BrowserRouter>
    </div>
  )
}
