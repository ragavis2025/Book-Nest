
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "./pages/Authentication/register";
import Login from "./pages/Authentication/login";
import LibrarianLogin from "./pages/Authentication/librarianlogin";
import LibrarianLayout from "./pages/Librarian/librarianlayout";
import LibrarianDashboard from "./pages/Librarian/librariandashboard";
import AddBook from "./pages/Librarian/addbook";
import EditBook from "./pages/Librarian/editbook";
import LibrarianViewBooks from "./pages/Librarian/viewbooks";
import StudentLayout from "./pages/Student/studentlayout";
import StudentDashboard from "./pages/Student/studentdashboard";
import StudentViewBooks from "./pages/Student/viewbooks";
import MyRequests from "./pages/Student/myrequest";
import Feedback from "./pages/Student/feedback";

function App() {

    return (
        <BrowserRouter>
            <Routes>

                <Route path="/" element={<Register />} />
                <Route path="/login" element={<Login />} />
                <Route path="/librarianlogin" element={<LibrarianLogin />} />

                <Route path="/librarian" element={<LibrarianLayout />}>
                    <Route path="dashboard" element={<LibrarianDashboard />} />
                    <Route path="addbook" element={<AddBook />} />
                    <Route path="editbook" element={<EditBook />} />
                    <Route path="viewbooks" element={<LibrarianViewBooks />} />
                </Route>

                <Route path="/student" element={<StudentLayout />}>
                    <Route path="dashboard" element={<StudentDashboard />} />
                    <Route path="viewbooks" element={<StudentViewBooks />} />
                    <Route path="myrequests" element={<MyRequests />} />
                    <Route path="feedback" element={<Feedback />} />
                </Route>

            </Routes>
        </BrowserRouter>
    );
}

export default App;
