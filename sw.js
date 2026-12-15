/* Service worker — Web Push (notifications téléphone) pour Ma Couronne & Le Trône,
   ET, depuis le 4 octobre 2026, l'application gardée sur le téléphone (maquette
   « Le Trône hors ligne », temps 2).

   CE QU'IL GARDE. `scripts/build-sites.mjs` remplace les deux repères
   ci-dessous à chaque construction : l'empreinte de la version, et la liste de
   ce qui fait l'application (la page, le code, les styles, les polices, les
   sceaux). Un `sw.js` qui change à chaque construction est ce qui installe la
   nouvelle version au téléphone. En développement, les repères restent tels
   quels et RIEN ne se garde : un poste de travail doit toujours voir le code
   frais.

   COMMENT IL SERT :
   · la page (navigation) : le réseau d'abord, quatre secondes au plus, puis
     la page gardée — en ligne on a toujours la dernière version, sans réseau
     le Trône s'ouvre quand même ;
   · le code et les styles (noms à empreinte, immuables) : ce qui est gardé
     d'abord, le réseau sinon ;
   · les images : gardées à mesure qu'on les voit ;
   · le reste — Supabase, les fonctions, version.json, un autre domaine — ne
     passe JAMAIS par lui : les données ont leur propre file d'attente.

   Uniquement la réception des notifications et le clic, pour le reste. */
