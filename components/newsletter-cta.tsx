export default function NewsletterCta() {
  return (
    <section className="max-w-content overflow-hidden rounded-3xl bg-brand text-white">
      <div className="grid gap-10 px-8 py-14 md:grid-cols-[1.1fr_1fr] md:px-16">
        <div className="space-y-4">
          <span className="badge bg-white/10 text-white">Insider Access</span>
          <h2 className="text-3xl font-display font-semibold leading-tight">
            Join the VogueSphere club for early drops, private styling sessions, and limited collabs.
          </h2>
          <p className="text-sm text-white/70">
            Expect one curated email each week with editorial styling guides, capsule-building tips, and exclusive perks.
          </p>
        </div>
        <form className="grid gap-4 md:grid-cols-[2fr_1fr]">
          <input
            type="email"
            required
            placeholder="Your email address"
            className="rounded-full border-none px-6 py-4 text-sm text-brand outline-none"
          />
          <button type="submit" className="btn-secondary bg-white text-brand hover:bg-brand hover:text-white md:justify-center">
            Sign Me Up
          </button>
          <p className="text-xs text-white/60 md:col-span-2">
            By subscribing, you agree to receive updates from VogueSphere. Unsubscribe at any time.
          </p>
        </form>
      </div>
    </section>
  );
}
