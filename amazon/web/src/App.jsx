import Header from "./Header"
import Redmia7 from "./assets/Redmia7.png"
import n7 from "./assets/n7.jpg"
import jiotag from "./assets/jiotag.jpg"
import kartos from "./assets/kartos.jpg"
import headphone from "./assets/Headphone.webp"
import oneplus from "./assets/oneplus.jpg"
import mistblue from "./assets/mistblue_.jpg"
import black from "./assets/black.jpg"
import Nav from "./Nav"
import Footer from "./Footer"
import Form from "./Form"

function App() {
  const data = [
    {
      sno: 1,
      name: "REDMI A7 Pro 5G (Black, 4GB RAM, 64GB Storage)",
      price: "₹16,999 M.R.P: ₹26,999 (37% off)",
      image: Redmia7
    },
    {
      sno: 2,
      name: "Nothing Phone (4b) 5G (White, 8GB RAM, 128GB Storage)",
      price: "₹31,830 M.R.P: ₹54,999 (42% off)",
      image: n7
    },
    {
      sno: 3,
      name: "JioTag (2nd Generation) (Grey)",
      price: "₹999 M.R.P: ₹2,999 (67% off)",
      image: jiotag
    },
    {
      sno: 4,
      name: "Kratos Selfie Stick with Tripod Stand, Extendable Selfie Stick for Mobile Phone with Bluetooth Remote, 3-in-1",
      price: "₹199 (₹19,900/100 g) M.R.P: ₹659 (70% off)",
      image: kartos
    },
    {
      sno: 5,
      name: "Head phone",
      price: "₹109 M.R.P: ₹599 (82% off)",
      image: headphone
    },
    {
      sno: 6,
      name: "OnePlus Nord CE6 Lite",
      price: "₹30,999 M.R.P: ₹33,999 (9% off)",
      image: oneplus
    },
    {
      sno: 7,
      name: "REDMI A7 Pro 5G (Mist Blue, 4GB RAM, 64GB Storage)",
      price: "₹16,999 M.R.P: ₹26,999 (37% off) Up to 5% back with Amazon Pay ICICI card",
      image: mistblue
    },
    {
      sno: 8,
      name: "REDMI A7 Pro 5G (Black, 4GB RAM, 128GB Storage)",
      price: "₹18,999 M.R.P: ₹27,999 (32% off)",
      image: black
    }
  ]

  return (
    <>
      <Nav/>
      <Header data={data} />
      <Form />
      <Footer/>
    </>
  )
}

export default App
