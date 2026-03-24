import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function humanize(segment) {
  return segment
    .split('-')
    .map(s => s.charAt(0).toUpperCase() + s.slice(1))
    .join(' ');
}

export default function Breadcrumbs({ isDark }) {
  const location = useLocation();
  const { pathname } = location;

  // Don't show breadcrumbs on the homepage
  if (pathname === '/') return null;

  const segments = pathname.split('/').filter(Boolean);

  const crumbs = [
    { name: 'Home', path: '/' },
    ...segments.map((seg, idx) => {
      const path = '/' + segments.slice(0, idx + 1).join('/');
      return { name: humanize(seg), path };
    }),
  ];

  return (
    <nav aria-label="breadcrumb" className={`max-w-7xl mx-auto px-6 md:px-12 py-3 ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <ol className={`flex flex-wrap items-center gap-2 text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
        {crumbs.map((crumb, idx) => {
          const isLast = idx === crumbs.length - 1;
          return (
            <li key={crumb.path} className="flex items-center">
              {isLast ? (
                <span className={isDark ? 'text-white font-medium' : 'text-gray-900 font-medium'}>{crumb.name}</span>
              ) : (
                <Link to={crumb.path} className={isDark ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-800'}>
                  {crumb.name}
                </Link>
              )}
              {!isLast && <span className={`mx-2 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
