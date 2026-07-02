import DecorativeSymbols, { type DecorativeSymbolItem } from "./DecorativeSymbols";
import { useTranslation } from "react-i18next";

const loadingSymbols: DecorativeSymbolItem[] = [
  { emoji: "✦", x: "10%", y: "16%", delay: "0.5s", size: 14, opacity: 0.35 },
  { emoji: "♥", x: "82%", y: "18%", delay: "1s", size: 13, opacity: 0.38 },
  { emoji: "◇", x: "18%", y: "84%", delay: "0.8s", size: 16, opacity: 0.3 },
  { emoji: "✧", x: "88%", y: "78%", delay: "1.2s", size: 14, opacity: 0.35 },
];

function IsLoading() {
  const { t } = useTranslation();

  return (
    <div className="theme-page relative min-h-screen overflow-hidden">
      <DecorativeSymbols items={loadingSymbols} />
      <div className="absolute -top-24 right-[-5rem] h-72 w-72 rounded-full bg-violet-500/16 blur-3xl" />
      <div className="absolute bottom-[-5rem] left-[-5rem] h-80 w-80 rounded-full bg-sky-500/12 blur-3xl" />

      <div className="relative flex min-h-screen items-center justify-center px-4">
        <div className="theme-panel-strong flex flex-col items-center rounded-[28px] border px-8 py-9 backdrop-blur-2xl">
          <div className="relative flex h-20 w-20 items-center justify-center">
            <div className="absolute inset-0 rounded-full border border-violet-400/20 bg-violet-500/5" />
            <div className="h-16 w-16 animate-spin rounded-full border-[3px] border-[var(--panel-border)] border-t-violet-400 border-r-sky-400" />
            <div className="absolute h-7 w-7 rounded-full bg-gradient-to-br from-violet-500/20 to-sky-500/20 blur-sm" />
          </div>

          <p className="theme-text mt-5 text-lg font-semibold tracking-tight">{t("common.loadingSpace")}</p>
          <p className="theme-text-muted mt-2 text-sm">{t("common.loadingWait")}</p>
        </div>
      </div>
    </div>
  );
}

export default IsLoading;
