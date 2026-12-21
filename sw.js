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
const BUILD = "20261221215723";
const A_GARDER = ["./","assets/a-ranger-pur-Bk_dwRly.js","assets/Abonnements-BoUP98Pd.js","assets/abonnements-DAIVKuMR.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-DPdfQtWo.js","assets/Acces-CzwSdMz5.js","assets/accord-des-nouvelles-pur-DLEAQuwL.js","assets/adresse-de-la-caisse-pur-BLx4ZDi3.js","assets/AFaire-CeVs3t55.js","assets/afaire-DXK92vGP.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-C1gRwToU.js","assets/agents-donnees-DDzSs77w.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-CDYLOmG6.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-_iFVan49.js","assets/Analytics-BM81XuF3.js","assets/App-C6w5fMTp.js","assets/Appels-Dhztolki.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-BegXXo0y.js","assets/Assistants-CKuDhoa_.css","assets/AtelierDesContenus-CwNk8usE.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-D-dV675I.js","assets/Aujourdhui-BmybxPVy.js","assets/Aujourdhui-CUp3r-GT.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-BB_a7VT6.js","assets/avant-le-fauteuil-lecture-CHP7W3Lb.js","assets/AvantLeFauteuil-e3KwxteR.js","assets/avis-fiches-C_rcCL__.js","assets/avis-google-pont-2j4v2MBa.js","assets/AvisGoogle-C72_lJcs.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-yLgzj5L0.js","assets/BadgeSuggere-BzofFXsj.js","assets/besoins-DIFFhfFY.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-V12_Qmlg.js","assets/bilan-B-bfPYR0.css","assets/bilan-DlnjbqMC.js","assets/BilanMensuel-Xt_qtZZj.js","assets/Branches-rMn8-Vdg.js","assets/bridges-BCK91rrM.js","assets/browser-BzBbrBKd.js","assets/cagnotte-CKu33HLJ.js","assets/Caisse-BmaS815d.css","assets/Caisse-BotdjMsC.js","assets/caisse-du-jour-pur-BnzcuPJQ.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-soir-DOgI9doe.js","assets/caisse-fluide-pur-DqphR6v0.js","assets/Caisses-CFfHEc6Q.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-Bp9OraJb.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-i1TknBUD.js","assets/Carnet-DzVkf92K.js","assets/carte-Bn0fbGCu.js","assets/carte-j3mrFVrn.css","assets/CarteModal-DK0RljR5.js","assets/CartesCadeaux-DzX9snH4.js","assets/Catalogue-D3-h52im.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-hW-nOMdI.js","assets/ce-que-savait-la-fenetre-pur-Sq8umVxM.js","assets/CentreDeCommande-CzjjILCt.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-CviRptsE.js","assets/certificat-C8Z_aV6i.css","assets/certificat-DTZo2kmk.js","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-fNOiZBOl.js","assets/ChiffreDesPrestations-Bf40OYRH.js","assets/classement-BoBq0e1P.js","assets/Classement-D8v6GEMZ.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-sduv4frs.js","assets/cloture-du-jour-CJO8HuuL.js","assets/ClotureDuTiroir-C7qXoePB.js","assets/Coffre-BXq9yB-u.js","assets/collecte-mtn-BKW7WXYH.js","assets/components-C_Wc5d8W.js","assets/compte-courant-ByzulCEN.js","assets/compte-cyxdKY2r.js","assets/CompteCourant-BcA-6q_u.js","assets/Comptes-BZP-uMc8.js","assets/compteur-des-remises-pur-DVoi5XbO.js","assets/Comptoir-v2YZt5gY.js","assets/consultation-DyMtnRqI.css","assets/consultation-QAZyPpbT.js","assets/Consultations-Cd6nt7KI.js","assets/ConsultationsVisios-17Lw-B_e.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-ByKEkhz7.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-JtHpE0Ui.js","assets/Conversations-D4WwB5Zo.css","assets/Conversations-n5lltKmC.js","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-CcoHMGFz.js","assets/currency-Cd0clE4P.js","assets/Customers-DNgAVuzo.js","assets/Dashboard--cHh5hF1.js","assets/Dashboard-BTJPE8sY.css","assets/dates-DS_xW-QB.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-naJDR0bR.js","assets/Demandes-Cnla8l-K.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-CuPANp91.js","assets/Depenses-k72cYkLe.js","assets/depenses-saisie-DXO_xTgz.js","assets/devis-7UTOxtO1.css","assets/devis-CfKk14ck.js","assets/devis-remis-Bc61-qM4.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-D9XE37oW.js","assets/diagnostic-locks-Lbz4f0cQ.js","assets/diagnostics-au-trone-DrdfLaQP.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-C8sm7gwf.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-CavU_Los.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-BmZVtDTl.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-DLMU4udD.js","assets/Encaissements-Bx0sGOW3.js","assets/EnDirect-C2uwVQWj.js","assets/enfants-Dtz5HuCO.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-CMmoygDt.js","assets/engagements-du-mois-BAUNwZr5.js","assets/Engagements-jI2dLQWK.js","assets/EntreDeuxSeances-CvdZic6E.js","assets/envoi-de-la-piece-DrW2JIht.js","assets/Equilibre-CVKLMWNx.css","assets/Equilibre-CZZR5Vdk.js","assets/equilibre-du-dirigeant-ygLcBdQf.js","assets/es-5QZ2xAlv.js","assets/EtoileDeLAvent-DB6eLMgd.js","assets/etoiles-pur-mV5wezHG.js","assets/Evaluation-6r_0cCje.js","assets/facture-DA8cvjJw.js","assets/Factures-DGd64HVW.js","assets/FenetreDeLAgent-BW4mlaXK.js","assets/FenetreDesCivilites-GDxU9oRr.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-Dn6CMJhD.js","assets/Fil-BXvZmfYd.js","assets/finances-C8x7Mn4-.css","assets/fon-IxZOqBMR.js","assets/fon-pur-CgVkbJ8O.js","assets/Fournisseurs-BgqOf-1B.js","assets/fournisseurs-R3B0QOOP.js","assets/foyer-CHpv89dI.js","assets/gamme-payee-BiVtQ_Il.js","assets/Gerard-CUT_nLrh.js","assets/gerard-donnees-BRkeVDuP.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-C1F92696.js","assets/gestes-du-dossier-Db9l0PU7.js","assets/GestesDuRendezVous-BfudSnA2.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-BLh9J4jV.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-5Wc1AlV8.js","assets/ia-centre-DeNqgIR2.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-D6A0LxYV.js","assets/index.es-_QHvpVOM.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-BT0oIuMi.js","assets/jspdf.es.min-D8Mo7dvR.js","assets/JustePrix-K5RqW2W9.js","assets/kkiapay-gb1AyYnk.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-CwFuDXDj.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-CyRcY3du.js","assets/Laboratoire-B3Knr0Lx.js","assets/LaConsultation-BT8xleRw.css","assets/LaConsultation-CL8xQnqw.js","assets/LaJournee-Cftmh4hg.js","assets/LaJournee-J2vOXOlf.css","assets/LaMargeReelle-CiOAQ6Wu.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-Bd6OelkG.js","assets/le-paiement-pur-BdlTO3R7.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-DujZIUYj.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LeDevisEnDirect-qhWKNz6G.js","assets/LePoint-aY_mHNJE.js","assets/LePoint-B_HurXA0.css","assets/les-paiements-DpMWcf9Q.js","assets/LesPaiements-BHz9gM_k.js","assets/LesPaiements-C9cEZlne.css","assets/LesRegles-2BXe8jBN.js","assets/LettresAuDossier-C_wKiUdD.js","assets/Marketing-rKqmbHWQ.js","assets/MarketingBranche-DSc2pBnE.js","assets/Marque-D2dQ4RLz.js","assets/MesPourboires-Bd3I4vN0.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-I11rMRSn.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-tbqcJIsv.js","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-BNybrOrd.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-Dd2oYqeT.js","assets/objectifs-Bt6A8TM4.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-BivOVVmD.js","assets/Occupation-B02U71j9.js","assets/Occupation-DN4LWQ5V.css","assets/opale-CtW2uqhA.js","assets/opale-plafond-pur-CMr1eJUB.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-d3sOV9ut.js","assets/PaieParMtn-D0pt4c9m.js","assets/paliers-DN8YagX1.js","assets/pannes-des-moyens-BEgSN10O.js","assets/Parametres-CwxumxD6.js","assets/parcours-T9-i0IGx.js","assets/Parrainages-C91ng2Jn.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-baNhIHFE.js","assets/pdf-DUTZIRfO.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-bY1nbPCL.js","assets/Personnel-Cl67drJ9.js","assets/photo-LPPvb-v8.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-BJWchzH1.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Pourboires-DQ4-7K82.js","assets/Predictions-CNT7uNnt.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-CgiNFZp5.js","assets/Prets-BxQhLaPO.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-B0Mkp76w.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-CM0XVS6f.js","assets/previsions-pur-C93TAjVe.js","assets/primes-de-seuil-pur-BNi_jsKj.js","assets/processus-pur-BQfB0v1T.js","assets/programme-du-devis-pur-DUPSBoQW.js","assets/Projets-COO7WDEE.css","assets/Projets-DEVf-_go.js","assets/projets-lwymHXeZ.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-DPDFPEja.js","assets/purify.es-BwoZCkIS.js","assets/qr-Dj-RRaeU.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-DnTW25oc.js","assets/quiz-5qMPWZVi.js","assets/Rapport-LscYfX0J.js","assets/RattacherUneCarte-DMFmJ1Sg.js","assets/recherche-des-clientes-pur-C2NYXFgc.js","assets/Recommandations-jfO9rFbw.js","assets/regler-BOVwJIS-.js","assets/regler-D6lVMcdf.css","assets/regler-la-seance-BFoWDMQu.js","assets/regler-la-seance-serveur-ChScWbnA.js","assets/regler-par-fedapay-pur-CCmPSyYn.js","assets/releve-des-avis-CjGOlxFl.js","assets/Repas-C5OnDXIs.js","assets/rubis-effets-pur-8_H7eLpg.js","assets/SalonFoyer-CvARFPsF.js","assets/sante-des-moyens-Dj95iL_Q.js","assets/sceau-DF3FjUGt.js","assets/secretariat-admin-CLPPoUE_.js","assets/Secretariat-Br2CFMZ2.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-C4-fJd5c.js","assets/seuils-DeJq-K_U.css","assets/Signatures-BdATPQy2.js","assets/SignerUnPdf-DMFlOYtm.js","assets/SonProchainRituel-DG_BqWZr.css","assets/SonProchainRituel-DLNR0aaq.js","assets/SonProgramme-BjVt4RRB.css","assets/SonProgramme-mikelCv3.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-CTmDtjmJ.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-D_xL4gFv.js","assets/systeme-BT1eBXHN.css","assets/tableau-de-bord-donnees-BdBs0WG_.js","assets/Tableau-HQx9qwD4.js","assets/temps-BfoP8Um-.js","assets/Textes-DLpOzRbT.css","assets/Textes-Ds95CZ8T.js","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-McbINFwI.js","assets/tpe-B5Dr30wM.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-BWj-C9Dz.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/TpeDePoche-BGr4GCw0.js","assets/TraceDuMoyen-BXBwXBgd.js","assets/Tresorerie-DbZiAzo7.js","assets/Tresorerie-DZETscyM.css","assets/trone-CiDptVHa.js","assets/trone-DDxyq_2k.css","assets/ui-DYHp5tuK.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-acuhu8Ir.js","assets/useClotureDuJour-DJkCdtVK.js","assets/vente-B273bM6r.css","assets/visios-C-IoIhgL.js","assets/Vitrine-8TAhnbBH.js","assets/Vitrine-BWilTqQJ.css","assets/_admin-YCLc16wO.js","assets/_contrat-lr55r_pp.js","assets/_piece-Cwk-lMBw.js","assets/_reuni-BtO9U7WP.js","assets/_shared-Ja59cigY.js","assets/_signature-Ckyas1y6.js","assets/_ui--Li1B-Az.js","assets/_ui-DArw8I-7.css"];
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
