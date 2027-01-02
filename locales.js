'use strict';

// (A)-class Italy-specific app: UI supports native Italian (it) + English (en).
// Unsupported primary browser languages fall back to English per webapp-kit/languages.md.
const messages = {
  "en": {
    "name": "English",
    "appTitle": "IT TFR Severance & Fund",
    "regionBadge": "IT Only",
    "language": "Language",
    "auto": "Automatic",
    "help": "Help & Rules",
    "close": "Close",
    "heroLabel": "Net after-tax advantage at exit",
    "statusFundLeads": "Fondo Pensione leads",
    "statusTfrLeads": "TFR in company leads",
    "statusEven": "Near break-even",
    "heroSub": "Year {y}: Fund tax {fRate}% vs TFR separate IRPEF {tRate}%",
    "tfrNetLabel": "TFR in company (net)",
    "fundNetLabel": "Fondo Pensione (net)",
    "annualTfrLabel": "Annual TFR accrual",
    "ralLabel": "Gross annual salary — RAL (€)",
    "yearsLabel": "Horizon (years)",
    "yearsUnit": "yr",
    "istatLabel": "ISTAT FOI inflation (%/yr)",
    "retLabel": "Fund gross return (%/yr)",
    "matchLabel": "Contribution scenario",
    "matchTfrOnly": "TFR only (0% extra)",
    "matchCcnl": "+1.5% CCNL employer match",
    "chartTitle": "Net Payout Trajectory (Year 1–{y})",
    "chartLegendFund": "Fondo Pensione (net)",
    "chartLegendTfr": "TFR in company (net)",
    "breakEvenTag": "Break-even: Year {y}",
    "noBreakEvenTag": "No crossover in horizon",
    "inspectLabel": "Inspect exit at year",
    "bdTfrStock": "TFR gross + reval.",
    "revalIncluded": "17% reval. tax already deducted",
    "bdTfrTax": "TFR exit tax (IRPEF)",
    "bdFundStock": "Fund gross + return",
    "gainIncluded": "20% gain tax already deducted",
    "bdFundTax": "Fund exit tax",
    "share": "Share",
    "reset": "Reset",
    "shareCopied": "Comparison summary copied.",
    "shareFailed": "Unable to share or copy. Select text on screen.",
    "resetDone": "Inputs reset.",
    "undo": "Undo",
    "lawReviewBanner": "2026 statutory constants are due for review ({date}). Calculator remains open for reference.",
    "disclaimerShort": "Local estimate only (Italy 2025–2026 rules). Not official tax, legal, or financial advice.",
    "irpefHeading": "IRPEF Tax Brackets (Separate Tax)",
    "irpef2026": "2026 Law (23% / 33% / 43%)",
    "irpef2025": "2025 Law (23% / 35% / 43%)",
    "inpsHeading": "Statutory 0.50% INPS Deduction (L. 297/82)",
    "inpsOn": "Deduct 0.50% INPS (6.91% net accrual)",
    "inpsOff": "Gross RAL / 13.5 only (7.41% accrual)",
    "rulesNote": "TFR in company accrues at RAL / 13.5 and revalues at 1.5% + 75% ISTAT FOI (17% annual tax on revaluation; principal taxed at exit via Art. 19 TUIR separate IRPEF). Fondo Pensione returns are taxed at 20% yearly (12.5% on gov bonds), while conferred principal is taxed at exit at 15% down to 9% (-0.30%/yr after year 15).",
    "regionHeading": "Applicable Region & Disclaimer",
    "regionNotice": "Designed strictly for Italian employee TFR & Fondo Pensione rules (IT). Constants reflect Art. 2120 c.c., Art. 19 TUIR, L. 190/2014, D.Lgs. 252/2005, and 2025–2026 Italian Budget Law IRPEF brackets. Local estimate only — confirm actual figures with your payroll, CAF, or pension fund.",
    "pastTitle": "Version history",
    "pastCurrent": "Current version",
    "pastHint": "Open a fixed version in a new tab with separate settings, or download its HTML file. Your current app stays unchanged.",
    "openPast": "Open",
    "savePast": "Download",
    "pastAll": "Show all versions",
    "pastLoading": "Loading…",
    "pastEmpty": "No earlier versions available.",
    "pastUnavailable": "Connect to the internet and reopen version history to retry.",
    "installApple": "In Safari, tap Share → Add to Home Screen → Add.",
    "installAndroid": "In Chrome, open the ⋮ menu and choose Install or Add to Home screen. Follow the prompts.",
    "download": "Download offline HTML",
    "browserUpdates": "Your browser checks for updates when you open this page.",
    "updates": "To update this installed app, select “Check for updates and install”. The new version takes effect next time you open it.",
    "downloadHelp": "Save the current version as an offline HTML file. This does not update the installed app. Download again for a newer version.",
    "fixedVersion": "The HTML file never updates itself, even online. Download it again for a newer version.",
    "author": "TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.",
    "moreApps": "More apps by TaiOne ↗",
    "feedback": "Report issue / suggestion / wish",
    "checkUpdate": "Check for updates and install",
    "checking": "Checking…",
    "latest": "Already up to date.",
    "updated": "Update saved. It will apply next time you open the app.",
    "updateFailed": "Update failed. Try again when online.",
    "summaryTemplate": "IT TFR vs Fondo Pensione ({years}y · RAL €{ral})\nTFR in company (net): €{tfrNet} (IRPEF {tfrRate}%)\nFondo Pensione (net): €{fundNet} (Exit tax {fundRate}%)\nDifference: {diff} · ISTAT {istat}% · Fund {ret}%/yr",
    "shareApp": "Share this app"
  },
  "it": {
    "name": "Italiano",
    "appTitle": "Calcolatore TFR e Fondo",
    "regionBadge": "Solo Italia (IT)",
    "language": "Lingua",
    "auto": "Automatica",
    "help": "Guida e Normativa",
    "close": "Chiudi",
    "heroLabel": "Vantaggio netto stimato a scadenza",
    "statusFundLeads": "Conviene il Fondo Pensione",
    "statusTfrLeads": "Conviene il TFR in azienda",
    "statusEven": "Sostanziale pareggio",
    "heroSub": "Anno {y}: Aliquota Fondo {fRate}% vs IRPEF separata TFR {tRate}%",
    "tfrNetLabel": "TFR in azienda (netto)",
    "fundNetLabel": "Fondo Pensione (netto)",
    "annualTfrLabel": "Accantonamento annuo TFR",
    "ralLabel": "Retribuzione Annua Lorda — RAL (€)",
    "yearsLabel": "Orizzonte (anni)",
    "yearsUnit": "anni",
    "istatLabel": "Inflazione ISTAT FOI (%/anno)",
    "retLabel": "Rendimento lordo Fondo (%/anno)",
    "matchLabel": "Scenario contributivo",
    "matchTfrOnly": "Solo TFR (0% extra)",
    "matchCcnl": "+1,5% contributo datore CCNL",
    "chartTitle": "Andamento capitale netto (Anni 1–{y})",
    "chartLegendFund": "Fondo Pensione (netto)",
    "chartLegendTfr": "TFR in azienda (netto)",
    "breakEvenTag": "Pareggio: Anno {y}",
    "noBreakEvenTag": "Nessun incrocio nel periodo",
    "inspectLabel": "Ispeziona uscita all'anno",
    "bdTfrStock": "TFR lordo + rival.",
    "revalIncluded": "Imp. 17% rival. già detratta",
    "bdTfrTax": "Imposta uscita TFR (IRPEF)",
    "bdFundStock": "Fondo lordo + rend.",
    "gainIncluded": "Imp. 20% rend. già detratta",
    "bdFundTax": "Imposta di uscita",
    "share": "Condividi",
    "reset": "Ripristina",
    "shareCopied": "Riepilogo copiato negli appunti.",
    "shareFailed": "Impossibile condividere o copiare. Seleziona il testo sullo schermo.",
    "resetDone": "Valori ripristinati.",
    "undo": "Annulla",
    "lawReviewBanner": "Le costanti normative 2026 richiedono verifica ({date}). Il calcolo resta aperto come riferimento.",
    "disclaimerShort": "Solo stima locale (normativa Italia 2025–2026). Non costituisce consulenza fiscale, legale o finanziaria.",
    "irpefHeading": "Scaglioni IRPEF (Tassazione separata)",
    "irpef2026": "Legge di Bilancio 2026 (23% / 33% / 43%)",
    "irpef2025": "Normativa 2025 (23% / 35% / 43%)",
    "inpsHeading": "Contributo INPS 0,50% (L. 297/82)",
    "inpsOn": "Deduci 0,50% INPS (6,91% netto annuo)",
    "inpsOff": "Solo RAL / 13,5 lordo (7,41% annuo)",
    "rulesNote": "Il TFR in azienda matura a RAL / 13,5 e si rivaluta dell'1,5% + 75% ISTAT FOI (imposta sostitutiva 17% annua sulla rivalutazione; capitale tassato all'uscita con IRPEF separata ex Art. 19 TUIR). Nel Fondo Pensione i rendimenti scontano il 20% annuo (12,5% su titoli di Stato), mentre il capitale conferito è tassato all'uscita dal 15% al 9% (-0,30%/anno oltre il 15° anno).",
    "regionHeading": "Area applicabile e Disclaimer",
    "regionNotice": "Progettato esclusivamente per la normativa italiana su TFR e previdenza complementare (IT). Costanti basate su Art. 2120 c.c., Art. 19 TUIR, L. 190/2014, D.Lgs. 252/2005 e scaglioni IRPEF 2025–2026. Stima puramente indicativa in locale: verifica i dati esatti con busta paga, CAF o fondo pensione.",
    "pastTitle": "Versioni precedenti",
    "pastCurrent": "Versione attuale",
    "pastHint": "Apri una versione fissa in un'altra scheda con impostazioni separate oppure scarica il file HTML. L'app attuale non cambia.",
    "openPast": "Apri",
    "savePast": "Scarica",
    "pastAll": "Mostra tutte le versioni",
    "pastLoading": "Caricamento…",
    "pastEmpty": "Nessuna versione precedente disponibile.",
    "pastUnavailable": "Collegati a Internet e riapri la cronologia per riprovare.",
    "installApple": "In Safari, tocca Condividi → Aggiungi alla schermata Home → Aggiungi.",
    "installAndroid": "In Chrome, apri il menu ⋮ e scegli Installa o Aggiungi a schermata Home, poi segui le istruzioni.",
    "download": "Scarica HTML offline",
    "browserUpdates": "Il browser verifica gli aggiornamenti ogni volta che apri questa pagina.",
    "updates": "Per aggiornare l'app installata, premi «Verifica aggiornamenti e installa». La nuova versione sarà attiva al prossimo avvio.",
    "downloadHelp": "Salva la versione attuale come file HTML offline. Non aggiorna l'app installata; scaricalo di nuovo per le versioni successive.",
    "fixedVersion": "Questo file HTML non si aggiorna da solo, nemmeno online. Scaricalo di nuovo per una versione più recente.",
    "author": "TaiOne richiama Taiwan. Se questi piccoli strumenti ti semplificano la giornata, spero ti facciano conoscere un po' di più Taiwan.",
    "moreApps": "Altre app di TaiOne ↗",
    "feedback": "Segnala problema / suggerimento",
    "checkUpdate": "Verifica aggiornamenti e installa",
    "checking": "Verifica in corso…",
    "latest": "Sei già all'ultima versione.",
    "updated": "Aggiornamento salvato. Si applicherà alla prossima apertura.",
    "updateFailed": "Aggiornamento non riuscito. Riprova quando sei online.",
    "summaryTemplate": "TFR vs Fondo Pensione ({years} anni · RAL €{ral})\nTFR in azienda (netto): €{tfrNet} (IRPEF {tfrRate}%)\nFondo Pensione (netto): €{fundNet} (Aliquota uscita {fundRate}%)\nDifferenza: {diff} · ISTAT {istat}% · Fondo {ret}%/anno",
    "shareApp": "Condividi questa app"
  }
};

