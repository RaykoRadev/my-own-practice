import { Link } from "react-router-dom";

export default function Post({ name, breed, id }) {
    return (
        <div>
            <p>
                Name: <span>{name}</span>
            </p>
            <p>
                breed: <span>{breed}</span>
            </p>

            <button>
                <Link to={`/details/${id}`}>details</Link>
            </button>
        </div>
    );
}
