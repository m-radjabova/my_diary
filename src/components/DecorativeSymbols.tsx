interface DecorativeSymbolItem {
  emoji: string;
  x: string;
  y: string;
  delay: string;
  size: number;
  rotate?: number;
  opacity?: number;
}

interface DecorativeSymbolsProps {
  items: DecorativeSymbolItem[];
}

function DecorativeSymbols({ items }: DecorativeSymbolsProps) {
  return (
    <>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {items.map((item, index) => (
          <span
            key={`${item.emoji}-${index}`}
            className="absolute select-none text-white/70 drop-shadow-[0_0_18px_rgba(255,255,255,0.18)]"
            style={{
              left: item.x,
              top: item.y,
              fontSize: `${item.size}px`,
              opacity: item.opacity ?? 0.7,
              ["--symbol-rotate" as string]: `${item.rotate ?? 0}deg`,
              transform: `rotate(${item.rotate ?? 0}deg)`,
              animation: `floatSymbol 5.6s ease-in-out ${item.delay} infinite, glowSymbol 4.4s ease-in-out ${item.delay} infinite, shimmerSymbol 3s ease-in-out ${item.delay} infinite`,
            }}
          >
            {item.emoji}
          </span>
        ))}
      </div>

      <style>{`
        @keyframes floatSymbol {
          0%, 100% {
            transform: translate3d(0, 0, 0) scale(1) rotate(var(--symbol-rotate, 0deg));
          }
          50% {
            transform: translate3d(0, -16px, 0) scale(1.1) rotate(calc(var(--symbol-rotate, 0deg) + 8deg));
          }
        }

        @keyframes glowSymbol {
          0%, 100% {
            opacity: 0.3;
            filter: drop-shadow(0 0 8px rgba(255,255,255,0.06));
          }
          50% {
            opacity: 0.9;
            filter: drop-shadow(0 0 24px rgba(167,139,250,0.4));
          }
        }

        @keyframes shimmerSymbol {
          0%, 100% {
            transform: scale(1) rotate(var(--symbol-rotate, 0deg));
          }
          33% {
            transform: scale(1.15) rotate(calc(var(--symbol-rotate, 0deg) + 5deg));
          }
          66% {
            transform: scale(0.95) rotate(calc(var(--symbol-rotate, 0deg) - 3deg));
          }
        }
      `}</style>
    </>
  );
}

export type { DecorativeSymbolItem };
export default DecorativeSymbols;