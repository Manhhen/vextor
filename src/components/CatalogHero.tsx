import Image from "next/image";
import { ArrowRight, Search, X } from "lucide-react";
import type { RefObject } from "react";
import { SITE_CONFIG } from "@/lib/site-config";
import styles from "./CatalogHero.module.css";

const examples = ["Ghép PDF", "Nén ảnh", "VietQR", "Âm lịch"];

interface CatalogHeroProps {
  toolCount: number;
  query: string;
  onQueryChange: (value: string) => void;
  searchRef: RefObject<HTMLInputElement | null>;
}

export function CatalogHero({ toolCount, query, onQueryChange, searchRef }: CatalogHeroProps) {
  function showCatalog() {
    const catalog = document.getElementById("thu-vien");
    catalog?.focus({ preventScroll: true });
    catalog?.scrollIntoView({ block: "start" });
  }

  return (
    <section className={styles.hero} aria-labelledby="catalog-heading">
      <h1 id="catalog-heading" className={styles.headline}>
        Công cụ trực tuyến{" "}
        <em>miễn phí.</em>
      </h1>
      <Image
        src={SITE_CONFIG.homeImagePath}
        alt="Hộp đồ nghề Vextor với máy tính, giấy tờ và thước kẻ"
        width={1000}
        height={667}
        sizes="(min-width: 1280px) 460px, (min-width: 768px) 37vw, 28vw"
        className={styles.art}
        loading="eager"
      />
      <div className={styles.searchArea}>
        <p className={styles.intro}>
          Ghép vài trang PDF, nén một tấm ảnh hay tính lương thực nhận.
          {" "}Chọn trong {toolCount} tiện ích miễn phí.
        </p>
        <form
          role="search"
          aria-label="Tìm công cụ"
          className={styles.search}
          onSubmit={(event) => {
            event.preventDefault();
            showCatalog();
          }}
        >
          <Search aria-hidden="true" size={19} className="shrink-0 text-stone-600" />
          <label htmlFor="tool-search" className="sr-only">Tìm công cụ theo tên hoặc công việc</label>
          <input
            ref={searchRef}
            id="tool-search"
            type="text"
            enterKeyHint="search"
            placeholder="Tìm tên công cụ…"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            className={styles.input}
          />
          {query ? (
            <button
              type="button"
              aria-label="Xóa từ khóa tìm kiếm"
              className="grid size-9 shrink-0 place-items-center rounded text-stone-600 hover:text-stone-950"
              onClick={() => {
                onQueryChange("");
                searchRef.current?.focus();
              }}
            >
              <X size={16} aria-hidden="true" />
            </button>
          ) : (
            <kbd aria-hidden="true" className="hidden rounded border border-stone-300 px-1.5 font-mono text-xs text-stone-500 sm:block">/</kbd>
          )}
          <button type="submit" className={styles.submit}>
            Tìm <ArrowRight size={16} aria-hidden="true" />
          </button>
        </form>
        <div className={styles.examples}>
          <span>Thử tìm</span>
          {examples.map((example) => (
            <button
              type="button"
              key={example}
              onClick={() => {
                onQueryChange(example);
                showCatalog();
              }}
            >
              {example}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
