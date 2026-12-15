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
const BUILD = "20261215100359";
const A_GARDER = ["./","assets/abonnements-CrC5cEND.js","assets/Abonnements-DTY7p2DH.css","assets/Abonnements-DvKrHjmW.js","assets/Academie-BArJcGyt.js","assets/Acces-Dc5lsh8W.js","assets/accord-des-nouvelles-pur-DWHvEH0l.js","assets/afaire-BNwSZ1Il.js","assets/AFaire-DqwYuHAa.js","assets/agenda-pur-agrUOwFv.js","assets/agents-donnees-gJtaokmD.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/Agents-nfHfedgk.js","assets/album-BStAGyo8.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-C31o2UEE.js","assets/Analytics-C4GCxpB6.js","assets/App-BLoFcYns.js","assets/Appels-BtmSlcgW.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CKuDhoa_.css","assets/Assistants-JPusqque.js","assets/AtelierDesContenus-BwY1NK5w.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-DrvQ7b-i.js","assets/Aujourdhui-BZBHhGbu.js","assets/Aujourdhui-DcmKPuNh.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-WbInVWa1.js","assets/avant-le-fauteuil-lecture-CfGimXAN.js","assets/AvantLeFauteuil-CqV9Skar.js","assets/avis-fiches-DYLIrIdh.js","assets/avis-google-pont-dObcpR8r.js","assets/AvisGoogle-DaPXfwX9.css","assets/AvisGoogle-Lp3rMZoc.js","assets/BadgeEssai-DXRiUMLm.js","assets/BadgeSuggere-Bkq0s79A.js","assets/besoins-C_WIUx2N.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-QSfUZTs2.js","assets/bilan-B-bfPYR0.css","assets/bilan-D4IZh6kO.js","assets/BilanMensuel-DTRXOCL4.js","assets/Branches-DtIK10k8.js","assets/bridges-BEwn9nOv.js","assets/browser-BzBbrBKd.js","assets/cagnotte-D6rVWQNf.js","assets/Caisse-D0W7HCU_.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-CoZw7Fel.js","assets/caisse-du-soir-BjUiMTNM.js","assets/caisse-fluide-pur-jvtUGr0z.js","assets/Caisses-BeV36vTS.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-Cr2I5H7j.js","assets/calendrier-nQlK2qKV.js","assets/campagnes-pur-J68WfYC8.js","assets/Carnet-B38NJHTU.js","assets/carte-D3UQU3br.js","assets/carte-_W_-xBPj.css","assets/CarteModal-CUWL4fxj.js","assets/CartesCadeaux-CDfuSQ9j.js","assets/Catalogue-DR2RP6a8.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-BtxWVd69.js","assets/CentreDeCommande-C1r0iJHN.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-ClqoVG48.js","assets/certificat-D1UxBcth.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-DTQeBKHf.js","assets/ChiffreDesPrestations-BvfSA5c3.js","assets/Classement-Bhcr8v_o.js","assets/classement-pur-DgNYRo7t.js","assets/classement-SYPFZiVC.js","assets/classement-T9x-HPwd.css","assets/client-DQAA7Y_K.js","assets/cloture-du-jour-etODtiI5.js","assets/ClotureDuTiroir-_CzyBRsG.js","assets/Coffre-BH7otbAF.js","assets/components-BUGvVOue.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-DS6T3uH2.js","assets/Comptes-BB-y2tZp.js","assets/compteur-des-remises-pur-BPs2axFM.js","assets/consultation-BMCAgciN.js","assets/consultation-CRW6QcWf.css","assets/Consultations-Dl_W5-fq.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/ConsultationsVisios-zJ4IkTt6.js","assets/consultNotes-BAckOhJ0.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-DqDfnSNK.js","assets/Conversations-D4WwB5Zo.css","assets/Conversations-Dtnobv72.js","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-tvu6JBpA.js","assets/currency-Cd0clE4P.js","assets/Customers-BL9Hiffu.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-nrcoghlz.js","assets/dates-xb66Td5x.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-BNsSB8QR.js","assets/Demandes-BBVr1Vpu.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-BL0cEBI_.js","assets/Depenses-CY_Pyx20.js","assets/depenses-saisie-BUuXYkCR.js","assets/devis-0lCGGLDE.js","assets/devis-D-h_DLBj.css","assets/devis-remis-Cf7HT5tm.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-0mloFWO6.js","assets/diagnostics-au-trone-DLQqUJqx.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-C8hIHTjV.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-814_Uy6R.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-8bhCcNew.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-BnSxfsNA.js","assets/Encaissements-B5Q3zQPb.js","assets/EnDirect-D3I_z5nT.js","assets/enfants-B4Fz_1hb.js","assets/Engagements-BBCcdJ-p.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-Bp7aELAr.js","assets/engagements-du-mois-rMxy0Kqm.js","assets/EntreDeuxSeances-9GsSLYxh.js","assets/Equilibre--J8OwDTB.css","assets/Equilibre-Co1RFot0.js","assets/equilibre-du-dirigeant-I_76ZjpJ.js","assets/es-B6YKgeh4.js","assets/EtoileDeLAvent-DD8GGmQQ.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-B5wjoYDj.js","assets/facture-Lot5v1IA.js","assets/Factures-6zg9a9Ox.js","assets/FenetreDeLAgent-Dumr3GvR.js","assets/FenetreDesCivilites-DZOWU8VP.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-DHU6fWfI.js","assets/Fil-TVXW2G7R.js","assets/finances-C8x7Mn4-.css","assets/fon-BObFknFw.js","assets/fournisseurs-BMp9_v6m.js","assets/Fournisseurs-D25OIz8L.js","assets/foyer-B62g2K7z.js","assets/Gerard-CaZlsvXp.js","assets/gerard-donnees-jUwRN1f3.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-OcuAVELC.js","assets/gestes-du-dossier-CAECc06n.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-LiMJGvRv.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-B6rRhKVR.js","assets/ia-centre-CxnHNIU4.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-JGG2rvNh.js","assets/index.es-DTdzl6Uo.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-DnGUh8Qu.js","assets/jspdf.es.min-Dk1DrRdy.js","assets/JustePrix-ieH4cB0C.js","assets/kkiapay-widget-CgvmrgJz.js","assets/kkiapay-_MO1Px3W.js","assets/l-equipe-voit-son-mois-pur-DoAD9c2i.js","assets/Laboratoire-CX1dmcdl.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-Ddt_s9nJ.js","assets/LaMargeReelle-BwDQ2aEF.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-Dp-h1LtB.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/le-stock-pur-6VKdWw9L.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-B9Z8QMoX.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-DlLwGsNr.js","assets/les-paiements-BosFsjsN.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-DbsBDZcC.js","assets/LettresAuDossier-BdXPHI_c.js","assets/LienMndPay-CX0Yfgek.js","assets/Marketing-Dru56mJ7.js","assets/MarketingBranche-DDd4DEOT.js","assets/Marque-CQ8BsRHk.js","assets/MesPourboires-BC_Je3Nx.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-muAnN1rS.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-Cp_H-_mi.js","assets/momo-C2ZVfV9J.js","assets/MonMois-BIwSmShs.js","assets/MonMois-BLe9pkni.css","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-DmUx5rYu.js","assets/objectifs-Bi7J7R4m.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-B9NFnhD2.js","assets/Occupation-C3XPqQV9.js","assets/Occupation-DN4LWQ5V.css","assets/opale-BAOocn7k.js","assets/opale-plafond-pur-p2sGTTQt.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-B6L8UIUv.js","assets/PaieParMtn-BWRV7Aa8.js","assets/paliers-C2VR7o60.js","assets/Parametres-4m0x8G43.js","assets/parcours-BhiGh3fX.js","assets/Parrainages-gAHAPB_6.css","assets/Parrainages-LbeYkFGe.js","assets/PassageAvantLeFauteuil--UE-SsCV.js","assets/pdf-BwPJz0YB.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-BtaladDi.js","assets/Personnel-BASvn2e9.js","assets/photo-CKlChoDx.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-BMJ109BX.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Pourboires-jwQ5PQ4b.js","assets/Predictions-BxBN_JCb.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-CbwSmcsI.js","assets/Prets-JZcPdM2H.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DGNFSSv8.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-DuFDuD67.js","assets/previsions-pur-DBToDKxR.js","assets/primes-de-seuil-pur-MsznO5JJ.js","assets/processus-pur-BQfB0v1T.js","assets/Projets-C8WNA39O.js","assets/projets-CjxvO83F.js","assets/Projets-COO7WDEE.css","assets/projets-pur-2fUYbQuM.js","assets/protocoles-6r-tmIUQ.js","assets/purify.es-BwoZCkIS.js","assets/qr-C400Tlnb.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-B-1AdNzB.js","assets/quiz-5qMPWZVi.js","assets/Rapport-zGb2wac2.js","assets/Recommandations-BIpn6hx9.js","assets/regler-3ouAMDRC.js","assets/regler-D6lVMcdf.css","assets/regler-par-fedapay-pur-C4K9BGfv.js","assets/releve-des-avis-CJqn1EQx.js","assets/SalonFoyer-DH3XjGSm.js","assets/sceau-BJjqqVQI.js","assets/secretariat-admin-B2zhtiuN.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-w6sRzUC5.js","assets/seuils-aobEYIxh.js","assets/seuils-DeJq-K_U.css","assets/Signatures-iR7gZ4y_.js","assets/SignerUnPdf-BXq-TInK.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-CIEefQU9.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-Bee4GbjO.js","assets/systeme-BT1eBXHN.css","assets/Tableau-Bb5C32i6.js","assets/tableau-de-bord-donnees-Bv02Ngde.js","assets/temps-CAEtXlEF.js","assets/Textes-DLpOzRbT.css","assets/Textes-g30dgDYd.js","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-cN1DLTgG.js","assets/tpe-Cnj9g24r.css","assets/tpe-COAUsCCp.js","assets/tpe-de-poche-B3_Gktlc.js","assets/tpe-de-poche-pur-DhNW6dtF.js","assets/TpeDePoche-Bhheqxo3.js","assets/Tresorerie-CcNqdg4s.js","assets/Tresorerie-DZETscyM.css","assets/trone-Cr-mI8cV.css","assets/trone-RMnHYPmo.js","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-Xz4Wtt4L.js","assets/useClotureDuJour-c-L25Xgp.js","assets/visios-S4-8V_7G.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-CpopZwBo.js","assets/_admin-BE_VId8r.js","assets/_contrat-DzsUozoO.js","assets/_piece-Crkz2_OT.js","assets/_reuni-hsjEgdNG.js","assets/_shared-B5PqnP7c.js","assets/_signature-D2FybHVB.js","assets/_ui-B6_dk53v.js","assets/_ui-DArw8I-7.css"];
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
