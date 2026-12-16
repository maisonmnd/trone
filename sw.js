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
const BUILD = "20261216210019";
const A_GARDER = ["./","assets/abonnements--5gUJKbv.js","assets/Abonnements-Dj5VkVZn.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-3Ud2HLA2.js","assets/Acces-CChpvT8S.js","assets/accord-des-nouvelles-pur-kjhRZQsH.js","assets/adresse-de-la-caisse-pur-DIRN3yL4.js","assets/afaire-BG0FoRA7.js","assets/AFaire-CrKNl2FU.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-CgblaQtK.js","assets/agents-donnees-ClTVQAsq.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-CbNFmMZC.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-Cj_Qbeld.js","assets/Analytics-DjAnd1RR.js","assets/App-rgLOlIuQ.js","assets/Appels-DZMBp6n8.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CKuDhoa_.css","assets/Assistants-CsJRP8Iu.js","assets/AtelierDesContenus-CMzWOga8.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-bN4JWNbh.js","assets/Aujourdhui-BOp_Fb_I.js","assets/Aujourdhui-dakS7RBL.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-CPuEAwod.js","assets/avant-le-fauteuil-lecture-C9ujfqqm.js","assets/AvantLeFauteuil-akSXSuib.js","assets/avis-fiches-DfWF_ceB.js","assets/avis-google-pont-BFNDuwVL.js","assets/AvisGoogle-DaPXfwX9.css","assets/AvisGoogle-VkSF583B.js","assets/BadgeEssai-Bux-a2t6.js","assets/BadgeSuggere-DqL09zTg.js","assets/besoins-BJ-NkU1k.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-D6m2VWKi.js","assets/bilan-B-bfPYR0.css","assets/bilan-nhclsG3y.js","assets/BilanMensuel-CZ_qGeY0.js","assets/Branches-Tzb1VF6h.js","assets/bridges-Bxdzo_9y.js","assets/browser-BzBbrBKd.js","assets/cagnotte-C6LJDdUj.js","assets/Caisse-BmaS815d.css","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-DoaYHWUd.js","assets/caisse-du-soir-BBXmz-FY.js","assets/caisse-fluide-pur-CLHlDBUQ.js","assets/Caisse-nRGfCwcs.js","assets/Caisses-BAWUuab3.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-Cw2xskbP.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-BvNlrFBU.js","assets/Carnet-B36E1tTz.js","assets/carte-o2tq678S.js","assets/carte-_W_-xBPj.css","assets/CarteModal-CyrsCNhz.js","assets/CartesCadeaux-CDUCS-CG.js","assets/Catalogue-DOl5rAUX.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-C4rrlpBz.js","assets/ce-que-savait-la-fenetre-pur-vuf3oRKT.js","assets/CentreDeCommande-CrnsHHXt.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-l_FW6USd.js","assets/certificat-DjMQwAV5.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-EK1kfZ1a.js","assets/ChiffreDesPrestations-CWurxibE.js","assets/Classement-0uqnpv-o.js","assets/classement-Du44shDP.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-C3cTN-KC.js","assets/cloture-du-jour-D9GRA67s.js","assets/ClotureDuTiroir-BNKchaSF.js","assets/Coffre-BkxTvF3Q.js","assets/collecte-mtn-BCJoIm7h.js","assets/components-3v0Ss1Yo.js","assets/compte-courant-ByzulCEN.js","assets/compte-DZRRPO5f.js","assets/CompteCourant-CDjJ9Goq.js","assets/Comptes-BGinmQ7d.js","assets/compteur-des-remises-pur-hh8vg94T.js","assets/Comptoir-DIpG7zxj.js","assets/consultation-CRW6QcWf.css","assets/consultation-DfAn9ysN.js","assets/Consultations-DOzxQlXI.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/ConsultationsVisios-JwB9BjtJ.js","assets/consultNotes-DtPODF9L.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-C4vwl1We.js","assets/Conversations-Bq9wNQ7o.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-BMzdMAtB.js","assets/currency-Cd0clE4P.js","assets/Customers-dSopBj3l.js","assets/Dashboard-Ban3fMKP.js","assets/Dashboard-BTJPE8sY.css","assets/dates-BvWteRuF.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-D1E1_uHR.js","assets/Demandes-WsNGBDOS.js","assets/DepenseEnUnePhrase-BFIXqDmL.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/Depenses-BYgnip97.js","assets/depenses-saisie-B88VvM_t.js","assets/devis-Bw3sey2L.js","assets/devis-D-h_DLBj.css","assets/devis-remis-eKZEz17m.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-BQdK9GNa.js","assets/diagnostics-au-trone-JVF_9idT.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-CG960JtF.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-CiUn7CHQ.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-BUSqdRex.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-B-DVNcO-.js","assets/Encaissements-BVorTX7Q.js","assets/EnDirect-wduoGkhz.js","assets/enfants-CruESf-q.js","assets/Engagements-BUDO5kbL.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-CGYp2DBm.js","assets/engagements-du-mois-CDwDOgwi.js","assets/EntreDeuxSeances-D-32h7KT.js","assets/envoi-de-la-piece-BUI6KkoK.js","assets/Equilibre-CNhohYb9.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-CC392Yo8.js","assets/es-BSKJdPlT.js","assets/EtoileDeLAvent-fxXtkz9t.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-BOjClqmV.js","assets/facture-C6Rsfdia.js","assets/Factures-DxY34Kg4.js","assets/FenetreDeLAgent-B9iYmg4G.js","assets/FenetreDesCivilites-DZRtMmz6.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-Ds7bCqVL.js","assets/Fil-DNJrX_Ae.js","assets/finances-C8x7Mn4-.css","assets/fon-B8Ca3-tG.js","assets/fon-pur-CgVkbJ8O.js","assets/fournisseurs-D2bitp-i.js","assets/Fournisseurs-D3LgmLal.js","assets/foyer-B8KLkW8S.js","assets/gamme-payee-C2QJpCKU.js","assets/Gerard-B0vfVTzD.js","assets/gerard-donnees-6MIoVRN1.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-C6DS-IQ_.js","assets/gestes-du-dossier-csNn4ssx.js","assets/GestesDuRendezVous-MOQN4isy.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-DAejfHCF.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-DxeXedMX.js","assets/ia-centre-BeJQ9yAc.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-a-rszDCI.js","assets/index.es-DKmLyaY2.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-CVlpYIeC.js","assets/jspdf.es.min-ayxoDAMo.js","assets/JustePrix-D78dW8W-.js","assets/kkiapay-P4A4pkpy.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-kXliVcGO.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-CtjLO8am.js","assets/Laboratoire-0_sBsTeX.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-Cz34BRgO.js","assets/LaMargeReelle-C8J1Tti0.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-C70zXpL9.js","assets/le-paiement-pur-YQfXUESV.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-bn2oGZKo.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LeDevisEnDirect-DY-VyFrE.js","assets/LePoint-B_HurXA0.css","assets/LePoint-n9NQT5Jt.js","assets/les-paiements-CbLY4vjo.js","assets/LesPaiements-BFfsOz-_.js","assets/LesPaiements-C9cEZlne.css","assets/LettresAuDossier-DSPLNNIe.js","assets/LienMndPay-Y258klzm.js","assets/Marketing-D4xzOpHu.js","assets/MarketingBranche-B_2POPN_.js","assets/Marque-DkcvrJ9O.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-Cgk5d1ND.js","assets/message-du-foyer-pur-DKIJSC4j.js","assets/MesTaches-BGUnS1TM.js","assets/MesTaches-Cc4XUDf6.css","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-UfgF8Gg7.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-DKpR8sNr.js","assets/objectifs-C-J3PoiG.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-Cg1sTbIR.js","assets/Occupation-DN4LWQ5V.css","assets/Occupation-WrrIcRy4.js","assets/opale-BIVd2oc1.js","assets/opale-plafond-pur-CUe0P-96.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-CA9n502M.js","assets/PaieParMtn-DWzbOQoo.js","assets/paliers-BJAcx6v6.js","assets/pannes-des-moyens-CwbneG-o.js","assets/Parametres-eVufe4xw.js","assets/parcours-Dp_M0BS1.js","assets/Parrainages-gAHAPB_6.css","assets/Parrainages-Gcr0loVr.js","assets/PassageAvantLeFauteuil-Cb0KQtBG.js","assets/pdf-C1t6qwZw.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-c2Cmgs4h.js","assets/Personnel-CrqfA0-s.js","assets/photo-Dv0NGMe0.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-ChY2Y9Ej.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Pourboires-OgxtrQ0B.js","assets/Predictions-CMgDANwd.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-DuNEP0e6.js","assets/Prets-zJFDrMhT.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/PrevisionDuMois-DyyxUZ6l.js","assets/Previsions-9BU2Vg1T.css","assets/Previsions-C7M_MMqH.js","assets/previsions-pur-5M5wNlIc.js","assets/primes-de-seuil-pur-DN__niTO.js","assets/processus-pur-BQfB0v1T.js","assets/Projets-Bt3XQnbE.js","assets/Projets-COO7WDEE.css","assets/projets-DtHwrCC1.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-BQUzFV0J.js","assets/purify.es-BwoZCkIS.js","assets/qr-93SH-l_M.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-DKfbY9M0.js","assets/quiz-5qMPWZVi.js","assets/Rapport-CWEBstWy.js","assets/RattacherUneCarte-DDbrU2q2.js","assets/Recommandations-DlhKwMYG.js","assets/regler-D6lVMcdf.css","assets/regler-j6KcXj45.js","assets/regler-la-seance-BcolYgnB.js","assets/regler-la-seance-serveur-B3KE-AWG.js","assets/regler-par-fedapay-pur-CEo-ssKG.js","assets/releve-des-avis-Cz14vBK5.js","assets/SalonFoyer-CJGXmuCu.js","assets/sante-des-moyens-U264XP2_.js","assets/sceau-DshkwZCu.js","assets/secretariat-admin-C21DTxb1.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-DeCgQas1.js","assets/seuils-CNJ5jjmq.js","assets/seuils-DeJq-K_U.css","assets/Signatures-CT4X-ojz.js","assets/SignerUnPdf-rN7Z_6_3.js","assets/SonProchainRituel-DG_BqWZr.css","assets/SonProchainRituel-DjcLyZmG.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-D78FOSn5.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-BBQ-mZbZ.js","assets/systeme-BT1eBXHN.css","assets/tableau-de-bord-donnees-CqnOKRXq.js","assets/Tableau-J_jnuB32.js","assets/temps-C0CvgCfn.js","assets/Textes-DLpOzRbT.css","assets/Textes-OUqZXnZs.js","assets/tiroirs-BgT3865B.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-Cnj9g24r.css","assets/tpe-CYolfIys.js","assets/tpe-de-poche-BEM_NvHP.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/TpeDePoche-DJbYREl8.js","assets/TraceDuMoyen-ZN-7nNo9.js","assets/Tresorerie-DdWOkgZS.js","assets/Tresorerie-DZETscyM.css","assets/trone-6AMTYRpK.js","assets/trone-ELV82omE.css","assets/ui-BTuCxs3k.js","assets/une-piece-un-message-B63yBLV7.js","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-D6qDfdhJ.js","assets/useClotureDuJour-B-55_3JN.js","assets/vente-JgRCjpEv.css","assets/visios-R8G6XNvp.js","assets/Vitrine-71pQgute.js","assets/Vitrine-BWilTqQJ.css","assets/_admin-CLTyErUF.js","assets/_contrat-BlTMEYQd.js","assets/_piece-DQSFrQi-.js","assets/_reuni-Bjoj2-ML.js","assets/_shared-DW9gB6HW.js","assets/_signature-CikTrtP6.js","assets/_ui-DArw8I-7.css","assets/_ui-DXXE7mMk.js"];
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
