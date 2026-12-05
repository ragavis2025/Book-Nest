
import {useForm} from "react-hook-form";
import {bookSchema} from "../../components/FormSchema/bookSchema";
import {zodResolver} from "@hookform/resolvers/zod";

function EditBook(){
    const {register,handleSubmit,formState:{errors}}=useForm({
        resolver: zodResolver(bookSchema)
    })

    const onSubmit1 = (data)=>{
        console.log(data);
    }

    return(
        <div>
            <h2>Update Book Details</h2>
            <form onSubmit={handleSubmit(onSubmit1)}>
                <label>Book Name:</label>
                <input type="text" placeholder="Enter book name" {...register("title")}/>
                <p>{errors.title?.message}</p>
                <br/>

                <label>Author:</label>
                <input type="text" placeholder="Enter author name" {...register("author")}/>
                <p>{errors.author?.message}</p>
                <br/>

                <label>Category:</label>
                <input type="text" placeholder="Enter category" {...register("category")}/>
                <p>{errors.category?.message}</p>
                <br/>

                <label>Quantity:</label>
                <input type="number" placeholder="Enter quantity" {...register("quantity")}/>
                <p>{errors.quantity?.message}</p>
                <br/>

                <button type="submit">Edit Book</button>
            </form>
        </div>
    )
}

export default EditBook;
