
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Mysteries from './pages/Mysteries'
import Gallery from './pages/Gallery'
import About from './pages/About'
import Contact from './pages/Contact'
import MysteryDetail from "./pages/MysteryDetail";
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import cookies from './pages/Cookies'
import FAQ from './pages/Faq'
const App = () => {
  return (
    <>
    <Routes>
      <Route path='/' Component={Home}/>
      <Route path='/Mysteries' Component={Mysteries}/>
      <Route path='/Gallery' Component={Gallery}/>
      <Route path='/About' Component={About}/>
      <Route path='/Contact' Component={Contact}/>
      <Route path="/mystery/:category/:index" Component={MysteryDetail} />
      <Route path='/Privacy' Component={Privacy}/>
      <Route path='/Terms' Component={Terms}/>
      <Route path='/cookies' Component={cookies}/>
      <Route path='/FAQ' Component={FAQ}/>

    </Routes>
    </>
  )
}

export default App
