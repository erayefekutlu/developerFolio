const {createHash} = require("crypto");
const fs = require("fs");
const path = require("path");

const output = path.resolve(process.env.BUILD_PATH || "build");
const index = path.join(output, "index.html");
const digest = (algorithm, text) =>
  algorithm + "-" + createHash(algorithm).update(text).digest("base64");

// Hash the final minified bytes. Only the two known bootstrap scripts may run inline.
const hashes = [];
const html = fs
  .readFileSync(index, "utf8")
  .replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi, (tag, attrs, code) => {
    if (attrs.includes("application/ld+json")) return tag;
    const src = attrs.match(/\bsrc="([^"]+)"/);
    if (!src) {
      if (
        !code.includes("portfolioLanguage") &&
        !code.includes("G-7M3Q5KGR3P")
      ) {
        throw new Error("Unexpected inline script in build");
      }
      hashes.push("'" + digest("sha256", code) + "'");
      return tag;
    }
    const file = path.basename(src[1]);
    const integrity = digest(
      "sha384",
      fs.readFileSync(path.join(output, "static/js", file))
    );
    return tag.replace(
      "<script",
      `<script data-cfasync="false" integrity="${integrity}"`
    );
  });
if (hashes.length !== 2)
  throw new Error("Missing language or Analytics script");

const policy = [
  "default-src 'none'",
  "base-uri 'none'",
  "object-src 'none'",
  "form-action 'self'",
  "frame-src 'none'",
  "worker-src 'none'",
  "manifest-src 'self'",
  "font-src 'self'",
  "script-src 'self' " +
    hashes.join(" ") +
    " https://www.googletagmanager.com https://static.cloudflareinsights.com",
  "style-src 'self'",
  "img-src 'self' data: https://avatars.githubusercontent.com https://*.google-analytics.com https://*.googletagmanager.com",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://cloudflareinsights.com",
  "upgrade-insecure-requests"
].join("; ");

const referrer = "strict-origin-when-cross-origin";
const headers = {
  "Content-Security-Policy": policy + "; frame-ancestors 'none'",
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains; preload",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": referrer,
  "Cross-Origin-Opener-Policy": "same-origin-allow-popups",
  "Cross-Origin-Embedder-Policy": "credentialless",
  "Cross-Origin-Resource-Policy": "same-origin"
};

fs.writeFileSync(index, html);
const rules = Object.entries(headers).map(
  ([name, value]) => `  ${name}: ${value}`
);
fs.writeFileSync(
  path.join(output, "_headers"),
  ["/*", "  ! Access-Control-Allow-Origin", ...rules, ""].join("\n")
);
