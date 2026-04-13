import { Link } from "react-router-dom";
import { useFavorites } from "../FavoritesContext";
import styles from "./Favorites.module.css";

function Favorites() {
  const { favorites, removeFromFavorites } = useFavorites();

  return (
    <div className={styles.pageContainer}>
      <h1 className={styles.title}>Favorite Posts</h1>

      <Link to="/" className={styles.backLink}>
        ← Back to Posts
      </Link>

      {favorites.length === 0 ? (
        <p className={styles.statusText}>No favorite posts yet.</p>
      ) : (
        <div className={styles.postsGrid}>
          {favorites.map((post) => (
            <div key={post.id} className={styles.postCard}>
              <h2>{post.title}</h2>
              <p>{post.body.slice(0, 80)}...</p>

              <div className={styles.btnGroup}>
                <Link
                  to={`/posts/${post.id}`}
                  className={styles.detailsLink}
                >
                  View Details
                </Link>

                <button
                  onClick={() => removeFromFavorites(post.id)}
                  className={styles.removeBtn}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;