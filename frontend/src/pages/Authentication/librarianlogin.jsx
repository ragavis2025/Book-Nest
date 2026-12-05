import { useState } from "react";

function LibrarianLogin(){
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
                <input type="email" id="email" name="email" required placeholder="Enter your email" onChnage={handleChange}/><br/>
                <label htmlFor="password">Passsword: </label>
                <input type="password" id="password" name="password" required placeholder="Enter your password" onChnage={handleChange}/><br/>
                <button type="submit">Login</button>
            </form>

        </div>

    )
}

export default LibrarianLogin;