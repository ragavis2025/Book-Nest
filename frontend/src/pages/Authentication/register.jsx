import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        phone: ""
    });

    function handleChange(e) {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    }

    function handleSubmit(e) {
        e.preventDefault();
        console.log(formData);
        navigate("/login");
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <label htmlFor="name">Name: </label>
                <input type="text" id="name" name="name" required placeholder="Enter your name" onChange={handleChange} />
                <br />
                <label htmlFor="email">Email: </label>
                <input type="email" id="email" name="email" required placeholder="Enter your email" onChange={handleChange} />
                <br />
                <label htmlFor="password">Password: </label>
                <input type="password" id="password" name="password" required placeholder="Enter your password" onChange={handleChange} />
                <br />
                <label htmlFor="phoneno">Phone Number: </label>
                <input type="tel" id="phoneno" name="phone" required placeholder="Enter your Mobile Number" onChange={handleChange} />
                <br />
                <button type="submit">Submit</button>
            </form>
        </div>
    );
}

export default Register;
