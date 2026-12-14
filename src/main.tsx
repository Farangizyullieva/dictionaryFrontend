import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import "./style.css";
import Auth from "./singIn/signIn";
import Home from "./home";
import Header from "./Header/header";
import AllResults from "./homePage/HomeComponents/homePage";
import Dictionary from "./dictionary/Dictionary";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signin" element={<Auth />} />
        <Route path="/home"  element={<> <Header /> <AllResults /> </>}/>
        <Route path="/dictionary/:id"  element={<> <Header /> <Dictionary /> </>}/>
       
       
      </Routes>
    </BrowserRouter>
  </StrictMode>
);