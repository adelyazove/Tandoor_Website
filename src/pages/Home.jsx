import React, { useState } from "react"
import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import Why from "../components/Why"
import Footer from "../components/Footer"
import FeedbackWidget from "../components/FeedbackWidget"
import FeedbackModal from "../components/FeedbackModal"

function Home() {
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);

  return (
    <>
      <Navbar onContactClick={() => setIsFeedbackOpen(true)} />
      <Hero />
      <Why />
      <Footer onContactClick={() => setIsFeedbackOpen(true)} />

      <FeedbackWidget onClick={() => setIsFeedbackOpen(true)} />
      <FeedbackModal isOpen={isFeedbackOpen} onClose={() => setIsFeedbackOpen(false)} />
    </>
  )
}

export default Home