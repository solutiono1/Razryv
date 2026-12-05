export default function DemoWalkthrough() {
  return (
    <div className="relative aspect-video overflow-hidden rounded-[18px] border border-ember/40 bg-navy/55 shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
      <iframe
        src="https://www.youtube.com/embed/ToV_z0ea2tc"
        title="Razryv product walkthrough"
        className="absolute inset-0 h-full w-full"
        frameBorder={0}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    </div>
  )
}