const BUILD = "20261215092155";
const A_GARDER = ["./","assets/Abonnements-DTY7p2DH.css","assets/abonnements-DY_eb1pv.js","assets/Abonnements-Wcle2jkV.js","assets/Academie-JCIRiE3W.js","assets/Acces-C8ovgBHK.js","assets/accord-des-nouvelles-pur-DWHvEH0l.js","assets/afaire-AZZdCtxP.js","assets/AFaire-DLNUus1H.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-CRlEpxuI.js","assets/agents-donnees-DT6V8MeZ.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-BfyBILva.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-BgpoQpm4.js","assets/Analytics-BgdZWq48.js","assets/App-Cv2JmA9q.js","assets/Appels-txvnRFkB.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-BJMJYEpW.js","assets/Assistants-CKuDhoa_.css","assets/AtelierDesContenus-CayybRoY.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-BiTj0toM.js","assets/Aujourdhui-BtZc1-zk.js","assets/Aujourdhui-Dp9nF1cO.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-BOEne89k.js","assets/avant-le-fauteuil-lecture-_PeBoWgb.js","assets/AvantLeFauteuil-D5p0igQC.js","assets/avis-fiches--Wopx3y7.js","assets/avis-google-pont-Qm7blKhk.js","assets/AvisGoogle-BwUyKGMv.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-D3P4x8CE.js","assets/BadgeSuggere-z1PpgiqH.js","assets/besoins-D0iEPjnk.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-DfXjd-Sw.js","assets/bilan-B-bfPYR0.css","assets/bilan-DFC1nUQl.js","assets/BilanMensuel-DE97zAor.js","assets/Branches-BI1xH7hz.js","assets/bridges-CXGdV0tz.js","assets/browser-BzBbrBKd.js","assets/cagnotte-OlaupD0v.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-CGdxB_xw.js","assets/caisse-du-soir-CJINIiAS.js","assets/caisse-fluide-pur-IyIT976F.js","assets/Caisse-o0dCvPrL.js","assets/Caisses-Cu1OkEq3.js","assets/Calendrier-BdJNAKfe.js","assets/Calendrier-BiJY9Wdf.css","assets/calendrier-nQlK2qKV.js","assets/campagnes-pur-Bk2Vc3eG.js","assets/Carnet-CqG2QxSP.js","assets/carte-HpKZtPo7.js","assets/carte-_W_-xBPj.css","assets/CarteModal-B21FelLv.js","assets/CartesCadeaux-ACCGwHC6.js","assets/Catalogue-BTAb0sHE.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-DFH6e5IZ.js","assets/CentreDeCommande-CoTdYYGn.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-DTeEAv-J.js","assets/certificat-BcXoSbUg.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-B4_VIpKa.js","assets/ChiffreDesPrestations-BVd8ntkl.js","assets/Classement-BG-KS8Ks.js","assets/classement-CspgrNx-.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-_aJuJCrf.js","assets/cloture-du-jour-B-0Bjgi2.js","assets/ClotureDuTiroir-38VlZ5ol.js","assets/Coffre-DWWITlB_.js","assets/components-C0RN2a_T.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-BY9XlMpx.js","assets/Comptes-CuqKW_AL.js","assets/compteur-des-remises-pur-BjDRZai7.js","assets/consultation-CRW6QcWf.css","assets/consultation-YIzGR6IT.js","assets/Consultations-DkTenNsU.js","assets/ConsultationsVisios-CvjCGpSp.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-DJTO49Td.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-LSX5o9HJ.js","assets/Conversations-CXjYjxKm.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-BElM5yDM.js","assets/currency-Cd0clE4P.js","assets/Customers-Byq1cpnW.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-pxoq7QAl.js","assets/dates-CcPfXa84.js","assets/DemanderAPerle-6QJfJUE_.js","assets/DemanderAPerle-BD5NgCRN.css","assets/Demandes-DWm50udX.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-C95O2Q6L.js","assets/Depenses-DSNFWu8q.js","assets/depenses-saisie-CxTjss20.js","assets/devis-CAV7gAFQ.js","assets/devis-D-h_DLBj.css","assets/devis-remis-Brwy--wF.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-DkPUsqWm.js","assets/diagnostics-au-trone-D9AhKYVQ.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-DdWbgXrw.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-7xqlv-IA.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-GXHziJkM.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-BIPbR5kW.js","assets/Encaissements-Blv7eBGQ.js","assets/EnDirect-Cqb6uoWv.js","assets/enfants-Hkhe7oYl.js","assets/Engagements-BPXc8fUH.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-D7-NQXOD.js","assets/engagements-du-mois-Cmt36WD7.js","assets/EntreDeuxSeances-Dppu4ZTI.js","assets/Equilibre--J8OwDTB.css","assets/equilibre-du-dirigeant-CYN16Ght.js","assets/Equilibre-DxVezhSF.js","assets/es-_2i87tf9.js","assets/EtoileDeLAvent-Ds13zRkZ.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-Dr7RYROH.js","assets/facture-yLvbzTAd.js","assets/Factures-BUW5sTZj.js","assets/FenetreDeLAgent-Dzuv40iy.js","assets/FenetreDesCivilites-DG3EXZfA.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-nAPUoLiB.js","assets/Fil-CXe4Z3t8.js","assets/finances-C8x7Mn4-.css","assets/fon-DrdCro4d.js","assets/fournisseurs--hxnia0Q.js","assets/Fournisseurs-ChI8X4zl.js","assets/foyer-Cgf5EaIm.js","assets/Gerard-D6C4JWV8.js","assets/gerard-donnees-Dy9_boOY.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-BlVFKk6K.js","assets/gestes-du-dossier-Q6eMkTx5.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-44u19Rws.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-B1yIAtEy.js","assets/ia-centre-ChhSOtjE.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-CEE3MwaQ.js","assets/index.es-Cs7270-S.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-CujXAW_4.js","assets/jspdf.es.min-Bpc5VrEb.js","assets/JustePrix-DLlzT4yM.js","assets/kkiapay-B5PJV2sq.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-DWIqYIDp.js","assets/Laboratoire-Ddw-PpvC.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-Cl3RUXj4.js","assets/LaMargeReelle-BaYDOXt9.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-CFjdJ7uf.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/le-stock-pur-Ct5cJ25q.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-CkSCJTq_.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-C8s6ekBG.js","assets/les-paiements-CJCRKIw2.js","assets/LesPaiements-BfjnKJMa.js","assets/LesPaiements-C9cEZlne.css","assets/LettresAuDossier-D2cFCsYo.js","assets/LienMndPay-CAxYewao.js","assets/Marketing-DSvozOfJ.js","assets/MarketingBranche-DT0XRuZI.js","assets/Marque-BsB2qeaM.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-OfvQ3B2c.js","assets/message-du-foyer-pur-kHiPaB0H.js","assets/MesTaches-BehKTXxO.js","assets/MesTaches-Cc4XUDf6.css","assets/momo-C2ZVfV9J.js","assets/MonMois-BEDHc0VZ.js","assets/MonMois-BLe9pkni.css","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-DB-ni5yF.js","assets/objectifs-CjdEbfnk.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-ClDU_qkD.js","assets/Occupation-BiNUHbf_.js","assets/Occupation-DN4LWQ5V.css","assets/opale-BRzx-pLO.js","assets/opale-plafond-pur-Bwlpm_qq.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-ChjVzfHr.js","assets/PaieParMtn-D0X3lZAm.js","assets/paliers-Br3y2HEa.js","assets/Parametres-DXnJWF-J.js","assets/parcours-exYVVtL2.js","assets/Parrainages-gAHAPB_6.css","assets/Parrainages-h3mYvguG.js","assets/PassageAvantLeFauteuil-D9rundaY.js","assets/pdf-C5ZCYFyl.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-Ddh-ilRc.js","assets/Personnel-DLBLVuRb.js","assets/photo-ChdDXHXp.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-CJyWObky.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Pourboires-drI4k9_p.js","assets/Predictions-CB17wIFV.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-0Ea-ytPv.js","assets/Prets-nHDtrjpy.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-Be09AekY.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-DiD-0v_m.js","assets/previsions-pur-B8eZVHEX.js","assets/primes-de-seuil-pur-BrRBukSA.js","assets/processus-pur-BQfB0v1T.js","assets/Projets-B4O_e3TN.js","assets/projets-BDyh8sv7.js","assets/Projets-COO7WDEE.css","assets/projets-pur-2fUYbQuM.js","assets/protocoles-B68hNUK0.js","assets/purify.es-BwoZCkIS.js","assets/qr-DAaTXdoZ.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-OanMhHr8.js","assets/quiz-5qMPWZVi.js","assets/Rapport-B2A3FXS6.js","assets/Recommandations-DzpTZTwt.js","assets/regler-C_rO8z05.js","assets/regler-D6lVMcdf.css","assets/regler-par-fedapay-pur-C4K9BGfv.js","assets/releve-des-avis-CFvlRMUV.js","assets/SalonFoyer-DI6yIDn1.js","assets/sceau-BTsAhQKO.js","assets/secretariat-admin-Dw8-yEbe.js","assets/Secretariat-CwtYL5qE.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-DbdU59mU.js","assets/seuils-DeJq-K_U.css","assets/Signatures-bW20Ps_S.js","assets/SignerUnPdf-C8gKb5xA.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-DXPQRDka.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-DiwszBLn.js","assets/systeme-BT1eBXHN.css","assets/Tableau-B7AFF1-w.js","assets/tableau-de-bord-donnees-DdcLTrIn.js","assets/temps-D_mXweP1.js","assets/Textes-DLpOzRbT.css","assets/Textes-DulWGidr.js","assets/tiroirs-BE3eVcgA.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-CmFASdqE.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-B4CTytHC.js","assets/tpe-de-poche-pur-DhNW6dtF.js","assets/TpeDePoche-DZFi_KaD.js","assets/Tresorerie-BF0SJMBN.js","assets/Tresorerie-DZETscyM.css","assets/trone-C4uqb5f2.js","assets/trone-Cr-mI8cV.css","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-Cy8NChqQ.js","assets/useClotureDuJour-DIdHDwH_.js","assets/visios-BLQ1gkVw.js","assets/Vitrine-BNgNzLl-.js","assets/Vitrine-BWilTqQJ.css","assets/_admin-CfyWdkrd.js","assets/_contrat-BCAPTj7I.js","assets/_piece-Bzu1mkDx.js","assets/_reuni-9NhFrFjd.js","assets/_shared-gUojoTBU.js","assets/_signature-DgZ5YI4m.js","assets/_ui-BfZXYkOh.js","assets/_ui-DArw8I-7.css"];
const ACTIF = !BUILD.startsWith('__');
const CACHE_APP = `mnd-app-${BUILD}`;
const CACHE_IMAGES = 'mnd-images';
const DELAI_PAGE_MS = 4000;

