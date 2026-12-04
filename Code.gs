/**
 * Dr Lerebour — Suivi post-opératoire
 * Script Google Apps Script : enregistre les réponses du questionnaire
 * dans un Google Sheets.
 *
 * INSTALLATION (voir README.md pour le pas-à-pas complet) :
 * 1. Créer un Google Sheets nommé « Suivi post-opératoire ».
 * 2. Menu Extensions → Apps Script, coller ce fichier entier.
 * 3. Modifier ACCESS_TOKEN ci-dessous (même valeur que dans index.html).
 * 4. Déployer → Nouveau déploiement → type « Application Web »
 *    - Exécuter en tant que : Moi
 *    - Accès : Tout le monde
 * 5. Copier l'URL fournie et la coller dans index.html (WEBAPP_URL).
 */

var ACCESS_TOKEN = "REMPLACER_PAR_UN_CODE_SECRET";

var SHEET_NAME = "Réponses";

var COLORS = {
  headerBg: "#0d6efd",
  headerFg: "#ffffff",
  bandOdd: "#eaf3fb",
  bandEven: "#ffffff",
  border: "#c6d4de"
};

/** Menu affiché à l'ouverture du tableur. */
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu("🎨 Suivi")
    .addItem("Mettre en forme le tableau", "formaterTableau")
    .addToUi();
}

/**
 * Mise en forme complète de l'onglet « Réponses » :
 * en-tête bleu, lignes alternées, dates lisibles, largeurs ajustées.
 * À lancer depuis le menu 🎨 Suivi (ou exécuter dans l'éditeur).
 */
function formaterTableau() {
  var sheet = getSheet_();
  var lastCol = HEADERS.length;
  var lastRow = Math.max(sheet.getLastRow(), 1);

  // En-tête (met aussi à jour les intitulés si le formulaire évolue)
  sheet.getRange(1, 1, 1, lastCol).setValues([HEADERS]);
  var header = sheet.getRange(1, 1, 1, lastCol);
  header.setBackground(COLORS.headerBg)
    .setFontColor(COLORS.headerFg)
    .setFontWeight("bold")
    .setVerticalAlignment("middle")
    .setWrap(true);
  sheet.setRowHeight(1, 40);
  sheet.setFrozenRows(1);

  // Lignes alternées (réinitialise puis applique)
  if (sheet.getRowBandingRanges && sheet.getBandings().length) {
    sheet.getBandings().forEach(function (b) { b.remove(); });
  }
  if (lastRow > 1) {
    var body = sheet.getRange(2, 1, lastRow - 1, lastCol);
    body.setBackground(null);
    for (var r = 2; r <= lastRow; r++) {
      sheet.getRange(r, 1, 1, lastCol).setBackground((r % 2 === 0) ? COLORS.bandOdd : COLORS.bandEven);
    }
  }

  // Format de date lisible sur toute la colonne A
  sheet.getRange("A2:A").setNumberFormat("dd/mm/yyyy hh:mm");

  // Largeurs de colonnes
  sheet.setColumnWidth(1, 150);   // Date
  sheet.setColumnWidth(2, 120);   // Nom (3 lettres)
  sheet.setColumnWidth(3, 150);   // Date de naissance
  sheet.setColumnWidth(4, 240);   // Intervention
  sheet.setColumnWidth(5, 170);   // Amélioration
  sheet.setColumnWidth(6, 130);   // Douleur avant
  sheet.setColumnWidth(7, 140);   // Douleur actuelle
  sheet.setColumnWidth(8, 150);   // Jours douloureux
  sheet.setColumnWidth(9, 170);   // Satisfaction
  sheet.setColumnWidth(10, 420);  // Remarques

  // Bordures fines + centrage des colonnes de notes oui/non et échelles
  sheet.getRange(1, 1, lastRow, lastCol)
    .setBorder(true, true, true, true, true, true, COLORS.border, SpreadsheetApp.BorderStyle.SOLID);
  sheet.getRange(2, 6, Math.max(lastRow - 1, 1), 4)
    .setHorizontalAlignment("center");
  sheet.getRange(2, 1, Math.max(lastRow - 1, 1), lastCol)
    .setVerticalAlignment("middle");

  SpreadsheetApp.getUi && sheet && SpreadsheetApp.getActive().toast("Tableau mis en forme ✓", "🎨 Suivi", 5);
}

function doGet() {
  return json_({ status: "ok", service: "suivi-post-operatoire" });
}

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);

    if (data.token !== ACCESS_TOKEN || ACCESS_TOKEN === "REMPLACER_PAR_UN_CODE_SECRET") {
      return json_({ status: "unauthorized" });
    }

    var sheet = getSheet_();
    sheet.appendRow([
      new Date(),
      String(data.nom || "").toUpperCase(),
      String(data.naissance || "").replace(/^(\d{4})-(\d{2})-(\d{2})$/, "$3/$2/$1"),
      String(data.intervention || ""),
      String(data.amelioration || ""),
      String(data.douleur_avant || ""),
      String(data.douleur_actuelle || ""),
      String(data.suite_douloureuse || ""),
      String(data.satisfaction || ""),
      String(data.remarques || "")
    ]);

    return json_({ status: "ok" });
  } catch (err) {
    return json_({ status: "error", message: String(err) });
  }
}

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(HEADERS);
  }
  return sheet;
}

function json_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
