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
const BUILD = "20261218105326";
const A_GARDER = ["./","assets/Abonnements-CInfp9A1.js","assets/Abonnements-DTY7p2DH.css","assets/abonnements-K4mjian-.js","assets/Academie-DOMsb_js.js","assets/Acces-YCQI61iu.js","assets/accord-des-nouvelles-pur-BllP2XE7.js","assets/adresse-de-la-caisse-pur-fLyTXBHf.js","assets/AFaire-BKP_pWcY.js","assets/afaire-wqLHyPZj.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-CPBELcPb.js","assets/agents-donnees-qWRKzBMI.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-D55NILOr.js","assets/AlbumDeLaTete-D7HMOBCU.js","assets/Analytics-tGgdJQ1d.js","assets/App-DuhIMI8J.js","assets/Appels-BhiIhOkv.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CFCnKzQG.js","assets/Assistants-CKuDhoa_.css","assets/AtelierDesContenus-BE3QoHw-.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-DkVEwNf9.js","assets/Aujourdhui-DECK4b7P.js","assets/Aujourdhui-Dv26TT3y.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-BEtYrysl.js","assets/avant-le-fauteuil-lecture-1mKDU0UG.js","assets/AvantLeFauteuil-DTQybl_K.js","assets/avis-fiches-ByIk-Zjt.js","assets/avis-google-pont-SsBp1A-R.js","assets/AvisGoogle-C7cXQ7r4.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-DLoWg4jU.js","assets/BadgeSuggere-BCZ97BzX.js","assets/besoins-COj7BTCW.js","assets/BesoinsEtRegles-BJ_EuDdy.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/bilan-B-bfPYR0.css","assets/bilan-Dc2tw9sq.js","assets/BilanMensuel-BwcdzkAQ.js","assets/Branches-DlX0l1sd.js","assets/bridges-BymWvf8b.js","assets/browser-BzBbrBKd.js","assets/cagnotte-CZIMOOco.js","assets/Caisse-BmaS815d.css","assets/Caisse-BqeszvkN.js","assets/caisse-du-jour-pur-Blj_9B_7.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-soir-CHUneP50.js","assets/caisse-fluide-pur-GNBZUiyf.js","assets/Caisses-Chfuo14D.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-DtsReKkc.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-CBxk3Geq.js","assets/Carnet-BJZUhkKA.js","assets/carte-DksZhxof.js","assets/carte-_W_-xBPj.css","assets/CarteModal-CQcEUzoD.js","assets/CartesCadeaux-BEvV2HPN.js","assets/Catalogue-BdjC0E61.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-BzOrPmcY.js","assets/ce-que-savait-la-fenetre-pur-CTqlqXJP.js","assets/CentreDeCommande-Du8kyJhp.css","assets/CentreDeCommande-zpZdWOeu.js","assets/Cercle-BSgPiAGw.js","assets/certificat-CtZE7nGD.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-D8gt5Cpl.js","assets/ChiffreDesPrestations-CsTcEAIY.js","assets/Classement-BX5kifjV.js","assets/classement-C0HGH13K.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-BbZNAtoR.js","assets/cloture-du-jour-_uDEnfOx.js","assets/ClotureDuTiroir-DGU8B1Am.js","assets/Coffre-6F08JiFK.js","assets/collecte-mtn-BWb8y_lg.js","assets/components-Bxcbrsou.js","assets/compte-BY4NpRN8.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-C-crfAht.js","assets/Comptes-BH1EGUHH.js","assets/compteur-des-remises-pur-C1GxXBxa.js","assets/Comptoir-CaM2ywG2.js","assets/consultation-BBHmp0Gv.js","assets/consultation-CRW6QcWf.css","assets/Consultations-Cf7t5COn.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/ConsultationsVisios-DIqi0Zj3.js","assets/consultNotes-DrBoUGzY.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-CrYwEvnk.js","assets/Conversations-Cn295A5u.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-DUWaV-f-.js","assets/currency-Cd0clE4P.js","assets/Customers-DMw_Z2jU.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-CyF4IEeb.js","assets/dates-CRwPMKLw.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-w5naApMB.js","assets/Demandes-kwo56VMg.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-MNJdZeQY.js","assets/Depenses-JEQ40crT.js","assets/depenses-saisie-DjmNAbfD.js","assets/devis-7UTOxtO1.css","assets/devis-CoFK5Tik.js","assets/devis-remis-DJVHLccW.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-fYLgq_b2.js","assets/diagnostic-locks-Cxg0Je4B.js","assets/diagnostics-au-trone-BSmQ95VE.js","assets/Dictee-C-pUYYFA.css","assets/dictee-pur-CCHsaBEN.js","assets/Dictee-VGP1VSpM.js","assets/Discussions-D4VbKav5.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-o7iDoAJo.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-Dz_B5gEA.js","assets/Encaissements-DDC1pIwL.js","assets/EnDirect-C8XQ98ov.js","assets/enfants-CfvU8cve.js","assets/Engagements-C2CqXONC.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-ChzpiU0V.js","assets/engagements-du-mois-C_jDna72.js","assets/EntreDeuxSeances-DjqN8TOn.js","assets/envoi-de-la-piece-gRQGRsJ0.js","assets/Equilibre-B1ktotsk.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-aJvt1_Ws.js","assets/es-BuqMqVrV.js","assets/EtoileDeLAvent-DbPmUBSt.js","assets/etoiles-pur-D8W59OJs.js","assets/Evaluation-Dj7Ik54j.js","assets/facture-DBkrzf6e.js","assets/Factures-DqVc4Dnx.js","assets/FenetreDeLAgent-x7Dz1t4E.js","assets/FenetreDesCivilites-BctJiO_h.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-DyBlTxXR.js","assets/Fil-DFDmN9h6.js","assets/finances-C8x7Mn4-.css","assets/fon-3FlYqQHj.js","assets/fon-pur-CgVkbJ8O.js","assets/fournisseurs-BB1f6dln.js","assets/Fournisseurs-BUVjaJB-.js","assets/foyer-DwFotXml.js","assets/gamme-payee-C6hlYmx0.js","assets/Gerard-BW5VtbCq.js","assets/gerard-donnees-XlbyvhqM.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-YEcbHM6B.js","assets/gestes-du-dossier-B3EjzDHo.js","assets/GestesDuRendezVous-C8ahbjFH.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-Dt6JOQP3.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-D6X6IwPo.js","assets/ia-centre-DbdXbQEU.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-CgO7UZaf.js","assets/index.es-COQx5U2T.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-Dkpzthmv.js","assets/jspdf.es.min-CnV3DKNI.js","assets/JustePrix-CVgL_j4x.js","assets/kkiapay-PcGgHzaS.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-COdaEg0K.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-DjNsFL52.js","assets/Laboratoire-BeBYYIMl.js","assets/LaConsultation-BT8xleRw.css","assets/LaConsultation-Uti3F4fM.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-o8vN7o5m.js","assets/LaMargeReelle-DRHxd51H.css","assets/LaMargeReelle-tg-uZ4rl.js","assets/le-caissier-pur-Cu3WrpW3.js","assets/le-paiement-pur-BDGmeJlq.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-DhSsnXWB.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-CVq1RBMO.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-BddeEQIX.js","assets/LePoint-B_HurXA0.css","assets/les-paiements-24Kw2ncz.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-CPtz24tK.js","assets/LettresAuDossier-BwiLtiUX.js","assets/LienMndPay-BAwfAFGd.js","assets/Marketing-CEvQl_PN.js","assets/MarketingBranche-BCWX_-GF.js","assets/Marque-cgEu8jz6.js","assets/MesPourboires-C7vnuCX3.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-jYE0z4dc.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-CrOJRsFH.js","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-DrrHaAHg.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-DuEkxdcA.js","assets/objectifs-Bl9fhTbv.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-BERNcXbN.js","assets/Occupation-DH-syKIz.js","assets/Occupation-DN4LWQ5V.css","assets/opale-B044Nz5c.js","assets/opale-plafond-pur-DDdOEvJ7.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-B5XgHhCq.js","assets/PaieParMtn-DGz_5Z8n.js","assets/paliers-BCV94olg.js","assets/pannes-des-moyens-nqe-WrK7.js","assets/Parametres-C2JwrqsQ.js","assets/parcours-BvrWzmx-.js","assets/Parrainages-BR01n3-7.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-DpN8BhDL.js","assets/pdf-CuoA8hlj.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-hRuoP3mG.js","assets/Personnel-CzurUmHw.js","assets/photo-Dlvd7eT9.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-JOBGyhkV.js","assets/Pourboires-BpT0KWPe.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-7C01Ay3d.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-CmlTP05n.js","assets/Prets-Dg-8l2DE.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-BKICdIeP.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-D0kbaKZo.js","assets/previsions-pur-uBwYU4se.js","assets/primes-de-seuil-pur-CGSeclDI.js","assets/processus-pur-BQfB0v1T.js","assets/projets-75Ro6Dy6.js","assets/Projets-COO7WDEE.css","assets/Projets-CqSd5R0I.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-L_s1IeAj.js","assets/purify.es-BwoZCkIS.js","assets/qr-ka1WxmRS.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-BYPokUo0.js","assets/quiz-5qMPWZVi.js","assets/Rapport-zytcaJGC.js","assets/RattacherUneCarte-CVPDpRK4.js","assets/recherche-des-clientes-pur-C2NYXFgc.js","assets/Recommandations-CfYoOl3l.js","assets/regler-CNfgK594.js","assets/regler-D6lVMcdf.css","assets/regler-la-seance-CZ3hZbPo.js","assets/regler-la-seance-serveur-B3KE-AWG.js","assets/regler-par-fedapay-pur-BPOrxZi4.js","assets/releve-des-avis-CVxAKaSG.js","assets/SalonFoyer-CageR2x7.js","assets/sante-des-moyens-BQ2VzNxI.js","assets/sceau-8d_WV8sr.js","assets/secretariat-admin-BiHpOzL-.js","assets/Secretariat-CinkLood.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-DeJq-K_U.css","assets/seuils-DVTqgYLX.js","assets/Signatures-CFSI1pjh.js","assets/SignerUnPdf-B4prSTD_.js","assets/SonProchainRituel-BzWWDvw6.js","assets/SonProchainRituel-DG_BqWZr.css","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-CyuHMDwp.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-eebU4GSo.js","assets/systeme-BT1eBXHN.css","assets/Tableau-B1MtRNTr.js","assets/tableau-de-bord-donnees-CocJ6PMd.js","assets/temps-BRzxOP86.js","assets/Textes-BHpsamcw.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-eA1BDTy_.js","assets/tpe-ByX4REbm.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-de-poche-RpVYKfJX.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/TpeDePoche-CJHiHsgJ.js","assets/TraceDuMoyen-DB_BIY2-.js","assets/Tresorerie-DZETscyM.css","assets/Tresorerie-LjUhWvH7.js","assets/trone-CVe5vcbK.css","assets/trone-_mxGbHeK.js","assets/ui-s953hpIR.js","assets/une-piece-un-message-Be3anksh.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-CMm8Ljqu.js","assets/useClotureDuJour-RH5fXp1C.js","assets/vente-JgRCjpEv.css","assets/visios-EIcNsYFw.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-CB8iMgnN.js","assets/_admin-CcF4iGTW.js","assets/_contrat-Wp7oFXbD.js","assets/_piece-Ca0ONj9F.js","assets/_reuni-ZvhrG9rU.js","assets/_shared-Bvw94ssb.js","assets/_signature-s2kHWQS3.js","assets/_ui-DArw8I-7.css","assets/_ui-fOZSogXs.js"];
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
