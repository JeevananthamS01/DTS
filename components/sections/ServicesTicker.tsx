const services = "SEO ✦ Social media ✦ Google Ads ✦ Websites ✦ Software ✦ Branding ✦ Video ✦";

export function ServicesTicker() {
  return (
    <div className="-rotate-2 overflow-hidden bg-pink py-4" aria-label="Our services">
      <div className="marquee font-display text-2xl font-extrabold" aria-hidden="true">
        {[0, 1].map((item) => <span key={item} className="whitespace-nowrap">{services}&nbsp;</span>)}
      </div>
    </div>
  );
}
