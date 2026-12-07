import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export interface TravelCardProps extends React.HTMLAttributes<HTMLDivElement> {
  imageUrl: string;
  imageAlt: string;
  logo?: React.ReactNode;
  title: string;
  location?: string;
  overview?: string;
  price?: number;
  pricePeriod?: string;
  onBookNow?: () => void;
  actions?: React.ReactNode;
}

const TravelCard = React.forwardRef<HTMLDivElement, TravelCardProps>(
  (
    {
      className,
      imageUrl,
      imageAlt,
      logo,
      title,
      location,
      overview,
      price,
      pricePeriod,
      onBookNow,
      actions,
      ...props
    },
    ref
  ) => {
    const hasFooter = Boolean(actions || onBookNow || price !== undefined);

    return (
      <div
        ref={ref}
        className={cn(
          "group relative w-full overflow-hidden rounded-2xl border border-border bg-card shadow-lg",
          "transition-all duration-300 ease-in-out hover:shadow-2xl hover:-translate-y-1.5",
          className
        )}
        {...props}
      >
        {/* Background Image with Zoom Effect on Hover */}
        <img
          src={imageUrl}
          alt={imageAlt}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
        />

        {/* Gradient Overlay for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/15" />

        {/* Content Container */}
        <div className="relative flex h-full flex-col justify-end p-6 text-white">
          {/* Optional Logo */}
          {logo ? (
            <div className="mb-auto flex h-12 w-12 items-center justify-center rounded-full border-2 border-white/50 bg-black/20 backdrop-blur-sm">
              {logo}
            </div>
          ) : null}

          {/* Title & 2-Line Description */}
          <div
            className={cn(
              "space-y-2 transition-transform duration-500 ease-in-out",
              hasFooter ? "md:group-hover:-translate-y-14" : ""
            )}
          >
            <div>
              <h3 className="text-2xl font-normal leading-tight text-white">
                {title}
              </h3>
              {location ? (
                <p className="mt-1 text-sm text-white/80">{location}</p>
              ) : null}
            </div>
            {overview ? (
              <p className="line-clamp-2 text-sm leading-relaxed text-white/85">
                {overview}
              </p>
            ) : null}
          </div>

          {/* Bottom Action Bar (revealed on hover on desktop, visible on mobile) */}
          {hasFooter ? (
            <div className="mt-4 md:mt-0 md:absolute md:-bottom-20 md:left-0 md:w-full md:px-6 md:pb-5 md:opacity-0 transition-all duration-500 ease-in-out md:group-hover:bottom-0 md:group-hover:opacity-100">
              {actions ? (
                <div className="flex items-center justify-between gap-3">
                  {actions}
                </div>
              ) : (
                <div className="flex items-end justify-between gap-3">
                  {price !== undefined ? (
                    <div>
                      <span className="text-3xl font-bold text-white">
                        ${price}
                      </span>
                      {pricePeriod ? (
                        <span className="text-white/80"> {pricePeriod}</span>
                      ) : null}
                    </div>
                  ) : (
                    <span />
                  )}
                  {onBookNow ? (
                    <Button
                      onClick={onBookNow}
                      size="lg"
                      className="bg-white text-black hover:bg-white/90"
                    >
                      Book Now <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  ) : null}
                </div>
              )}
            </div>
          ) : null}
        </div>
      </div>
    );
  }
);
TravelCard.displayName = "TravelCard";

export { TravelCard };
