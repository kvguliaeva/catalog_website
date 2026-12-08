import type { ReactNode } from "react";
import { href, imageSrc } from "../shared/config/site";

export function Button({
  children,
  to,
  variant = "primary",
  external = false,
  className = "",
}: {
  children: ReactNode;
  to: string;
  variant?: "primary" | "outline" | "text" | "light";
  external?: boolean;
  className?: string;
}) {
  return (
    <a
      className={`button button--${variant} ${className}`}
      href={to}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

export function Bow({ className = "" }: { className?: string }) {
  return (
    <img
      className={`bow ${className}`}
      src={href("brand/WINX_bow_blue.svg")}
      alt=""
      width="120"
      height="60"
      aria-hidden="true"
    />
  );
}

export function DesignImage({
  source,
  title,
  hero = false,
  className = "",
  sizes = "(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 33vw",
}: {
  source: string;
  title: string;
  hero?: boolean;
  className?: string;
  sizes?: string;
}) {
  return (
    <img
      className={`design-image ${className}`}
      src={imageSrc(source, hero ? 1280 : 640)}
      srcSet={`${imageSrc(source, 640)} 640w, ${imageSrc(source, 1280)} 1280w`}
      sizes={sizes}
      width="1280"
      height="1280"
      alt={`Мокап сайта-приглашения «${title}»`}
      loading={hero ? "eager" : "lazy"}
      fetchPriority={hero ? "high" : undefined}
      decoding="async"
    />
  );
}

export function SectionHeading({
  label,
  title,
  children,
  action,
}: {
  label: string;
  title: ReactNode;
  children?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">{label}</p>
        <h2>{title}</h2>
        {children && <p className="section-intro">{children}</p>}
      </div>
      {action}
    </div>
  );
}

export function Breadcrumbs({
  title,
  middle,
}: {
  title: string;
  middle?: { title: string; to: string };
}) {
  return (
    <nav className="breadcrumbs" aria-label="Хлебные крошки">
      <a href={href()}>Главная</a>
      <span aria-hidden="true">/</span>
      {middle && (
        <>
          <a href={middle.to}>{middle.title}</a>
          <span aria-hidden="true">/</span>
        </>
      )}
      <span aria-current="page">{title}</span>
    </nav>
  );
}
