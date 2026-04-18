import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const DATA_PATH = path.join(ROOT, "lib", "data.js");
const OUTPUT_DIR = path.join(ROOT, "public", "images", "mathematicians");
const MANIFEST_PATH = path.join(OUTPUT_DIR, "manifest.json");

const TITLE_OVERRIDES = {
  "The Bernoullis": "Bernoulli_family",
  "al-Khwārizmī": "Muhammad_ibn_Musa_al-Khwarizmi",
  "L. E. J. Brouwer": "L._E._J._Brouwer",
  "W. V. D. Hodge": "W._V._D._Hodge",
  "G. H. Hardy": "G._H._Hardy",
  "János Bolyai": "János_Bolyai",
  "Évariste Galois": "Évariste_Galois",
  "Sofya Kovalevskaya": "Sofia_Kovalevskaya",
  "Pafnuty Chebyshev": "Pafnuty_Chebyshev",
  "Camille Jordan": "Camille_Jordan",
  "Élie Joseph Cartan": "Élie_Cartan",
  "Émile Borel": "Émile_Borel",
  "Wacław Sierpiński": "Wacław_Sierpiński",
  "André Weil": "André_Weil",
  "Nicolas Bourbaki": "Nicolas_Bourbaki"
};

async function readMathematicians() {
  const text = await fs.readFile(DATA_PATH, "utf8");
  const blockMatch = text.match(/const mathematicians = \[(.*?)\n\];/s);
  if (!blockMatch) {
    throw new Error("Could not find mathematicians block in lib/data.js");
  }

  return [...blockMatch[1].matchAll(/\{[\s\S]*?id:\s*"([^"]+)"[\s\S]*?title:\s*"([^"]+)"/g)].map(
    (match) => ({
      id: match[1],
      title: match[2]
    })
  );
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchWithRetry(url, responseType = "json", attempt = 0) {
  const response = await fetch(url, {
    headers: {
      "user-agent": "MathematicsAtlasImageFetcher/1.0 (local project script)"
    }
  });

  if (response.status === 429 && attempt < 6) {
    const delayMs = 1500 * (attempt + 1);
    await sleep(delayMs);
    return fetchWithRetry(url, responseType, attempt + 1);
  }

  if (!response.ok) {
    throw new Error(`Request failed (${response.status}) for ${url}`);
  }

  if (responseType === "buffer") {
    const arrayBuffer = await response.arrayBuffer();
    return Buffer.from(arrayBuffer);
  }

  return response.json();
}

async function fetchJson(url) {
  return fetchWithRetry(url, "json");
}

async function resolvePageImage(pageTitle) {
  const pageUrl =
    "https://en.wikipedia.org/w/api.php?action=query&format=json&formatversion=2" +
    `&prop=pageimages&piprop=thumbnail|original|name&pithumbsize=1200&titles=${encodeURIComponent(pageTitle)}`;
  const pageData = await fetchJson(pageUrl);
  const page = pageData?.query?.pages?.[0];

  if (page?.thumbnail?.source || page?.original?.source) {
    return {
      resolvedTitle: page.title,
      imageUrl: page.thumbnail?.source || page.original?.source
    };
  }

  const searchUrl =
    "https://en.wikipedia.org/w/api.php?action=query&format=json&formatversion=2" +
    `&list=search&srlimit=1&srnamespace=0&srsearch=${encodeURIComponent(pageTitle)}`;
  const searchData = await fetchJson(searchUrl);
  const result = searchData?.query?.search?.[0];

  if (!result?.title) {
    return null;
  }

  const fallbackUrl =
    "https://en.wikipedia.org/w/api.php?action=query&format=json&formatversion=2" +
    `&prop=pageimages&piprop=thumbnail|original|name&pithumbsize=1200&titles=${encodeURIComponent(result.title)}`;
  const fallbackData = await fetchJson(fallbackUrl);
  const fallbackPage = fallbackData?.query?.pages?.[0];

  if (!fallbackPage?.thumbnail?.source && !fallbackPage?.original?.source) {
    return null;
  }

  return {
    resolvedTitle: fallbackPage.title,
    imageUrl: fallbackPage.thumbnail?.source || fallbackPage.original?.source
  };
}

async function fetchBuffer(url) {
  return fetchWithRetry(url, "buffer");
}

async function main() {
  await fs.mkdir(OUTPUT_DIR, { recursive: true });
  const mathematicians = await readMathematicians();
  const manifest = [];
  const failures = [];

  for (const mathematician of mathematicians) {
    const pageTitle = TITLE_OVERRIDES[mathematician.title] || mathematician.title;
    const outputPath = path.join(OUTPUT_DIR, `${mathematician.id}.png`);
    process.stdout.write(`Fetching ${mathematician.title}... `);

    try {
      try {
        await fs.access(outputPath);
        console.log("cached");
        continue;
      } catch {}

      const resolved = await resolvePageImage(pageTitle);
      if (!resolved?.imageUrl) {
        failures.push({ ...mathematician, reason: "No Wikipedia page image found" });
        console.log("missing");
        continue;
      }

      const imageBuffer = await fetchBuffer(resolved.imageUrl);

      await sharp(imageBuffer)
        .resize({
          width: 720,
          height: 900,
          fit: "cover",
          position: "attention"
        })
        .png()
        .toFile(outputPath);

      manifest.push({
        ...mathematician,
        pageTitle: resolved.resolvedTitle,
        imageUrl: resolved.imageUrl,
        localPath: `images/mathematicians/${mathematician.id}.png`
      });
      console.log("done");
    } catch (error) {
      failures.push({ ...mathematician, reason: error.message });
      console.log("failed");
    }
  }

  await fs.writeFile(
    MANIFEST_PATH,
    JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        count: manifest.length,
        missing: failures.length,
        items: manifest,
        failures
      },
      null,
      2
    )
  );

  console.log(`Saved ${manifest.length} images. Missing ${failures.length}.`);
  if (failures.length) {
    console.log("Missing entries:");
    for (const failure of failures) {
      console.log(`- ${failure.title}: ${failure.reason}`);
    }
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
