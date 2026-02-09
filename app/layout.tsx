import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DemiSoda Grapefruit – 11%의 진심",
  description: "첫맛은 조금 낯선, 쌉쌀함 끝에 남겨둔 묘한 달콤함",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        {/* Cafe24 Fonts from CDN */}
        <link
          href="https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_2105_2@1.0/Cafe24Ssurround.woff"
          rel="preload"
          as="font"
          type="font/woff"
          crossOrigin="anonymous"
        />
        <link
          href="https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_2001@1.1/Cafe24Oneprettynight.woff"
          rel="preload"
          as="font"
          type="font/woff"
          crossOrigin="anonymous"
        />
        <style>{`
          @font-face {
            font-family: 'Cafe24 Ssurround';
            src: url('https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_2105_2@1.0/Cafe24Ssurround.woff') format('woff');
            font-weight: normal;
            font-style: normal;
          }
          @font-face {
            font-family: 'Cafe24 Oneprettynight';
            src: url('https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_2001@1.1/Cafe24Oneprettynight.woff') format('woff');
            font-weight: normal;
            font-style: normal;
          }
        `}</style>
      </head>
      <body suppressHydrationWarning className="antialiased">
        {children}
      </body>
    </html>
  );
}

