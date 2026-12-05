import { useNavigate, Link } from "react-router-dom";
import {useForm} from "react-hook-form";
import {loginSchema} from "../../components/FormSchema/loginSchema";
import {zodResolver} from "@hookform/resolvers/zod";
import API from "../../components/api";
import { jwtDecode } from "jwt-decode";

function Login(){
    const navigate = useNavigate();
    const {register,handleSubmit,formState:{errors}}=useForm({
        resolver: zodResolver(loginSchema)
    })

    const onSubmit1 = async (data) => {
    try {
        const response = await API.post("/api/users/login", data);
        console.log(response.data);
        
        localStorage.setItem("token", response.data.token);

        const decode = jwtDecode(response.data.token);
        console.log(decode);

        if (decode.role === "librarian") {
            alert("Login successful");
            navigate("/librarian/dashboard", { state: response.data.user });
        } else {
            alert("Login successful");
            navigate("/student/dashboard", { state: response.data.user });
        }

    } catch (error) {
        console.log(error.response?.data);
    }
};

    return(
        <div className="min-h-screen bg-slate-100 flex justify-center items-center p-4">
            <form onSubmit={handleSubmit(onSubmit1)} className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg">
                <h1 className="text-3xl font-bold text-teal-700 text-center mb-2">BookNest Login</h1>
                <h2 className="text-xl text-slate-600 text-center mb-4">Login</h2>
                <hr className="border-t-2 border-teal-600 mb-6"/>

                <label htmlFor="email" className="block font-semibold text-slate-700 mb-2">Email:</label>
                <input type="email" id="email" placeholder="Enter your email" {...register("email")} className="w-full border p-2 rounded mb-1"/>
                <p className="text-red-500 text-sm">{errors.email?.message}</p>

                <label htmlFor="password" className="block font-semibold text-slate-700 mb-2">Password:</label>
                <input type="password" id="password" placeholder="Enter your password" {...register("password")} className="w-full border p-2 rounded mb-1"/>
                <p className="text-red-500 text-sm">{errors.password?.message}</p>

                <button type="submit" className="w-full bg-teal-700 text-white p-2 rounded mt-4 hover:bg-teal-800">Login</button>

                <p className="text-center mt-4 text-sm">Don't have an account?<Link to="/" className="text-teal-700 font-semibold ml-1">Register</Link></p>
            </form>
        </div>
    )
}

export default Login;
