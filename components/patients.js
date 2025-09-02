import { useEffect, useRef, useState } from "react";

export default function Patients(){
     const [count, setCount] = useState(0);
  const sliderRef = useRef(null);

  useEffect(() => {
    // Initialize slider positions
    const slides = document.querySelectorAll(".patientCard");
    slides.forEach((slide, index) => {
      slide.style.left = `${index * 100}%`;
    });

    // Auto slide every 2 seconds
    const interval = setInterval(() => {
      setCount(prevCount => {
        const newCount = (prevCount + 1) % slides.length;
        return newCount;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Update slider position when count changes
    const slides = document.querySelectorAll(".patientCard");
    slides.forEach((slide) => {
      slide.style.transform = `translateX(-${count * 99}%)`;
    });
  }, [count]);
    return(
        <>
         <div id="patient">
            <div class="head">
                <h1>Our Patient&apos;s Review</h1>
            </div>
            <div class="patients" ref={sliderRef}>
                <div class="patientCard">
                    <img src="images/p1.png" alt=""/>
                    <img src="images/p2.png" alt=""/>

                </div>
                <div class="patientCard">
                    <img src="images/p3.jpg" alt=""/>
                    <img src="images/p4.jpg" alt=""/>
                     

                      
                </div>
                <div class="patientCard">
                    <img src="images/p5.jpg" alt=""/>  
                    <img src="images/p6.jpg" alt=""/>                   
                   
                </div>
            </div>
        </div>
        </>
    )
}