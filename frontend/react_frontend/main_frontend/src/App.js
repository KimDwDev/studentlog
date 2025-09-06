import { BrowserRouter as Routers, Routes, Route } from "react-router-dom"
import { Login, Main, Navbar, NoContent, Error, Footer, SignUpInit, SignUpTerm, SignUpFinal, Teacher, Profile } from "./pkgs";
import { createContext } from "react";
import { useChoiceNavbarStyleHook, useUserTypeValue, useLoadComputerNumberHook, useLogoutUser } from "./settings";
import { SignUpNavbar } from "./pkgs/SignUpNavbar/SignUpNavbar";

export const MainContext = createContext()

function App() {
  const { computerNumber, setComputerNumber } = useLoadComputerNumberHook()
  const { userType, setUserType } = useUserTypeValue()
  const { navbarStyle } = useChoiceNavbarStyleHook()
  useLogoutUser(computerNumber, setComputerNumber)

  return (
    <div className="App">
      <MainContext.Provider value = {{ computerNumber, setComputerNumber, userType, setUserType }}>
        <Routers>
          
          {
            navbarStyle === "main" ? <Navbar /> : navbarStyle === "signup" ? <SignUpNavbar /> : navbarStyle === "none" && <></>
          }

          <Routes>
            <Route path = "/" element = {<Main />} />
            <Route path = "/login/" element = {<Login />} />

            {/* 회원 가입 관련 */}
            <Route path = "/signup/" element = {<SignUpInit />} />
            <Route path = "/signup/term/student/final/*" element = {<SignUpFinal />} />
            <Route path = "/signup/term/teacher/final/*" element = {<SignUpFinal />  } />
            <Route path = "/signup/term/*" element = {<SignUpTerm />} />

            {/* 선생님 관련 */}
            <Route path = "/teacher/*" element = { <Teacher /> } />

            {/* 프로필 관련 */}
            <Route path="/profile/*" element = {  <Profile /> } />

            <Route path = "/nocontent/" element = {<NoContent />} />
            <Route path = "*" element = {<Error />} />
          </Routes>

          <Footer />

        </Routers>
      </MainContext.Provider>
    </div>
  );
}

export default App;
