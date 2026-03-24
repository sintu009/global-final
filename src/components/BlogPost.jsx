import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useParams, Link } from 'react-router-dom';

const API_BASE = 'https://theglobalassist.com/globalblog/wp-json/wp/v2/posts';

export default function BlogPost() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    async function fetchPost() {
      setLoading(true);
      setError(null);
      try {
        // WP supports querying by slug
        const url = `${API_BASE}?slug=${encodeURIComponent(slug)}&_embed=1`;
        const res = await fetch(url);
        if (!res.ok) throw new Error(`Server returned ${res.status}`);
        const data = await res.json();
        if (cancelled) return;
        if (!data || data.length === 0) {
          setError('Post not found');
          setPost(null);
        } else {
          setPost(data[0]);
        }
      } catch (err) {
        if (!cancelled) setError(err.message || 'Failed to load post');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchPost();
    return () => { cancelled = true; };
  }, [slug]);

  function getFeaturedImage(post) {
    try {
      return post._embedded?.['wp:featuredmedia']?.[0]?.source_url || null;
    } catch (e) {
      return null;
    }
  }

  if (loading) {
    return (
      <div className="py-24 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-700" />
      </div>
    );
  }

  if (error) {
    return (
      <section className="py-24 text-center">
        <p className="text-red-500 mb-4">{error}</p>
        <Link to="/blog" className="text-purple-700 underline">Back to Blogs</Link>
      </section>
    );
  }

  const featuredImage = getFeaturedImage(post);

  return (
    <article className="max-w-5xl mx-auto py-16 px-4 md:px-0">
      <Helmet>
        <title>{post.title.rendered.replace(/<[^>]+>/g, '')} | Global Assist Inc Blog</title>
        <meta name="description" content={post.excerpt.rendered.replace(/<[^>]+>/g, '').slice(0, 160)} />
      </Helmet>
      <h1 className="text-4xl font-bold mb-6" dangerouslySetInnerHTML={{ __html: post.title.rendered }} />
      {featuredImage ? (
        <div className="w-full h-80 overflow-hidden rounded-lg mb-8">
          <img src={featuredImage} alt={post.title.rendered} className="w-full h-full object-cover" />
        </div>
      ) : null}

      <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: post.content.rendered }} />

      <div className="mt-8">
        <Link to="/blog" className="text-purple-700 underline">← Back to Blogs</Link>
      </div>
    </article>
  );
}
