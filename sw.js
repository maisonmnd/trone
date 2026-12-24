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
const BUILD = "20261224013030";
const A_GARDER = ["./","assets/a-ranger-pur-Bk_dwRly.js","assets/abonnements-8GK08cdt.js","assets/Abonnements-Ds7XoH6Y.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-jmhE4nGm.js","assets/Acces-BO8Okh4_.js","assets/accord-des-nouvelles-pur-DLEAQuwL.js","assets/adresse-de-la-caisse-pur-BLx4ZDi3.js","assets/AFaire-DeUjySH2.js","assets/afaire-mKv1nzwf.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-CLxCsx7L.js","assets/agents-donnees-BlmqqflC.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-CnetHui3.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-D3cTOLKp.js","assets/Analytics-BUGm1RUx.js","assets/App-B_Hx-qPv.js","assets/Appels-DCAbSJYH.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CKuDhoa_.css","assets/Assistants-DozqsbJK.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-zpXaYobq.js","assets/Audience-DHRok7Oa.js","assets/Aujourdhui-D6LZvYLU.js","assets/Aujourdhui-hDgMRlk9.css","assets/Aujourdhui-UL45ouHE.js","assets/auth-CGUqfp9b.js","assets/avant-le-fauteuil-lecture-gAZyroWs.js","assets/AvantLeFauteuil-U8e15B1B.js","assets/avis-fiches-C30RfcjB.js","assets/avis-google-pont-CACHgGOa.js","assets/AvisGoogle-BpeJnBUJ.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-CxyMDAG6.js","assets/BadgeSuggere-bp5HuPwF.js","assets/besoins-eYOd8PmK.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-DGxxRNsU.js","assets/bilan-B-bfPYR0.css","assets/bilan-C86CF1pr.js","assets/BilanMensuel-DwT4lSYO.js","assets/Branches-BN-lRztH.js","assets/bridges-UFJGMzar.js","assets/browser-BzBbrBKd.js","assets/cagnotte-DL-QD0_1.js","assets/Caisse-BH4SKK3j.js","assets/Caisse-BmaS815d.css","assets/caisse-du-jour-pur-BKow6rMB.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-soir-CpMR1qZ7.js","assets/caisse-fluide-pur-DAvG4MQQ.js","assets/Caisses-C6T3le11.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-Dp5Fi2m9.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-BlDo34Mr.js","assets/Carnet-DEECyZqp.js","assets/carte-CM7zWIJR.js","assets/carte-j3mrFVrn.css","assets/CarteModal-CoaqtWAZ.js","assets/CartesCadeaux-DvAkdD3R.js","assets/catalogue-pur-iba9InCO.js","assets/Catalogue-SmATm6p6.js","assets/ce-qu-elle-prend-pur-lNIuPmHI.js","assets/ce-que-savait-la-fenetre-pur-Sq8umVxM.js","assets/CentreDeCommande-BZqsbJAv.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-jekz7-7V.js","assets/certificat-C8Z_aV6i.css","assets/certificat-DMtvPiGs.js","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-C20JFQDi.js","assets/ChiffreDesPrestations-BnPLcXAW.js","assets/classement-BmA7R0Jl.js","assets/Classement-ColYGSaP.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-iwucrzr6.js","assets/cloture-du-jour-COaIX1AG.js","assets/ClotureDuTiroir-DHxSk0jI.js","assets/Coffre-CErBSPV6.js","assets/collecte-mtn-B3jtcc78.js","assets/components-CmEst5qS.js","assets/compte-courant-ByzulCEN.js","assets/compte-NGfnGvtc.js","assets/CompteCourant-BcaY7-Wl.js","assets/Comptes-BTdtFs98.js","assets/compteur-des-remises-pur-CZt7bwdN.js","assets/Comptoir-BoEshiFw.js","assets/consultation-DyMtnRqI.css","assets/consultation-gUuaGh4R.js","assets/Consultations-FL_pnAQf.js","assets/consultations-rubis-yqOJXTAa.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/ConsultationsVisios-Wgf8QCkJ.js","assets/consultNotes-p1fEpWe_.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-DuY9v2Jr.js","assets/Conversations-D4WwB5Zo.css","assets/Conversations-DZvnDrb7.js","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-v5k3v9z6.js","assets/currency-Cd0clE4P.js","assets/Customers-DoaIblgi.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-DVl7PFuq.js","assets/dates-C8b39NUa.js","assets/DemanderAPerle-B2MAz-tX.js","assets/DemanderAPerle-BD5NgCRN.css","assets/Demandes-TfBVfBSY.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-Dxy-oqiV.js","assets/Depenses-DlndRgso.js","assets/depenses-saisie-DRS2vMxF.js","assets/devis-7UTOxtO1.css","assets/devis-BgjBpH3N.js","assets/devis-remis-CaxpoZXg.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-BrkEO0Ri.js","assets/diagnostic-locks-dRqFju5H.js","assets/diagnostics-au-trone-jGwAMPAe.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-CO0tlyU_.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-D8tFZ51I.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-DDeJm_PC.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-BkL1ppwr.js","assets/Encaissements-CeOzST9B.js","assets/EnDirect-FsH_ccJD.js","assets/enfants-D0SVeBDb.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-ByyHZFJO.js","assets/engagements-du-mois-BEjv_5Kl.js","assets/Engagements-DxyO8u80.js","assets/EntreDeuxSeances-CQU6XN3V.js","assets/envoi-de-la-piece-DIWv2QyN.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-BnVV769c.js","assets/Equilibre-HUubTN_Q.js","assets/es-D_qfmLna.js","assets/EtoileDeLAvent-DNIL417Z.js","assets/etoiles-pur-mV5wezHG.js","assets/Evaluation-D4f6HWEh.js","assets/facture-WYG8lwhl.js","assets/Factures-DhX2fyz8.js","assets/FenetreDeLAgent-tfwi7i35.js","assets/FenetreDesCivilites-B-EMgtkr.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-DeZ5tWyY.js","assets/Fil-D-qwmKdK.js","assets/finances-C8x7Mn4-.css","assets/fon-DctxVM8j.js","assets/fon-pur-CgVkbJ8O.js","assets/fournisseurs-Ba7S9nIa.js","assets/Fournisseurs-rrvY8pJ4.js","assets/foyer-B_Efhv3G.js","assets/gamme-payee-C0A7y9Jh.js","assets/Gerard-BF0MTjRE.js","assets/gerard-donnees-_5fdiWpf.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-DMi24Kow.js","assets/gestes-du-dossier-HVYmZ2FC.js","assets/GestesDuRendezVous-CGaakVTc.js","assets/groupes-de-facture-pur-A5rCqKu5.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-CIzvnpGq.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-BmYCJBd0.js","assets/ia-centre-Ckw8eXfN.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-BwGcUIGs.js","assets/index.es-By7l3sZo.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-DZ3O36Ud.js","assets/jspdf.es.min-BkjeRdn-.js","assets/JustePrix-58yaJ6wL.js","assets/kkiapay-DF6rseMZ.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-Q0OVdHBB.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-76iSdXcM.js","assets/Laboratoire-D9j9tejE.js","assets/LaConsultation-BT8xleRw.css","assets/LaConsultation-eehq5G6J.js","assets/LaFenetreDesPrix-5ycEPUXO.js","assets/LaFenetreDesPrix-BuF4obNk.css","assets/LaJournee-DgeaduOD.js","assets/LaJournee-J2vOXOlf.css","assets/LaMargeReelle-DOkbAT5f.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-DffewLo_.js","assets/le-paiement-pur-Bo5k9seC.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-Dsv8cXhn.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-C1aNsVeM.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-O7G9C_XG.js","assets/les-paiements-SSd7uFHL.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-DanDCIbu.js","assets/LesRegles-B5hZiiUD.js","assets/LettresAuDossier-t41iFqrc.js","assets/Marketing-_ndhE-QU.js","assets/MarketingBranche-Ces64DwB.js","assets/Marque-BTOetzYB.js","assets/MesPourboires-c76N-3Nq.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-3yxgHGUt.js","assets/MesTaches-BJ0031s-.js","assets/MesTaches-Cc4XUDf6.css","assets/MonMois-BLe9pkni.css","assets/MonMois-DDUhtQM4.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-DJCEYS3m.js","assets/objectifs-ChLok_NK.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-CGILDnXN.js","assets/Occupation-CJuFjkLV.js","assets/Occupation-DN4LWQ5V.css","assets/opale-CL3sd-P3.js","assets/opale-plafond-pur-B-mJoJxp.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-C_uqH1HQ.js","assets/PaieParMtn-C0b6UKoC.js","assets/paliers-BlbeTUOi.js","assets/pannes-des-moyens-CxXG3yHV.js","assets/Parametres-C0Wiehuf.js","assets/parcours-B9cyoSL6.js","assets/Parrainages-BLr-BI2t.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-CwUTAF_h.js","assets/pdf-DSEGnCcR.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-CfL6zMxl.js","assets/Personnel-BFRK5Sg4.js","assets/photo-D_bfY4li.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-DmgiPMW7.js","assets/Pourboires-CGlJIaoI.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-BWekTxcF.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-Dg3-YfLt.js","assets/Prets-BW3G9ixO.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-B1At2gce.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-Cj3Oz0fR.js","assets/previsions-pur-CxLNiivQ.js","assets/primes-de-seuil-pur-Cu-VrqwC.js","assets/processus-pur-BQfB0v1T.js","assets/programme-du-devis-pur-8w5HBta2.js","assets/projets-B--oqijF.js","assets/Projets-COO7WDEE.css","assets/Projets-CsZFpUnZ.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-BaXVoU-0.js","assets/purify.es-BwoZCkIS.js","assets/qr-a4YsG9Fx.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-da3GsxZw.js","assets/quiz-5qMPWZVi.js","assets/Rapport-COjW2nth.js","assets/RattacherUneCarte-D_o8MNf5.js","assets/Recommandations-Ct4ewgqo.js","assets/regler-CwWIUP8o.js","assets/regler-D6lVMcdf.css","assets/regler-la-seance-DFh1ccc_.js","assets/regler-la-seance-serveur-ChScWbnA.js","assets/regler-par-fedapay-pur-CCmPSyYn.js","assets/releve-des-avis-Uvs9EZ1L.js","assets/Repas-Ghd5e6Rj.js","assets/rubis-effets-pur-BO1ORUlj.js","assets/SalonFoyer-BSMgk8ii.js","assets/sante-des-moyens-Dn64vExX.js","assets/sceau-f4Z2uvK-.js","assets/secretariat-admin-B4rUtLvn.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-DJSR9RVf.js","assets/seuils-Br0M0suU.js","assets/seuils-DeJq-K_U.css","assets/Signatures-6GJCl22N.js","assets/SignerUnPdf-85TOIrLr.js","assets/SonProchainRituel-04BGY33r.js","assets/SonProchainRituel-DG_BqWZr.css","assets/SonProgramme-BjVt4RRB.css","assets/SonProgramme-H1L2jkeG.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-BduTENLC.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-cHv3ltyd.js","assets/systeme-BT1eBXHN.css","assets/tableau-de-bord-donnees-Dq4abnLC.js","assets/Tableau-_IGbSqxn.js","assets/temps-COrlfv9Z.js","assets/Textes-DLpOzRbT.css","assets/Textes-GQIb3tVB.js","assets/tiroirs-BzHfdzCw.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-BQpmBAZo.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/tpe-XmlXybNR.js","assets/TpeDePoche-yp2C6NId.js","assets/TraceDuMoyen-tOYSQvpX.js","assets/Tresorerie-C9DnIBzP.js","assets/Tresorerie-DZETscyM.css","assets/trone-Bt1wt73d.js","assets/trone-DJCIglad.css","assets/ui-Bqf0Snoa.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-DZof45Vz.js","assets/useClotureDuJour-Bl0WWKO5.js","assets/vente-B273bM6r.css","assets/visios-DJDCObYJ.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-IEgBuDY3.js","assets/_admin-BrgHoTh4.js","assets/_contrat-D_tqOhWB.js","assets/_piece-Cfm-3NMY.js","assets/_reuni-BWxpGzH8.js","assets/_shared-hH2ANvXL.js","assets/_signature-DUx-B9m2.js","assets/_ui-B7GEM3d8.js","assets/_ui-DArw8I-7.css"];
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
