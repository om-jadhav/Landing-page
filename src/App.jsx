import { Navbar } from "./components/navbar"
import { Hero } from "./components/hero"
import { Features } from "./components/features"
import { Footer } from "./components/footer"

function App() {
  const navLinks = [
  { name: "Home", url: "#home" },
  { name: "Features", url: "#features" },
  { name: "Contact", url: "#contact" }
];
  return (
    <>
      <Navbar logo="ExpenseTracker"
        links={navLinks}/>
      <Hero
  title="Track Your Expenses Smarter"
  description="Manage spending, monitor budgets, and gain insights into your financial habits."/>
      <Features/>
      <Footer/>
    </>
  )
}

export default App