const portee = () => self.registration.scope;

self.addEventListener('install', (event) => {
  self.skipWaiting();
  if (!ACTIF) return;
  /* UNE VERSION ENTIÈRE OU PAS DU TOUT — 4 octobre 2026. « Analytics ne
     s'ouvre pas hors ligne » (Yéman) : une copie à trous ne doit jamais
     remplacer une copie entière. Un seul fichier manqué (réseau coupé pendant
     l'installation) et cette version renonce ; l'ancienne reste en service,
     le navigateur réessaiera à la prochaine ouverture. */
  event.waitUntil((async () => {
    const c = await caches.open(CACHE_APP);
    const r = await Promise.allSettled(
      A_GARDER.map((u) => c.add(new Request(new URL(u, portee()).href, { cache: 'reload' }))),
    );
    if (r.some((x) => x.status === 'rejected')) {
      await caches.delete(CACHE_APP);
      throw new Error('copie incomplète, la version en place reste');
    }
  })());
});

/* LES DEUX VERSIONS D'AVANT RESTENT — 4 octobre 2026. Un Trône ouvert AVANT
   une mise en ligne continue de demander les fichiers de SA version pour les
   écrans qu'il n'a pas encore ouverts (Analytics) ; les effacer à l'instant où
   la nouvelle s'installe le laissait, hors ligne, sur « Unexpected error ».
   `caches.match` cherche dans toutes les copies : on garde les deux plus
   récentes en plus de celle-ci, les plus anciennes s'effacent. */
