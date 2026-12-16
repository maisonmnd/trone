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
const BUILD = "20261216214525";
const A_GARDER = ["./","assets/Abonnements-DTY7p2DH.css","assets/Abonnements-DXuPLAqd.js","assets/abonnements-PG_ZBKgo.js","assets/Academie-_WaOMPV9.js","assets/Acces-BPy6U3Ik.js","assets/accord-des-nouvelles-pur-kjhRZQsH.js","assets/adresse-de-la-caisse-pur-DIRN3yL4.js","assets/AFaire-C7-zZmbj.js","assets/afaire-Kg3ShdQQ.js","assets/agenda-pur-agrUOwFv.js","assets/agents-donnees-DkZ1IHFL.js","assets/Agents-DSMyS0Dy.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-C7DxXgKl.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-AV3Af4Et.js","assets/Analytics-DLpDCo5u.js","assets/App-BOcnv4ZV.js","assets/Appels-CPVhq0E-.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CKuDhoa_.css","assets/Assistants-CwlLnlqb.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-OjB_sb8W.js","assets/Audience-DPCzhdWQ.js","assets/Aujourdhui-DVGh-uJW.js","assets/Aujourdhui-DzuBT7pS.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-BgrLO1Pg.js","assets/avant-le-fauteuil-lecture-DDAKDxl7.js","assets/AvantLeFauteuil-DiRfwIK2.js","assets/avis-fiches-CDmZARGl.js","assets/avis-google-pont-D5VwGaTM.js","assets/AvisGoogle-D-DiSQlh.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-D5Qd7Y5I.js","assets/BadgeSuggere-DukODIlw.js","assets/besoins-CehIyMqX.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-d1HShUd4.js","assets/bilan-B-bfPYR0.css","assets/bilan-O_ygI5kj.js","assets/BilanMensuel-DrhJ9xbn.js","assets/Branches-Cu64qZLf.js","assets/bridges-D7OIG7uu.js","assets/browser-BzBbrBKd.js","assets/cagnotte-Cy4QNT2a.js","assets/Caisse-BmaS815d.css","assets/Caisse-BSbuws_E.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-CiuRQvtt.js","assets/caisse-du-soir-BC2908Fm.js","assets/caisse-fluide-pur-CNF-5sKT.js","assets/Caisses-D-A8q8sp.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-D2AhE9ZD.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-PY6Kvq3h.js","assets/Carnet-DygJF7Ke.js","assets/carte-DSJJe8k1.js","assets/carte-_W_-xBPj.css","assets/CarteModal-D38WwKq5.js","assets/CartesCadeaux-CqTz4kUW.js","assets/Catalogue-CAS7s6Bm.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-B3brU_rH.js","assets/ce-que-savait-la-fenetre-pur-vuf3oRKT.js","assets/CentreDeCommande-Dt899MCL.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-JYk56LLb.js","assets/certificat-VTjQa-jl.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-BSi2KtSP.js","assets/ChiffreDesPrestations-D1-W-ekH.js","assets/classement-DALOsYBF.js","assets/Classement-h4nNUqb8.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-B92-Ui9l.js","assets/cloture-du-jour-Bta-teVG.js","assets/ClotureDuTiroir-BncgVl3k.js","assets/Coffre-wEN9u3Ix.js","assets/collecte-mtn-vW7mIMYG.js","assets/components-6EXasL1C.js","assets/compte-BbRKTTAG.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-DXhy3SdZ.js","assets/Comptes-C86U1Ihl.js","assets/compteur-des-remises-pur-C93_Bozc.js","assets/Comptoir-WvPOVHUj.js","assets/consultation-CPS1gElm.js","assets/consultation-CRW6QcWf.css","assets/Consultations-wgIxvoWx.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/ConsultationsVisios-L9Kyotjw.js","assets/consultNotes-CJHv47xB.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-Bd07S5IW.js","assets/Conversations-BXVxyQgC.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-ByvhwQQb.js","assets/currency-Cd0clE4P.js","assets/Customers-BsGJ-Run.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-CiyspOCd.js","assets/dates-o12dzEzm.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-C7aboJzc.js","assets/Demandes-CyS9Y2GY.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-CCMIhV9K.js","assets/Depenses-Cwy1L_ky.js","assets/depenses-saisie-CGcSHf6g.js","assets/devis-BKp6wHfA.js","assets/devis-D-h_DLBj.css","assets/devis-remis-tN_ChHVs.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-DFHV0LVS.js","assets/diagnostics-au-trone-BeLplayu.js","assets/Dictee-BXINxK3j.js","assets/Dictee-C-pUYYFA.css","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-L3LTmUVy.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-HLxoVEFk.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-CI9WyrzC.js","assets/Encaissements-BZrxq9H_.js","assets/EnDirect-DGQHjIhS.js","assets/enfants-D55PqH4o.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-BCTnPbuB.js","assets/engagements-du-mois-B6JlWO7t.js","assets/Engagements-pn4R6kYZ.js","assets/EntreDeuxSeances-inGGWoaq.js","assets/envoi-de-la-piece-CG3ZwAd-.js","assets/Equilibre-CVKLMWNx.css","assets/Equilibre-DssfbfXr.js","assets/equilibre-du-dirigeant-H9wCsAWT.js","assets/es-Dj-OFmUM.js","assets/EtoileDeLAvent-MGRmGzgo.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-ClslG51L.js","assets/facture-tOSkm0Os.js","assets/Factures--xOloxZf.js","assets/FenetreDeLAgent-CTrC5EJS.js","assets/FenetreDesCivilites-Ch2URJha.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-ComdtrDu.js","assets/Fil-DYwwmTCf.js","assets/finances-C8x7Mn4-.css","assets/fon-DMEIMzgV.js","assets/fon-pur-CgVkbJ8O.js","assets/fournisseurs-C2vSyzsz.js","assets/Fournisseurs-cIi_6Auq.js","assets/foyer-BQgxssXN.js","assets/gamme-payee-DtJLaz_F.js","assets/gerard-donnees-DzV_of8x.js","assets/Gerard-DYmZCo2c.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-ChL6gNv7.js","assets/gestes-du-dossier-fAUjxRGK.js","assets/GestesDuRendezVous-CkSnjpph.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-CtoZitYY.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-BJ7Bqo6b.js","assets/ia-centre-x7KvGE0_.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-Cq40tzmC.js","assets/index.es-CKk0Sf4n.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-BwlQ4hXD.js","assets/jspdf.es.min-DqB_dKXx.js","assets/JustePrix-CTGvyB40.js","assets/kkiapay-BNhhNVDg.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-DF-Cud00.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-CT006hVU.js","assets/Laboratoire-D3NR-LcR.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-BYHSnN9J.js","assets/LaMargeReelle-DRHxd51H.css","assets/LaMargeReelle-DWL3QhPL.js","assets/le-caissier-pur-AlESsD5Y.js","assets/le-paiement-pur-DnPLQeJC.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-CJR0yKBS.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-DfmdCg7C.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-DQuwS8OU.js","assets/les-paiements-CqVsJGhj.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-EW02tpFT.js","assets/LettresAuDossier-B4QNyaJf.js","assets/LienMndPay-BRFbdXR9.js","assets/Marketing-DulB1Gkn.js","assets/MarketingBranche-D0zPBZ7v.js","assets/Marque-D2BWFpEU.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-frMgi29U.js","assets/message-du-foyer-pur-Qm_Q_cao.js","assets/MesTaches-C9mrh8dh.js","assets/MesTaches-Cc4XUDf6.css","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-C3L7Lu2m.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-CGfLo3A9.js","assets/objectifs-C14HaWG_.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-BLJdCdT6.js","assets/Occupation-DN4LWQ5V.css","assets/Occupation-s6L2g1Tg.js","assets/opale-CKm65EHY.js","assets/opale-plafond-pur-xfrAm_l4.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-BN-zIIfS.js","assets/PaieParMtn-BwIFGvlP.js","assets/paliers-wHYrhZOp.js","assets/pannes-des-moyens-r3UldKEL.js","assets/Parametres-Xq0RDT1W.js","assets/parcours-Bcq24XKr.js","assets/Parrainages-B_44b0Tc.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-DJv8OFU_.js","assets/pdf-DFJ0CoMW.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-CKx2_gjr.js","assets/Personnel-C21xhjp7.js","assets/photo-FIZjjxqJ.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-BT4zw4C7.js","assets/Pourboires-BJBzAAJh.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-DIgoUskX.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-BlqTmqI0.js","assets/Prets-FYJacnLC.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/PrevisionDuMois-DyO17M0m.js","assets/Previsions-9BU2Vg1T.css","assets/Previsions-CZ7K6Vsj.js","assets/previsions-pur-CB7SCbxk.js","assets/primes-de-seuil-pur-C64XqqKK.js","assets/processus-pur-BQfB0v1T.js","assets/projets-CcmtT6rc.js","assets/Projets-COO7WDEE.css","assets/Projets-D7gaxL5X.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-CXwl6iGr.js","assets/purify.es-BwoZCkIS.js","assets/qr-Bx_ZHgZ3.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-e4767mKK.js","assets/quiz-5qMPWZVi.js","assets/Rapport-0iyEx6s6.js","assets/RattacherUneCarte-DoSYb5c4.js","assets/Recommandations-O-E4DNaG.js","assets/regler-D6lVMcdf.css","assets/regler-DX3WlDWw.js","assets/regler-la-seance-DohMcGwF.js","assets/regler-la-seance-serveur-B3KE-AWG.js","assets/regler-par-fedapay-pur-CEo-ssKG.js","assets/releve-des-avis-3lZXdz3W.js","assets/SalonFoyer-BeG8tlvc.js","assets/sante-des-moyens-C49tAAsR.js","assets/sceau-RR9D9Ku3.js","assets/secretariat-admin-CbHtA1CR.js","assets/Secretariat-CqOxkZIR.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-DeJq-K_U.css","assets/seuils-DQeWNS27.js","assets/Signatures-Cw7JZCUv.js","assets/SignerUnPdf-BYBxf1Yk.js","assets/SonProchainRituel-B0lMC_-H.js","assets/SonProchainRituel-DG_BqWZr.css","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-B_px4uAx.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-DqDREtat.js","assets/systeme-BT1eBXHN.css","assets/Tableau-BLGf00cC.js","assets/tableau-de-bord-donnees-BPbLXG5m.js","assets/temps-CZPLv8_2.js","assets/Textes-ChF9OaD9.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-CnGJL-jC.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-BdhDiGV-.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-DHSdfvsm.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/TpeDePoche-DWZvcA_U.js","assets/TraceDuMoyen-B3OiDRoD.js","assets/Tresorerie-C4orDV2A.js","assets/Tresorerie-DZETscyM.css","assets/trone-CVe5vcbK.css","assets/trone-DOB_PZpU.js","assets/ui-C7Awm5wB.js","assets/une-piece-un-message-B9AcgYia.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-BtRcHEsW.js","assets/useClotureDuJour-F9xF8DK3.js","assets/vente-JgRCjpEv.css","assets/visios-Dr6TGx9N.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-CoeVDKlE.js","assets/_admin-C-xns6s-.js","assets/_contrat-BdzUztWz.js","assets/_piece-CsB-XOKp.js","assets/_reuni-0TStEeV3.js","assets/_shared-K8vGAIMQ.js","assets/_signature-Fk8_QHxB.js","assets/_ui-BkR3-mvU.js","assets/_ui-DArw8I-7.css"];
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
