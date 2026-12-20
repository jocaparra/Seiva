import "../index.css";

const titulo = "Seiva | Recuperação de glosas para clínicas e hospitais";
const descricao = "Preparamos os recursos das suas glosas, uma pessoa revisa, e você só paga sobre o que o convênio pagar.";

// Endereço do site: usado para montar o link completo da imagem de compartilhamento.
export const metadata = {
  metadataBase: new URL("https://getseiva.vercel.app"),
  title: titulo,
  description: descricao,
  openGraph: { type: "website", locale: "pt_BR", title: titulo, description: descricao, images: ["/og.png"] },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [
      { url: "/logo.svg", type: "image/svg+xml" },
      { url: "/logo.png", type: "image/png", sizes: "512x512" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export const viewport = { themeColor: "#F6F4EE" };

export default function RootLayout({ children }) {
  return (
    // suppressHydrationWarning: a classe "js" é posta antes de o React carregar
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400..600&display=swap" rel="stylesheet" />
        <script dangerouslySetInnerHTML={{ __html: 'document.documentElement.classList.add("js")' }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