const VERSIONS_GARDEES = 2;
self.addEventListener('activate', (event) => event.waitUntil((async () => {
  if (ACTIF) {
    const autres = (await caches.keys())
      .filter((n) => n.startsWith('mnd-app-') && n !== CACHE_APP)
      .sort()
      .reverse();
    await Promise.all(autres.slice(VERSIONS_GARDEES).map((n) => caches.delete(n)));
  }
  await self.clients.claim();
})()));

const avecDelai = (promesse, ms) => new Promise((ok, ko) => {
  const t = setTimeout(() => ko(new Error('délai')), ms);
  promesse.then((r) => { clearTimeout(t); ok(r); }, (e) => { clearTimeout(t); ko(e); });
});

self.addEventListener('fetch', (event) => {
  if (!ACTIF) return;
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || !req.url.startsWith(portee())) return;
  if (/\/(version\.json|sw\.js)$/.test(url.pathname)) return;

  if (req.mode === 'navigate') {
    const page = new URL('./', portee()).href;
    event.respondWith((async () => {
      try {
        const r = await avecDelai(fetch(req), DELAI_PAGE_MS);
        if (r.ok && url.pathname === new URL(page).pathname) {
          /* LA PAGE NE SE GARDE QU'AVEC SON CODE (4 octobre 2026). Une page
             d'une version plus neuve que ce service appelle des fichiers
             qu'il n'a pas : la garder, c'était rouvrir hors ligne une page
             sans ses écrans. On la reconnaît à son script d'entrée. */
          const copie = r.clone();
          void copie.text().then(async (html) => {
            const entree = html.match(/assets\/[^"'?#\s]+\.js/);
            if (entree && !A_GARDER.includes(entree[0])) return;
            const c = await caches.open(CACHE_APP);
            await c.put(page, new Response(html, { headers: copie.headers }));
          }).catch(() => {});
        }
        return r;
      } catch (_e) {
        return (await caches.match(req)) || (await caches.match(page)) || Response.error();
      }
    })());
    return;
  }

  if (/\.(js|css|woff2)$/.test(url.pathname)) {
    event.respondWith((async () => {
      const gardee = await caches.match(req);
      if (gardee) return gardee;
      const r = await fetch(req);
      if (r.ok) { const c = await caches.open(CACHE_APP); void c.put(req, r.clone()); }
      return r;
    })());
    return;
  }

  /* LE PLAN POUR VENIR, LE RÉSEAU D'ABORD (20 novembre 2026). Il part chez les
     clientes : gardé comme les autres images, le plan d'avant une correction
     (l'adresse du 20 novembre) repartait une fois de plus de chaque appareil.
     En ligne, toujours le dernier, sans le cache du navigateur ; sans réseau,
     celui qu'on a. */
  if (url.pathname.includes('/assets/itineraire/')) {
    event.respondWith((async () => {
      const c = await caches.open(CACHE_IMAGES);
      try {
        const r = await avecDelai(fetch(req, { cache: 'no-cache' }), DELAI_PAGE_MS);
        if (r.ok) { void c.put(req, r.clone()); return r; }
        return (await c.match(req)) || r;
      } catch (_e) {
        return (await c.match(req)) || Response.error();
      }
    })());
    return;
  }

  if (/\.(png|jpe?g|webp|svg|gif|ico)$/.test(url.pathname)) {
    event.respondWith((async () => {
      const c = await caches.open(CACHE_IMAGES);
      const gardee = await c.match(req);
      const frais = fetch(req).then((r) => { if (r.ok) void c.put(req, r.clone()); return r; }).catch(() => null);
      return gardee || (await frais) || Response.error();
    })());
  }
});

/* ── LES NOTIFICATIONS ──
   Badge d'icône (Android/Samsung) : le SYSTÈME le dessine d'après le nombre de
   notifications encore dans le tiroir (l'API Badging n'existe pas sur Chrome Android).
   Stratégie : UNE seule notification à la fois (tag constant) → le badge ne dépasse
   jamais 1 ; on ne l'empile pas quand l'app est ouverte ; et on vide le tiroir à
   chaque reprise de l'app. */

const NOTI_TAG = 'mnd';


/* Referme toutes les notifications + efface le badge (desktop/iOS ; no-op Android). */
async function clearAll() {
  try {
    const notifs = await self.registration.getNotifications();
    for (const n of notifs) n.close();
  } catch (_e) { /* ignore */ }
  try { if (self.navigator && self.navigator.clearAppBadge) await self.navigator.clearAppBadge(); } catch (_e) { /* ignore */ }
}

/* Demande de nettoyage émise par l'app (ouverture / focus / reprise). */
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'mnd-clear') event.waitUntil(clearAll());
});

