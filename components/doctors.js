'use client';

import { useState } from "react";

export default function Doctors() {
  const [showContent, setShowContent] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  const doctors = [
    {
      id: 1,
      name: "Dr. Alexa Zoan",
      specialty: "Surgeon",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80",
      description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Inventore temporibus labore perspiciatis ut ab beatae error. Perspiciatis ratione eos id minus reiciendis!"
    },
    {
      id: 2,
      name: "Dr. Michael Smith",
      specialty: "Cardiologist",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80",
      description: "Perspiciatis ratione eos id minus reiciendis! Lorem ipsum dolor sit amet, consectetur adipisicing elit."
    },
    {
      id: 3,
      name: "Dr. Sarah Johnson",
      specialty: "Pediatrician",
      image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80",
      description: "Inventore temporibus labore perspiciatis ut ab beatae error. Perspiciatis ratione eos id minus reiciendis!"
    }
  ];

  const handleCardClick = (doctor) => {
    setSelectedDoctor(doctor);
    setShowContent(true);
  };

  const handleClose = () => {
    setShowContent(false);
    setSelectedDoctor(null);
  };

  return (
    <>
      <div id="doctors">
        <div className="head">
          <h1>Our Doctor&apos;s</h1>
        </div>
        <div className="doctors">
          {doctors.map((doctor) => (
            <div className="card" key={doctor.id} onClick={() => handleCardClick(doctor)}>
              <img src={doctor.image} alt={doctor.name} />
              <p>{doctor.name}</p>
              <p>{doctor.specialty}</p>
            </div>
          ))}
        </div>
      </div>

      {showContent && selectedDoctor && (
        <div className="content" style={{ display: 'block' }}>
             <button id="close" onClick={handleClose}>Close</button>
          <div className="contentDetail">
            <img src={selectedDoctor.image} alt={selectedDoctor.name} />
            <div>
              <h1>{selectedDoctor.name}</h1>
              <p>{selectedDoctor.description}</p>
            </div>
          </div>
         
        </div>
      )}
        </>
    )
}