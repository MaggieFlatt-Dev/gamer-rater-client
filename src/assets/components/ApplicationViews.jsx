import { BrowserRouter, Route, Routes} from "react-router-dom"
import { Login } from "./Login"
import { Register } from "./Register"
import { Authorized } from "./Authorized"

export const ApplicationViews = () => {
  return <BrowserRouter>
    <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route element={<Authorized />}>
      
        </Route>
  </Routes>
  </BrowserRouter>
}