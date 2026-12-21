type HeroProps = {
  variant: "light";
  headline: string;
  subheadline: string;
};

export default function Hero({ headline, subheadline }: HeroProps) {
  return (
    <section className="bg-light-gray py-20 lg:py-28" aria-labelledby="page-title">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 id="page-title" className="text-4xl sm:text-5xl font-bold text-navy mb-5">
          {headline}
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">{subheadline}</p>
      </div>
    </section>
  );
}