function matchLanguage(tag) {
  if (!tag) return;
  const [base] = String(tag).toLowerCase().replaceAll('_', '-').split('-');
  if (Object.hasOwn(messages, base)) return base;
}

function detectLanguage(preferences, language) {
  const primary = preferences?.[0] || language;
  return matchLanguage(primary) || 'en';
}


/* taione-share-result-i18n */
;(function(){
  var _sr = {"en":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"zh-TW":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-HK":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-CN":{"shareResult":"分享结果","shareCopied":"已复制试算结果与链接"},"ja":{"shareResult":"結果を共有","shareCopied":"試算結果とリンクをコピーしました"},"ko":{"shareResult":"결과 공유","shareCopied":"계산 결과와 링크를 복사했습니다"},"de":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"fr":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"es":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"pt":{"shareResult":"Compartilhar resultado","shareCopied":"Resultado e link copiados"},"it":{"shareResult":"Condividi risultato","shareCopied":"Risultato e link copiati"},"nl":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"sv":{"shareResult":"Dela resultat","shareCopied":"Resultat och länk kopierade"},"da":{"shareResult":"Del resultat","shareCopied":"Resultat og link kopieret"},"nb":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"no":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"pl":{"shareResult":"Udostępnij wynik","shareCopied":"Skopiowano wynik i link"},"ar":{"shareResult":"مشاركة النتيجة","shareCopied":"تم نسخ النتيجة والرابط"},"hi":{"shareResult":"परिणाम साझा करें","shareCopied":"परिणाम और लिंक कॉपी किए गए"},"id":{"shareResult":"Bagikan Hasil","shareCopied":"Hasil & tautan disalin"},"ms":{"shareResult":"Kongsi Hasil","shareCopied":"Hasil & pautan disalin"},"th":{"shareResult":"แชร์ผลลัพธ์","shareCopied":"คัดลอกผลลัพธ์และลิงก์แล้ว"},"vi":{"shareResult":"Chia sẻ kết quả","shareCopied":"Đã sao chép kết quả và liên kết"},"fil":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"ru":{"shareResult":"Поделиться","shareCopied":"Результат и ссылка скопированы"},"tr":{"shareResult":"Sonucu Paylaş","shareCopied":"Sonuç ve bağlantı kopyalandı"},"bn":{"shareResult":"ফলাফল শেয়ার করুন","shareCopied":"ফলাফল ও লিঙ্ক কপি হয়েছে"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _t = _sr[_k] || _sr[_k.split('-')[0]] || _sr.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.shareResult) _add.shareResult = _t.shareResult;
      if (!_o.shareCopied) _add.shareCopied = _t.shareCopied;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();
if (typeof module !== 'undefined') module.exports = { messages, matchLanguage, detectLanguage };
