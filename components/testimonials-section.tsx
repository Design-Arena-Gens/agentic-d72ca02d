const testimonials = [
  {
    quote:
      'Every piece feels couture-level. The structured blazer is my go-to for investor meetings and late dinners alike.',
    name: 'Jasmine Lee',
    role: 'Founder, Studio Élan',
    location: 'San Francisco'
  },
  {
    quote:
      'The modular trench is perfection. It transforms from daytime polish to nighttime edge with a few styling tweaks.',
    name: 'Matteo Rossi',
    role: 'Creative Director, Haus Eight',
    location: 'Milan'
  },
  {
    quote: 'Finally, a brand that aligns with my values. Luxe feel, ethical sourcing, elevated silhouettes.',
    name: 'Olivia Strand',
    role: 'Fashion Editor, Culture Revue',
    location: 'Copenhagen'
  }
];

export default function TestimonialsSection() {
  return (
    <section className="max-w-content rounded-3xl border border-slate-200 bg-white px-6 py-12 shadow-lg shadow-brand/5 lg:px-16">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-sm">
          <span className="badge bg-brand text-white">Community Voices</span>
          <h2 className="mt-4 text-3xl font-display font-semibold text-brand">
            Elevated design curated with purpose and celebrated by tastemakers.
          </h2>
          <p className="mt-3 text-sm text-slate-600">
            4.9/5 average rating across 12k+ clients, with uncompromised ethics and radical transparency.
          </p>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure key={testimonial.name} className="rounded-2xl border border-slate-200 bg-brand-soft/60 p-6">
              <blockquote className="text-sm text-slate-700">“{testimonial.quote}”</blockquote>
              <figcaption className="mt-4">
                <p className="text-sm font-semibold text-brand">{testimonial.name}</p>
                <p className="text-xs text-slate-500">{testimonial.role}</p>
                <p className="text-xs text-slate-400">{testimonial.location}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
