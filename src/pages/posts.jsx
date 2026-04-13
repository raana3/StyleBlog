import { Link } from "react-router-dom";
import useFetch from "../useFetch";
import { useFavorites } from "../FavoritesContext";
import styled from "styled-components";

const FavButton = styled.button`
  background: ${(props) => (props.added ? "#1b4332" : "#52b788")};
  border: none;
  padding: 10px 16px;
  border-radius: 10px;
  color: white;
  font-weight: 600;
  cursor: pointer;
  transition: 0.3s;

  &:hover {
    background: ${(props) => (props.added ? "#081c15" : "#40916c")};
  }
`;

function Posts() {
  const { data: posts, loading, error } = useFetch(
    "https://jsonplaceholder.typicode.com/posts"
  );

  const { addToFavorites, favorites } = useFavorites();

  if (loading) {
    return <h2 className="mt-10 text-center text-xl font-semibold">Loading...</h2>;
  }

  if (error) {
    return <h2 className="mt-10 text-center text-xl font-semibold">{error}</h2>;
  }

  return (
    <div className="mx-auto max-w-6xl p-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold text-green-900">All Posts</h1>

        <div className="flex items-center gap-3 rounded-xl bg-white p-3 shadow">
          <p className="font-medium text-green-900">
            Favorites: {favorites.length}
          </p>

          <Link
            to="/favorites"
            className="rounded-lg bg-green-800 px-4 py-2 text-white transition hover:bg-green-900"
          >
            Go to Favorites
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {posts.slice(0, 6).map((post) => {
          const isAdded = favorites.some((item) => item.id === post.id);

          return (
            <div
              key={post.id}
              className="rounded-2xl bg-white p-5 shadow transition hover:shadow-lg"
            >
              <h2 className="text-lg font-semibold text-green-900">
                {post.title}
              </h2>

              <p className="mt-2 leading-7 text-gray-600">
                {post.body.slice(0, 80)}...
              </p>

              <div className="mt-4 flex flex-wrap gap-3">
                <FavButton
                  added={isAdded}
                  onClick={() => addToFavorites(post)}
                >
                  {isAdded ? "Added" : "Add to Favorites"}
                </FavButton>

                <Link
                  to={`/posts/${post.id}`}
                  className="rounded-lg bg-green-100 px-4 py-2 font-medium text-green-900 transition hover:bg-green-200"
                >
                  View Details
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Posts;