self.addEventListener('push', (event) => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch (_e) { data = { body: event.data && event.data.text() }; }
  event.waitUntil((async () => {
    /* App ouverte/visible : ne pas empiler de notification (le badge ne monte pas) —
       juste nettoyer ; l'app affiche déjà l'événement dans sa cloche. */
    const wins = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    if (wins.some((w) => w.visibilityState === 'visible')) { await clearAll(); return; }

    const title = data.title || 'Maison MND';
    await self.registration.showNotification(title, {
      body: data.body || '',
      icon: data.icon || '/couronne/assets/monograms/mono-copper.png',
      badge: data.badge || '/couronne/assets/monograms/mono-copper.png',
      tag: NOTI_TAG,      // tag constant → une seule notification dans le tiroir
      renotify: true,
      data: { url: data.url || '/couronne/' },
    });
  })());
});

/* L'URL du clic ne quitte JAMAIS notre origine — défense en profondeur. Un push
   ne s'émet qu'avec la clé VAPID privée (serveur), donc `data.url` n'est pas
   atteignable par un tiers ; mais on ne navigue quand même que vers une adresse
   de même origine, et l'on retombe sinon sur l'accueil de Ma Couronne. */
function urlSure(brut) {
  try {
    const u = new URL(brut, self.location.origin);
    return u.origin === self.location.origin ? u.href : '/couronne/';
  } catch (_e) { return '/couronne/'; }
}

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url = urlSure((event.notification.data && event.notification.data.url) || '/couronne/');
  event.waitUntil((async () => {
    await clearAll();
    const wins = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const w of wins) {
      if ('focus' in w) { try { w.navigate(url); } catch (_e) { /* ignore */ } return w.focus(); }
    }
    if (self.clients.openWindow) return self.clients.openWindow(url);
  })());
});
