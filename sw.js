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
const BUILD = "20261222082502";
const A_GARDER = ["./","assets/a-ranger-pur-Bk_dwRly.js","assets/abonnements-ChFZc-j3.js","assets/Abonnements-DTY7p2DH.css","assets/Abonnements-YKQP7ZTd.js","assets/Academie-zoViP8UJ.js","assets/Acces-Bs2sE-SP.js","assets/accord-des-nouvelles-pur-DLEAQuwL.js","assets/adresse-de-la-caisse-pur-BLx4ZDi3.js","assets/afaire-BLOfd34F.js","assets/AFaire-Chgf4-Nq.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-DNBbzPHu.js","assets/agents-donnees-FGBGq1bC.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-CAGH9hxp.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-Cy3T4KRi.js","assets/Analytics-CJjYiMcF.js","assets/App-De7_CvvV.js","assets/Appels-DJKbIBxI.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants--Gv1KgeA.js","assets/Assistants-CKuDhoa_.css","assets/AtelierDesContenus-AzEa4xRZ.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-lsL_tfR6.js","assets/Aujourdhui-Ch_LiWjP.js","assets/Aujourdhui-DRKQR11Q.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-BGE2Lmfl.js","assets/avant-le-fauteuil-lecture-XEPdd3tB.js","assets/AvantLeFauteuil-DSFKzmAi.js","assets/avis-fiches-BmFO8Fnz.js","assets/avis-google-pont-BAWppD8Y.js","assets/AvisGoogle-CqWJmiMu.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-C4hife66.js","assets/BadgeSuggere-Cwe7wsKw.js","assets/besoins-LtD3ZubT.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-CpXcSJqf.js","assets/bilan-B-bfPYR0.css","assets/bilan-CHA9EPHx.js","assets/BilanMensuel-BeHKUlsV.js","assets/Branches-BtAMPWvC.js","assets/bridges-DWOIBem0.js","assets/browser-BzBbrBKd.js","assets/cagnotte-D-5Vt0Yt.js","assets/Caisse-1B2fmsqB.js","assets/Caisse-BmaS815d.css","assets/caisse-du-jour-pur-C1rn6uVT.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-soir-XEvJ8LWl.js","assets/caisse-fluide-pur-D5OP9B-j.js","assets/Caisses-DHZ2JU6M.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-DZPpqiF_.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-cSE06pNY.js","assets/Carnet-CJAYUOmY.js","assets/carte-DFv4_nv9.js","assets/carte-j3mrFVrn.css","assets/CarteModal-CQrkS1xN.js","assets/CartesCadeaux-Csc4cZC7.js","assets/Catalogue-C1X6S6Lq.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-GHy-ld9w.js","assets/ce-que-savait-la-fenetre-pur-Sq8umVxM.js","assets/CentreDeCommande-CZxowld0.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-DIVHsCBq.js","assets/certificat-C8Z_aV6i.css","assets/certificat-eBCZh4Bf.js","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-BS4Qyiji.js","assets/ChiffreDesPrestations-DvsfnTDc.js","assets/classement-8hui_LVV.js","assets/Classement-BgYIkaka.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-BtbdE6fp.js","assets/cloture-du-jour-DQWl4zTT.js","assets/ClotureDuTiroir-C56kWjyq.js","assets/Coffre-Cr1urUM7.js","assets/collecte-mtn-Bj18mRFz.js","assets/components-BbCQGIsJ.js","assets/compte-courant-ByzulCEN.js","assets/compte-WU2YIxh7.js","assets/CompteCourant-C1NiYlW3.js","assets/Comptes-BIsVN24c.js","assets/compteur-des-remises-pur-Dg83PBZY.js","assets/Comptoir-LbyitnWd.js","assets/consultation-DnpiOlPT.js","assets/consultation-DyMtnRqI.css","assets/Consultations-B0tiCa4E.js","assets/ConsultationsVisios-bmj6fqFB.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-Dv0oGZ81.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-ibdh_0Ah.js","assets/Conversations-CM_dBntQ.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-DfyLVaBC.js","assets/currency-Cd0clE4P.js","assets/Customers-fzoswkhd.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-DtJCsKKO.js","assets/dates-B-Fwy81p.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-Do7pG2Bg.js","assets/Demandes-BUcqSEm_.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-BV4lT1ua.js","assets/Depenses-DKNm4UtF.js","assets/depenses-saisie-DYDBTcUj.js","assets/devis-7UTOxtO1.css","assets/devis-CvQih583.js","assets/devis-remis-CUMpaUiE.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-BAFPOfVT.js","assets/diagnostic-locks-CZ-hDNIc.js","assets/diagnostics-au-trone-D-ImDcXT.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-G0S4zPRm.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-B3Qb1I3m.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-ChugkHSd.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-m0F0Q9KW.js","assets/Encaissements-zS2M20t7.js","assets/EnDirect-DrFKcosp.js","assets/enfants--UO79VTb.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-B5OssBky.js","assets/engagements-du-mois-D_ckHkQL.js","assets/Engagements-tD6m5LdP.js","assets/EntreDeuxSeances-Cc3ksZvj.js","assets/envoi-de-la-piece-B0At1Dm2.js","assets/Equilibre-BTsPNoUM.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-x4TeqTZB.js","assets/es-VqQHch3_.js","assets/EtoileDeLAvent-rwuv3CEU.js","assets/etoiles-pur-mV5wezHG.js","assets/Evaluation-D4eYyGW1.js","assets/facture-B82S2CvG.js","assets/Factures-v_YCAXu_.js","assets/FenetreDeLAgent-DrSQEY38.js","assets/FenetreDesCivilites-CEniGjvM.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-xVeoSruz.js","assets/Fil-BgZlA60k.js","assets/finances-C8x7Mn4-.css","assets/fon-CbmT7iyr.js","assets/fon-pur-CgVkbJ8O.js","assets/Fournisseurs-BtGiCzck.js","assets/fournisseurs-DccVA5ED.js","assets/foyer-COYAxlgR.js","assets/gamme-payee-BNTmjL92.js","assets/gerard-donnees-5_JFYTMB.js","assets/Gerard-JFf4T7P8.css","assets/Gerard-r89RuHBF.js","assets/gestes-conversation-DLI-UtRr.js","assets/gestes-du-dossier-GSzN7JVt.js","assets/GestesDuRendezVous-Bl8HS7jG.js","assets/groupes-de-facture-pur-A5rCqKu5.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-C_jBSUk3.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-D_LBHGHc.js","assets/ia-centre--ny7Gc5a.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-VsZsujk6.js","assets/index.es-C67h6yUW.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-C2gfR0B3.js","assets/jspdf.es.min-D0C_d-IJ.js","assets/JustePrix-DoKYJ_Z-.js","assets/kkiapay-DSMBZTNs.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-C726IZdd.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-s0YQ5GYy.js","assets/Laboratoire-CfEar79_.js","assets/LaConsultation-BT8xleRw.css","assets/LaConsultation-C6Dz6PHD.js","assets/LaFenetreDesPrix-CGL-JR6c.js","assets/LaFenetreDesPrix-DUEUwqt4.css","assets/LaJournee-CQE-LKgz.js","assets/LaJournee-J2vOXOlf.css","assets/LaMargeReelle-aUWG9RYb.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-i29K5XVz.js","assets/le-paiement-pur-DFEhWMue.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-B_9Fc0Jx.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-C_-GUM6f.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-CCtutf2u.js","assets/les-paiements-D7Bfjsf8.js","assets/LesPaiements-C8mrz0pS.js","assets/LesPaiements-C9cEZlne.css","assets/LesRegles-Cvzbhilg.js","assets/LettresAuDossier-DSux3kyt.js","assets/Marketing-B2uaNMxk.js","assets/MarketingBranche-DQ4Uv0E-.js","assets/Marque-BpS5H-ZZ.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-CRPz7VGG.js","assets/message-du-foyer-pur-9rE4XdJt.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-Channopt.js","assets/MonMois-BLe9pkni.css","assets/MonMois-CPJ8p_QR.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-B6t9eU4j.js","assets/objectifs-Bi9kS5PL.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-0W6n3kFL.js","assets/Occupation-D5OThu9M.js","assets/Occupation-DN4LWQ5V.css","assets/opale-CsyFNdDJ.js","assets/opale-plafond-pur-CZ8CtRzw.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-SeZSVLxx.js","assets/PaieParMtn-_UFwH9BR.js","assets/paliers-bEF91vFJ.js","assets/pannes-des-moyens-DR_mYPGg.js","assets/Parametres-CuekoWDH.js","assets/parcours-B5qo-bSK.js","assets/Parrainages-gAHAPB_6.css","assets/Parrainages-vEOJtCn7.js","assets/PassageAvantLeFauteuil-CJo8J1Io.js","assets/pdf-DEu2WA3A.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-6twvE6Ps.js","assets/Personnel-gOet4A9s.js","assets/photo-Bp9LtA9j.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-DBLcLl58.js","assets/Pourboires-B6gItama.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-BMK-7Oi6.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-BmWq0Z6p.js","assets/Prets-BoPzx9E_.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-CzD53TNo.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-FLJIFgTR.js","assets/previsions-pur-D3waBsrC.js","assets/primes-de-seuil-pur-DdXH3pkA.js","assets/processus-pur-BQfB0v1T.js","assets/programme-du-devis-pur-C8rgu0t8.js","assets/Projets-BP-o2dZN.js","assets/Projets-COO7WDEE.css","assets/projets-pur-2fUYbQuM.js","assets/projets-RzxC7wgE.js","assets/protocoles-BMNshlub.js","assets/purify.es-BwoZCkIS.js","assets/qr-DS19YRta.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-CU7Yy6_z.js","assets/quiz-5qMPWZVi.js","assets/Rapport-DQQooY33.js","assets/RattacherUneCarte-B_7po3RW.js","assets/recherche-des-clientes-pur-C2NYXFgc.js","assets/Recommandations-C-rM1hUm.js","assets/regler-D6lVMcdf.css","assets/regler-la-seance-DHkxEI-o.js","assets/regler-la-seance-serveur-ChScWbnA.js","assets/regler-par-fedapay-pur-CCmPSyYn.js","assets/regler-qAioKdU8.js","assets/releve-des-avis-D6x-kFs5.js","assets/Repas-C5uac5Um.js","assets/rubis-effets-pur-Dg6piRqe.js","assets/SalonFoyer-CZwgstXM.js","assets/sante-des-moyens-BZZFDBB6.js","assets/sceau-D69VoHYG.js","assets/secretariat-admin-D3KrSu3n.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-mwa8XmjL.js","assets/seuils-D2ed2d9M.js","assets/seuils-DeJq-K_U.css","assets/Signatures-W0XaF_lw.js","assets/SignerUnPdf-CoyDKW6Y.js","assets/SonProchainRituel-DG_BqWZr.css","assets/SonProchainRituel-ENBM3RrW.js","assets/SonProgramme-BjVt4RRB.css","assets/SonProgramme-TFyKdMZv.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-BH0Wy3qm.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-DPtPwxVY.js","assets/systeme-BT1eBXHN.css","assets/Tableau-BO5gXvlE.js","assets/tableau-de-bord-donnees-DBQ74sG4.js","assets/temps-CSfLEIo5.js","assets/Textes-DLpOzRbT.css","assets/Textes-ZsKieurC.js","assets/tiroirs-Cft3Hw2N.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-CbCkNAjT.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-CVg1dO-1.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/TpeDePoche-CLzvnnwc.js","assets/TraceDuMoyen-d5m7jp24.js","assets/Tresorerie-DJ6I12w9.js","assets/Tresorerie-DZETscyM.css","assets/trone-BUNtb39n.js","assets/trone-DDxyq_2k.css","assets/ui-Crb10Z-t.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-CdilPsNn.js","assets/useClotureDuJour-CPNvIfuK.js","assets/vente-B273bM6r.css","assets/visios-M-8xJTW6.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-DGqszJTV.js","assets/_admin-C3QVtDvT.js","assets/_contrat-P4qIsvnU.js","assets/_piece-DjQEbkBY.js","assets/_reuni-CrKQEo9J.js","assets/_shared-XbBfHdRf.js","assets/_signature-0vT7_jXy.js","assets/_ui-DArw8I-7.css","assets/_ui-N0J6pMMM.js"];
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
