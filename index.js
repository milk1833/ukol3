const fs = require("fs");

try {
  const instrukce = fs.readFileSync("instrukce.txt", "utf8");
  const [zdroj, cil] = instrukce.trim().split(/\s+/);

  if (!zdroj || !cil) {
    console.log("Někde nastala chyba, zkontroluj soubory.");
    process.exit(1);
  }

  if (!fs.existsSync(zdroj)) {
    console.log("Zdrojový soubor neexistuje.");
    process.exit(1);
  }

  const obsah = fs.readFileSync(zdroj, "utf8");
  fs.writeFileSync(cil, obsah);

  console.log("Soubor byl úspěšně zkopírován.");
} catch (err) {
  console.log("Došlo k chybě:", err.message);
}