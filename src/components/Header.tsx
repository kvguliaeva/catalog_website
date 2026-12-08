import { useRef, useState } from "react";
import { href } from "../shared/config/site";
import { useFavorites } from "../features/favorites";
import { HeartIcon } from "./FavoriteButton";

const navigation = [
  { path: "catalog/", title: "Каталог" },
  { path: "services/", title: "Услуги" },
  { path: "about/", title: "О студии" },
  { path: "faq/", title: "Вопросы и контакты" },
];
export function Header({ path }: { path: string }) {
  const favorites = useFavorites();
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const close = () => {
    dialog.current?.close();
    setOpen(false);
    opener.current?.focus();
  };
  return (
    <header className="site-header container">
      <a
        className="brand"
        href={href()}
        aria-label="WINX WEDDING STUDIO — главная"
      >
        <img
          src={href("brand/WINX_compact_blue.svg")}
          alt="WINX"
          width="148"
          height="78"
        />
        <span>
          Студия сайтов
          <br />
          приглашений
        </span>
      </a>
      <nav className="desktop-nav" aria-label="Основная навигация">
        {navigation.map((n) => (
          <a
            key={n.path}
            href={href(n.path)}
            aria-current={path === n.path ? "page" : undefined}
          >
            {n.title}
          </a>
        ))}
      </nav>
      <div className="header-actions">
        <a
          className="favorites-nav"
          href={href("catalog/?favorites=1")}
          aria-label={`Избранное, ${favorites.ids.length}`}
          title="Избранное"
          data-has-favorites={favorites.ids.length > 0}
        >
          <HeartIcon />
          <span>{favorites.ids.length}</span>
        </a>
        <a className="header-cta" href={href("catalog/")}>
          Выбрать дизайн
        </a>
        <button
          ref={opener}
          className="menu-toggle"
          type="button"
          aria-label="Открыть меню"
          aria-controls="mobile-menu"
          aria-expanded={open}
          onClick={() => {
            dialog.current?.showModal();
            setOpen(true);
          }}
        >
          <span />
          <span />
        </button>
      </div>
      <dialog
        className="mobile-menu"
        id="mobile-menu"
        aria-label="Меню сайта"
        ref={dialog}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === dialog.current) close();
        }}
      >
        <div className="mobile-menu-inner">
          <div className="menu-top">
            <img
              src={href("brand/WINX_compact_blue.svg")}
              alt="WINX"
              width="148"
              height="78"
            />
            <button
              className="close-button"
              type="button"
              aria-label="Закрыть меню"
              onClick={close}
            >
              ×
            </button>
          </div>
          <nav aria-label="Мобильная навигация">
            <a href={href()}>Главная</a>
            <a href={href("catalog/?favorites=1")}>
              Избранное · {favorites.ids.length}
            </a>
            {navigation.map((n) => (
              <a
                href={href(n.path)}
                key={n.path}
                aria-current={path === n.path ? "page" : undefined}
              >
                {n.title}
              </a>
            ))}
          </nav>
          <p>
            Первое впечатление
            <br />о вашем празднике.
          </p>
        </div>
      </dialog>
    </header>
  );
}
