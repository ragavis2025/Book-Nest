import { useState } from "react";
function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [phone, setPhone] = useState("");

    function handleSubmit(e){
        e.preventDefault();
        console.log(name);
        console.log(email);
        console.log(password);
        console.log(phone);
    }

    return (
       <div> 
        <form onSubmit={handleSubmit}>
            <label htmlFor ="name">Name: </label>
            <input type="text" id="name" required placeholder="Enter your name" onChange={(e)=>setName(e.target.value)}/><br />
            <label htmlFor="email">Email: </label>
            <input type ="email" id="email" required placeholder="Enter your email" onChange={(e)=>setEmail(e.target.value)}/><br />
            <label htmlFor="password"> Password: </label>
            <input type = "password" id="password" required placeholder="Enter your password" onChange={(e)=>setPassword(e.target.value)}/><br />
            <label htmlFor="phoneno">Phone Number: </label>
            <input type="tel" required id="phoneno" placeholder="Enter your Mobile Number" onChange={(e)=>setPhone(e.target.value)}/><br />
            <button type="submit">Submit</button>
        </form>
       </div>
    )
}

export default Register;