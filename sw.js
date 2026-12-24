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
const BUILD = "20261224015013";
const A_GARDER = ["./","assets/a-ranger-pur-Bk_dwRly.js","assets/abonnements-CXuOt8T9.js","assets/Abonnements-DTY7p2DH.css","assets/Abonnements-DZiPkxOG.js","assets/Academie-BP6zJvfH.js","assets/Acces-eCv6hETA.js","assets/accord-des-nouvelles-pur-DLEAQuwL.js","assets/adresse-de-la-caisse-pur-BLx4ZDi3.js","assets/AFaire-CPyXd5jy.js","assets/afaire-Dw9DBn8c.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-C_bkRFuX.js","assets/agents-donnees-DAFKpRB3.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-BkbgPFQ_.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-i9BmP5u6.js","assets/Analytics-DRNhsZjd.js","assets/App-KcKVgO9e.js","assets/Appels-B9ivSrXs.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-Bso1AtKH.js","assets/Assistants-CKuDhoa_.css","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-De8HhuNF.js","assets/Audience-DfV5qCxS.js","assets/Aujourdhui-Dn2jtDo8.js","assets/Aujourdhui-FDImVx8N.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-BiQWdK7H.js","assets/avant-le-fauteuil-lecture-Bs_Hr_eN.js","assets/AvantLeFauteuil-Cyvkxos6.js","assets/avis-fiches-DrGhcUdC.js","assets/avis-google-pont-94nmIvyn.js","assets/AvisGoogle-DaPXfwX9.css","assets/AvisGoogle-kRp3YTwP.js","assets/BadgeEssai-DThZl0sa.js","assets/BadgeSuggere-DGrHM-2E.js","assets/besoins-Bhdv61Z9.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-CWU_77r6.js","assets/bilan-B-bfPYR0.css","assets/bilan-Dl9h3Uae.js","assets/BilanMensuel-CZosg8CA.js","assets/Branches-C3sbhm9R.js","assets/bridges-jUM4qZpA.js","assets/browser-BzBbrBKd.js","assets/cagnotte-B5P9WtT1.js","assets/Caisse-BmaS815d.css","assets/Caisse-C24V4gU7.js","assets/caisse-du-jour-pur-Bxp-PMuk.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-soir-PAdOPjOo.js","assets/caisse-fluide-pur-Dd8Z8wYI.js","assets/Caisses-Bx7Zd0bD.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-CwISX5uV.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-DWn4TrX_.js","assets/Carnet-D-2x94rs.js","assets/carte-Bd9XHLDy.js","assets/carte-j3mrFVrn.css","assets/CarteModal-DjmL9GCA.js","assets/CartesCadeaux-Bx6g0HDM.js","assets/Catalogue-BeGfjqBx.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-Ya5Amqjq.js","assets/ce-que-savait-la-fenetre-pur-Sq8umVxM.js","assets/CentreDeCommande-Du8kyJhp.css","assets/CentreDeCommande-Dv6nR5xU.js","assets/Cercle-aVuDa6Rh.js","assets/certificat-BAVlct1Y.js","assets/certificat-C8Z_aV6i.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-CCFz6I4I.js","assets/ChiffreDesPrestations-BN1zeP9B.js","assets/classement-B8WXJxoe.js","assets/Classement-BxBN_wEY.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-C5hqMyRI.js","assets/cloture-du-jour-D4EvC0Lq.js","assets/ClotureDuTiroir-gO8_GzEa.js","assets/Coffre-CWuLcXzr.js","assets/collecte-mtn-D8wn0_2t.js","assets/components-ChJmQMhA.js","assets/compte-courant-ByzulCEN.js","assets/compte-CrQMQfdM.js","assets/CompteCourant-cei0e5jm.js","assets/Comptes-BCK48NV9.js","assets/compteur-des-remises-pur-D4p6C_TK.js","assets/Comptoir-Bp2vhhC-.js","assets/consultation-ByTQjTLi.js","assets/consultation-DyMtnRqI.css","assets/Consultations-Dc1JSIyp.js","assets/consultations-rubis-BwIZyfuK.js","assets/ConsultationsVisios-BYd7AKge.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-BN3sqXH4.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-Djh2bG68.js","assets/Conversations-D4WwB5Zo.css","assets/Conversations-DIS24L7d.js","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-B3vIj52U.js","assets/currency-Cd0clE4P.js","assets/Customers-wLTzv7WS.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-MpJzN90e.js","assets/dates-Cbu2Zydc.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-C7Q3COpU.js","assets/Demandes-DUAEY1cs.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-DsCrC1dW.js","assets/Depenses-B7DcobXs.js","assets/depenses-saisie-Bnzail-v.js","assets/devis-7UTOxtO1.css","assets/devis-Dp970CBX.js","assets/devis-remis-Cb-jtGjL.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-Bs7CAq-q.js","assets/diagnostic-locks-BJnV4_U_.js","assets/diagnostics-au-trone-DWEh7_iV.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-DEuULXjh.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-DN9-MJar.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/DOuEllesViennent-yUobZFL5.js","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-PczjlfKe.js","assets/Encaissements-jc5CNoWN.js","assets/EnDirect-DUOmJH87.js","assets/enfants-C3Jj4iWm.js","assets/Engagements-BP9sJBGs.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-CeRrqMNt.js","assets/engagements-du-mois-BuY5CAWc.js","assets/EntreDeuxSeances-DNjweIhj.js","assets/envoi-de-la-piece-Reg3siaO.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-B5A-U4nv.js","assets/Equilibre-pd1T_OFU.js","assets/es-BODAAfii.js","assets/EtoileDeLAvent-BQ6ljzPh.js","assets/etoiles-pur-mV5wezHG.js","assets/Evaluation-DFCwaqW7.js","assets/facture-B7qQ4669.js","assets/Factures-DOCIujLP.js","assets/FenetreDeLAgent-U8NVUrS8.js","assets/FenetreDesCivilites-CXln_cHA.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-D0D-tp_W.js","assets/Fil-BH0OwGbk.js","assets/finances-C8x7Mn4-.css","assets/fon-CA6wKsJX.js","assets/fon-pur-CgVkbJ8O.js","assets/Fournisseurs-CdmKVlX6.js","assets/fournisseurs-DKuGwldR.js","assets/foyer-BYe6snf8.js","assets/gamme-payee-B7n4kLFA.js","assets/Gerard-Cy9Ms47J.js","assets/gerard-donnees-BN037dyv.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-CEkK-Dk9.js","assets/gestes-du-dossier-BcRrvRD3.js","assets/GestesDuRendezVous-CVZlX3cw.js","assets/groupes-de-facture-pur-A5rCqKu5.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-CefDYeaC.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-Cqp-v9jT.js","assets/ia-centre-RgjZzDB9.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-CN23gQka.js","assets/index.es-rPLSGhMD.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-Z1wzm_Hh.js","assets/jspdf.es.min-BhpErsZb.js","assets/JustePrix-DykHNUCA.js","assets/kkiapay-DWCbMac4.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-Dn3TJOpI.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-CpMTGCnK.js","assets/Laboratoire-CuAxV-21.js","assets/LaConsultation-BT8xleRw.css","assets/LaConsultation-cRExr4YW.js","assets/LaFenetreDesPrix-BuF4obNk.css","assets/LaFenetreDesPrix-D-ZZUy8b.js","assets/LaJournee-J2vOXOlf.css","assets/LaJournee-N-gc41y8.js","assets/LaMargeReelle-DKmAiXYt.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-JyUz4dQr.js","assets/le-paiement-pur-CIL56Qwi.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-D36OvRzk.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-CtNARir_.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-rFJrrVpV.js","assets/les-paiements-O7yt25Lg.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-ClLKCuMw.js","assets/LesRegles-CCTxXBWJ.js","assets/LettresAuDossier-BGmKuWs6.js","assets/Marketing-DLbacjwI.js","assets/MarketingBranche-CScGksTI.js","assets/Marque-CdZdJlf-.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-DngRCiPc.js","assets/message-du-foyer-pur-G9T4veHU.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-DZaf9HFK.js","assets/MonMois-BLe9pkni.css","assets/MonMois-DxgJ9f39.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-DDdedK57.js","assets/objectifs-D8uRKXm0.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-M_7eyIpG.js","assets/Occupation-D2tUMyiD.js","assets/Occupation-DN4LWQ5V.css","assets/opale-DFiujTgF.js","assets/opale-plafond-pur-Bh4woBNx.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-CIPWFm9S.js","assets/PaieParMtn-BLiMDD0u.js","assets/paliers-DPl4Zu9G.js","assets/pannes-des-moyens-5Cvmkocj.js","assets/Parametres-DregOChQ.js","assets/parcours-DxXHY-qK.js","assets/Parrainages-gAHAPB_6.css","assets/Parrainages-z_JaI2Vc.js","assets/PassageAvantLeFauteuil-D6DY9Fqx.js","assets/pdf-BaZAQdxD.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-CRL7PpWk.js","assets/Personnel-Bgc4NkPm.js","assets/photo-CIAmnKNT.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-DeCQ5L_k.js","assets/Pourboires-0TAiUWFP.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-DT63FqnK.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-DB9Rwx7X.js","assets/Prets-D8lxynbg.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/PrevisionDuMois-Y5fi_oKI.js","assets/Previsions-9BU2Vg1T.css","assets/Previsions-Drb5B2vd.js","assets/previsions-pur-BM2xuH_9.js","assets/primes-de-seuil-pur-mLR3AGss.js","assets/processus-pur-BQfB0v1T.js","assets/programme-du-devis-pur-CliT6g4q.js","assets/projets-BP46HolW.js","assets/Projets-BwyvTtqn.js","assets/Projets-COO7WDEE.css","assets/projets-pur-2fUYbQuM.js","assets/protocoles-B-0r6IHN.js","assets/purify.es-BwoZCkIS.js","assets/qr-BBbHUxwl.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-CXeSO7rW.js","assets/quiz-5qMPWZVi.js","assets/Rapport-C68malvM.js","assets/RattacherUneCarte-SeVFM9oI.js","assets/Recommandations-JHugFGFp.js","assets/regler-CZ2nojWC.js","assets/regler-D6lVMcdf.css","assets/regler-la-seance-DboaS4mT.js","assets/regler-la-seance-serveur-ChScWbnA.js","assets/regler-par-fedapay-pur-CCmPSyYn.js","assets/releve-des-avis-DAKHni7x.js","assets/Repas-C-Q8og0N.js","assets/rubis-effets-pur-DAmiLVCw.js","assets/SalonFoyer-CX_1p9km.js","assets/sante-des-moyens-B7JorU3O.js","assets/sceau-JBFMuz0G.js","assets/secretariat-admin-CqRH4S4b.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-D-oODMxc.js","assets/seuils-C5xSUfV8.js","assets/seuils-DeJq-K_U.css","assets/Signatures-DQe1YKrg.js","assets/SignerUnPdf-CEWcLg9e.js","assets/SonProchainRituel-BMyRxd17.js","assets/SonProchainRituel-DG_BqWZr.css","assets/SonProgramme-Bb5AA73P.js","assets/SonProgramme-BjVt4RRB.css","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-BeTWHfGS.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-Dx8SPeq8.js","assets/systeme-BT1eBXHN.css","assets/Tableau-CuLzgSbu.js","assets/tableau-de-bord-donnees-opZXIUue.js","assets/temps-zJ2GoOhU.js","assets/Textes-DLpOzRbT.css","assets/Textes-DPSBfhxB.js","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-CtZbBPc4.js","assets/tpe-ChnloVtk.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-DSCC09eS.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/TpeDePoche-CUZjHYbB.js","assets/TraceDuMoyen-B7nsyQlM.js","assets/Tresorerie-CyT_pTAg.js","assets/Tresorerie-DZETscyM.css","assets/trone-CvSKV8YL.js","assets/trone-DJCIglad.css","assets/ui-iLOZvcfk.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-Lx3lo46l.js","assets/useClotureDuJour-OWzBlj0f.js","assets/vente-B273bM6r.css","assets/visios-xIGxdopd.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-gcWRv2_W.js","assets/_admin-CAi83sne.js","assets/_contrat-DJVzzEv-.js","assets/_piece-CXTVzfmj.js","assets/_reuni-1Ev5ZZa4.js","assets/_shared-QiieEfyh.js","assets/_signature-CKx-RJXH.js","assets/_ui-DArw8I-7.css","assets/_ui-DlbS5-I2.js"];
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
