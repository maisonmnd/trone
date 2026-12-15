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
const BUILD = "20261215194053";
const A_GARDER = ["./","assets/Abonnements-cfd8RH4U.js","assets/Abonnements-DTY7p2DH.css","assets/abonnements-DWQDZTPP.js","assets/Academie-B-8hxHcn.js","assets/Acces-ckZIaVLu.js","assets/accord-des-nouvelles-pur-BLdU6R1T.js","assets/adresse-de-la-caisse-pur-BBhtvEd3.js","assets/afaire-1aEjvH4z.js","assets/AFaire-qydDMvwT.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-D4ZtoCVc.js","assets/agents-donnees-CLRKMHHm.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-D3M-D42b.js","assets/AlbumDeLaTete-BZPLV6L6.js","assets/Analytics-DZxp7SqU.js","assets/App-CBpArZOq.js","assets/Appels-DZE2uBB6.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-B7Jx89_2.js","assets/Assistants-CKuDhoa_.css","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-DytQ40wG.js","assets/Audience-C6ZYtGAB.js","assets/Aujourdhui--58xXKNp.js","assets/Aujourdhui-CTu0x7Xm.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-BxqaNUiP.js","assets/avant-le-fauteuil-lecture-UckmYHQi.js","assets/AvantLeFauteuil-DkiNQE7L.js","assets/avis-fiches-BP8w1Y1F.js","assets/avis-google-pont-DNEhKxgk.js","assets/AvisGoogle-0uDEOI6x.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-ChX9D4b7.js","assets/BadgeSuggere-Bxhs7N4P.js","assets/besoins-CYpZjaNb.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-DGNWlhsY.js","assets/bilan-B-bfPYR0.css","assets/bilan-r1IYDQ0X.js","assets/BilanMensuel-D8dWNrbz.js","assets/Branches-CoGJ_j-M.js","assets/bridges-C4KAMBZR.js","assets/browser-BzBbrBKd.js","assets/cagnotte-B-7zevX8.js","assets/Caisse-BaiD3O_V.js","assets/Caisse-BmaS815d.css","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-DatYd5rE.js","assets/caisse-du-soir-qNLobSA4.js","assets/caisse-fluide-pur-BUBTghOj.js","assets/Caisses-CNJiWRKX.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-BqSwv-yB.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-86ywp8mr.js","assets/Carnet-OnGKW68V.js","assets/carte-CHR_G3eP.js","assets/carte-_W_-xBPj.css","assets/CarteModal-Dboq-WFu.js","assets/CartesCadeaux-BJVXb_NI.js","assets/Catalogue-BAy20lDZ.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-Cw-UTpFh.js","assets/ce-que-savait-la-fenetre-pur-BtO778EO.js","assets/CentreDeCommande-Du8kyJhp.css","assets/CentreDeCommande-ispknQVF.js","assets/Cercle-Cx10EQ9-.js","assets/certificat-CiT2lLlj.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-C2WftDj3.js","assets/ChiffreDesPrestations-CVmNPvNH.js","assets/classement-C0Q-yRrO.js","assets/Classement-DriIMo2Q.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-C5MSQJ1-.js","assets/cloture-du-jour-BhMdKnrE.js","assets/ClotureDuTiroir-67ifRMeS.js","assets/Coffre-Dr_FK05g.js","assets/collecte-mtn-B6Am9jk6.js","assets/components-r8DZXAdW.js","assets/compte-bu3TVnrU.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-DynCztND.js","assets/Comptes-hiNJyTXT.js","assets/compteur-des-remises-pur-DCEhMqc7.js","assets/Comptoir-aLDdad6W.js","assets/consultation-CRW6QcWf.css","assets/consultation-DxPPUVbP.js","assets/Consultations-hnnKNoEf.js","assets/ConsultationsVisios-B8HWULwF.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-DtTMv3Bk.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-DGa7vQjs.js","assets/Conversations-D4WwB5Zo.css","assets/Conversations-SIJ-xlqU.js","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-Teq4fCjy.js","assets/currency-Cd0clE4P.js","assets/Customers-CBm9ougz.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-Zlf6CtLP.js","assets/dates-DeraD2ie.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-BzTxqzZ5.js","assets/Demandes-Diw-avL0.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-COkdG_wb.js","assets/Depenses-BUJloQNZ.js","assets/depenses-saisie-CjLhCdSw.js","assets/devis-D-h_DLBj.css","assets/devis-remis-Fq7zD4_I.js","assets/devis-w6jr4JGa.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-BvS7px7T.js","assets/diagnostics-au-trone-C2WsgWre.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-DTOskYU4.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-DZ_F_OEM.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-D9DOJmGD.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-rkGa4IYA.js","assets/Encaissements-CLtxlKqr.js","assets/EnDirect-CJZDKnFm.js","assets/enfants-BZeaWKDc.js","assets/Engagements-BLq3wODI.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-OkV8Tppk.js","assets/engagements-du-mois-BDSUzM5f.js","assets/EntreDeuxSeances-Bz0aI3PF.js","assets/envoi-de-la-piece-DYSIpwiW.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-CgwEopN3.js","assets/Equilibre-p_orEpgq.js","assets/es-DwMv166O.js","assets/EtoileDeLAvent-8wTyw6Sk.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-C0gsVSZT.js","assets/facture-CtYCi-KL.js","assets/Factures-BAX1xd3k.js","assets/FenetreDeLAgent-CQOby3An.js","assets/FenetreDesCivilites-Cya3D-dj.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-CS5LKg7J.js","assets/Fil-K3nxXe8J.js","assets/finances-C8x7Mn4-.css","assets/fon-CPnQnUma.js","assets/fon-pur-CgVkbJ8O.js","assets/Fournisseurs-CjRS44Hs.js","assets/fournisseurs-CW-nxGAF.js","assets/foyer-C9b5sUks.js","assets/gamme-payee-BAqbp6OV.js","assets/Gerard-BCz-PjVJ.js","assets/gerard-donnees-BnaU70Az.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-DQ2RoguG.js","assets/gestes-du-dossier-0kjaLLYg.js","assets/GestesDuRendezVous-DXfSiQf3.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-BKp4EOz_.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-DKmduo2v.js","assets/ia-centre-D-oZUXRB.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-BC4yLWvE.js","assets/index.es-BcvIf0SB.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-egaFfsL_.js","assets/jspdf.es.min-BZhpVutX.js","assets/JustePrix-BVZMqvuf.js","assets/kkiapay-C_Dy-Npp.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-CloPzkHF.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-D_CuV0cT.js","assets/Laboratoire-DmGwwBUq.js","assets/LaJournee-BlfiX-2F.js","assets/LaJournee-Bn_G0HCt.css","assets/LaMargeReelle-DGjAMKbC.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-D7O7hYK9.js","assets/le-paiement-pur-B7982xyG.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-CIvtmaaU.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-CaXhFQ3q.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-9nwZOEqn.js","assets/LePoint-B_HurXA0.css","assets/les-paiements-DnNptKI9.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-RuCEKitT.js","assets/LettresAuDossier-BciIUNGX.js","assets/LienMndPay-CeZXNeVn.js","assets/Marketing-DNdMj8TJ.js","assets/MarketingBranche-BOidSbK3.js","assets/Marque-CFhuBUY_.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-CM0PtFEX.js","assets/message-du-foyer-pur-BscGwKmt.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-CW3dVJxj.js","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-BPg9BHJE.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-DYq97SCT.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-C7T1nMoz.js","assets/objectifs-D_iSKZ85.js","assets/Occupation-CZnsZpxZ.js","assets/Occupation-DN4LWQ5V.css","assets/opale-Ckfc4jxG.js","assets/opale-plafond-pur-CLscL4lM.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-DQCjs46V.js","assets/PaieParMtn-B6cLFbhz.js","assets/paliers-OavlRSx3.js","assets/pannes-des-moyens-DxkZNll4.js","assets/Parametres-BkqMmnHj.js","assets/parcours-DMU9ktyD.js","assets/Parrainages-CZyWveD3.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-D4TcbVCp.js","assets/pdf-GasS65fR.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-Du6X3Yle.js","assets/Personnel-DH4Hp9Jn.js","assets/photo-Bkw01cFV.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-D94efWtB.js","assets/Pourboires-BBfIp6HC.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-B5jqx4Kq.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-By6Aofpo.js","assets/Prets-CED5d8FW.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-CGCguE06.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-DKrxYfUi.js","assets/previsions-pur-DZ4DPrXr.js","assets/primes-de-seuil-pur-TctlUIgb.js","assets/processus-pur-BQfB0v1T.js","assets/projets-COmZDiyQ.js","assets/Projets-COO7WDEE.css","assets/Projets-DdFxXHVx.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-CV0Jpkzt.js","assets/purify.es-BwoZCkIS.js","assets/qr-Ue0FBiMY.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-CaEQnDnG.js","assets/quiz-5qMPWZVi.js","assets/Rapport-CrS9koFH.js","assets/RattacherUneCarte-DfaSGGoQ.js","assets/Recommandations-C_AH95R-.js","assets/regler-BTWQDyxu.js","assets/regler-D6lVMcdf.css","assets/regler-la-seance-DVF3VRpV.js","assets/regler-la-seance-serveur-B3KE-AWG.js","assets/regler-par-fedapay-pur-B90qWdNt.js","assets/releve-des-avis--MWlUrPU.js","assets/SalonFoyer-CNCrLfGz.js","assets/sante-des-moyens-DnfhYjhu.js","assets/sceau-AW4RAz8b.js","assets/secretariat-admin-CAC2o9ZM.js","assets/Secretariat-BYY3P6sV.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-DeJq-K_U.css","assets/seuils-Dp23bf_E.js","assets/Signatures-BHrXsUBC.js","assets/SignerUnPdf-CuMtHOE8.js","assets/SonProchainRituel-DGtjWaSs.css","assets/SonProchainRituel-zfbCN2cA.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-Cie4nXzM.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-D8ei7yHM.js","assets/systeme-BT1eBXHN.css","assets/Tableau--ZWvhyn_.js","assets/tableau-de-bord-donnees--DkGDuvi.js","assets/temps-BA_z9bnK.js","assets/Textes-BjACM-BO.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-BlfYAHj9.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-Cnj9g24r.css","assets/tpe-Dd_oeo3z.js","assets/tpe-de-poche-DCs9mbnf.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/TpeDePoche-B-diQyru.js","assets/TraceDuMoyen-B-d__eRj.js","assets/Tresorerie-Dp-_RSK2.js","assets/Tresorerie-DZETscyM.css","assets/trone-B3Ko86uF.js","assets/trone-ELV82omE.css","assets/ui-h3A4jG4I.js","assets/une-piece-un-message-DeEdoG8E.js","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-D3DPqHe9.js","assets/useClotureDuJour-CBK0uBBN.js","assets/vente-JgRCjpEv.css","assets/visios-szEFCD1T.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-DR3WRqPh.js","assets/_admin-BdA8QT74.js","assets/_contrat-MFV9prxR.js","assets/_piece-Dvyv7lzJ.js","assets/_reuni-BwFkWg7E.js","assets/_shared-CjkJYG1i.js","assets/_signature-BTyxYD5c.js","assets/_ui-DArw8I-7.css","assets/_ui-kvbJhowj.js"];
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
