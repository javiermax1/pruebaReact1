// import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import Header from './layout/Header/Header'
import Main from './layout/Main'
import Footer from './layout/Footer'
import Container from 'react-bootstrap/Container'
import { FloatingWhatsApp } from 'react-floating-whatsapp'

function App() {
  return (
    <Container>
      {/* Esto es un comentario */}
      {/* <h1>Hello World</h1> */}
      <Header />
      <Main />
      <Footer />
      {/* FloatingWhatsApp */}
      <FloatingWhatsApp
        accountName="Safdar Jamal"
        phoneNumber="5731340000"
        avatar="/logo192.png"
      />
    </Container>
  )
}

export default App
