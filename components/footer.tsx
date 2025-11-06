import Link from 'next/link';

const footerLinks = [
  {
    title: 'Shop',
    items: ['New Arrivals', 'Bestsellers', 'Editorial Picks', 'Gift Cards']
  },
  {
    title: 'Support',
    items: ['Customer Care', 'Shipping & Returns', 'FAQs', 'Contact']
  },
  {
    title: 'Company',
    items: ['Sustainability', 'Careers', 'Press', 'Affiliates']
  }
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-brand-soft/60 py-12">
      <div className="max-w-content grid gap-10 md:grid-cols-4">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-black px-4 py-2 text-sm font-semibold uppercase tracking-wide text-white">
            VogueSphere
          </div>
          <p className="text-sm text-slate-600">
            Elevated essentials and trend-forward drops designed for effortless confidence, from desk to after-hours.
          </p>
        </div>
        {footerLinks.map((column) => (
          <div key={column.title} className="space-y-3">
            <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-700">{column.title}</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              {column.items.map((item) => (
                <li key={item}>
                  <Link href="/" className="transition hover:text-brand">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="max-w-content mt-10 flex flex-col justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 md:flex-row">
        <p>© {new Date().getFullYear()} VogueSphere. Crafted with responsibility in mind.</p>
        <div className="flex gap-4">
          <Link href="/">Privacy</Link>
          <Link href="/">Terms</Link>
          <Link href="/">Accessibility</Link>
        </div>
      </div>
    </footer>
  );
}
