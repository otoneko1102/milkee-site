
import Image from "next/image";
import Link from "next/link";
import InstallBox from "@/components/InstallBox"; 

async function getMilkeeStats() {
  try {
    const [registryRes, downloadsRes] = await Promise.all([
      fetch("https://registry.npmjs.org/milkee", { next: { revalidate: 3600 } }), 
      fetch("https://api.npmjs.org/downloads/point/last-month/milkee", { next: { revalidate: 3600 } }),
    ]);

    if (!registryRes.ok || !downloadsRes.ok) throw new Error("Failed to fetch");

    const registry = await registryRes.json();
    const downloads = await downloadsRes.json();

    return {
      version: registry["dist-tags"].latest,
      lastUpdated: new Date(registry.time.modified).toLocaleDateString("ja-JP"),
      downloads: downloads.downloads.toLocaleString(),
    };
  } catch (error) {
    console.error(error);
    return { version: "0.0.1", lastUpdated: "-", downloads: "0" };
  }
}

export default async function Home() {
  const stats = await getMilkeeStats();

  return (
    <main className="flex flex-col items-center justify-center p-12 text-center min-h-screen">
      
      <a 
        href="https://www.npmjs.com/package/milkee" 
        target="_blank" 
        rel="noreferrer"
        className="mb-10 p-3 bg-milk-cream rounded-3xl shadow-lg transform hover:scale-[1.02] transition duration-300 block"
      >
        <div className="relative overflow-hidden rounded-2xl border-[3px] border-coffee bg-white">
          <Image
            src="/img/milkee-logo.png"
            alt="Milkee Logo"
            width={320}
            height={200}
            className="object-cover w-auto h-auto"
            priority
          />
        </div>
      </a>

      <h1 className="text-5xl font-extrabold text-coffee-dark mb-4 tracking-tight">
        Milkee
      </h1>
      
      <p className="text-xl text-coffee-light max-w-2xl mb-8 leading-relaxed">
        A delightful build tool for CoffeeScript. <br />
        Simple, fast, and creamy smooth.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-2xl mb-10">
        <StatsCard label="Latest Version" value={`v${stats.version}`} />
        <StatsCard label="Monthly Downloads" value={stats.downloads} />
        <StatsCard label="Last Updated" value={stats.lastUpdated} />
      </div>

      <InstallBox />

      <div className="flex gap-4">
        <Link
          href="/docs"
          className="px-8 py-3 bg-coffee text-milk font-bold rounded-full hover:bg-coffee-light transition shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
        >
          Get Started
        </Link>
        <Link
          href="/plugins"
          className="px-8 py-3 bg-white text-coffee border-2 border-coffee font-bold rounded-full hover:bg-milk-cream transition shadow-md"
        >
          Find Plugins
        </Link>
      </div>
      
      <div className="mt-8">
        <a 
          href="https://www.npmjs.com/package/milkee" 
          target="_blank" 
          rel="noreferrer"
          className="text-coffee-light hover:text-coffee hover:underline text-sm flex items-center gap-1"
        >
           View on npm registry &rarr;
        </a>
      </div>

    </main>
  );
}

function StatsCard({ label, value }: { label: string, value: string }) {
  return (
    <div className="bg-white border border-milk-dark p-4 rounded-xl shadow-sm flex flex-col items-center">
      <span className="text-xs font-bold text-coffee-light uppercase tracking-wider mb-1">{label}</span>
      <span className="text-xl font-bold text-coffee-dark">{value}</span>
    </div>
  );
}
