import React from 'react';
import { useParams, Navigate } from 'react-router-dom';

export default function GlobalBlogRedirect() {
  const { slug } = useParams();
  if (!slug) return <Navigate to="/blog" replace />;
  return <Navigate to={`/blog/${encodeURIComponent(slug)}`} replace />;
}
