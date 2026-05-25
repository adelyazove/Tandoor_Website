import React, { useState } from "react"
import Navbar from "../components/Navbar"
import EquipmentFilter from "../components/EquipmentFilter"
import EquipmentGrid from "../components/EquipmentGrid"
import EquipmentHeader from "../components/EquipmentHeader"
import FeedbackWidget from "../components/FeedbackWidget"
import FeedbackModal from "../components/FeedbackModal"
import "../styles/Equipment.css"

function Equipment() {
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);

  return (
    <>
      <Navbar onContactClick={() => setIsFeedbackOpen(true)} />

      <div className="equip-container">
        <EquipmentHeader />
        <EquipmentFilter />
        <EquipmentGrid />
      </div>

      <FeedbackWidget onClick={() => setIsFeedbackOpen(true)} />
      <FeedbackModal isOpen={isFeedbackOpen} onClose={() => setIsFeedbackOpen(false)} />
    </>
  )
}

export default Equipment