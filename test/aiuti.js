// Aiuti per i test: costruisce il sito in una cartella temporanea.
import { execFile } from "node:child_process";
import { mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

// Su Windows "npx" è un file .cmd e execFile non lo avvia: si lancia Eleventy direttamente con Node.
const ELEVENTY = resolve("node_modules", "@11ty", "eleventy", "cmd.cjs");

export async function costruisci({ contenuti, prefisso = "/", sitoUrl = "" }) {
  const uscita = await mkdtemp(join(tmpdir(), "portfolio-"));
  await new Promise((risolvi, rifiuta) => {
    execFile(
      process.execPath,
      [ELEVENTY, `--output=${uscita}`, "--quiet"],
      { env: { ...process.env, CONTENUTI: contenuti, PATH_PREFIX: prefisso, SITO_URL: sitoUrl } },
      (errore, stdout, stderr) => {
        if (errore) rifiuta(new Error(`Costruzione fallita:\n${stderr}\n${stdout}`));
        else risolvi();
      }
    );
  });
  return uscita;
}
