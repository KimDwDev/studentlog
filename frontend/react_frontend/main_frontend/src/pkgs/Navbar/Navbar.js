import "./assets/css/Navbar.css"
import { NavbarLeft, NavbarRight } from "./components"

export const Navbar = () => {
  return (
    <div className="header">

      <NavbarLeft />

      <NavbarRight />
    </div>
  )
}