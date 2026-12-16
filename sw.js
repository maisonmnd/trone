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
const BUILD = "20261216215615";
const A_GARDER = ["./","assets/abonnements-CbuTiJRO.js","assets/Abonnements-DIPrQ9eh.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-8OZ9tSWX.js","assets/Acces-BsrFIRSR.js","assets/accord-des-nouvelles-pur-kjhRZQsH.js","assets/adresse-de-la-caisse-pur-DIRN3yL4.js","assets/AFaire-D-Hdt4nX.js","assets/afaire-Wuc8mH7H.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-B_LdVHqi.js","assets/agents-donnees-CYf3YEf1.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-CgpR3UMs.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-dzrBXEEi.js","assets/Analytics-C671_4PX.js","assets/App-BhnD6u9S.js","assets/Appels-34xhfcaD.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CKuDhoa_.css","assets/Assistants-CNr10-AL.js","assets/AtelierDesContenus-BF-Lb4Q7.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-De3JGwZ6.js","assets/Aujourdhui-Dq9KIYHG.js","assets/Aujourdhui-DYHrggkj.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-CXS3Gwyl.js","assets/avant-le-fauteuil-lecture-7ujTTyZf.js","assets/AvantLeFauteuil-6X2REmGS.js","assets/avis-fiches-CwaNjJMD.js","assets/avis-google-pont-BCkqWd1x.js","assets/AvisGoogle-D-bVcHBT.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-C9wgw9dJ.js","assets/BadgeSuggere-CxYCti23.js","assets/besoins-BftXUO89.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-DXBJZfQw.js","assets/bilan-B-bfPYR0.css","assets/bilan-Ok-VkLos.js","assets/BilanMensuel-B75ik-Mc.js","assets/Branches-DpJB-2TS.js","assets/bridges-YquTt9Xn.js","assets/browser-BzBbrBKd.js","assets/cagnotte-W-4nGliG.js","assets/Caisse-BJcGnWYU.js","assets/Caisse-BmaS815d.css","assets/caisse-du-jour-pur-C2UfD3bo.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-soir-BSrCyEHj.js","assets/caisse-fluide-pur-2t9_Jbxr.js","assets/Caisses-UHpg59wA.js","assets/Calendrier-B8-uOLZk.js","assets/Calendrier-BiJY9Wdf.css","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-DlFRvQIE.js","assets/Carnet-CmJauPAc.js","assets/carte-rFxPq2ap.js","assets/carte-_W_-xBPj.css","assets/CarteModal-Bxkv64EF.js","assets/CartesCadeaux-xKm3PoDn.js","assets/Catalogue-C-WxxzyU.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-D9GdsLV2.js","assets/ce-que-savait-la-fenetre-pur-vuf3oRKT.js","assets/CentreDeCommande-C36z18yb.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-D7UpaEqB.js","assets/certificat-B0HouPps.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-brbGjCkH.js","assets/ChiffreDesPrestations-Xsr23ea7.js","assets/Classement-C7wK9alQ.js","assets/classement-Ck8CEVUf.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-B_0hL7KK.js","assets/cloture-du-jour-Bs3ZfIIb.js","assets/ClotureDuTiroir-CS7fgwjy.js","assets/Coffre-DuGaiqZw.js","assets/collecte-mtn-vItsOWxi.js","assets/components-Cg03yqTp.js","assets/compte-BAkHAwix.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-C1V4AiFy.js","assets/Comptes-D10IfTBG.js","assets/compteur-des-remises-pur-D0HJBANd.js","assets/Comptoir-DyBNytKd.js","assets/consultation-CRW6QcWf.css","assets/consultation-DI60Ivru.js","assets/Consultations-CTqd4jRT.js","assets/ConsultationsVisios-BbyNRLtX.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-FO5RJDNA.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-DDVuRnRb.js","assets/Conversations-D4WwB5Zo.css","assets/Conversations-DXkes7CJ.js","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-BTfVc_dG.js","assets/currency-Cd0clE4P.js","assets/Customers-BoKxjAPk.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-CKmNQg3r.js","assets/dates-DxZvUW4k.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-CTuUEpzz.js","assets/Demandes-Byw2ZbS-.js","assets/DepenseEnUnePhrase-BbqlmYOV.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/Depenses-B24ZBjYB.js","assets/depenses-saisie-CLxJF_FI.js","assets/devis-D-h_DLBj.css","assets/devis-D8S-Y8iu.js","assets/devis-remis-pLnb4okI.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-Cu0cXJkQ.js","assets/diagnostics-au-trone-FVHZX1Wh.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-Cqjtre6f.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-CJzh3RKQ.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-DqANIfs6.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-D24udO94.js","assets/Encaissements-BFHetK2i.js","assets/EnDirect-DFx892Co.js","assets/enfants-DIPG8kr3.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-C6Y1BDEs.js","assets/Engagements-DqpC-RwH.js","assets/engagements-du-mois-oh1yrzMZ.js","assets/EntreDeuxSeances-6zTDObKx.js","assets/envoi-de-la-piece-BD_fYY0w.js","assets/Equilibre-CVKLMWNx.css","assets/Equilibre-DMT012e8.js","assets/equilibre-du-dirigeant-DmmlXbJJ.js","assets/es-B2ag1cXv.js","assets/EtoileDeLAvent-D3BZsx2Z.js","assets/etoiles-pur-D8W59OJs.js","assets/Evaluation-pAaDK0yc.js","assets/facture-B-Rb2SHD.js","assets/Factures-ibyTdxr-.js","assets/FenetreDeLAgent-Bh3orkXz.js","assets/FenetreDesCivilites-DclCpB-f.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-K9hvCVS3.js","assets/Fil-0Lc4PXg6.js","assets/finances-C8x7Mn4-.css","assets/fon-DJUkOfr_.js","assets/fon-pur-CgVkbJ8O.js","assets/Fournisseurs-CNx79y2h.js","assets/fournisseurs-wPqpYySg.js","assets/foyer-DOSQdBwO.js","assets/gamme-payee-CqfYkOO2.js","assets/Gerard-CV_lhfKM.js","assets/gerard-donnees-CupUqYND.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-CM0dIWn3.js","assets/gestes-du-dossier-D-Pn_mcL.js","assets/GestesDuRendezVous-D0TLFOwS.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-DAzXXGkP.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-C8nLoPpk.js","assets/ia-centre-B7EgRO2s.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-8v7I_2pP.js","assets/index.es-a7OVUSA2.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-9z1jI2zZ.js","assets/jspdf.es.min-oWyaHT2a.js","assets/JustePrix-DtACh-iT.js","assets/kkiapay-BIwXnKza.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-DB4hc-DA.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-Duzcn-5O.js","assets/Laboratoire-DPc2lDQV.js","assets/LaJournee-BFxt2t41.js","assets/LaJournee-Bn_G0HCt.css","assets/LaMargeReelle-DRHxd51H.css","assets/LaMargeReelle-DtcpNUUm.js","assets/le-caissier-pur-CuNE6K7n.js","assets/le-paiement-pur-CPJwt14M.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-jpPdrsaS.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-Do-XCoz_.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-BVbioj5L.js","assets/LePoint-B_HurXA0.css","assets/les-paiements-D7N9cFol.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-On5oxxD7.js","assets/LettresAuDossier-DNWSni-G.js","assets/LienMndPay-Bag_VgV6.js","assets/Marketing-CU0xn-qt.js","assets/MarketingBranche-0OnPATJH.js","assets/Marque-C6AVWxoe.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-CJP0BlfE.js","assets/message-du-foyer-pur-BM-25PbL.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-DqxHiH2e.js","assets/momo-C2ZVfV9J.js","assets/MonMois-B8_z00Co.js","assets/MonMois-BLe9pkni.css","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-D_V5xNzz.js","assets/objectifs-CdEVMZg_.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-CyHqDBOl.js","assets/Occupation-DN4LWQ5V.css","assets/Occupation-tkvBgUL7.js","assets/opale-plafond-pur-7MAJrxZe.js","assets/opale-rNyg8J3P.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-CAlwVGrr.js","assets/PaieParMtn-E2lGJ7S5.js","assets/paliers-BXZnC0Us.js","assets/pannes-des-moyens-BolIM3Ln.js","assets/Parametres--aENTD1Z.js","assets/parcours-DAMZw6Pr.js","assets/Parrainages-CK0z2OQd.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-C1mppnZT.js","assets/pdf-CGKe4fWu.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-D2oonYVf.js","assets/Personnel-8YUd1eEZ.js","assets/photo-B1PnOWNy.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-DzGBlb-D.js","assets/Pourboires-Bl-Av47P.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-C1ARKbGx.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-B82wCLI2.js","assets/Prets-j93ha7PB.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-COYNoaTS.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-DgglOs7p.js","assets/previsions-pur-Dk5XR2kq.js","assets/primes-de-seuil-pur-Di0jyGn_.js","assets/processus-pur-BQfB0v1T.js","assets/Projets-5EJk65U_.js","assets/Projets-COO7WDEE.css","assets/projets-DkpdVXMu.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-BsjboIKm.js","assets/purify.es-BwoZCkIS.js","assets/qr-CVDwigDV.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-fSv7H2cc.js","assets/quiz-5qMPWZVi.js","assets/Rapport-CZf3G33V.js","assets/RattacherUneCarte-_Xi11-qN.js","assets/Recommandations-Dj9uCDXE.js","assets/regler-C44iK4KJ.js","assets/regler-D6lVMcdf.css","assets/regler-la-seance-CjbKM4WT.js","assets/regler-la-seance-serveur-B3KE-AWG.js","assets/regler-par-fedapay-pur-CEo-ssKG.js","assets/releve-des-avis-BkLVtl2M.js","assets/SalonFoyer-CAVv_a5q.js","assets/sante-des-moyens-C_sD00S5.js","assets/sceau-BJFbJHvE.js","assets/secretariat-admin-CB7vxw4U.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-TZ4c5Z1Y.js","assets/seuils-CLqrdcUN.js","assets/seuils-DeJq-K_U.css","assets/Signatures-BK_4hy5S.js","assets/SignerUnPdf-yZ5_oXxj.js","assets/SonProchainRituel-B3fYq6z6.js","assets/SonProchainRituel-DG_BqWZr.css","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-BK87qSlr.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-CgLFbhYG.js","assets/systeme-BT1eBXHN.css","assets/tableau-de-bord-donnees-VjFz5U0d.js","assets/Tableau-fOEE4Aoi.js","assets/temps-BW6Gs04R.js","assets/Textes-BLyHnr7T.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-BIEWUHhe.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-DOtTQKKY.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-DrvRt-Ft.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/TpeDePoche-aXLbVl7c.js","assets/TraceDuMoyen-BSuzNlCC.js","assets/Tresorerie-DBTXhqBk.js","assets/Tresorerie-DZETscyM.css","assets/trone-CVe5vcbK.css","assets/trone-DANv69RN.js","assets/ui-njxjq7NP.js","assets/une-piece-un-message-CpTKGUH9.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-BUhSh30s.js","assets/useClotureDuJour-Bw5bk24c.js","assets/vente-JgRCjpEv.css","assets/visios-BqZDaWxd.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-CGYYoO6t.js","assets/_admin-C96BtaG-.js","assets/_contrat-k0ochK7L.js","assets/_piece-DK3d3C_r.js","assets/_reuni-DtjUPCmt.js","assets/_shared-BVGpCx72.js","assets/_signature-6xBdyQFe.js","assets/_ui-Bh6Kz8tX.js","assets/_ui-DArw8I-7.css"];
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
