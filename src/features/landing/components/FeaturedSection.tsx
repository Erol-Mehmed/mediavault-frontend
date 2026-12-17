import Link from 'next/link';
import { ArrowIcon } from '@/shared/components';
import React from 'react';

export default function FeaturedSection() {
  return (
    <div className="featured-section col-12">
      <div className="container">
        <div className="row featured-section__header">
          <div className="left-side">
            <label>FEATURED CONTENT</label>
            <h2>Featured This Week</h2>
          </div>

          <Link href="/login" className="right-side">
            <span>VIEW ALL</span>
            <ArrowIcon />
          </Link>
        </div>
      </div>
    </div>
  );
}
