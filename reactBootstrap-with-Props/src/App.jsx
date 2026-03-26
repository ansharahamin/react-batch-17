import DressCards from "./Components/DressCards"
import MyNavbar from "./Components/MyNavbar"

const dresses = [
  {
    title : 'partywear',
    description : 'Discover our latest collection of elegent dresses',
    price : '100$',
    img : 'https://i.pinimg.com/736x/49/de/78/49de7872d59ca0783012abbd41edd000.jpg'

  }, {
    title : 'wedding',
    description : 'discover our latest colection of elegent dresses',
    price : '199$',
    img : 'https://i.pinimg.com/736x/49/de/78/49de7872d59ca0783012abbd41edd000.jpg'
  }
]
function App() {

  return (
    <>

     <MyNavbar/>
     <DressCards dresses = {dresses} />
     <DressCards dresses = {dresses} />
    </>
  )
}

export default App
