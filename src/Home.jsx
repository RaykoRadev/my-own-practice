import { Link, Outlet } from "react-router-dom";

export default function Home() {
    return (
        <div>
            <p>Works</p>
            <p>
                <Link to="posts">get posts</Link>
                <Outlet />
            </p>
        </div>
    );
}
