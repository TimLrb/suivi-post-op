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
    sheet.appendRow([
      "Date",
      "Intervention",
      "Amélioration",
      "Douleur avant (1-10)",
      "Douleur actuelle (1-10)",
      "Jours suivants douloureux",
      "Satisfaction prise en charge",
      "Remarques"
    ]);
    sheet.getRange(1, 1, 1, 8).setFontWeight("bold");
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(1, 160);
    sheet.setColumnWidth(8, 400);
  }
  return sheet;
}

function json_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
