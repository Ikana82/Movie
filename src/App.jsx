import FaqAccordion from "./components/FaqAccordion";
import Footer from "./components/Footer";
import Membership from "./components/Membership";
import Nav from "./components/Nav"
import Trends from "./components/Trends"

const App = ()=> {
  return (
    <div>
      <Nav />
      <Trends />
      <FaqAccordion/>
      <Membership/>
      <Footer/>
   
    </div>
  )
}

export default App;