'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function NavigationBreadcrumb() {
  const pathname = usePathname();

  // Parse the path to create breadcrumb items
  const pathSegments = pathname.split('/').filter(Boolean);

  const breadcrumbItems = pathSegments.map((segment, index) => {
    const route = '/' + pathSegments.slice(0, index + 1).join('/');
    const label = segment
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');

    return { label, route };
  });

  // Add home at the beginning
  const fullBreadcrumb = [{ label: 'Home', route: '/' }, ...breadcrumbItems];

  return (
    <nav className="flex items-center gap-2 text-sm flex-wrap">
      {fullBreadcrumb.map((item, index) => (
        <div key={index} className="flex items-center gap-2">
          {index > 0 && <span className="text-gray-400">›</span>}
          {index === fullBreadcrumb.length - 1 ? (
            <span className="font-bold text-black">{item.label}</span>
          ) : (
            <Link
              href={item.route}
              className="text-purple-600 hover:text-purple-800 hover:underline transition-colors"
            >
              {item.label}
            </Link>
          )}
        </div>
      ))}
    </nav>
  );
}
