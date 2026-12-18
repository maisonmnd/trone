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
const BUILD = "20261218202015";
const A_GARDER = ["./","assets/a-ranger-pur-Bk_dwRly.js","assets/abonnements-BSYwGvVw.js","assets/Abonnements-BUSbLJNs.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-DTYtlRO8.js","assets/Acces-CchW0UUm.js","assets/accord-des-nouvelles-pur-D8dIOHVS.js","assets/adresse-de-la-caisse-pur-BAxMtwco.js","assets/afaire-CSaw12Pj.js","assets/AFaire-Dd9VF6UP.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-DKN7ILVm.js","assets/agents-donnees-n9v0Uo-X.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-B4R73wHd.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-B6FlKik8.js","assets/Analytics-CbEVJknh.js","assets/App-xSieUBcu.js","assets/Appels-BNCkeYyJ.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CKuDhoa_.css","assets/Assistants-UUUCDMOb.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-uKk7tHWX.js","assets/Audience-tyA6DMTl.js","assets/Aujourdhui-CfU-U60Z.js","assets/Aujourdhui-CKXKwqto.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-CK_Th2KW.js","assets/avant-le-fauteuil-lecture-y-0uXvlo.js","assets/AvantLeFauteuil-DsO_QIuS.js","assets/avis-fiches-D1m1H0nt.js","assets/avis-google-pont-Bb1Foa-_.js","assets/AvisGoogle-B1T8g3YS.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-BpzCZwXF.js","assets/BadgeSuggere-D4FSXhZ1.js","assets/besoins-BBrwCqhf.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-dgNHqhqM.js","assets/bilan-B-bfPYR0.css","assets/bilan-D5RhizwM.js","assets/BilanMensuel-BTbFVOPP.js","assets/Branches-B6KXyBma.js","assets/bridges-Cu0vHyed.js","assets/browser-BzBbrBKd.js","assets/cagnotte-Dubwhif2.js","assets/Caisse-BmaS815d.css","assets/caisse-du-jour-pur-APT2ZVdZ.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-soir-BbqZtCOq.js","assets/caisse-fluide-pur-BVsdAX6d.js","assets/Caisse-l5mWdlOW.js","assets/Caisses-CDWxbn2B.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-DffwYr9W.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-DOk1re2Z.js","assets/Carnet-DM8PZ-OC.js","assets/carte-DHIJbkNm.js","assets/carte-_W_-xBPj.css","assets/CarteModal-CScp4EzX.js","assets/CartesCadeaux-BIl_8ccJ.js","assets/Catalogue-CdG2mrnd.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-DcDiBHw-.js","assets/ce-que-savait-la-fenetre-pur-vvqGP8br.js","assets/CentreDeCommande-ByWcFUka.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-Cj4fSBrl.js","assets/certificat-DzC0-nVj.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-BO1Vt_Tm.js","assets/ChiffreDesPrestations-BQhao7-r.js","assets/Classement-Bg9nRvkZ.js","assets/classement-BTFPJuLi.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-j9HVZfZ3.js","assets/cloture-du-jour-D1KWDqhH.js","assets/ClotureDuTiroir-juIqKLzL.js","assets/Coffre-KkJ7cken.js","assets/collecte-mtn-CV4USKYt.js","assets/components-nJfezVMp.js","assets/compte-courant-ByzulCEN.js","assets/compte-DUHvRJ2J.js","assets/CompteCourant-SiaufdnZ.js","assets/Comptes-DyGxMVQb.js","assets/compteur-des-remises-pur-D3gqLzvL.js","assets/Comptoir-CuXU2ksf.js","assets/consultation-CRW6QcWf.css","assets/consultation-Du5DNkX0.js","assets/Consultations-DrvLKZaV.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/ConsultationsVisios-le-guBUL.js","assets/consultNotes-BOPNTq1W.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-DUDrp4dx.js","assets/Conversations-D4WwB5Zo.css","assets/Conversations-E3c_zSfY.js","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-K21ltc8E.js","assets/currency-Cd0clE4P.js","assets/Customers-z5pMm_ns.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-Dr5fHPgZ.js","assets/dates-DyW9PmXf.js","assets/DemanderAPerle-BC2aeTgR.js","assets/DemanderAPerle-BD5NgCRN.css","assets/Demandes-DCGWiTuP.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-DL88spxU.js","assets/Depenses-C_ounoH3.js","assets/depenses-saisie-B3f7T-gP.js","assets/devis-7UTOxtO1.css","assets/devis-DDipcuka.js","assets/devis-remis-DBqf8lZw.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-BH9x9Q9s.js","assets/diagnostic-locks-CyheFPEt.js","assets/diagnostics-au-trone-CJ4C1oYR.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-CgwlVEEc.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-C5P5xTv9.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-BsoskCc0.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-BPQq1nK8.js","assets/Encaissements-9iRmR7qs.js","assets/EnDirect-By5F_-Qo.js","assets/enfants-C0DRkB4V.js","assets/Engagements-Bxc4ZksW.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-B-BwR8M4.js","assets/engagements-du-mois-D3tTKySh.js","assets/EntreDeuxSeances-kPScRy5Z.js","assets/envoi-de-la-piece-0Mh_gi0p.js","assets/Equilibre-a6SkcwZb.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-D3c8f5M6.js","assets/es-C7Jb0ZLN.js","assets/EtoileDeLAvent-ByWsBMJ_.js","assets/etoiles-pur-D8W59OJs.js","assets/Evaluation-DsN3WfzS.js","assets/facture-CUW7RQ3i.js","assets/Factures-BSp4Z0_t.js","assets/FenetreDeLAgent-BOPAkBqR.js","assets/FenetreDesCivilites-DAIsD30Y.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-BRvGGysr.js","assets/Fil-DUqDB6K_.js","assets/finances-C8x7Mn4-.css","assets/fon-CHwFE7D2.js","assets/fon-pur-CgVkbJ8O.js","assets/fournisseurs-BXkYIeIs.js","assets/Fournisseurs-FKfZfRui.js","assets/foyer-DvUH1doc.js","assets/gamme-payee-BsRcXDfk.js","assets/gerard-donnees-OXVag3lD.js","assets/Gerard-JFf4T7P8.css","assets/Gerard-Y3XOP5Xq.js","assets/gestes-conversation-C0F5HlAm.js","assets/gestes-du-dossier-Db-GJpqT.js","assets/GestesDuRendezVous-VGSjsj9E.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-DmIoqimS.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-BUuHkroF.js","assets/ia-centre-Be1eWeAI.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-VMMan_Cu.js","assets/index.es-eI7LRvXH.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-BjC3Fhtm.js","assets/jspdf.es.min-CUcLxdb2.js","assets/JustePrix-C6ugsBd8.js","assets/kkiapay-Dw0Ls4cT.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-WD6LluKV.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-QU6WK9B3.js","assets/Laboratoire-GZlyyJra.js","assets/LaConsultation-BT8xleRw.css","assets/LaConsultation-DNlHguQ8.js","assets/LaJournee-DUUPKFCb.js","assets/LaJournee-J2vOXOlf.css","assets/LaMargeReelle-DRHxd51H.css","assets/LaMargeReelle-GCrLMg0u.js","assets/le-caissier-pur-BmZ2ay1Y.js","assets/le-paiement-pur-CTIMTThZ.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-BWA6Xsga.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-C-gsJND8.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-CZ6Dav5A.js","assets/les-paiements-CbD15QhO.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-CUpnNlT7.js","assets/LesRegles-ited7qcC.js","assets/LettresAuDossier-CUryZc0s.js","assets/Marketing-6Z9DHeQw.js","assets/MarketingBranche-DH5IWoKp.js","assets/Marque-LRGiw5Gd.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-CZSy3WPg.js","assets/message-du-foyer-pur-ComyAZCh.js","assets/MesTaches-B_q24Hqp.js","assets/MesTaches-Cc4XUDf6.css","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-BRg4_YrD.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-CK2IFcM_.js","assets/objectifs-CeG8u2el.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-C-8r3JCP.js","assets/Occupation-CAIrrCCM.js","assets/Occupation-DN4LWQ5V.css","assets/opale-plafond-pur-4aFBd4CR.js","assets/opale-r1DlYlxY.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-BRuDIV4i.js","assets/PaieParMtn-NQzXmoUG.js","assets/paliers-CxtGftMA.js","assets/pannes-des-moyens-BF9yeQvA.js","assets/Parametres-BRUmTB3j.js","assets/parcours-CZOsSUh4.js","assets/Parrainages-gAHAPB_6.css","assets/Parrainages-V1SYsHZZ.js","assets/PassageAvantLeFauteuil-CL7UeewU.js","assets/pdf-CMjou3iP.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-C7GL02EC.js","assets/Personnel-BEqJg5eQ.js","assets/photo-HzQqOZpj.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-1GNwj6yd.js","assets/Pourboires-BPLUHpQn.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-BLtiEqOZ.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-Bz0N3s4H.js","assets/Prets-DK5vPHCJ.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-C4kw1ziX.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-Dn_5khTS.js","assets/previsions-pur-DiCW0LGi.js","assets/primes-de-seuil-pur-BF4_E3hf.js","assets/processus-pur-BQfB0v1T.js","assets/programme-du-devis-pur-T88SpAku.js","assets/Projets-BuaNA8qf.js","assets/Projets-COO7WDEE.css","assets/projets-CYnlvvO5.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-JPuPw48D.js","assets/purify.es-BwoZCkIS.js","assets/qr-CIVS69Gw.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-BFfCu4bE.js","assets/quiz-5qMPWZVi.js","assets/Rapport-BVQz6eu8.js","assets/RattacherUneCarte-WeY2fJNr.js","assets/recherche-des-clientes-pur-C2NYXFgc.js","assets/Recommandations-COqcQNlh.js","assets/regler-D6lVMcdf.css","assets/regler-la-seance-Dn_7O1TY.js","assets/regler-la-seance-serveur-ChScWbnA.js","assets/regler-par-fedapay-pur-DEj1boO7.js","assets/regler-Rge7wZBR.js","assets/releve-des-avis-DOGay6vm.js","assets/rubis-effets-pur-Ct8W8017.js","assets/SalonFoyer-CsSxcnRf.js","assets/sante-des-moyens-BJAwvaM5.js","assets/sceau-DLappzfT.js","assets/secretariat-admin-CPb3uFqg.js","assets/Secretariat-BVPPWShp.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-C_XpRAIG.js","assets/seuils-DeJq-K_U.css","assets/Signatures-D54KhZmN.js","assets/SignerUnPdf-ae9-njxW.js","assets/SonProchainRituel-CGKZht6u.js","assets/SonProchainRituel-DG_BqWZr.css","assets/SonProgramme-BjVt4RRB.css","assets/SonProgramme-CudUaaVn.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-BCeEf_xF.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-BEd6rmaI.js","assets/systeme-BT1eBXHN.css","assets/tableau-de-bord-donnees-BycEAHHW.js","assets/Tableau-DzjuzpPH.js","assets/temps-BuWzSCuP.js","assets/Textes-Bqk9UrDd.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-BcbjTbFc.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-B3T29__Z.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-Dw5cH59Y.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/TpeDePoche-DM0m2xaA.js","assets/TraceDuMoyen-DF1NnBZa.js","assets/Tresorerie-DZETscyM.css","assets/Tresorerie-PhWplJQf.js","assets/trone-7EVOLfO4.css","assets/trone-DB_5R_5b.js","assets/ui-DN5-2XWP.js","assets/une-piece-un-message-D-rBX8oc.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-DcRfjbbH.js","assets/useClotureDuJour-PStyEh_x.js","assets/vente-DcJGt0MS.css","assets/visios-Dmmv5TRt.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-CmWpmtd7.js","assets/_admin-DSeAB-Rb.js","assets/_contrat-DV-VOL2n.js","assets/_piece-D0NYtz_E.js","assets/_reuni-wFbQYOxD.js","assets/_shared-CA8Q-keK.js","assets/_signature-365dax-m.js","assets/_ui-BYYp3psb.js","assets/_ui-DArw8I-7.css"];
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
