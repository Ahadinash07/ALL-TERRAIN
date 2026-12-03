import { ExternalLink, MapPin, Quote } from "lucide-react";
import { BUSINESS_INFO, CUSTOMER_REVIEWS } from "@/data/site-data";

function GoogleBadge() {
  return (
    <span className="inline-flex items-center gap-2 font-heading font-bold text-sm text-[#252525]">
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          fill="#4285F4"
          d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
        />
        <path
          fill="#34A853"
          d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
        />
        <path
          fill="#FBBC05"
          d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
        />
        <path
          fill="#EA4335"
          d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
        />
      </svg>
      <span>Google Reviews</span>
    </span>
  );
}

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#173F2B]">
              <span className="h-[2px] w-5 bg-[#F28C28]" aria-hidden="true" />
              <span>Customer Reviews</span>
            </div>
            <h2
              id="reviews-heading"
              className="font-heading text-3xl sm:text-4xl font-bold text-[#173F2B]"
            >
              WHAT OUR CUSTOMERS SAY ABOUT US
            </h2>
          </div>

          <a
            href={BUSINESS_INFO.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 self-start md:self-auto rounded-lg border border-[#DFD9CA] bg-[#FAF8F3] px-4 py-2.5 hover:border-[#173F2B] transition-colors"
          >
            <GoogleBadge />
            <ExternalLink className="h-4 w-4 text-[#173F2B]" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {CUSTOMER_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-[#E6E1D5] bg-[#FAF8F3] p-7 shadow-[0_8px_24px_-16px_rgba(16,45,32,0.12)] hover:shadow-[0_16px_36px_-18px_rgba(16,45,32,0.2)] transition-shadow duration-300"
            >
              <div className="space-y-4">
                <Quote className="h-6 w-6 text-[#173F2B]/30" aria-hidden="true" />
                <blockquote className="text-sm sm:text-[15px] leading-relaxed text-[#252525]">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              <footer className="mt-6 pt-4 border-t border-[#E6E1D5]">
                <p className="font-heading text-base font-bold text-[#173F2B]">
                  {review.author}
                </p>
                <p className="text-xs text-[#6B7280] inline-flex items-center gap-1 mt-0.5">
                  <MapPin className="h-3 w-3 text-[#6B7280]" aria-hidden="true" />
                  {review.location}
                </p>
              </footer>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href={BUSINESS_INFO.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#173F2B] bg-white px-7 py-3.5 text-sm font-bold text-[#173F2B] hover:bg-[#173F2B] hover:text-white transition-all duration-200"
          >
            <span>READ MORE REVIEWS</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
