import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { motion, type HTMLMotionProps } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";

const cardVariants = cva(
  "relative flex flex-col justify-between w-full p-6 overflow-hidden rounded-2xl shadow-sm transition-shadow duration-300 ease-in-out group hover:shadow-lg",
  {
    variants: {
      variant: {
        default: "bg-card text-card-foreground",
        red: "bg-red-500/90 text-primary-foreground",
        blue: "bg-blue-500/90 text-primary-foreground",
        gray: "bg-secondary text-secondary-foreground",
        mint: "bg-gradient-to-br from-[#D8EFE7] to-[#ECF7F3] text-[#11231E]",
        peach: "bg-gradient-to-br from-[#F7EAE3] to-[#FCF4F0] text-[#11231E]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface ServiceCardProps
  extends Omit<HTMLMotionProps<"div">, "title" | "ref">,
    VariantProps<typeof cardVariants> {
  /**
   * The main title of the card.
   */
  title: string;
  /**
   * Optional short subtitle or summary lines.
   */
  description?: string;
  /**
   * The URL the card's link should point to.
   */
  href: string;
  /**
   * Optional click handler for hash / router navigation.
   */
  onLinkClick?: React.MouseEventHandler<HTMLAnchorElement>;
  /**
   * The source URL for the optional decorative image.
   */
  imgSrc?: string;
  /**
   * The alt text for the decorative image, for accessibility.
   */
  imgAlt?: string;
}

const ServiceCard = React.forwardRef<HTMLDivElement, ServiceCardProps>(
  (
    {
      className,
      variant,
      title,
      description,
      href,
      onLinkClick,
      imgSrc,
      imgAlt,
      ...props
    },
    ref
  ) => {
    const cardAnimation = {
      hover: {
        scale: 1.02,
        transition: { duration: 0.3 },
      },
    };

    const imageAnimation = {
      hover: {
        scale: 1.1,
        rotate: 3,
        x: 10,
        transition: { duration: 0.4, ease: "easeInOut" as const },
      },
    };

    const arrowAnimation = {
      hover: {
        x: 5,
        transition: {
          duration: 0.3,
          ease: "easeInOut" as const,
          repeat: Infinity,
          repeatType: "reverse" as const,
        },
      },
    };

    return (
      <motion.div
        className={cn(cardVariants({ variant, className }))}
        ref={ref}
        variants={cardAnimation}
        whileHover="hover"
        {...props}
      >
        <div className={cn("relative z-10 flex flex-col h-full", imgSrc ? "max-w-[78%]" : "max-w-full")}>
          <h3 className="text-2xl sm:text-[26px] font-normal tracking-tight leading-snug">
            {title}
          </h3>
          {description ? (
            <p className="mt-2.5 text-sm leading-relaxed opacity-80 line-clamp-2">
              {description}
            </p>
          ) : null}
          <a
            href={href}
            onClick={onLinkClick}
            aria-label={`Learn more about ${title}`}
            className="mt-auto inline-flex items-center text-sm font-semibold text-[#0F7C6E] group-hover:underline"
          >
            LEARN MORE
            <motion.div variants={arrowAnimation}>
              <ArrowRight className="ml-2 h-4 w-4" />
            </motion.div>
          </a>
        </div>

        {imgSrc ? (
          <motion.img
            src={imgSrc}
            alt={imgAlt ?? ""}
            loading="lazy"
            className="pointer-events-none absolute -right-5 -bottom-5 w-40 h-40 sm:w-44 sm:h-44 rounded-2xl object-cover opacity-90 shadow-md group-hover:opacity-100"
            variants={imageAnimation}
          />
        ) : null}
      </motion.div>
    );
  }
);
ServiceCard.displayName = "ServiceCard";

export { ServiceCard };
