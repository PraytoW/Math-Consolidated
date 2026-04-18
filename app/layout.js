import "./globals.css";
import { SiteHeader } from "@/components/site-header";

export const metadata = {
  title: "The Great Book of Mathematical Thought",
  description:
    "Five thousand years of humanity's encounter with the infinite, the rigorous, and the beautiful."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <div className="page-shell">
          <SiteHeader />
          <main>{children}</main>
          <footer className="site-footer">
            <div className="container footer-grid">
              <div>
                <h2>Built For Layered Understanding</h2>
                <p>
                  Explore mathematical ideas through chronology, logical dependence,
                  people, and place.
                </p>
              </div>
              <div>
                <h2>Current Focus</h2>
                <p>
                  This first implementation centers on arithmetization and early modern
                  analysis as a seed corpus.
                </p>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
