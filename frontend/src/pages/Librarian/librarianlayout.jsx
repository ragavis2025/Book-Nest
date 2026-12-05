import { Link, Outlet } from "react-router-dom";

function LibrarianLayout(){
    return(
        <div>
            <h2>Librarian Page</h2>
            <Link to="/librarian/dashboard">Dashboard</Link>
            <Link to="/librarian/addbook">Add Book</Link>
            <Link to="/librarian/editbook">Edit Book</Link>
            <Link to="/librarian/viewbooks">View Books</Link>

            <Outlet/>
        </div>
    )
}

export default LibrarianLayout;