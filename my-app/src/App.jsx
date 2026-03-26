
import './App.css'

import Navbar from './Components/Navbar'
import Cards from './Components/Cards'
import Footer from './Components/footer'

function App() {


  return (
    <>
      <Navbar/>
      <Cards title="iPhone 15" desc="Best camera phone" price="1500$" />
      <Cards title="Samsung S24" desc="Amazing display" price="1200$" />
      <Cards title="Google Pixel" desc="Clean Android experience" price="900$" />
      <Footer/>
    </>
  )
}

export default App

