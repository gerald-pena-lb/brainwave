import "@fontsource/montserrat/400.css";
import "@fontsource/montserrat/500.css";
import "@fontsource/montserrat/700.css";
import "@fontsource/montserrat/800.css";
import "@fontsource/montserrat/900.css";
import "./globals.css";

export const metadata = {
  title: "Borderless Education | One teacher. Every student seen.",
  description:
    "Agentic AI platforms for English and math academies. Every student gets their own AI agent, and the teacher sees the whole room live.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
