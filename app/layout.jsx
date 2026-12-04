import Script from "next/script";
import "@fontsource-variable/sora/wght.css";
import "@fontsource-variable/figtree/wght.css";
import "@fontsource-variable/martian-mono/wght.css";
import "./styles.css";

const title = "Moth & Ember | Tic-Tac-Toe";
const description = "A two-player game of tic-tac-toe, played by mothlight and firelight.";

export const metadata = {
  metadataBase: new URL("https://moth-and-ember.vercel.app"),
  alternates: { canonical: "/" },
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    url: "/",
    images: [{ url: "/share.jpg", width: 1200, height: 630, alt: "Moth & Ember game board showing a winning round" }],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/moth.svg" },
  other: { "page-type": "software", "site-kind": "gaming" },
};

export const viewport = { themeColor: "#161c1a", colorScheme: "dark" };

export default function Layout({ children }) {
  return (
    <html lang="en" data-type="software" data-radius="soft" data-buttons="solid" data-motion="" suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href="/assets/motion/motion.css" />
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)" }} />
      </head>
      <body>
        {children}
        <Script src="/assets/motion/motion.js" type="module" />
        <Script src="/assets/moments/moments.js" type="module" />
      </body>
    </html>
  );
}
