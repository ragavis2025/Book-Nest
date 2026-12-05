import { useState, useEffect } from "react";
import API from "../../components/api";

function StudentDashboard() {

    const [student, setStudent] = useState({});

    const getUserById = async () => {
        try {
            const response = await API.get("/api/users/getuserbyid", {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            });

            console.log(response.data);
            setStudent(response.data.data);

        } catch (error) {
            console.log(error.response?.data);
        }
    };

    useEffect(() => {
        getUserById();
    }, []);

    return (
        <div>
            <h2>Student Dashboard</h2>

            <h3>My Details</h3>

            <p>Name: {student.name}</p>
            <p>Email: {student.email}</p>
            <p>Phone: {student.phone}</p>
        </div>
    );
}

export default StudentDashboard;