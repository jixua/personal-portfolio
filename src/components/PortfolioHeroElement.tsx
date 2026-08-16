import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";

interface PortfolioHeroElementProps {
  title: string;
  titleLine2?: string;
  description: string;
  washImage: string;
  primaryImage?: string;
  secondaryImage?: string;
  primaryAlt: string;
  secondaryAlt: string;
  primaryHref: string;
  secondaryHref: string;
  primaryLabel: string;
  secondaryLabel: string;
}

export function PortfolioHeroElement({
  title,
  titleLine2,
  description,
  washImage,
  primaryImage,
  secondaryImage,
  primaryAlt,
  secondaryAlt,
  primaryHref,
  secondaryHref,
  primaryLabel,
  secondaryLabel,
}: PortfolioHeroElementProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="portfolio-hero-element" aria-labelledby="portfolio-hero-element-title">
      <img className="portfolio-hero-element__wash" src={washImage} alt="" aria-hidden="true" />
      <div className="portfolio-hero-element__inner">
        <div className="portfolio-hero-element__copy">
        <h2 id="portfolio-hero-element-title">{title}{titleLine2 && <><br />{titleLine2}</>}</h2>
        <p>{description}</p>
          <div className="portfolio-hero-element__actions">
            <Link className="portfolio-hero-element__link" to={primaryHref}>
              {primaryLabel}
            </Link>
            <Link className="portfolio-hero-element__secondary-link" to={secondaryHref}>
              {secondaryLabel}
            </Link>
          </div>
        </div>

        <div className="portfolio-hero-element__collage">
        <Link className="portfolio-hero-element__image portfolio-hero-element__image--primary" to={primaryHref}>
          {primaryImage ? <img src={primaryImage} alt={primaryAlt} /> : <span aria-hidden="true" />}
        </Link>
        <motion.div
          className="portfolio-hero-element__secondary-wrap"
          initial={reduceMotion ? false : { opacity: 0, y: 18, rotate: 4 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, rotate: 4 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link className="portfolio-hero-element__image portfolio-hero-element__image--secondary" to={secondaryHref}>
            {secondaryImage ? <img src={secondaryImage} alt={secondaryAlt} /> : <span aria-hidden="true" />}
          </Link>
        </motion.div>
        </div>
      </div>
    </section>
  );
}
