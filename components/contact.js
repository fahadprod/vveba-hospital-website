import { useRef } from "react";

export default function Contact(){
     const emailRef = useRef(null);
  const passRef = useRef(null);

  const handleConnect = () => {
    const email = emailRef.current?.value;
    const pass = passRef.current?.value;

    if (!email && !pass) {
      alert("Please Enter Detail");
    } else {
      alert("You Logged In");
      if (emailRef.current) emailRef.current.value = "";
      if (passRef.current) passRef.current.value = "";
    }
  };
    return(
         <div id="contact">
            <div class="head">
                <h1>Contact <span>Us</span></h1>
            </div>
            <div class="contact">
                <h1>Connect With Us</h1>
                <input type="text" placeholder="Enter Email" id="email" ref={emailRef}/>
                <input type="password" placeholder="Enter Password" id="pass" ref={passRef}/>
                <button id="connectBtn" onClick={handleConnect}>Connect</button>

            </div>
        </div>
    )
}