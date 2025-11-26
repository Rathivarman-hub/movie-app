import React from "react";
import "./App.css";
import Header from "./component/Header";
import Footer from "./component/Footer";
import AllRouter from "./routes/AllRouter";

function App() {
  return (
    <div>
      <div>
        <Header />
        <AllRouter />
        <Footer />
      </div>
    </div>
  );
}

export default App;
