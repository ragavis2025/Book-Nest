import {useNavigate , Link} from "react-router-dom";
import {useForm} from "react-hook-form";
import { studentRegisterSchema } from "../../components/FormSchema/studentRegisterSchema";
import {zodResolver} from "@hookform/resolvers/zod";
import API from "../../components/api";

function Register(){
    const navigate = useNavigate();
    const {register,handleSubmit,formState:{errors}}=useForm({
        resolver: zodResolver(studentRegisterSchema)
    })
const onSubmit1 = async (data) => {
    try {
        const response = await API.post("/api/users/register", data);

        console.log(response.data);

        alert("Registration successful!");

        navigate("/login");

    } catch (error) {
        console.log(error.response.data);
    }
   };

    return(
      <div className="min-h-screen bg-slate-100 flex justify-center items-center p-4">
        <form onSubmit={handleSubmit(onSubmit1)} className="bg-white w-full max-w-xl p-8 rounded-2xl shadow-lg">
            <h1 className="text-4xl font-bold text-teal-700 text-center mb-2">BookNest Register Page</h1>
            <h2 className="text-xl text-slate-600 text-center mb-4">Create Your Account</h2>
            <hr className="border-t-2 border-teal-600 mb-6" />

            <label htmlFor="name" className="block font-semibold text-slate-700 mb-2">Name: </label>
            <input type="text" id="name" placeholder="Enter your name" {...register("name")} className="w-full border p-2 rounded mb-1"/>
            <p className="text-red-500 text-sm">{errors.name?.message}</p>

            <label htmlFor="email" className="block font-semibold text-slate-700 mb-2">Email id: </label>
            <input type="email" id="email" placeholder="Enter your email" {...register("email")} className="w-full border p-2 rounded mb-1"/>
            <p className="text-red-500 text-sm">{errors.email?.message}</p>

            <label htmlFor="password" className="block font-semibold text-slate-700 mb-2">Password: </label>
            <input type="password" id="password" placeholder="Enter your password" {...register("password")} className="w-full border p-2 rounded mb-1"/>
            <p className="text-red-500 text-sm">{errors.password?.message}</p>

            <label htmlFor="phone" className="block font-semibold text-slate-700 mb-2">Phone number: </label>
            <input type="tel" id="phone" placeholder="Enter your phone number" {...register("phone")} className="w-full border p-2 rounded mb-1"/>
            <p className="text-red-500 text-sm">{errors.phone?.message}</p>

            <button type="submit" className="w-full bg-teal-700 text-white p-2 rounded mt-4 hover:bg-teal-800">Submit</button>

            <p className="text-center mt-4 text-sm">Already have an account?<Link to="/login" className="text-teal-700 font-semibold ml-1"> Login</Link></p>
            <p className="text-center mt-2 text-sm">Are you a Librarian?<Link to="/librarianlogin" className="text-teal-700 font-semibold ml-1">Librarian Login</Link></p>
        </form>
      </div>
    )
}

export default Register;