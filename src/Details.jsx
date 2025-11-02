import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function Details() {
    const { id } = useParams();
    console.log("id: ", id);

    const [post, setPost] = useState([]);

    useEffect(() => {
        async function fetchPost() {
            const res = await fetch(
                `http://localhost:3000/animals/details/${id}`
            );
            const data = await res.json();

            setPost(data);
        }

        fetchPost();
    }, []);

    return (
        <div>
            <p>
                Name: <span>{post.name}</span>
            </p>
            <p>
                breed: <span>{post.breed}</span>
            </p>
            <p>
                age: <span>{post.age}</span>
            </p>
            <p>
                description: <span>{post.description}</span>
            </p>
            <img src={post.imageUrl} alt="" />
        </div>
    );
}
