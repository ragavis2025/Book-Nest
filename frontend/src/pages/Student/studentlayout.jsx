import { Outlet, Link } from "react-router-dom";

function StudentLayout() {
    return (
        <div>
            <h2>Student Panel</h2>

            <Link to="/student/dashboard">Dashboard</Link>
            <Link to="/student/viewbooks">View Books</Link>
            <Link to="/student/myrequests">My Requests</Link>
            <Link to="/student/feedback">Feedback</Link>

            <Outlet />
        </div>
    );
}

export default StudentLayout;