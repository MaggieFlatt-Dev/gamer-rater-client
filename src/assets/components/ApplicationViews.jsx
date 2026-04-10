import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Login } from "./Login";
import { Register } from "./Register";
import { Authorized } from "./Authorized";
import { Home } from "./Home";
import { AllGames } from "./AllGames";

export const ApplicationViews = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route element={<Authorized />}>
          <Route path="/" element={<Home />} />
          <Route path="/allGames" element={<AllGames /> } />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};
