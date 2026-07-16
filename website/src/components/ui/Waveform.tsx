export function Waveform({ bars = 18 }: { bars?: number }) {
  return (
    <div className="flex h-12 items-end gap-1" aria-hidden>
      {Array.from({ length: bars }).map((_, index) => (
        <span
          key={index}
          className="animate-waveform w-1 rounded-full bg-gradient-to-t from-brand to-gold"
          style={{
            height: `${28 + ((index * 17) % 36)}%`,
            animationDelay: `${index * 0.08}s`,
          }}
        />
      ))}
    </div>
  );
}
