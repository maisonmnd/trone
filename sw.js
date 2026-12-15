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
const BUILD = "20261215141633";
const A_GARDER = ["./","assets/abonnements-BRlDlVO6.js","assets/Abonnements-DnNxy9-v.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-B8n4-wxl.js","assets/Acces-BlHswBq_.js","assets/accord-des-nouvelles-pur-CCJmVywg.js","assets/adresse-de-la-caisse-pur-DWh7L08_.js","assets/afaire-CX76TvqD.js","assets/AFaire-DeV66P4K.js","assets/agenda-pur-agrUOwFv.js","assets/agents-donnees-BHGux3XQ.js","assets/Agents-DUKkaTw9.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-BD0h8eM0.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-C3PSwyEb.js","assets/Analytics-NkplybIj.js","assets/App-BNi_xn1J.js","assets/Appels-BWM1fKmh.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-BYgdGxMP.js","assets/Assistants-CKuDhoa_.css","assets/AtelierDesContenus-9I2zb30R.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-D0vh9P61.js","assets/Aujourdhui-BU05-NCF.js","assets/Aujourdhui-Cuv4rJFQ.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-BoMCvE_E.js","assets/avant-le-fauteuil-lecture-C6SjxPyB.js","assets/AvantLeFauteuil-B52-t7MY.js","assets/avis-fiches-B50N_hM2.js","assets/avis-google-pont-fHokZWch.js","assets/AvisGoogle-DaPXfwX9.css","assets/AvisGoogle-iMhAJm-N.js","assets/BadgeEssai-B_VXVB8p.js","assets/BadgeSuggere-CpnGfdz9.js","assets/besoins-D9ahtkLP.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-DMT36dEA.js","assets/bilan-B-bfPYR0.css","assets/bilan-B8xqDN6e.js","assets/BilanMensuel-CV7yiVtp.js","assets/Branches-vaBjYSbR.js","assets/bridges-mhmft0BR.js","assets/browser-BzBbrBKd.js","assets/cagnotte-DXXrXbRB.js","assets/Caisse-B5W_aqWK.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-DjbTj280.js","assets/caisse-du-soir-Bvt70Nsz.js","assets/caisse-fluide-pur-B_Wiyt0h.js","assets/Caisses-BmTefSf9.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-D3tl6gHB.js","assets/calendrier-nQlK2qKV.js","assets/campagnes-pur-D-fWSd-M.js","assets/Carnet-Bj-c8cMb.js","assets/carte-B23qpp3E.js","assets/carte-_W_-xBPj.css","assets/CarteModal-BrUsj41D.js","assets/CartesCadeaux-8GM9U_E4.js","assets/Catalogue-BUk0ODAb.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-D_PfHr-o.js","assets/CentreDeCommande-Biseo9ff.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-DDQnnBLx.js","assets/certificat-CZntjDt6.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-BNy7ZCyH.js","assets/ChiffreDesPrestations-CQ_XDLrU.js","assets/Classement-BY4Rgroo.js","assets/classement-DRWoX28G.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-C4ou5DrK.js","assets/cloture-du-jour-Cp1UJxz9.js","assets/ClotureDuTiroir-Vr6v26Fq.js","assets/Coffre-CjCQcsSp.js","assets/components-CTi_XJYk.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-zqf5mJ43.js","assets/Comptes-DmtrYQvt.js","assets/compteur-des-remises-pur-Dt7Uc0-R.js","assets/consultation-CDKbwZBj.js","assets/consultation-CRW6QcWf.css","assets/Consultations-FidKKgKk.js","assets/ConsultationsVisios-Ci-Rt3rD.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-DMSIZs8I.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-DC0LjrCT.js","assets/Conversations-D4WwB5Zo.css","assets/Conversations-DrjhDCdw.js","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-Dnzk-D1o.js","assets/currency-Cd0clE4P.js","assets/Customers-DrvedK0v.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-OfWIcQNV.js","assets/dates-DL06AN5i.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-ClNEAHkP.js","assets/Demandes-BkOW8v1P.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-CwV269aK.js","assets/Depenses-DQnP6ZdS.js","assets/depenses-saisie-CApCo0Gk.js","assets/devis-BbGf-mcq.js","assets/devis-D-h_DLBj.css","assets/devis-remis-kIGqUS9R.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-DU3NAByN.js","assets/diagnostics-au-trone-CCyBmb6T.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-Cw991fXN.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-Cnst8gax.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-CxfQZ1rK.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-smZVsi4B.js","assets/Encaissements-D2g67VFJ.js","assets/EnDirect-BP_wDUIq.js","assets/enfants-Cgtx4m-x.js","assets/Engagements-CGzvMJ_z.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-CaYzV7Gc.js","assets/engagements-du-mois-Can3mYBn.js","assets/EntreDeuxSeances-D_Enksux.js","assets/Equilibre-CFgoJ8vp.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-Bmx0SWzb.js","assets/es-hykG2zQe.js","assets/EtoileDeLAvent-DFDLkcrK.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-Cs6yQ3QR.js","assets/facture-BjJzxhLN.js","assets/Factures-v279VVHQ.js","assets/FenetreDeLAgent-BO0G8Pj-.js","assets/FenetreDesCivilites-CiHdc9eE.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-D9sltmny.js","assets/Fil-DwCG4Ci5.js","assets/finances-C8x7Mn4-.css","assets/fon-DBcBDA2D.js","assets/fournisseurs-DnW2_Cbo.js","assets/Fournisseurs-DYLDCWU0.js","assets/foyer-Bymh3PtX.js","assets/gerard-donnees-B6TCyAgQ.js","assets/Gerard-JFf4T7P8.css","assets/Gerard-phYIEaEO.js","assets/gestes-conversation-BQU7Qqft.js","assets/gestes-du-dossier-BHwnz-K2.js","assets/GestesDuRendezVous-BVu0O6e2.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-Br_k8RM3.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-drj4WxgH.js","assets/ia-centre-CZvKQc_R.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-DbKo_KkC.js","assets/index.es-DXsnIwm5.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-BJaeLKeI.js","assets/jspdf.es.min-DcksOw48.js","assets/JustePrix-BTlBUdZE.js","assets/kkiapay-CEbPZE8C.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-Cx4z8pKv.js","assets/la-dime-pur-DmRnZP7x.js","assets/Laboratoire-DOnRcAMY.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-qWlWlQrg.js","assets/LaMargeReelle-CRXTi3Cd.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-DS2OWAhw.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/le-stock-pur-DsomU125.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-6fOK0Teo.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-r6e7skYk.js","assets/les-paiements-btmOMYIU.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-CjNGeBFL.js","assets/LettresAuDossier-9rbCsYLj.js","assets/LienMndPay-WZx1yAWA.js","assets/Marketing-BffiQqUI.js","assets/MarketingBranche-DZkMzP0i.js","assets/Marque-_Homc0K4.js","assets/MesPourboires-Bne8nyCr.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-2srUMZDr.js","assets/MesTaches-8nOtgHa_.js","assets/MesTaches-Cc4XUDf6.css","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-Fk2HfQKP.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-DK81coHM.js","assets/objectifs-CMA5McjO.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-C0eCfb1f.js","assets/Occupation-Cz5WEcN4.js","assets/Occupation-DN4LWQ5V.css","assets/opale-ByeKXJVL.js","assets/opale-plafond-pur-KHZ4rHwv.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-gVB0kufz.js","assets/PaieParMtn-CsoUxr4k.js","assets/paliers-DGrIZ6Hy.js","assets/Parametres-CQ4cluMW.js","assets/parcours-CKo0PxWR.js","assets/Parrainages-c2CpN6rV.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-Z4xBpj2s.js","assets/pdf-CFfNUEpB.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-Cyi6Y0h3.js","assets/Personnel-COesVgN7.js","assets/photo-t5WIruWP.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-n8BeyNJt.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Pourboires-DiLf7xdN.js","assets/Predictions-DGxXb2CQ.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-BBUflc0c.js","assets/Prets-DD__1-Qo.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/PrevisionDuMois-okYIO28c.js","assets/Previsions-9BU2Vg1T.css","assets/previsions-pur-nQxuqCNW.js","assets/Previsions-rBZx2oRj.js","assets/primes-de-seuil-pur-6tbYeIdp.js","assets/processus-pur-BQfB0v1T.js","assets/Projets-BJ6ZMVfv.js","assets/Projets-COO7WDEE.css","assets/projets-Dl_QD2EE.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-C_H_kI-_.js","assets/purify.es-BwoZCkIS.js","assets/qr-DfJyVqS_.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-C_6Y9EyI.js","assets/quiz-5qMPWZVi.js","assets/Rapport-BchmByY9.js","assets/Recommandations-gPsjZxFd.js","assets/regler-D6lVMcdf.css","assets/regler-DMkkyUjM.js","assets/regler-par-fedapay-pur-BJCX2Ju-.js","assets/releve-des-avis-vkpCzsDC.js","assets/SalonFoyer-BJ8n4U0o.js","assets/sceau-B3qMu6bs.js","assets/secretariat-admin-B1YrK0IA.js","assets/Secretariat-Bo1lCFSK.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-DeJq-K_U.css","assets/seuils-WriIiUaY.js","assets/Signatures-D4ifWjnu.js","assets/SignerUnPdf-BE9DZgUa.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/synthese-graphes-pur-d_uku1W5.js","assets/Synthese-QiOAxfCh.js","assets/SyntheseGraphes-CUhUNVHo.js","assets/systeme-BT1eBXHN.css","assets/tableau-de-bord-donnees-hg0AwHKS.js","assets/Tableau-DeX6a4BY.js","assets/temps-lwTBHwMq.js","assets/Textes-DAFGWiwG.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-DhuUknrT.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-de-poche-pYtXffEL.js","assets/tpe-Y0moMShn.js","assets/TpeDePoche-C3_UB3GH.js","assets/Tresorerie-Di9pkDoi.js","assets/Tresorerie-DZETscyM.css","assets/trone-Cr-mI8cV.css","assets/trone-drkIiur-.js","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-CyLzkGOB.js","assets/useClotureDuJour-mUwadiPe.js","assets/visios-B0W0JbXf.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-DBe6CF0J.js","assets/_admin-DbCvSTMD.js","assets/_contrat-lNko1mKk.js","assets/_piece-7dLbZoqB.js","assets/_reuni-Cm8ewDz2.js","assets/_shared-YrM-o0t2.js","assets/_signature-CCZlAzxc.js","assets/_ui-DArw8I-7.css","assets/_ui-DQbM7Sgg.js"];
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
