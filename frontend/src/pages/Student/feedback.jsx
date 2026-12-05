
function Feedback() {
    return (
        <div>
            <h2>Feedback</h2>

            <form>
                <label>Book Name:</label>
                <input type="text" placeholder="Enter book name" />
                <br />

                <label>Rating:</label>
                <input type="number" placeholder="Enter rating" />
                <br />

                <label>Comments:</label>
                <textarea placeholder="Enter your feedback"></textarea>
                <br />

                <button type="submit">Submit Feedback</button>
            </form>
        </div>
    );
}

export default Feedback;
