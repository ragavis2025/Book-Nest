
import {useForm} from "react-hook-form";
import {feedbackSchema} from "../../components/FormSchema/feedbackSchema";
import {zodResolver} from "@hookform/resolvers/zod";

function Feedback() {
    const {register,handleSubmit,formState:{errors}}=useForm({
        resolver: zodResolver(feedbackSchema)
    })

    const onSubmit1 = (data)=>{
        console.log(data);
    }

    return (
        <div>
            <h2>Feedback</h2>

            <form onSubmit={handleSubmit(onSubmit1)}>
                <label>Book Name:</label>
                <input type="text" placeholder="Enter book name" {...register("bookName")}/>
                <p>{errors.bookName?.message}</p>
                <br />

                <label>Rating:</label>
                <input type="number" placeholder="Enter rating" {...register("rating")}/>
                <p>{errors.rating?.message}</p>
                <br />

                <label>Comments:</label>
                <textarea placeholder="Enter your feedback" {...register("comments")}></textarea>
                <p>{errors.comments?.message}</p>
                <br />

                <button type="submit">Submit Feedback</button>
            </form>
        </div>
    );
}

export default Feedback;
