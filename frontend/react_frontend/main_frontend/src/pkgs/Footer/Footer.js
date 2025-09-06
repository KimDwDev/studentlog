import "./assets/css/Footer.css"
import { FooterLeft, FooterRight } from "./components"

export const Footer = () => {
  return (
    <div className="footer">
      <div className="footer-body">

        {/* 왼쪽 부분 */}
        <FooterLeft />

        {/* 오른쪽 부분 */}
        <FooterRight />
        
      </div>
    </div>
  )
}