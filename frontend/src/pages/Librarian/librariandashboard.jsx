import { useEffect } from "react";
import { useState } from "react";
import API from "../../components/api";

function LibrarianDashboard() {
    const[students,setStudents]=useState([]);
    useEffect(()=>{
        const getUsers = async () => {
        try {
            const response = await API.get("/api/users/getUsers", {
                headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            });
            console.log(response.data);
            setStudents(response.data.data);
        } catch (error) {
            console.log(error);
        }
    };
    getUsers();
    },[])
    return (
        <div>
            <h2>Librarian Dashboard</h2>
            <p>Student Details and Book Requests</p>
            <table className="border-collapse border border-black w-full">
                <thead>
                    <tr>
                        <th className="border border-black p-2">Name</th>
                        <th className="border border-black p-2">Email</th>
                        <th className="border border-black p-2">Phone</th>
                    </tr>
                </thead>

                <tbody>
                    {students.map((student) => (
                        <tr key={student._id}>
                            <td className="border border-black p-2">{student.name}</td>
                            <td className="border border-black p-2">{student.email}</td>
                            <td className="border border-black p-2">{student.phone}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default LibrarianDashboard;