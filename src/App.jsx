import Header from "./Components/Header"
import FeedbackList from "./Components/FeedbackList"
import { useState, useEffect } from "react"
import FeedbackForm from "./Components/FeedbackForm"
import { Routes, Route } from "react-router-dom";
import Blog from "./pages/Blog";
import About from "./pages/About";


const App = () => {

  const [feedback, setFeedback] = useState([
    {
      id: 1,
      text: "This is the sample text 1"
    },
    {
      id: 2,
      text: "This is the sample text 2"
    },
    {
      id: 3,
      text: "This is the sample text 3"
    }
  ]);

  return (
    <div>
      <Header bgColor="#2d2d2d" textColor="white" />
      <Routes>
        <Route path="/" element={
          <>
            <FeedbackForm />
            <FeedbackList />
          </>
        } />

        <Route path="/Blog" element={
          <Blog />
        }></Route>

        <Route path="/About" element={
          <About />
        }></Route>
      </Routes>

    </div>
  )
}

export default App