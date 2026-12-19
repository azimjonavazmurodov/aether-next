export default function StarRating({ rating, size = "md", showNumber = true }) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  const sz = size === "sm" ? "text-sm" : size === "lg" ? "text-xl" : "text-base";

  return (
    <div className={`flex items-center gap-1 ${sz}`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={i <= full ? "text-amber-400" : i === full + 1 && half ? "text-amber-400/60" : "text-white/20"}>
          ★
        </span>
      ))}
      {showNumber && (
        <span className="ml-1 text-sm text-[#8b92a8]">{rating.toFixed(1)}</span>
      )}
    </div>
  );
}
