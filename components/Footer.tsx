export default function Footer() {
  return (
    <footer className="pb-6 px-6">
      <div className="max-w-5xl mx-auto flex justify-between items-center">
        <p className="text-xs text-stone-400">Ted · AI Engineer · Bandung, Indonesia</p>
        <p className="text-xs text-stone-300">{new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}
