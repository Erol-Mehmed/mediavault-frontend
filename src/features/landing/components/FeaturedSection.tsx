import Link from 'next/link';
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

          <Link href="/discover?category=featured" className="right-side">
            <span>VIEW ALL</span>

            <svg
              width="14"
              height="11"
              viewBox="0 0 14 11"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M8.00008 0.666626L12.6667 5.33329M12.6667 5.33329L8.00008 9.99996M12.6667 5.33329H0.666748"
                strokeWidth="1.33333"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="url(#paint0_linear_29_583)"
              />
              <defs>
                <linearGradient
                  id="paint0_linear_29_583"
                  x1="0.666748"
                  y1="5.33329"
                  x2="12.6667"
                  y2="5.33329"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#6F1DF5" />
                  <stop offset="1" stopColor="#9967FF" />
                </linearGradient>
              </defs>
            </svg>
          </Link>
        </div>

        <div className="row featured-section__content">
          <div className="col-5 left-side">
            <div className="image image-large"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
