import Link from 'next/link';
import { img } from '@/lib/images';
import './LegalPlaceholder.css';

/** A short legal page: title, a lead line and a list of points. */
export function LegalPage({ title, lead, points, children }: { title: string; lead: string; points: string[]; children?: React.ReactNode }) {
  return (
    <main className="pp legal-root">
      <div className="legal-in">
        <Link href="/" className="legal-back" aria-label="PassPrivé, back to the page">
          <img src={img.logo.src} alt="PassPrivé" width={163} height={39} />
        </Link>
        <h1 className="pp-h2">{title}</h1>
        <p className="pp-lead">{lead}</p>
        <ul className="legal-list">
          {points.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
        {children}
        <Link className="pp-link" href="/">Back to the page</Link>
      </div>
    </main>
  );
}
