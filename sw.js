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
const BUILD = "20261224032353";
const A_GARDER = ["./","assets/a-ranger-pur-Bk_dwRly.js","assets/abonnements-BAFk2j5T.js","assets/Abonnements-DGr17fZH.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-CHuWZI--.js","assets/Acces-PtTE_aSy.js","assets/accord-des-nouvelles-pur-DLEAQuwL.js","assets/adresse-de-la-caisse-pur-BLx4ZDi3.js","assets/afaire-48622O7J.js","assets/AFaire-D10Dv9Lz.js","assets/agenda-pur-agrUOwFv.js","assets/agents-donnees-BK63OxJ_.js","assets/Agents-DZl6Pn1q.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-j0xJe7JW.js","assets/AlbumDeLaTete-DhGzNkgz.js","assets/Analytics-Bjn4XaCG.js","assets/App-BX69mSR1.js","assets/Appels-CUmgOvXr.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CKuDhoa_.css","assets/Assistants-DTXrXh7h.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-oK9cuHgh.js","assets/Audience-BO7We2Zy.js","assets/Aujourdhui-4ZhHkE3u.js","assets/Aujourdhui-BQfon3Fr.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-C3LuY5u4.js","assets/avant-le-fauteuil-lecture-CX3i1Hzr.js","assets/AvantLeFauteuil-BxGePhwj.js","assets/avis-fiches-B_LXWowK.js","assets/avis-google-pont-CHV1lFTU.js","assets/AvisGoogle-CFtpMDE7.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-C7CbgES7.js","assets/BadgeSuggere-BDwp9lMa.js","assets/besoins-BxPrHBFx.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-CCRgCkol.js","assets/bilan-B-bfPYR0.css","assets/bilan-srVRNheC.js","assets/BilanMensuel-DYZexycE.js","assets/Branches-CmRrnRVU.js","assets/bridges-CDm6feai.js","assets/browser-BzBbrBKd.js","assets/cagnotte-D40NHZ5_.js","assets/Caisse-BmaS815d.css","assets/caisse-du-jour-pur-BYnBUN6t.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-soir-yEYJUsRJ.js","assets/caisse-fluide-pur-RMFgNakG.js","assets/Caisse-kDol5aev.js","assets/Caisses-cSAH0KI0.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-CfibnVf3.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-Dg2ofhaf.js","assets/Carnet-BJ6Lswbu.js","assets/carte-GbTTL38C.js","assets/carte-j3mrFVrn.css","assets/CarteModal-D-3-wBFG.js","assets/CartesCadeaux-Bo5r6171.js","assets/Catalogue-CNi68Tpf.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-CC4N434P.js","assets/ce-que-savait-la-fenetre-pur-Sq8umVxM.js","assets/CentreDeCommande-Du8kyJhp.css","assets/CentreDeCommande-Rur1nq5M.js","assets/Cercle-ByCsLbX1.js","assets/certificat-C8Z_aV6i.css","assets/certificat-CtB3u0AX.js","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-BDP-Djh8.js","assets/ChiffreDesPrestations-C0c213XS.js","assets/Classement-Cbxb__bO.js","assets/classement-DTS-0g5P.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-CYUMaQYl.js","assets/cloture-du-jour-XgYTk4Ce.js","assets/ClotureDuTiroir-icCazasX.js","assets/Coffre-DUUp5_pg.js","assets/collecte-mtn-KFPYh4td.js","assets/components-nycGJ8pl.js","assets/compte-C37QE-ut.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-JcrnEWp3.js","assets/Comptes-CaD-twIB.js","assets/compteur-des-remises-pur-whi4vobd.js","assets/Comptoir-CvDTUKdh.js","assets/consultation-DyMtnRqI.css","assets/consultation-iTYxS2DD.js","assets/Consultations-jtBmd8SA.js","assets/consultations-rubis-D6Yfd8Vb.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/ConsultationsVisios-Ds2CzgKW.js","assets/consultNotes-C1G-2Gai.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-Bkn2YDE7.js","assets/Conversations-D4WwB5Zo.css","assets/Conversations-DMhiHKMc.js","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-C4xo8HFG.js","assets/currency-Cd0clE4P.js","assets/Customers-BTbKr2jb.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-C2cDa0QI.js","assets/dates-eHhKhmpv.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-D4V9V2JE.js","assets/Demandes-Byvaqlqb.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-Dormnk0B.js","assets/Depenses-BM5-b69u.js","assets/depenses-saisie-DI3xMbqC.js","assets/devis-7UTOxtO1.css","assets/devis-DLuuAwA2.js","assets/devis-remis-BGqwdhp5.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-DkbWrI12.js","assets/diagnostic-locks-va4Eo73I.js","assets/diagnostics-au-trone-osqw8bKg.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-DUYxuH9Q.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-Dh1mqGt-.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-B0k2-8X-.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-iy0FnxTz.js","assets/Encaissements-2likEslj.js","assets/EnDirect-BpVZKpJa.js","assets/enfants-Ck0Vms2k.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-COG1yNfl.js","assets/engagements-du-mois-BsF-RgXC.js","assets/Engagements-qz6Il6tz.js","assets/EntreDeuxSeances-Dh24X5U1.js","assets/envoi-de-la-piece-BfButxd4.js","assets/Equilibre-CAZ4wMCV.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-DuljCi2e.js","assets/es-BERvpqeH.js","assets/EtoileDeLAvent-BLtw8t0P.js","assets/etoiles-pur-mV5wezHG.js","assets/Evaluation-BnLFcnEK.js","assets/facture-DUCjcxOd.js","assets/Factures-DExNpYs2.js","assets/FenetreDeLAgent-Bs5Mo9C7.js","assets/FenetreDesCivilites-CmkgWkjj.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-CpRVGuNr.js","assets/Fil-0BLiyAHI.js","assets/finances-C8x7Mn4-.css","assets/fon-DZC6fM_g.js","assets/fon-pur-CgVkbJ8O.js","assets/fournisseurs-Cgb3rvrq.js","assets/Fournisseurs-JAHMrT87.js","assets/foyer-Dn7gDWlW.js","assets/gamme-payee-ROocUNzE.js","assets/Gerard-B0jQVnuj.js","assets/gerard-donnees-BddlrJvN.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-SGDu32oY.js","assets/gestes-du-dossier-CKZ0S_Tf.js","assets/GestesDuRendezVous-CRvUS9Dz.js","assets/groupes-de-facture-pur-A5rCqKu5.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-BWWcBtzt.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-Bn9Bp2LH.js","assets/ia-centre-C5ARvPFS.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-BBona7-_.js","assets/index.es-62Y06qSy.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-4thwFmuJ.js","assets/jspdf.es.min-D7LSSEry.js","assets/JustePrix-CiOPt4l1.js","assets/kkiapay-DMa3nKIl.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-ml07S8Pb.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-DRRTvCpt.js","assets/Laboratoire-CYORXOKf.js","assets/LaConsultation-BT8xleRw.css","assets/LaConsultation-K8c3jnrG.js","assets/LaFenetreDesPrix-BuF4obNk.css","assets/LaFenetreDesPrix-mLuLdVQo.js","assets/LaJournee-DJmhO-9N.js","assets/LaJournee-J2vOXOlf.css","assets/LaMargeReelle-CCGh-pN3.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-Qqn4esNb.js","assets/le-paiement-pur-sIN1Z8BG.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-BsUTtU1H.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-Bvz-YN8B.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-CDGhwwAg.js","assets/les-paiements-OYm335lw.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-CIQKzdea.js","assets/LesRegles-BJ-w067T.js","assets/LettresAuDossier-DPyg2rqQ.js","assets/Marketing-B6KN7hgB.js","assets/MarketingBranche-oH9rOdJk.js","assets/Marque-aLOWXLP-.js","assets/MesPourboires-BFwalXSG.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-D8PYmg9M.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-DhOyH2lx.js","assets/MonMois-BLe9pkni.css","assets/MonMois-DdlIhqXG.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-vA4ygbr_.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-DtJk07Wt.js","assets/objectifs-HsGYEzya.js","assets/Occupation-C0SwSyL7.js","assets/Occupation-DN4LWQ5V.css","assets/opale-BE1JczeR.js","assets/opale-plafond-pur-CBqlier8.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-CFogW4ng.js","assets/PaieParMtn-Bk8EQCmy.js","assets/paliers-C4wTtTlQ.js","assets/pannes-des-moyens-kaBm1LUS.js","assets/Parametres-DKwf8QVC.js","assets/parcours-DN6hZtHP.js","assets/Parrainages-D7-8KqEc.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-DHZa99DI.js","assets/pdf-Cou5TjBu.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-C9YWu5O_.js","assets/Personnel-BWc-7eTF.js","assets/photo-D4o89fjj.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-BETPtyIU.js","assets/Pourboires-BBWdJT6-.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-Dhe1F3Az.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-CcmXdLZ6.js","assets/Prets-Br4JG4m3.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DiU0HKS8.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-B5iUY7S_.js","assets/previsions-pur-BtZmxqLp.js","assets/primes-de-seuil-pur-DmN5AnmZ.js","assets/processus-pur-BQfB0v1T.js","assets/programme-du-devis-pur-DqE-dsmq.js","assets/Projets-COO7WDEE.css","assets/projets-DvduZ32W.js","assets/Projets-fBm4KMaT.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-uuH_Rdqz.js","assets/purify.es-BwoZCkIS.js","assets/qr-CyZ-WGxj.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-CkbP9hxr.js","assets/quiz-5qMPWZVi.js","assets/Rapport-DzsEzGxc.js","assets/RattacherUneCarte-YJyg_vrY.js","assets/Recommandations-hpJ454Gn.js","assets/regler-D6lVMcdf.css","assets/regler-FkcONacK.js","assets/regler-la-seance-serveur-ChScWbnA.js","assets/regler-la-seance-_Te-nVd-.js","assets/regler-par-fedapay-pur-CCmPSyYn.js","assets/releve-des-avis-C6npV7z_.js","assets/Repas-CMTjQyhB.js","assets/rubis-catalogue-pur-Dm_rKj0f.js","assets/rubis-effets-pur-BDVn06in.js","assets/SalonFoyer-DMdOiHxj.js","assets/sante-des-moyens-BIx4PW4Z.js","assets/sceau-DLHyKWoV.js","assets/secretariat-admin-DH4p_Jdt.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-D0vDvg-g.js","assets/seuils-DeJq-K_U.css","assets/seuils-y9aOvSVQ.js","assets/Signatures-DvD4lPLp.js","assets/SignerUnPdf-NpswvkpH.js","assets/SonProchainRituel-C85t7qCr.js","assets/SonProchainRituel-DG_BqWZr.css","assets/SonProgramme-BjVt4RRB.css","assets/SonProgramme-DOUlN77z.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-BAWUwXSG.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-DtgrW0P1.js","assets/systeme-BT1eBXHN.css","assets/Tableau-CzAYMZnQ.js","assets/tableau-de-bord-donnees-BGa9O-87.js","assets/temps-C5GoIzAF.js","assets/Textes-DLpOzRbT.css","assets/Textes-DX4y5zbg.js","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-CkYzWO8G.js","assets/tpe-BxwkCl9z.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-D8dr2lz3.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/TpeDePoche-BEasykU-.js","assets/TraceDuMoyen-BYOz16mN.js","assets/Tresorerie-C3N0wDRq.js","assets/Tresorerie-DZETscyM.css","assets/trone-B9rRh2JE.js","assets/trone-DJCIglad.css","assets/ui-D739Z0dG.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-FxWxRXYC.js","assets/useClotureDuJour-BjZ5E_Qs.js","assets/vente-B273bM6r.css","assets/visios-DTdoLc17.js","assets/Vitrine-BUjECS70.js","assets/Vitrine-BWilTqQJ.css","assets/_admin-DFpH0YAC.js","assets/_contrat-C3a6Dr0d.js","assets/_piece-BX1iZBEK.js","assets/_reuni-C63eqzzj.js","assets/_shared-DGcoGwek.js","assets/_signature-BD1nQyvQ.js","assets/_ui-DArw8I-7.css","assets/_ui-DaWa9_h6.js"];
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
