import { BrowserRouter, MemoryRouter, Route, Routes } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Layout from './components/Layout'
import Home from './pages/Home'
import Casino from './pages/Casino'
import Sports from './pages/Sports'
import Promotions from './pages/Promotions'
import Vip from './pages/Vip'
import ResponsibleGaming from './pages/ResponsibleGaming'
import NotFound from './pages/NotFound'

// No modo "artifact" (página do Claude) usamos MemoryRouter, pois a URL não pode ter caminhos.
const Router = import.meta.env.MODE === 'artifact' ? MemoryRouter : BrowserRouter

export default function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="cassino" element={<Casino />} />
            <Route path="esportes" element={<Sports />} />
            <Route path="ao-vivo" element={<Sports key="ao-vivo" liveOnly />} />
            <Route path="promocoes" element={<Promotions />} />
            <Route path="vip" element={<Vip />} />
            <Route path="jogo-responsavel" element={<ResponsibleGaming />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Router>
    </AppProvider>
  )
}
