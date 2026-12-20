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
const BUILD = "20261220050755";
const A_GARDER = ["./","assets/a-ranger-pur-Bk_dwRly.js","assets/abonnements-DkBZzVuY.js","assets/Abonnements-DTY7p2DH.css","assets/Abonnements-rqDi5aEC.js","assets/Academie-FsPqxOTd.js","assets/Acces-wciIY-YX.js","assets/accord-des-nouvelles-pur-DLEAQuwL.js","assets/adresse-de-la-caisse-pur-Dn44dQDE.js","assets/afaire-C1pNm_83.js","assets/AFaire-jFWfjk9t.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-BURCo5wt.js","assets/agents-donnees-FJVPky27.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-NxsvOyWU.js","assets/AlbumDeLaTete-Bk2TcGUm.js","assets/Analytics-Duui_1Nl.js","assets/App-CqLVKiV9.js","assets/Appels-BV4iBch6.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CKuDhoa_.css","assets/Assistants-nP5GMea1.js","assets/AtelierDesContenus-CAE6v85S.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-CmdTODjv.js","assets/Aujourdhui-BRM1UK0x.js","assets/Aujourdhui-C0Di77mP.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-BTEo1N4Z.js","assets/avant-le-fauteuil-lecture-BiEx1S5D.js","assets/AvantLeFauteuil-DrIPl8D6.js","assets/avis-fiches-Cl4wSgzU.js","assets/avis-google-pont-CsF8mfOU.js","assets/AvisGoogle-DaPXfwX9.css","assets/AvisGoogle-DmT2m9O9.js","assets/BadgeEssai-BTI14yJS.js","assets/BadgeSuggere-CXh-WHDu.js","assets/besoins-DeKyhvyZ.js","assets/BesoinsEtRegles-B-_zL-wf.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/bilan-B-bfPYR0.css","assets/bilan-B48nGDB7.js","assets/BilanMensuel-DR56x15e.js","assets/Branches-CASQWsge.js","assets/bridges-C_uoY5VE.js","assets/browser-BzBbrBKd.js","assets/cagnotte-Bu0hojTT.js","assets/Caisse-BmaS815d.css","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-CgoIZYzh.js","assets/caisse-du-soir-DP8kLxlP.js","assets/caisse-fluide-pur-DWxkLcct.js","assets/Caisse-h8_XZAZN.js","assets/Caisses-CVPix_TM.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-DPupXX02.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-BxoYvVhL.js","assets/Carnet-DQHn_c_G.js","assets/carte-BeTPHi0k.js","assets/carte-_W_-xBPj.css","assets/CarteModal-BtM6l22b.js","assets/CartesCadeaux-DP08chzc.js","assets/catalogue-pur-iba9InCO.js","assets/Catalogue-qQAKVpYe.js","assets/ce-qu-elle-prend-pur-CrXKSont.js","assets/ce-que-savait-la-fenetre-pur-Sq8umVxM.js","assets/CentreDeCommande-Du8kyJhp.css","assets/CentreDeCommande-o41Y6a0k.js","assets/Cercle-Bkd9lzXT.js","assets/certificat-uRrA5Kbh.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-yaiHecXV.js","assets/ChiffreDesPrestations-Cq1_n9ef.js","assets/Classement-8Po0TqEh.js","assets/classement-BH4hhNRY.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-C878G1f0.js","assets/cloture-du-jour-BY8DFjDY.js","assets/ClotureDuTiroir-BeZqoJan.js","assets/Coffre-DWdaOvz1.js","assets/collecte-mtn-D7HuG6jE.js","assets/components-COXVt6jw.js","assets/compte-courant-ByzulCEN.js","assets/compte-CY7blERg.js","assets/CompteCourant-BygwohKG.js","assets/Comptes-C9hk62-y.js","assets/compteur-des-remises-pur-CmvuaEOx.js","assets/Comptoir-yIgkElwj.js","assets/consultation-Bdx40mNr.js","assets/consultation-CRW6QcWf.css","assets/Consultations-B_yLk6-2.js","assets/ConsultationsVisios-CA1_FKnb.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-DwOM3-C-.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-Dvkl3A7E.js","assets/Conversations-C0ZyS9Xs.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-Dtga5KJ4.js","assets/currency-Cd0clE4P.js","assets/Customers-CzhCbQtI.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-Dk5KnYlw.js","assets/dates-vFWrvmgN.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-Biko76yG.js","assets/Demandes-CwTcYxgr.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-DsW_c-En.js","assets/Depenses-CHhce5LJ.js","assets/depenses-saisie-C-TAv1hf.js","assets/devis-7UTOxtO1.css","assets/devis-remis-Dyz96TG9.js","assets/devis-TLnhe7QC.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-BmnZw8Qq.js","assets/diagnostic-locks-CoxfFsI6.js","assets/diagnostics-au-trone-FhFT_XJR.js","assets/Dictee-BM2g-xJs.js","assets/Dictee-C-pUYYFA.css","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-ByJ0vSqe.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-C_3aah86.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-DQ5Pd1Rk.js","assets/Encaissements-_pSgkCrY.js","assets/EnDirect-DJkjtWMI.js","assets/enfants-DR1j9W7B.js","assets/Engagements-BiScPIAd.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-B8ncutUM.js","assets/engagements-du-mois-CNq-9iMQ.js","assets/EntreDeuxSeances-CYKyFuds.js","assets/envoi-de-la-piece-CJTRYwid.js","assets/Equilibre-CVKLMWNx.css","assets/Equilibre-DsbskQkx.js","assets/equilibre-du-dirigeant-DuwqBLql.js","assets/es-uwuj-woU.js","assets/EtoileDeLAvent-CQeC14li.js","assets/etoiles-pur-D8W59OJs.js","assets/Evaluation--rK0peCe.js","assets/facture-CUfDQnWV.js","assets/Factures-gP9Jmfku.js","assets/FenetreDeLAgent-Dme3azAw.js","assets/FenetreDesCivilites-BFG_kCg6.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-BypuZf3C.js","assets/Fil-Dv-fBeKE.js","assets/finances-C8x7Mn4-.css","assets/fon-DufOq1gG.js","assets/fon-pur-CgVkbJ8O.js","assets/Fournisseurs-Bu86_x3N.js","assets/fournisseurs-DK5hdC6l.js","assets/foyer-BaBc2C1B.js","assets/gamme-payee-CYLXgj2Q.js","assets/Gerard-DH0fnUAg.js","assets/gerard-donnees-CH1Tu10P.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-_kbMQsys.js","assets/gestes-du-dossier-BEj8vJIo.js","assets/GestesDuRendezVous-Dg7qJFZ6.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-CW5p6dm7.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-D8EncGG3.js","assets/ia-centre-Zw46XwEE.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-Az3fh40W.js","assets/index.es-D6uIC9OJ.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-CDfDu5Zw.js","assets/jspdf.es.min-Bisx7uJi.js","assets/JustePrix-C0uHUuG1.js","assets/kkiapay-BXt-B0xY.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-C2YIVbvc.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-DBwh0Bkj.js","assets/Laboratoire-dWbRhTG2.js","assets/LaConsultation-BT8xleRw.css","assets/LaConsultation-DlWDMKmR.js","assets/LaJournee-B2xGUkGt.js","assets/LaJournee-J2vOXOlf.css","assets/LaMargeReelle-Cl56C6UB.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-CRpsGPgA.js","assets/le-paiement-pur-B_i4W4CS.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-DMENO8ud.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-C5w0kHEo.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-C3AUwZKQ.js","assets/les-paiements-vEbockLC.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-CS4pgdDf.js","assets/LesRegles-DgBLsXTC.js","assets/LettresAuDossier-DjJl_2WI.js","assets/Marketing-C3oj9pr0.js","assets/MarketingBranche-DP9y38n5.js","assets/Marque-BLv3ZDTW.js","assets/MesPourboires-0U6Fz8ws.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-BEjWacgl.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-CzyFzkFJ.js","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-Cw8ayqdK.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-CWvLfbSv.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-CWIPcYWS.js","assets/objectifs-EghpyTlO.js","assets/Occupation-B9RA4NGx.js","assets/Occupation-DN4LWQ5V.css","assets/opale-Bj2Dr0Nd.js","assets/opale-plafond-pur-3LEnumqQ.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-DKYqVRbr.js","assets/PaieParMtn-ByDmcZKC.js","assets/paliers-D7SUDd83.js","assets/pannes-des-moyens-9Gwk2odl.js","assets/Parametres-CG2ZTRko.js","assets/parcours-D4lOUlkf.js","assets/Parrainages-DIKXbZMR.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-CdOKLs7N.js","assets/pdf-P3sGDAev.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-B7laksuU.js","assets/Personnel-lLT-bQup.js","assets/photo-BvdqP1eK.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-BUsc4tiW.js","assets/Pourboires-CrtgvtRr.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-BUTFkcr1.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-Copnn7gy.js","assets/Prets-DIgJIObZ.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/PrevisionDuMois-wdI6ERtp.js","assets/Previsions-9BU2Vg1T.css","assets/Previsions-Dhirp6W0.js","assets/previsions-pur-BtsJs8fY.js","assets/primes-de-seuil-pur-D-YkG9vR.js","assets/processus-pur-BQfB0v1T.js","assets/programme-du-devis-pur-BS1kciKt.js","assets/projets-CeIMIwIL.js","assets/Projets-COO7WDEE.css","assets/Projets-Cx3jCQre.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-CXEuOgLT.js","assets/purify.es-BwoZCkIS.js","assets/qr-CoIdpLHn.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-0D63Qpqb.js","assets/quiz-5qMPWZVi.js","assets/Rapport-DNQegtCQ.js","assets/RattacherUneCarte-Dne4lnuv.js","assets/recherche-des-clientes-pur-C2NYXFgc.js","assets/Recommandations-UQy--8aP.js","assets/regler-AiJLHGzD.js","assets/regler-D6lVMcdf.css","assets/regler-la-seance-C3PyIwm6.js","assets/regler-la-seance-serveur-ChScWbnA.js","assets/regler-par-fedapay-pur-CCmPSyYn.js","assets/releve-des-avis-oDsY7CVK.js","assets/rubis-effets-pur-9-7huJR9.js","assets/SalonFoyer-BU4ld4mr.js","assets/sante-des-moyens-BWSXcryL.js","assets/sceau-C7yDlY2V.js","assets/secretariat-admin-CYDVTL5D.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-UzKqusXB.js","assets/seuils-DeJq-K_U.css","assets/seuils-zRBTeGhG.js","assets/Signatures-B6DK6jw3.js","assets/SignerUnPdf-rUFnlE2M.js","assets/SonProchainRituel-D72M-5zo.js","assets/SonProchainRituel-DG_BqWZr.css","assets/SonProgramme-BjVt4RRB.css","assets/SonProgramme-Dz_wbN8x.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-Cu1lNaGA.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-ZZODCb6j.js","assets/systeme-BT1eBXHN.css","assets/tableau-de-bord-donnees-DqWoglor.js","assets/Tableau-w9t3tp7F.js","assets/temps-7IOblPI8.js","assets/Textes-C9TX3cLY.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-DIvUp1Bg.js","assets/tpe-C0edwmGy.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-CKlMr5Oi.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/TpeDePoche-zV5362UC.js","assets/TraceDuMoyen-NKx9QX20.js","assets/Tresorerie-CzM9r-ER.js","assets/Tresorerie-DZETscyM.css","assets/trone-Ctvb5uLx.css","assets/trone-DTTcOUGC.js","assets/ui-DLBa-hYQ.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-DhZiXxaf.js","assets/useClotureDuJour-DmrcAHIk.js","assets/vente-CLYWWeA-.css","assets/visios-T8UR7Net.js","assets/Vitrine-bN4Yholm.js","assets/Vitrine-BWilTqQJ.css","assets/_admin-BSvWBaUA.js","assets/_contrat-sbCUQsEE.js","assets/_piece-BZUBa31T.js","assets/_reuni-_fCQRGNp.js","assets/_shared-2puXx4oo.js","assets/_signature-C5HT5eV7.js","assets/_ui-B8b7g4_A.js","assets/_ui-DArw8I-7.css"];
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
