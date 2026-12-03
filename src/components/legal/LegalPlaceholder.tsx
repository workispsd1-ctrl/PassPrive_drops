import Link from 'next/link';
import { img } from '@/lib/images';
import './LegalPlaceholder.css';

/** Placeholder for the legal pages until counsel supplies the text. */
export function LegalPlaceholder({ title, needs }: { title: string; needs: string[] }) {
  return (
    <main className="pp legal-root">
      <div className="legal-in">
        <Link href="/" className="legal-back" aria-label="PassPrivé, back to the page">
          <img src={img.logo.src} alt="PassPrivé" width={163} height={39} />
        </Link>
        <h1 className="pp-h2">{title}</h1>
        <p className="pp-lead">
          <span className="pp-ph">[LEGAL TEXT NEEDED]</span> This page must be live before the first SMS is sent.
        </p>
        <ul className="legal-list">
          {needs.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
        <Link className="pp-link" href="/">Back to the page</Link>
      </div>
    </main>
  );
}
