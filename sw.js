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
const BUILD = "20261215092823";
const A_GARDER = ["./","assets/abonnements-BK0vHe_l.js","assets/Abonnements-DJ2AU04J.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-ChSiAFLS.js","assets/Acces-Cayyq5AU.js","assets/accord-des-nouvelles-pur-DWHvEH0l.js","assets/AFaire-D8ZpC2uV.js","assets/afaire-DMmhsiMS.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-BZg4CfG4.js","assets/agents-donnees-BtZxBA9G.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-CORCAWYz.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-Aw8F4SwO.js","assets/Analytics-Bc68ydbA.js","assets/App-TBBr5Brk.js","assets/Appels-DC28gXi9.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CKuDhoa_.css","assets/Assistants-Cn35duGb.js","assets/AtelierDesContenus-CHN00PEu.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-ClqbpC4L.js","assets/Aujourdhui-BXbowUxx.js","assets/Aujourdhui-DnMSi0jL.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-Byrt372k.js","assets/avant-le-fauteuil-lecture-BUBtMybZ.js","assets/AvantLeFauteuil-lNK-9IL-.js","assets/avis-fiches-9epgcMFO.js","assets/avis-google-pont-DPOWcmRJ.js","assets/AvisGoogle-BRob1iIe.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-B_Km_FG7.js","assets/BadgeSuggere-CtdTjxuI.js","assets/besoins-DbS36yMA.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-DYvq9n_8.js","assets/bilan-B-bfPYR0.css","assets/bilan-CKWksGdg.js","assets/BilanMensuel-B_uP42R1.js","assets/Branches-Y4oIzNeb.js","assets/bridges-BSMGnatb.js","assets/browser-BzBbrBKd.js","assets/cagnotte-DLTdlnU4.js","assets/Caisse-DeBAwVnr.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-Ds-IQJ2s.js","assets/caisse-du-soir-B8StVKqx.js","assets/caisse-fluide-pur-t9PE_adi.js","assets/Caisses-CekW2RAX.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-BkWnU-3k.js","assets/calendrier-nQlK2qKV.js","assets/campagnes-pur-BXLukr1V.js","assets/Carnet-VhYMqVtg.js","assets/carte-CaOhVYVk.js","assets/carte-_W_-xBPj.css","assets/CarteModal-sHv2MdXh.js","assets/CartesCadeaux-CVzADftN.js","assets/catalogue-pur-iba9InCO.js","assets/Catalogue-UHsq8029.js","assets/ce-qu-elle-prend-pur-YPmJszOO.js","assets/CentreDeCommande-DONyQTHM.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-JV6bnTiZ.js","assets/certificat-DAn39aum.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-CTArfrpF.js","assets/ChiffreDesPrestations-B-bB8Lqv.js","assets/Classement-CgqejAIj.js","assets/classement-CXp2Fo6-.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-BR17Fy2u.js","assets/cloture-du-jour-CsrqSn_U.js","assets/ClotureDuTiroir-BaORYhv6.js","assets/Coffre-CguzElg3.js","assets/components-g4Kv4eNo.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-PL09Wcqe.js","assets/Comptes-CD8oiDft.js","assets/compteur-des-remises-pur-EEftysI2.js","assets/consultation-BUVcZHvO.js","assets/consultation-CRW6QcWf.css","assets/Consultations-CRxP2GJ6.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/ConsultationsVisios-N12G0ta0.js","assets/consultNotes-BPP75MWo.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-CBzPKB1D.js","assets/Conversations-D4WwB5Zo.css","assets/Conversations-DecoDj5F.js","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-DuHl77W7.js","assets/currency-Cd0clE4P.js","assets/Customers-z8IM9Hui.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-CAbdE4E2.js","assets/dates-DC_fiqRP.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-DHxUhJZ1.js","assets/Demandes-DRsenqUw.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-SF5Lv-Zh.js","assets/Depenses-DueEmkk6.js","assets/depenses-saisie-VWHsJmsZ.js","assets/devis-D-h_DLBj.css","assets/devis-PWP9Bfsy.js","assets/devis-remis-Cw9bIvir.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-DHTTAwou.js","assets/diagnostics-au-trone--8bBmAen.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-D1_wcfuZ.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-y06UDKwS.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-B2NIZ4TR.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-y_KFSiYO.js","assets/Encaissements-CKYqi1Cb.js","assets/EnDirect-Cw1xGIYN.js","assets/enfants-DDSs1wCl.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-DWWHCm0r.js","assets/Engagements-DkDz2iVA.js","assets/engagements-du-mois-DNmxaN69.js","assets/EntreDeuxSeances-Cmd475Ko.js","assets/Equilibre--J8OwDTB.css","assets/Equilibre-C5QgfkuH.js","assets/equilibre-du-dirigeant-Dx512KOg.js","assets/es-Cp0qN8Nz.js","assets/EtoileDeLAvent-3NvbnbYG.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-CqWfuvfp.js","assets/facture-Dc2UvjnC.js","assets/Factures-movsrra5.js","assets/FenetreDeLAgent-BdnqCu7T.js","assets/FenetreDesCivilites-DBY28-v1.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-78dUSB1A.js","assets/Fil-BXFZ-rei.js","assets/finances-C8x7Mn4-.css","assets/fon-DaRzYKN0.js","assets/Fournisseurs-BfdcJdRo.js","assets/fournisseurs-Byx70wDX.js","assets/foyer-C-vKJK02.js","assets/Gerard-BgmaF29W.js","assets/gerard-donnees-DLesmqNG.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-BkbnQY8B.js","assets/gestes-du-dossier-B6lYos3S.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-W64N0QcY.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-C1JCelG-.js","assets/ia-centre-Df_T-f-M.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-B-w33Y5H.js","assets/index.es-DSvjRFMe.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-DAZ2NEXZ.js","assets/jspdf.es.min-pkZD4xLY.js","assets/JustePrix-BKgG-9n3.js","assets/kkiapay-407VcSjz.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-_fBmc8HN.js","assets/Laboratoire-DeTQ8RbG.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-BPlAfIu1.js","assets/LaMargeReelle-DRHxd51H.css","assets/LaMargeReelle-UcZesXqJ.js","assets/le-caissier-pur-rtRtSOhb.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/le-stock-pur-eJ-MH4Cb.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LeDevisEnDirect-Dv-PK19A.js","assets/LePoint-B04OwiA_.js","assets/LePoint-B_HurXA0.css","assets/les-paiements-mbjl8KS8.js","assets/LesPaiements-BRY-gOxl.js","assets/LesPaiements-C9cEZlne.css","assets/LettresAuDossier-D0h_y5kg.js","assets/LienMndPay-w84B7Jft.js","assets/Marketing-BLFAGFLs.js","assets/MarketingBranche-BQIVOXws.js","assets/Marque-CFs2QajD.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-DjJ3zaUH.js","assets/message-du-foyer-pur-BlU9i_6-.js","assets/MesTaches-8Egpjf1i.js","assets/MesTaches-Cc4XUDf6.css","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-sFTkbcw6.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-CczdiiJJ.js","assets/objectifs-CMOlcTxy.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-DdkNlTUN.js","assets/Occupation-DN4LWQ5V.css","assets/Occupation-DS9MrFqk.js","assets/opale-DHozTV6E.js","assets/opale-plafond-pur-CCJnencl.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-pRMhJ-kS.js","assets/PaieParMtn-B_BluvOe.js","assets/paliers-B36qs4Q2.js","assets/Parametres-DuthnicJ.js","assets/parcours-CvirIOTX.js","assets/Parrainages-Dro2fqEX.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-DpZRdiv_.js","assets/pdf-CW52lg2S.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-CjpkONuW.js","assets/Personnel-CdEhzwdr.js","assets/photo-CiCBH5Y0.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-D0agT2CD.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Pourboires-YCwkw11E.js","assets/Predictions-BuZZ6Pm1.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-Dtc2aTVC.js","assets/Prets-C_PtvVy3.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-BPH-Icwc.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-B7S4fDIG.js","assets/previsions-pur-a9Z_q946.js","assets/primes-de-seuil-pur-BZXcs19r.js","assets/processus-pur-BQfB0v1T.js","assets/projets-Bbdml0Ca.js","assets/Projets-COO7WDEE.css","assets/Projets-DaXBERni.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-Cz2o3PVS.js","assets/purify.es-BwoZCkIS.js","assets/qr-BYHgJJ2r.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-DhNXNVGU.js","assets/quiz-5qMPWZVi.js","assets/Rapport-BT_3wJuI.js","assets/Recommandations-DwrFBwyK.js","assets/regler-CMVovzOP.js","assets/regler-D6lVMcdf.css","assets/regler-par-fedapay-pur-C4K9BGfv.js","assets/releve-des-avis-CE5LCNh2.js","assets/SalonFoyer-Bu4JBO7J.js","assets/sceau-BL8QUOD1.js","assets/secretariat-admin-CFGtBgoy.js","assets/Secretariat-BsjS31HK.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-CdfDNNeu.js","assets/seuils-DeJq-K_U.css","assets/Signatures-D5MnMG0x.js","assets/SignerUnPdf-BrVLYzUw.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-Bk0Btm0-.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-CbXyIZBD.js","assets/systeme-BT1eBXHN.css","assets/tableau-de-bord-donnees-8jwA21R4.js","assets/Tableau-EiYco2dQ.js","assets/temps-0biAsGwi.js","assets/Textes-BMsSSJhu.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-BcQODjtI.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-BwknctYB.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-CrytbI4_.js","assets/tpe-de-poche-pur-DhNW6dtF.js","assets/TpeDePoche-C3mpUoMf.js","assets/Tresorerie-9Zot3joX.js","assets/Tresorerie-DZETscyM.css","assets/trone-Cr-mI8cV.css","assets/trone-CXVQkrPj.js","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-9UoxHuxj.js","assets/useClotureDuJour-O_Nyz7Ft.js","assets/visios-D94DWQrb.js","assets/Vitrine-B7-k5Tj6.js","assets/Vitrine-BWilTqQJ.css","assets/_admin-Iv_MoWPg.js","assets/_contrat-BINm5dJe.js","assets/_piece-CMrhuM5O.js","assets/_reuni-DaR7x140.js","assets/_shared-20FPr5WD.js","assets/_signature-BdlKiNgq.js","assets/_ui-CGvlFHVF.js","assets/_ui-DArw8I-7.css"];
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
