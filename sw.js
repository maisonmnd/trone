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
const BUILD = "20261215124016";
const A_GARDER = ["./","assets/Abonnements-ChxrAZVY.js","assets/abonnements-CPZwnNzf.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-nuJalxic.js","assets/Acces-DzTlhd4k.js","assets/accord-des-nouvelles-pur-CCJmVywg.js","assets/adresse-de-la-caisse-pur-DWh7L08_.js","assets/AFaire-BKZkf9hz.js","assets/afaire-SpY5xAiw.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-DGIlpgqg.js","assets/agents-donnees-CAOz0g3N.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-fOBGQDGH.js","assets/AlbumDeLaTete-BvjY96ZF.js","assets/Analytics-Cb82CWMC.js","assets/App-B7BUA5pH.js","assets/Appels-DVm0Jl1h.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-Bb5Gj4CD.js","assets/Assistants-CKuDhoa_.css","assets/AtelierDesContenus-Cj5JhViF.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-BSKr01OD.js","assets/Aujourdhui-D2NnaTBN.js","assets/Aujourdhui-DtxIZ-Ck.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-B2edRCiu.js","assets/avant-le-fauteuil-lecture-BiBAJWIt.js","assets/AvantLeFauteuil-brVyhV0q.js","assets/avis-fiches-DEZg_SCp.js","assets/avis-google-pont-D72Pzd7H.js","assets/AvisGoogle-BsuKVkTm.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-R1qqq5ir.js","assets/BadgeSuggere-CvEyMoKq.js","assets/besoins-r8OSrDit.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-i-OIkeU_.js","assets/bilan-B-bfPYR0.css","assets/bilan-DRHXKJHs.js","assets/BilanMensuel-DJoGEdLz.js","assets/Branches-CslT12nB.js","assets/bridges-Df8gEQcs.js","assets/browser-BzBbrBKd.js","assets/cagnotte-DS1J7CtZ.js","assets/Caisse-DrXn1IZI.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-DwzXbEnj.js","assets/caisse-du-soir-D3cYicdW.js","assets/caisse-fluide-pur-CmB_Vp_q.js","assets/Caisses-Id8zdDhR.js","assets/Calendrier-BiJY9Wdf.css","assets/calendrier-nQlK2qKV.js","assets/Calendrier-XI9cSybg.js","assets/campagnes-pur-XV6qkDbX.js","assets/Carnet-CS-9Zd5H.js","assets/carte-CQMuXaaN.js","assets/carte-_W_-xBPj.css","assets/CarteModal-DPW_pGpb.js","assets/CartesCadeaux-nHOj5WCB.js","assets/Catalogue-DDFoZOuY.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-G46fiLfy.js","assets/CentreDeCommande-Du8kyJhp.css","assets/CentreDeCommande-DW9kDkGu.js","assets/Cercle-BueQWJ04.js","assets/certificat-BiX9kVR9.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-DGjr3usa.js","assets/ChiffreDesPrestations-5jViXh3F.js","assets/classement-BxpHpWTB.js","assets/Classement-CtUKwMyE.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-0-PkRGaw.js","assets/cloture-du-jour-UmmJWsDm.js","assets/ClotureDuTiroir-BpM6iBJF.js","assets/Coffre-DrSUPUP6.js","assets/components-D8QZG0MU.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-DQst2uPQ.js","assets/Comptes-BH93MXuH.js","assets/compteur-des-remises-pur-CbPjopHo.js","assets/consultation-CRW6QcWf.css","assets/consultation-DbRFPMHT.js","assets/Consultations-rtJKzy46.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/ConsultationsVisios-F30hjZkx.js","assets/consultNotes-CZUYvt_s.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-8zR6JBKD.js","assets/Conversations-D4WwB5Zo.css","assets/Conversations-vc3s6nzh.js","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-mv6JQZM3.js","assets/currency-Cd0clE4P.js","assets/Customers-DTz30hv0.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-CDHMjwvy.js","assets/dates-fj9WMjas.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-DweKFySo.js","assets/Demandes-DNad7PAx.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-C9kkrqZJ.js","assets/Depenses-BxfDM2em.js","assets/depenses-saisie-KgBIlPxc.js","assets/devis-BHi_KMXq.js","assets/devis-D-h_DLBj.css","assets/devis-remis-CIlzhtH9.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-D88tcgBy.js","assets/diagnostics-au-trone-D_IXqytF.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-DDE42FA4.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-oBjFGma5.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-4enOn7xk.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-DOaSILfi.js","assets/Encaissements-LVyB6gcN.js","assets/EnDirect-CstlnTn4.js","assets/enfants-IuXff1eu.js","assets/Engagements-CaweN4Wh.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-Cjbh_ZC7.js","assets/engagements-du-mois-BdEIhbz1.js","assets/EntreDeuxSeances-BMoFNl3S.js","assets/Equilibre-C8eRNZDu.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-eigm_sy8.js","assets/es-BetQK2Ba.js","assets/EtoileDeLAvent-DPNqgtxX.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-Bvttj-bK.js","assets/facture-CrCME7Hp.js","assets/Factures-BsNwIktZ.js","assets/FenetreDeLAgent--UCmytdq.js","assets/FenetreDesCivilites-TQxa19uf.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-waV3waiV.js","assets/Fil-Cm0ClR3U.js","assets/finances-C8x7Mn4-.css","assets/fon-BZ5kS91n.js","assets/fournisseurs-CxsCmprj.js","assets/Fournisseurs-NJf1Avct.js","assets/foyer-DNbNiumI.js","assets/Gerard-CWBz9t3U.js","assets/gerard-donnees-j-RcdID0.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-DNkBabv3.js","assets/gestes-du-dossier-vQuRtb5T.js","assets/GestesDuRendezVous-BRwOrJky.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-DjrHfFOO.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-CRLO3K0k.js","assets/ia-centre-DVz0MoQp.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-f_k8LQTB.js","assets/index.es-CxOgJq2c.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-B8V_exMW.js","assets/jspdf.es.min-CnzZiUI7.js","assets/JustePrix-BYakxXUM.js","assets/kkiapay-DMyWwmi-.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-DlvllaiU.js","assets/la-dime-pur-DXDjT0PP.js","assets/Laboratoire-BHnJ0sjL.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-D1ZudmS8.js","assets/LaMargeReelle-B-xFKfnF.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-DeNHEU9I.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/le-stock-pur-dZ4SwWY_.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-D3G5E0N_.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-2maVl1Xi.js","assets/LePoint-B_HurXA0.css","assets/les-paiements-BKq9iz7A.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-CWUcLeBv.js","assets/LettresAuDossier-DVts4pZ2.js","assets/LienMndPay-ClkGo4nc.js","assets/Marketing-DgV44AOk.js","assets/MarketingBranche-BEW5nG_V.js","assets/Marque-BiZMvRCi.js","assets/MesPourboires-BjQ3V1GB.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-_K49JVNv.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-DJnVc7e8.js","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-CDwXAEAp.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-Dx1s5qLa.js","assets/objectifs-Bo2uWugW.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-AKlP1CGe.js","assets/Occupation-CgYfpfts.js","assets/Occupation-DN4LWQ5V.css","assets/opale-Briqv6Bc.js","assets/opale-plafond-pur-rrNJ8GH7.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-SsKMUCLF.js","assets/PaieParMtn-DSmTClOU.js","assets/paliers-DUCFQn0y.js","assets/Parametres-CIJmbYSE.js","assets/parcours-ptDzdIOp.js","assets/Parrainages-DNpqPSgd.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-XQhQCZJ7.js","assets/pdf-B7aelChB.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-BE4EMKmP.js","assets/Personnel-PYsIThsC.js","assets/photo-C3Rma0Wi.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-DU-TvyLb.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Pourboires-F6E0iyQT.js","assets/Predictions-Bd6HKYZI.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-CLAmxAzI.js","assets/Prets-BTDGPm9s.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-BekpgqBF.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-CuFUmCMJ.js","assets/previsions-pur-FzhLS4LD.js","assets/primes-de-seuil-pur-Dfnk17LT.js","assets/processus-pur-BQfB0v1T.js","assets/Projets-BRIH6hpu.js","assets/Projets-COO7WDEE.css","assets/projets-LJDPZjAm.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-xBYujtHW.js","assets/purify.es-BwoZCkIS.js","assets/qr-BQ1FxCEw.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-BRMxeeyi.js","assets/quiz-5qMPWZVi.js","assets/Rapport-BLRYIzps.js","assets/Recommandations-BxRYDjFc.js","assets/regler-BO5Unw9p.js","assets/regler-D6lVMcdf.css","assets/regler-par-fedapay-pur-BJCX2Ju-.js","assets/releve-des-avis-BX8jo2AY.js","assets/SalonFoyer-zS2gRqtd.js","assets/sceau-fkG-6pLL.js","assets/secretariat-admin-mZcXBzl5.js","assets/Secretariat-Bny1PjTw.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-D6mMj6UA.js","assets/seuils-DeJq-K_U.css","assets/Signatures-Rele-iV2.js","assets/SignerUnPdf-BA8sMPYs.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-CpOrfLsQ.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-DcygbMMo.js","assets/systeme-BT1eBXHN.css","assets/Tableau-CGACyOLZ.js","assets/tableau-de-bord-donnees-D4hODpdT.js","assets/temps-BGer-fP7.js","assets/Textes-BfnuZ8sl.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-0JFvmpcR.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-B5wpvXZ8.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-CCtzQ6Hz.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/TpeDePoche-BEHwfRYJ.js","assets/Tresorerie-CdDoBSAD.js","assets/Tresorerie-DZETscyM.css","assets/trone-Cr-mI8cV.css","assets/trone-_KO8v0m4.js","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-D_VCCRtx.js","assets/useClotureDuJour-siwNmoUy.js","assets/visios-lhkUVvRj.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-DoPq8LKV.js","assets/_admin-D5_5zNQO.js","assets/_contrat-BxBIQ6SY.js","assets/_piece-BAA4Pbrx.js","assets/_reuni-DtI6zuKR.js","assets/_shared-ChLFfBtI.js","assets/_signature-y2BMZCs6.js","assets/_ui-D90EowxU.js","assets/_ui-DArw8I-7.css"];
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
