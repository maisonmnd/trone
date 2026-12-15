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
const BUILD = "20261215102433";
const A_GARDER = ["./","assets/Abonnements-BaGLo5R8.js","assets/Abonnements-DTY7p2DH.css","assets/abonnements-DWF8BGE3.js","assets/Academie-DRru2jSE.js","assets/Acces-BddGpqO1.js","assets/accord-des-nouvelles-pur-DWHvEH0l.js","assets/afaire-Bwi0BJr1.js","assets/AFaire-CuTcYOUO.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-C0dU8r_u.js","assets/agents-donnees-AYP2Vt0m.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-HrRHVv4C.js","assets/AlbumDeLaTete-CZWc7rx9.js","assets/Analytics-STwp3Wrg.js","assets/App-CcQoPmjk.js","assets/Appels-BvXHwh3a.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CKuDhoa_.css","assets/Assistants-DYntOyBZ.js","assets/AtelierDesContenus-BvKBChZO.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-DOIE2rIV.js","assets/Aujourdhui-1isuAJAd.js","assets/Aujourdhui-B4H-0DVn.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-DWxVauqb.js","assets/avant-le-fauteuil-lecture-BR8p8u_D.js","assets/AvantLeFauteuil-C-3t-UsR.js","assets/avis-fiches-PXAYbEqC.js","assets/avis-google-pont-B6GdWV0y.js","assets/AvisGoogle-C8EF9jlP.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-DZUD5caL.js","assets/BadgeSuggere-C9iArBsX.js","assets/besoins-CeuLbgLx.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-D5EuPVMr.js","assets/bilan-B-bfPYR0.css","assets/bilan-B3I8ZACu.js","assets/BilanMensuel-BpV0iUvb.js","assets/Branches-Bz7W0K6M.js","assets/bridges-DdpE_9bK.js","assets/browser-BzBbrBKd.js","assets/cagnotte-C0Kh-i2T.js","assets/Caisse-B1wiDOi4.js","assets/caisse-du-jour-pur-BTeOQau1.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-soir-BvWhAqE4.js","assets/caisse-fluide-pur-aSHJGq7Y.js","assets/Caisses-BjO2LnOJ.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-CoGVHD89.js","assets/calendrier-nQlK2qKV.js","assets/campagnes-pur-DCafq57o.js","assets/Carnet-BNnVUsBA.js","assets/carte-p-3lIlHD.js","assets/carte-_W_-xBPj.css","assets/CarteModal-BHX9TdoF.js","assets/CartesCadeaux-CozL1Q_t.js","assets/catalogue-pur-iba9InCO.js","assets/Catalogue-yl_YBNUZ.js","assets/ce-qu-elle-prend-pur-BfpzuF20.js","assets/CentreDeCommande-BvHNqvb3.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-BJH5G00R.js","assets/certificat-Dsnepi9b.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-D51pd5mB.js","assets/ChiffreDesPrestations-Daz-GpiX.js","assets/Classement-BOM89X6R.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/classement-XWnM945c.js","assets/client-DZV32PcY.js","assets/cloture-du-jour-B1J7mM2c.js","assets/ClotureDuTiroir-Dc7VzZTY.js","assets/Coffre-BNPqSYSM.js","assets/components-D6ZzobEo.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-H5FCfLj8.js","assets/Comptes-BRhYTQq4.js","assets/compteur-des-remises-pur-DnH123Lf.js","assets/consultation-BsATec3j.js","assets/consultation-CRW6QcWf.css","assets/Consultations-Ce4gseFB.js","assets/ConsultationsVisios-BzJqou4n.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-C88tN0lo.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-Dd5Do7Sc.js","assets/Conversations-D4WwB5Zo.css","assets/Conversations-t-0HCPnr.js","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-BfkozUJ1.js","assets/currency-Cd0clE4P.js","assets/Customers-B2kupvBt.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-BUX7j4qW.js","assets/dates-5onSQgYd.js","assets/DemanderAPerle-B-EUfcR0.js","assets/DemanderAPerle-BD5NgCRN.css","assets/Demandes-B16AhfbF.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-XwpLTKWn.js","assets/Depenses-CHY_bpMQ.js","assets/depenses-saisie-trAHPNS3.js","assets/devis-CvWSaqBy.js","assets/devis-D-h_DLBj.css","assets/devis-remis-B20XMyei.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-CqRh8YOH.js","assets/diagnostics-au-trone-DhNV90ri.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-CoNwkjC7.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-Nl2_UxSz.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-hpNoPebY.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-C1jgL3mt.js","assets/Encaissements-C8k8PTRH.js","assets/EnDirect-CWr9qUa5.js","assets/enfants-N5nzQx7f.js","assets/Engagements-BK2BbDPo.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-B7gt9pw6.js","assets/engagements-du-mois-dcYZC1SG.js","assets/EntreDeuxSeances-CPzGy_Q3.js","assets/Equilibre--J8OwDTB.css","assets/Equilibre-Dpv7FroW.js","assets/equilibre-du-dirigeant-Ci-gnMrH.js","assets/es-C6T6F9qO.js","assets/EtoileDeLAvent-BZ4AWFmf.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-DLgTxhE1.js","assets/facture-bb0hzkMR.js","assets/Factures-CItMEhSW.js","assets/FenetreDeLAgent-BWzW4Ve6.js","assets/FenetreDesCivilites-Bjik57xk.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-DPz9RvOM.js","assets/Fil-BmeBjjOB.js","assets/finances-C8x7Mn4-.css","assets/fon-D9q17E_a.js","assets/fournisseurs-BqfzAJP3.js","assets/Fournisseurs-DfWJyJGd.js","assets/foyer-CSgmGagB.js","assets/Gerard-CKGPf90C.js","assets/gerard-donnees-DhM8WiXo.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-BVk6ETEl.js","assets/gestes-du-dossier-CDty4D4i.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-CL4plK8t.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-Bqmz0AfN.js","assets/ia-centre-Dt1Ra6RO.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-CGQUkH_S.js","assets/index.es-BC0Fn8zF.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-W4HOy6q2.js","assets/jspdf.es.min-B0AXk-MH.js","assets/JustePrix-DQJkTZ8k.js","assets/kkiapay-Dq4hlIKX.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-Bnq-59ly.js","assets/Laboratoire-BgTDgPBz.js","assets/LaJournee-8EIQrvb8.js","assets/LaJournee-Bn_G0HCt.css","assets/LaMargeReelle-Cl6ABVRA.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-Dv6YGIVi.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/le-stock-pur-a6JpP7JG.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-BBXdRwPd.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-CPkAIkho.js","assets/les-paiements-B9SCvd1E.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-DLI0SmD9.js","assets/LettresAuDossier-P1zI4vB4.js","assets/LienMndPay-BZaX_mHy.js","assets/Marketing-DbCUv175.js","assets/MarketingBranche-BqEQW-Cd.js","assets/Marque-BDBgllKE.js","assets/MesPourboires-5PZgQjyN.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-B31Fip8E.js","assets/MesTaches-79-PO_3i.js","assets/MesTaches-Cc4XUDf6.css","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-BTA8nwMI.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-D7UFgTjz.js","assets/objectifs-BfYEWZu8.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-D3_v1GYB.js","assets/Occupation-DN4LWQ5V.css","assets/Occupation-elQb5_3l.js","assets/opale-C-QqSBUS.js","assets/opale-plafond-pur-o2Qqfu1V.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-DTfvZO1O.js","assets/PaieParMtn-BPlxELje.js","assets/paliers-BPDqaZa3.js","assets/Parametres-DuD2roLZ.js","assets/parcours-CdV1Mss0.js","assets/Parrainages-CGBiVGGz.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-DMnQdYM0.js","assets/pdf-CjT0IG6j.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-Cf5O-dog.js","assets/Personnel-Dd8BML_P.js","assets/photo-Bf-mptR2.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-CLYUlvg1.js","assets/Pourboires-CO2TfWkx.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-CxvauoUe.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-DGl2kVDs.js","assets/Prets-wkNzvo8W.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-09B-t1L9.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-D1o64vuV.js","assets/previsions-pur-CnbrwyW6.js","assets/primes-de-seuil-pur-BhBgBAMT.js","assets/processus-pur-BQfB0v1T.js","assets/Projets-4Eo5v7PP.js","assets/projets-CHnvHtVg.js","assets/Projets-COO7WDEE.css","assets/projets-pur-2fUYbQuM.js","assets/protocoles-C1JU7KSa.js","assets/purify.es-BwoZCkIS.js","assets/qr-B-H4ZUDl.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-CYD1sFUy.js","assets/quiz-5qMPWZVi.js","assets/Rapport-Bwo5rLPP.js","assets/Recommandations-te2huDkJ.js","assets/regler-D6lVMcdf.css","assets/regler-gn4ydopH.js","assets/regler-par-fedapay-pur-C4K9BGfv.js","assets/releve-des-avis-BuTFdnEd.js","assets/SalonFoyer-BEF-_DD_.js","assets/sceau-MT3zvcYN.js","assets/secretariat-admin-BuOI4bqW.js","assets/Secretariat-B-WVkrAg.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-DeJq-K_U.css","assets/seuils-o-vO2afC.js","assets/Signatures-BA0B1Ah_.js","assets/SignerUnPdf-CcG8Enrs.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-BmFRgFgG.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-Dos5OtIP.js","assets/systeme-BT1eBXHN.css","assets/tableau-de-bord-donnees-BObpxvwI.js","assets/Tableau-lAP7UySp.js","assets/temps-iw7YFUMm.js","assets/Textes-DLpOzRbT.css","assets/Textes-lnQAtLhT.js","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-Ro374kOh.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-B52hdOT7.js","assets/tpe-de-poche-pur-DhNW6dtF.js","assets/tpe-vAAW60Sa.js","assets/TpeDePoche-CJbo0t3m.js","assets/Tresorerie-CmbbdMYn.js","assets/Tresorerie-DZETscyM.css","assets/trone-Bp_FEKHZ.js","assets/trone-Cr-mI8cV.css","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-DLgKSsMo.js","assets/useClotureDuJour-CTJ3vuH1.js","assets/visios-oqtQA8a4.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-DbQdM4ZA.js","assets/_admin-BbP7mnA5.js","assets/_contrat-KlNFy3tl.js","assets/_piece-BR2JlHhO.js","assets/_reuni-DZB5qWIx.js","assets/_shared-HlJz1IJf.js","assets/_signature-CNqTJjJ0.js","assets/_ui-DArw8I-7.css","assets/_ui-zq5pIl90.js"];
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
