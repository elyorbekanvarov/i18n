import React from "react";
// import { useTranslation } from "react-i18next";
import Navbar from "./components/Navbar";
import Section2 from "./components/Section2";
import Section3 from "./components/Section3";
import Footer from "./components/Footer";
function App() {
  // let { t, i18n } = useTranslation();
  // function changeLanguage(lang) {
  //   i18n.changeLanguage(lang);
  //   localStorage.setItem("lang", lang);
  // }
  return (
    <div>
      <Navbar></Navbar>
      <Section2></Section2>
      <Section3></Section3>
      <Footer></Footer>
    </div>
  );
}
export default App;