import { useState } from "react";

function Login(){
    const [formData,setFormData]=useState({
        email:"",
        password:""
    })
    function handleChange(e){
        setFormData({
            ...formData,
            [e.target.name]:e.target.value
        })
    }
    function handleSubmit(e){
        e.preventDefault();
        console.log(formData);
    }
    return(
        <div>
            <form onSubmit={handleSubmit}>
                <label htmlFor="email">Email: </label>
                <input type="email" id="email" name="email" required placeholder="Enter your email" onChange={handleChange}/><br/>
                <label htmlFor="password">Passsword: </label>
                <input type="password" id="password" name="password" required placeholder="Enter your password" onChange={handleChange}/><br/>
                <button type="submit">Login</button>
            </form>

        </div>

    )
}

export default Login;