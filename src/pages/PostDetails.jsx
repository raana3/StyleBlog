import { useParams, Link, useNavigate } from "react-router-dom";
import useFetch from "../useFetch";

function PostDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: post, loading, error } = useFetch(
    `https://jsonplaceholder.typicode.com/posts/${id}`
  );

  if (loading) {
    return <h2 className="mt-10 text-center text-xl font-semibold">Loading...</h2>;
  }

  if (error) {
    return <h2 className="mt-10 text-center text-xl font-semibold">{error}</h2>;
  }

  return (
    <div className="mx-auto max-w-3xl p-6">
      <div className="rounded-3xl bg-white p-8 shadow">
        <h1 className="mb-6 text-center text-3xl font-bold text-green-900">
          Post Details
        </h1>

        <h2 className="text-2xl font-semibold leading-9 text-green-900">
          {post.title}
        </h2>

        <p className="mt-4 leading-8 text-gray-700">{post.body}</p>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            onClick={() => navigate("/")}
            className="rounded-lg bg-green-700 px-4 py-2 font-semibold text-white transition hover:bg-green-800"
          >
            Back
          </button>

          <Link
            to="/favorites"
            className="rounded-lg bg-green-100 px-4 py-2 font-medium text-green-900 transition hover:bg-green-200"
          >
            Go to Favorites
          </Link>
        </div>
      </div>
    </div>
  );
}

export default PostDetails;