
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import basicSsl from "@vitejs/plugin-basic-ssl";
import fs from "node:fs";
import path from "node:path";

const pages = [
  {
    path: "about",
    title: "About | Rockwood Accounting & Tax Services",
    description:
      "Learn about Rockwood Accounting & Tax Services and our approach to accounting, taxation, and business support."
  },
  {
    path: "services",
    title: "Accounting & Tax Services | Rockwood Accounting",
    description:
      "Explore accounting, business advisory, estate and trust, taxation, and bookkeeping services from Rockwood Accounting."
  },
  {
    path: "contact",
    title: "Contact | Rockwood Accounting & Tax Services",
    description:
      "Contact Rockwood Accounting & Tax Services to discuss your accounting and tax needs or arrange a meeting."
  },
  {
    path: "careers",
    title: "Careers | Rockwood Accounting & Tax Services",
    description:
      "Explore career opportunities at Rockwood Accounting & Tax Services."
  }
];

function createPageEntries() {
  return {
    name: "create-page-entries",

    writeBundle(options) {
      const outputDir = path.resolve(options.dir || "dist");
      const indexFile = path.join(outputDir, "index.html");
      const originalHtml = fs.readFileSync(indexFile, "utf8");

      pages.forEach((page) => {
        const url = `https://bhattiaccounting.com/${page.path}/`;

        let html = originalHtml
          .replace(
            /<title>.*?<\/title>/,
            `<title>${page.title}</title>`
          )
          .replace(
            /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
            `<meta name="description" content="${page.description}" />`
          );

        html = html.replace(
          /<link\s+rel="canonical"[^>]*\/?>/,
          ""
        );

        html = html.replace(
          "</head>",
          `    <link rel="canonical" href="${url}" />\n  </head>`
        );

        const pageDir = path.join(outputDir, page.path);

        fs.mkdirSync(pageDir, { recursive: true });

        fs.writeFileSync(
          path.join(pageDir, "index.html"),
          html
        );
      });
    }
  };
}

export default defineConfig({
  plugins: [react(), basicSsl(), createPageEntries()],
  base: "/"
});
