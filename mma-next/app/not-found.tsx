import Link from 'next/link';
import SplitText from '@/components/SplitText';

export default function NotFound() {
  return (
    <section className="section page-head not-found">
      <p className="eyebrow mono">404 · Not on the drawings</p>
      <SplitText as="h1" className="page-title" text="This page was never *built*." />
      <Link href="/" className="btn">
        Back to the studio <span className="btn__arrow">→</span>
      </Link>
    </section>
  );
}
