const words = ['Business.', 'Technology.', 'People.', 'Possibilities.'];

export function BrandTicker() {
  const repeated = [...words, ...words, ...words, ...words];

  return (
    <div
      aria-label="Personal brand statement: Business. Technology. People. Possibilities."
      className="marquee-wrapper overflow-hidden border-y border-charcoal-700 bg-lime-accent py-4 text-charcoal-950"
    >
      <div className="marquee-track items-center gap-10">
        {repeated.map((word, index) => (
          <div key={`${word}-${index}`} className="flex items-center gap-10 pr-2">
            <span
              className={
                index % 2 === 1
                  ? 'font-serif text-2xl italic tracking-tight sm:text-3xl'
                  : 'text-sm font-bold uppercase tracking-[0.24em] sm:text-base'
              }
            >
              {word}
            </span>
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-charcoal-950/50" />
          </div>
        ))}
      </div>
    </div>
  );
}
