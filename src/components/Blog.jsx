import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from 'react-router-dom';

const API_BASE = "https://theglobalassist.com/globalblog/wp-json/wp/v2/posts";

export default function Blog() {
  const [currentPage, setCurrentPage] = useState(1);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [totalPages, setTotalPages] = useState(1);
  const perPage = 5;

  useEffect(() => {
    let cancelled = false;
    async function fetchPosts() {
      setLoading(true);
      setError(null);
      try {
        const url = `${API_BASE}?per_page=${perPage}&page=${currentPage}&_embed=1`;
        const res = await fetch(url);
        if (!res.ok) {
          throw new Error(`Server returned ${res.status}`);
        }
        const data = await res.json();
        if (cancelled) return;
        setPosts(data);
        const totalPagesHeader = res.headers.get("X-WP-TotalPages") || res.headers.get("x-wp-totalpages");
        setTotalPages(totalPagesHeader ? parseInt(totalPagesHeader, 10) : 1);
      } catch (err) {
        if (!cancelled) setError(err.message || "Failed to load posts");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    fetchPosts();
    return () => { cancelled = true; };
  }, [currentPage]);

  function goToPage(page) {
    const p = Math.max(1, Math.min(page, totalPages));
    setCurrentPage(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function getFeaturedImage(post) {
    try {
      return post._embedded?.['wp:featuredmedia']?.[0]?.source_url || null;
    } catch (e) {
      return null;
    }
  }

  return (
    <section className="py-16 px-4 md:px-20 bg-white text-gray-900 min-h-screen">
      <Helmet>
        <title>Blog | Virtual Assistant Tips & Business Insights | Global Assist Inc</title>
        <meta name="description" content="Read the latest blogs from Global Assist Inc on virtual assistant tips, business growth strategies, SEO, social media, and more." />
      </Helmet>
      <h2 className="text-4xl font-bold text-center mb-12">Our Blogs</h2>

      {loading && (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-700"></div>
        </div>
      )}

      {error && (
        <div className="text-center py-12">
          <p className="text-red-500 text-lg">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 px-6 py-2 bg-purple-700 text-white rounded-lg hover:bg-purple-800 transition"
          >
            Retry
          </button>
        </div>
      )}

      {!loading && !error && posts.length === 0 && (
        <p className="text-center text-gray-500 py-12 text-lg">No posts found.</p>
      )}

      {!loading && !error && posts.length > 0 && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {posts.map((post) => {
              const featuredImage = getFeaturedImage(post);

              return (
                <Link
                  to={`/blog/${post.slug}`}
                  key={post.id}
                  className="group block border rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300"
                >
                  {featuredImage ? (
                    <div className="w-full h-64 overflow-hidden bg-gray-100">
                      <img
                        src={featuredImage}
                        alt={post.title.rendered || 'Blog post image'}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                          e.target.style.display = 'none';
                          e.target.parentElement.innerHTML = '<div class="w-full h-full bg-gradient-to-br from-purple-100 to-purple-200 flex items-center justify-center"><span class="text-purple-700 text-6xl">📝</span></div>';
                        }}
                      />
                    </div>
                  ) : (
                    <div className="w-full h-64 bg-gradient-to-br from-purple-100 to-purple-200 flex items-center justify-center">
                      <span className="text-purple-700 text-6xl">📝</span>
                    </div>
                  )}
                  <div className="p-6">
                    <h3
                      className="text-2xl font-semibold group-hover:text-purple-700 transition-colors mb-3"
                      dangerouslySetInnerHTML={{ __html: post.title.rendered }}
                    />
                    <div
                      className="text-sm text-gray-600 line-clamp-3"
                      dangerouslySetInnerHTML={{ __html: post.excerpt.rendered }}
                    />
                    <p className="text-sm text-purple-700 mt-4 font-medium">
                      Click to read the full blog →
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <nav aria-label="Pagination" className="flex justify-center items-center gap-2 mt-8 flex-wrap">
              <button
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage <= 1}
                className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                ← Prev
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .slice(
                  Math.max(0, currentPage - 3),
                  Math.min(totalPages, currentPage + 2)
                )
                .map((p) => (
                  <button
                    key={p}
                    onClick={() => goToPage(p)}
                    aria-current={p === currentPage ? "page" : undefined}
                    className={`px-4 py-2 rounded-lg border transition ${p === currentPage
                      ? "bg-purple-700 text-white border-purple-700 font-bold"
                      : "border-gray-300 hover:bg-gray-50"
                      }`}
                  >
                    {p}
                  </button>
                ))}

              <button
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage >= totalPages}
                className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                Next →
              </button>
            </nav>
          )}
        </>
      )}
    </section>
  );
}