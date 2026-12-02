import Link from 'next/link';

interface OutlineBtnProps {
  linkText: string;
  href: string;
}

export default function OutlineBtn({ linkText, href }: OutlineBtnProps) {
  return (
    <Link href={href} className="outline-btn">
      {linkText}
    </Link>
  );
}
