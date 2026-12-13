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
      "Meet Mandeep S. Bhatti, CPA, CA, and learn about the experience and personal approach behind Rockwood Accounting & Tax Services."
  },
  {
    path: "services",
    title: "Accounting & Tax Services | Rockwood Accounting & Tax Services",
    description:
      "Explore accounting, business advisory, estate and trust, tax preparation, bookkeeping, and payroll services from Rockwood Accounting."
  },
  {
    path: "contact",
    title: "Contact | Rockwood Accounting & Tax Services",
    description:
      "Contact Rockwood Accounting & Tax Services in Rockwood, Ontario to discuss accounting, tax, bookkeeping or payroll support."
  },
  {
    path: "careers",
    title: "Careers | Rockwood Accounting & Tax Services",
    description:
      "Learn about career opportunities at Rockwood Accounting & Tax Services, including seasonal, part-time receptionist positions."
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