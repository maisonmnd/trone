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
const BUILD = "20261215191143";
const A_GARDER = ["./","assets/abonnements-Cw5vgnxj.js","assets/Abonnements-D0KUdCuI.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-wCI3ngMQ.js","assets/Acces-Boanq3mU.js","assets/accord-des-nouvelles-pur-CCJmVywg.js","assets/adresse-de-la-caisse-pur-DWh7L08_.js","assets/afaire-BR5kfjx8.js","assets/AFaire-CxwNUgyr.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-B_0amChZ.js","assets/agents-donnees-C2ZBk0fn.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-BtcgA033.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-BmwU758z.js","assets/Analytics-C5mZme5-.js","assets/App-DaX6giTT.js","assets/Appels-D3NqIKwG.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CjPAKG96.js","assets/Assistants-CKuDhoa_.css","assets/AtelierDesContenus-Byt3hdsR.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-Bew5lN4B.js","assets/Aujourdhui-CYUFWDnf.js","assets/Aujourdhui-hDgMRlk9.css","assets/Aujourdhui-yUzahDZJ.js","assets/auth-BbGW4fyu.js","assets/avant-le-fauteuil-lecture-CxWQNbfD.js","assets/AvantLeFauteuil-CJYlA2dn.js","assets/avis-fiches-D7zAS2_1.js","assets/avis-google-pont-CkBztxsP.js","assets/AvisGoogle-COCsFxed.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-BCwkJyK5.js","assets/BadgeSuggere-D2oJt45o.js","assets/besoins-DIY-bUFD.js","assets/BesoinsEtRegles-B1pduYPB.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/bilan-83fYzUN-.js","assets/bilan-B-bfPYR0.css","assets/BilanMensuel-C1HeEIUC.js","assets/Branches-DapH_rfS.js","assets/bridges-BggHyIVE.js","assets/browser-BzBbrBKd.js","assets/cagnotte-CAtnow0x.js","assets/caisse-du-jour-pur-BKIq-rXx.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-soir-DtWTV7qh.js","assets/caisse-fluide-pur-CLrVX8wi.js","assets/Caisse-UfRXmtoi.js","assets/Caisses-kHXrX3TN.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-ClMfQ-8J.js","assets/calendrier-nQlK2qKV.js","assets/campagnes-pur-J8xd81L1.js","assets/Carnet-DmR1e3Qv.js","assets/carte-DDV_E9cd.js","assets/carte-_W_-xBPj.css","assets/CarteModal-DGDLW9fZ.js","assets/CartesCadeaux-DS4Gofib.js","assets/Catalogue-Cc_0O7Lt.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-2AEI7wAP.js","assets/CentreDeCommande-Boo6fGDu.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-BT_Ofvxl.js","assets/certificat-BAL4RfWl.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-CkunKQJJ.js","assets/ChiffreDesPrestations-BfKKZjD0.js","assets/classement-BsbkgqTu.js","assets/Classement-DpShpWct.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-CC8WSCvM.js","assets/cloture-du-jour-wXgEPDdW.js","assets/ClotureDuTiroir-1hTVgTrJ.js","assets/Coffre-Che8pzaz.js","assets/components-BVxUmSEF.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-Bue2mu8v.js","assets/Comptes-R05FstqC.js","assets/compteur-des-remises-pur-17i8OnmF.js","assets/consultation-CdYon8H4.js","assets/consultation-CRW6QcWf.css","assets/Consultations-KFe_ZWMz.js","assets/ConsultationsVisios-CPF5C0n2.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-efuAhVNs.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-1z_y4e4U.js","assets/Conversations-C-z1qzS2.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-Cin6FxHq.js","assets/currency-Cd0clE4P.js","assets/Customers-CHjkQak5.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-D45h_6vF.js","assets/dates-B__jxlBr.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-DvdLqLy5.js","assets/Demandes-9zzZ8uXw.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-CmfCSF39.js","assets/Depenses-o9-zveob.js","assets/depenses-saisie-C-z-GqV-.js","assets/devis-D-h_DLBj.css","assets/devis-DAS9qqut.js","assets/devis-remis-CDLv0b5R.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-KZNBVWx-.js","assets/diagnostics-au-trone-B-g_Eb8M.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-DNlRNjvF.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-BO_ESXe0.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-r-KRxgTw.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-jMBokqB9.js","assets/Encaissements--Ef0PIls.js","assets/EnDirect-COCwX9wa.js","assets/enfants-D7rh4r1D.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-DV6S9u-7.js","assets/Engagements-CqFT1hiV.js","assets/engagements-du-mois-BJUfWxV3.js","assets/EntreDeuxSeances-YFOJ3ELS.js","assets/Equilibre-B3F-Rvqn.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-BH6q4cVK.js","assets/es-BWVQ5vAs.js","assets/EtoileDeLAvent-DceYUMW_.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-Da0OJKqV.js","assets/facture-BPw8fSVv.js","assets/Factures-C11VZR6A.js","assets/FenetreDeLAgent-uQunT4WW.js","assets/FenetreDesCivilites-BA0gprRI.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-DXvdJcyj.js","assets/Fil-72wkaNYm.js","assets/finances-C8x7Mn4-.css","assets/fon-dnNHHVuT.js","assets/Fournisseurs-CYxyQxF8.js","assets/fournisseurs-DCY8-tOJ.js","assets/foyer-C6JAY6Lt.js","assets/Gerard-Bhwh3j6K.js","assets/gerard-donnees-C1VxkhlI.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-BRd5_WDw.js","assets/gestes-du-dossier-BUY81329.js","assets/GestesDuRendezVous-D_ThMOhg.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-B3QsmWje.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-Bv8xtQNQ.js","assets/ia-centre-J2DFsf-m.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-Bv95zINX.js","assets/index.es-DRjr4Yeo.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-BeaVGUBS.js","assets/jspdf.es.min-BSBAuhgO.js","assets/JustePrix-K7_qyTAB.js","assets/kkiapay-DJe8LGiE.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-ldBojxc_.js","assets/la-dime-pur-DmRnZP7x.js","assets/Laboratoire-C_36qQDj.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-BOY7qKya.js","assets/LaMargeReelle-DRHxd51H.css","assets/LaMargeReelle-gM1AgS_r.js","assets/le-caissier-pur-BwDkE0RQ.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/le-stock-pur-BnFkDDx9.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-Bbb0vWh-.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-BLQrFhsG.js","assets/LePoint-B_HurXA0.css","assets/les-paiements-i9Q6z0NC.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-D4k4_8Bi.js","assets/LettresAuDossier-B0pMght9.js","assets/LienMndPay-C3wI6Rm3.js","assets/Marketing-Cn2ehT0N.js","assets/MarketingBranche-Z380I_H2.js","assets/Marque-DnT_qiyh.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-DTpHcSZg.js","assets/message-du-foyer-pur-Cr-N0DKV.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-H2oRa2Ht.js","assets/momo-C2ZVfV9J.js","assets/MonMois-BaLKo6cj.js","assets/MonMois-BLe9pkni.css","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-DYrE3jmq.js","assets/objectifs-CMrzPbgn.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-DPzhy7II.js","assets/Occupation-4hRvGUZF.js","assets/Occupation-DN4LWQ5V.css","assets/opale-C_rc-6NS.js","assets/opale-plafond-pur-BkI0hD-8.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-CDDho457.js","assets/PaieParMtn-Dx80ym7u.js","assets/paliers-D1-dn5M4.js","assets/Parametres-BneTl3w7.js","assets/parcours-C_JAJUnW.js","assets/Parrainages-gAHAPB_6.css","assets/Parrainages-wkRTBiz_.js","assets/PassageAvantLeFauteuil-DhoeseYM.js","assets/pdf-DYAL0qXN.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-DlNUG6pf.js","assets/Personnel-Dqlc3RQB.js","assets/photo-BlN8-oRw.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-DkB-cvcW.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Pourboires-DwgMXT96.js","assets/Predictions-DjB8C14Q.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-VbKlkZ3E.js","assets/Prets-ssYc_4ni.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-Ca1_yN2b.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-Ci_iQcHp.js","assets/previsions-pur-YluL1Ovq.js","assets/primes-de-seuil-pur-CIOgDz0T.js","assets/processus-pur-BQfB0v1T.js","assets/Projets-COO7WDEE.css","assets/projets-DL-LSsct.js","assets/Projets-DzA9YjFG.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-CS9Fnf3l.js","assets/purify.es-BwoZCkIS.js","assets/qr-Cn9YinuZ.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-CuLZiEDw.js","assets/quiz-5qMPWZVi.js","assets/Rapport-6lHgE5De.js","assets/Recommandations-DFOTGaHO.js","assets/regler-9Kd-lWWr.js","assets/regler-D6lVMcdf.css","assets/regler-par-fedapay-pur-BJCX2Ju-.js","assets/releve-des-avis-TmLEOON8.js","assets/SalonFoyer-CQCQ_O16.js","assets/sceau-DSHie18B.js","assets/secretariat-admin-CAXTnCJE.js","assets/Secretariat-CqOiWaRN.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-Bd6pAe_c.js","assets/seuils-DeJq-K_U.css","assets/Signatures-BA4WjGDG.js","assets/SignerUnPdf-DBXo7PWq.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-B45wX3gI.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-DHW0jwa7.js","assets/systeme-BT1eBXHN.css","assets/tableau-de-bord-donnees-D_lHlqhS.js","assets/Tableau-P0vmXKXC.js","assets/temps-CaWBuWw4.js","assets/Textes-BKvCLHHS.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-BFX_pbWe.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-Cnj9g24r.css","assets/tpe-C_H6ma0S.js","assets/tpe-de-poche-Bd86TYh3.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/TpeDePoche-Z3X2p2DA.js","assets/Tresorerie-BJ0G-o0M.js","assets/Tresorerie-DZETscyM.css","assets/trone-Cr-mI8cV.css","assets/trone-Dk45Epug.js","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-DSZVY--d.js","assets/useClotureDuJour-fNIA_-22.js","assets/visios-9vR5JHR9.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-Ddd0M3LM.js","assets/_admin-Ujnd9Z24.js","assets/_contrat-CZd6i8hm.js","assets/_piece-Ct4kx12o.js","assets/_reuni-D8yTnLiG.js","assets/_shared-BmTX9Yg2.js","assets/_signature-DydQmoRw.js","assets/_ui-CqbMRgqA.js","assets/_ui-DArw8I-7.css"];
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
