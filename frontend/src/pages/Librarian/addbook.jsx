function AddBook(){
    return(
        <div>
            <h2>Add Book</h2>
            <form>
                <label>Book Name: </label>
                <input type ="text" placeholder="Enter book name"/>
                <br/>

                <label>Author:</label>
                <input type="text" placeholder="Enter author name" />
                <br />

                <label>Category:</label>
                <input type="text" placeholder="Enter category" />
                <br />

                <label>Quantity:</label>
                <input type="number" placeholder="Enter quantity" />
                <br />

                <button type="submit">Add Book</button>
            </form>
        </div>
    )
}

export default AddBook;