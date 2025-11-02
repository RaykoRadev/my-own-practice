import { useEffect, useState } from "react";
import "./App.css";
import Post from "./post";

function GetPost() {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        async function fetshPots() {
            const res = await fetch("http://localhost:3000/animals");
            const posts = await res.json();
            console.log(posts);
            setPosts(posts);
        }
        fetshPots();
    }, []);

    return (
        <div>
            {posts.map((el) => (
                <Post
                    key={el._id}
                    name={el.name}
                    breed={el.breed}
                    id={el._id}
                />
            ))}
        </div>
    );
}

export default GetPost;
