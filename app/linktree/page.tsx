import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Linktree",
  description:
    "Hubungkan dengan Zhicxi Azis Pramana (jiksi) di berbagai platform seperti Discord, YouTube, Instagram, dan Tako.",
  alternates: {
    canonical: "/linktree",
  },
};

interface LinkItem {
  id: string;
  name: string;
  url: string;
  hoverStyles: string;
  icon: React.ReactNode;
}

export default function LinktreePage() {
  const links: LinkItem[] = [
    {
      id: "link-discord",
      name: "Discord",
      url: "https://discord.gg/b56gSN6GcJ",
      hoverStyles:
        "hover:bg-[#5865F2]/10 hover:text-[#5865F2] hover:border-[#5865F2] hover:shadow-[0_0_12px_rgba(88,101,242,0.15)]",
      icon: (
        <svg
          className="w-5 h-5"
          viewBox="0 0 127.14 96.36"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M107.7,8.07A105.15,105.15,0,0,0,77.26,0a77.19,77.19,0,0,0-3.3,6.83A96.67,96.67,0,0,0,53.22,6.83,77.19,77.19,0,0,0,49.88,0,105.15,105.15,0,0,0,19.44,8.07C3.66,31.58-1.86,54.65,1,77.53A105.73,105.73,0,0,0,32,96.36a77.7,77.7,0,0,0,6.63-10.85,68.43,68.43,0,0,1-10.4-5c.88-.65,1.72-1.34,2.51-2a75.58,75.58,0,0,0,72.58,0c.79.71,1.63,1.4,2.51,2a68.43,68.43,0,0,1-10.4,5,77.7,77.7,0,0,0,6.63,10.85,105.73,105.73,0,0,0,31-18.83C129,54.65,123.5,31.58,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53S36.18,40.36,42.45,40.36,53.83,46,53.83,53,48.72,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.24,60,73.24,53S78.41,40.36,84.69,40.36,96.07,46,96.07,53,91,65.69,84.69,65.69Z" />
        </svg>
      ),
    },
    {
      id: "link-youtube",
      name: "YouTube",
      url: "https://youtube.com/@jiksilalapo",
      hoverStyles:
        "hover:bg-[#FF0000]/10 hover:text-[#FF0000] hover:border-[#FF0000] hover:shadow-[0_0_12px_rgba(255,0,0,0.15)]",
      icon: (
        <svg
          className="w-5 h-5"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.518 3.545 12 3.545 12 3.545s-7.518 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.87.508 9.388.508 9.388.508s7.518 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      ),
    },
    {
      id: "link-instagram",
      name: "Instagram",
      url: "https://instagram.com/@jiksilalapo",
      hoverStyles:
        "hover:bg-[#E1306C]/10 hover:text-[#E1306C] hover:border-[#E1306C] hover:shadow-[0_0_12px_rgba(225,48,108,0.15)]",
      icon: (
        <svg
          className="w-5 h-5"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
        </svg>
      ),
    },
    {
      id: "link-tako",
      name: "Tako",
      url: "https://tako.id/jiksi",
      hoverStyles:
        "hover:bg-[#8B5CF6]/10 hover:text-[#8B5CF6] hover:border-[#8B5CF6] hover:shadow-[0_0_12px_rgba(139,92,246,0.15)]",
      icon: (
        <svg
          className="w-5 h-5"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2A6 6 0 0 0 6 8c0 2.22 1.21 4.15 3 5.19V15a3 3 0 0 0 6 0v-1.81c1.79-1.04 3-2.97 3-5.19a6 6 0 0 0-6-6zm-2 6a1 1 0 1 1 1-1 1 1 0 0 1-1 1zm4 0a1 1 0 1 1 1-1 1 1 0 0 1-1 1z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="min-h-svh w-full flex flex-col items-center justify-center p-6 bg-white text-gray-900 select-none">
      <main className="w-full max-w-sm py-12 flex flex-col items-center">
        {/* Profile Section */}
        <div className="text-center mb-8 flex flex-col items-center">
          <div className="w-20 h-20 rounded-full overflow-hidden shadow-md mb-4 border border-gray-200 select-none">
            <Image
              src="/avatar.png"
              alt="Zhicxi Azis Pramana Avatar"
              width={80}
              height={80}
              className="object-cover size-full rounded-full"
              priority
            />
          </div>
          <h1 className="text-xl font-semibold text-gray-900 tracking-tight">
            Jiksi
          </h1>
          <p className="text-sm text-gray-500 mt-1">@jiksilalapo</p>
          <p className="text-sm text-gray-600 mt-3 max-w-[320px] text-center leading-relaxed">
            Streamer paling gemink!
          </p>
        </div>

        {/* Links List */}
        <div className="w-full space-y-4">
          {links.map((link) => (
            <a
              key={link.id}
              id={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex items-center gap-4 p-4 rounded-xl border border-gray-200 bg-white text-gray-800 transition-all duration-300 ${link.hoverStyles}`}
            >
              <div className="shrink-0">{link.icon}</div>
              <div className="grow text-left">
                <span className="block font-medium text-sm md:text-base leading-tight">
                  {link.name}
                </span>
              </div>
              <div className="shrink-0 opacity-40 group-hover:opacity-100 transition-opacity">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </a>
          ))}
        </div>
      </main>
    </div>
  );
}
