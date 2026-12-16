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
const BUILD = "20261216200529";
const A_GARDER = ["./","assets/Abonnements-BwPuSx72.js","assets/abonnements-D4kSDRKm.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-DOPVfpf6.js","assets/Acces-CzFZnq1U.js","assets/accord-des-nouvelles-pur-BLdU6R1T.js","assets/adresse-de-la-caisse-pur-BBhtvEd3.js","assets/afaire-BrgunCH4.js","assets/AFaire-DlcyF1kE.js","assets/agenda-pur-agrUOwFv.js","assets/agents-donnees-C-XyAKCF.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/Agents-MH_S01mm.js","assets/album-CfhyfoEB.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-RKze-fCW.js","assets/Analytics-BLNg2AK_.js","assets/App-DyZqQpv5.js","assets/Appels-BIzenkDT.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CKuDhoa_.css","assets/Assistants-DFXtLpbD.js","assets/AtelierDesContenus-D2XIISBo.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-CPKSdUIr.js","assets/Aujourdhui-Cst1do7S.js","assets/Aujourdhui-Ct01qUlG.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-1IKJSNPP.js","assets/avant-le-fauteuil-lecture-C-qykj2B.js","assets/AvantLeFauteuil-1GjzCJFI.js","assets/avis-fiches-DS0odr3X.js","assets/avis-google-pont-C0hynvta.js","assets/AvisGoogle-DaPXfwX9.css","assets/AvisGoogle-Whlwm8eM.js","assets/BadgeEssai-CoYE2fxH.js","assets/BadgeSuggere-DWkcVhE9.js","assets/besoins-DgVmy1HK.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-BQ_C3zYM.js","assets/bilan-B-bfPYR0.css","assets/bilan-PGN8nARy.js","assets/BilanMensuel-DXbIDckF.js","assets/Branches-DOOKFNN0.js","assets/bridges-BMyOQ8QK.js","assets/browser-BzBbrBKd.js","assets/cagnotte-05KVA9pf.js","assets/Caisse-BmaS815d.css","assets/Caisse-CjJQ8e1I.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-QcblLPHj.js","assets/caisse-du-soir-DK7XsR5y.js","assets/caisse-fluide-pur-C1MyWLXT.js","assets/Caisses-Cgl1DFTF.js","assets/Calendrier-BdpoWQfp.js","assets/Calendrier-BiJY9Wdf.css","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-aHXKWiJ-.js","assets/Carnet-BCpB5yhM.js","assets/carte-djG3NKjK.js","assets/carte-_W_-xBPj.css","assets/CarteModal-7FxDUfQF.js","assets/CartesCadeaux-DZJODYSs.js","assets/Catalogue-CtMXHUej.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-BKmufaAs.js","assets/ce-que-savait-la-fenetre-pur-BtO778EO.js","assets/CentreDeCommande-BGs1wERV.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-CjgLHxlA.js","assets/certificat-DuW7DhgZ.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-CP-41d4A.js","assets/ChiffreDesPrestations-DtyeUahB.js","assets/classement-Chs35r6b.js","assets/Classement-DuUFWEGj.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-Dm8LkcQh.js","assets/cloture-du-jour-KWMi6k-z.js","assets/ClotureDuTiroir-CNk3MDeb.js","assets/Coffre-DSFHr8FS.js","assets/collecte-mtn-BKEnnYqT.js","assets/components-YlRjYpZy.js","assets/compte-ByvoQIfk.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-hkna2Kqs.js","assets/Comptes-BhDz4eMg.js","assets/compteur-des-remises-pur-b1MzscEG.js","assets/Comptoir-CATQmXHA.js","assets/consultation-CRW6QcWf.css","assets/consultation-DbwHBKbX.js","assets/Consultations-CdOoXLWs.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/ConsultationsVisios-DV1vANQw.js","assets/consultNotes-BN48RNDI.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-CLf8vQng.js","assets/Conversations-D4WwB5Zo.css","assets/Conversations-zOxd34em.js","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-BiEOIOof.js","assets/currency-Cd0clE4P.js","assets/Customers-BfOPd_4F.js","assets/Dashboard-BjMMrY_x.js","assets/Dashboard-BTJPE8sY.css","assets/dates-CuZt3njG.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-D5BONr0J.js","assets/Demandes-Dbe7KjNr.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-CmDeWusc.js","assets/Depenses-BwGTcAzm.js","assets/depenses-saisie-CAHarkja.js","assets/devis-CGfXQMA6.js","assets/devis-D-h_DLBj.css","assets/devis-remis-GCDqg5_t.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-oL_m6Oq3.js","assets/diagnostics-au-trone-CZnSu7Cd.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-DZeub-X2.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-DqsZyyn_.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-BAVGiLQP.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-CDUORrkZ.js","assets/Encaissements-BDR1_zZ5.js","assets/EnDirect-CmpMKdmX.js","assets/enfants-oAjO1OGa.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-sodbw3LL.js","assets/Engagements-CxBbnGRY.js","assets/engagements-du-mois-sSQBDJnA.js","assets/EntreDeuxSeances-Dk6ajq0S.js","assets/envoi-de-la-piece-xXlM4gBK.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-bnNNUsr2.js","assets/Equilibre-DXa6Kdsq.js","assets/es-dap7aNrM.js","assets/EtoileDeLAvent-DtdVq8fk.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-BLBXihA8.js","assets/facture-BLaz8meS.js","assets/Factures-CQ0t9xSM.js","assets/FenetreDeLAgent-D5bhKs44.js","assets/FenetreDesCivilites-ClUIJora.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-B1TkWscC.js","assets/Fil-Q-E-Bqwx.js","assets/finances-C8x7Mn4-.css","assets/fon-bKwRv4IQ.js","assets/fon-pur-CgVkbJ8O.js","assets/Fournisseurs-B5yM2Cni.js","assets/fournisseurs-DmjsL5az.js","assets/foyer-7LK_Teec.js","assets/gamme-payee-CRMz-iDm.js","assets/Gerard-B03H0KaE.js","assets/gerard-donnees-ifoYSxNs.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-65hlP6FH.js","assets/gestes-du-dossier-BV7oBGyV.js","assets/GestesDuRendezVous-DD74rL75.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-Cen8GVYe.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-Dgp-hk8Y.js","assets/ia-centre-DrEJYwQn.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-Bdq0ZVbG.js","assets/index.es-DcrIhgZM.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-BhvxXb28.js","assets/jspdf.es.min-Bua59Lx3.js","assets/JustePrix-CLyQ1dVI.js","assets/kkiapay-DmkY1RIp.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-CHhZlNOd.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-CKJwfdmh.js","assets/Laboratoire-C2UKWB15.js","assets/LaJournee-BAFldRrm.js","assets/LaJournee-Bn_G0HCt.css","assets/LaMargeReelle-DRHxd51H.css","assets/LaMargeReelle-DSwocQAY.js","assets/le-caissier-pur-D0u5FBW3.js","assets/le-paiement-pur-BvjKUE-D.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-BFSQX8Lx.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-DQOIwwMN.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-bM3ZK9_b.js","assets/LePoint-B_HurXA0.css","assets/les-paiements-W72tM9n4.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-NuTdCyVX.js","assets/LettresAuDossier-9q7h2fDQ.js","assets/LienMndPay-DP-ksQOZ.js","assets/Marketing-u01KtjNs.js","assets/MarketingBranche-DNy96P9b.js","assets/Marque-B0RiKRI8.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-CqdEO3VW.js","assets/message-du-foyer-pur-Beyu5ci1.js","assets/MesTaches-C13RL8RB.js","assets/MesTaches-Cc4XUDf6.css","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-NzjDEd6A.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-CgU7GZZ1.js","assets/objectifs-CdNJAS-w.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-D_QRSXT5.js","assets/Occupation-DN4LWQ5V.css","assets/Occupation-Pq9mxoqx.js","assets/opale-D6ZjTAtZ.js","assets/opale-plafond-pur-BoisE6Ic.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-DTs4ikCl.js","assets/PaieParMtn-PWdbipv1.js","assets/paliers-Y3sNIJuq.js","assets/pannes-des-moyens-B52f88eL.js","assets/Parametres-0AymZ9OA.js","assets/parcours-DNSe40CN.js","assets/Parrainages-BFQ0FEb7.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-D818FjkL.js","assets/pdf-CJdy9OIG.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-YwWi0As1.js","assets/Personnel-DX14y21D.js","assets/photo-C0EuGaXw.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-BZ9d-FW5.js","assets/Pourboires-BWt-k44t.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-CEEnJSr1.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-RhIvgDcn.js","assets/Prets-I6ypKQRb.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-CRfApOly.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-BrwB37W6.js","assets/previsions-pur-C9efalPl.js","assets/primes-de-seuil-pur-CjR9-zax.js","assets/processus-pur-BQfB0v1T.js","assets/Projets-COO7WDEE.css","assets/projets-IcmBDwbv.js","assets/projets-pur-2fUYbQuM.js","assets/Projets-_BPZTzKf.js","assets/protocoles-D-OHSSuZ.js","assets/purify.es-BwoZCkIS.js","assets/qr-BItFx4eQ.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-alp22FhN.js","assets/quiz-5qMPWZVi.js","assets/Rapport-CphBsqnC.js","assets/RattacherUneCarte-Bgx2Z3Jm.js","assets/Recommandations-Cbh4KS-O.js","assets/regler-C0nUMqi9.js","assets/regler-D6lVMcdf.css","assets/regler-la-seance-DNd4K6UP.js","assets/regler-la-seance-serveur-B3KE-AWG.js","assets/regler-par-fedapay-pur-B90qWdNt.js","assets/releve-des-avis-B9nPHaKk.js","assets/SalonFoyer-Cb9YnQSa.js","assets/sante-des-moyens-BWwuXdLI.js","assets/sceau-BW8ivGJL.js","assets/secretariat-admin-B1Q9hV77.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-gB2Oc9x7.js","assets/seuils-DeJq-K_U.css","assets/seuils-YAFMYoiC.js","assets/Signatures-CQMnA6Pe.js","assets/SignerUnPdf-BibA0y5W.js","assets/SonProchainRituel-CGzCVzeD.css","assets/SonProchainRituel-DffjDIMH.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-CaneEjjX.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-Dcz3BsY-.js","assets/systeme-BT1eBXHN.css","assets/Tableau-BGkfAqzy.js","assets/tableau-de-bord-donnees-B8ZV0QU1.js","assets/temps-kajaL39L.js","assets/Textes-BdX2WLn3.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-tVTaEBgy.js","assets/tpe-Cnj9g24r.css","assets/tpe-D3R76p0N.js","assets/tpe-de-poche-BNmh7Ig8.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/TpeDePoche-CzyFlsll.js","assets/TraceDuMoyen-DgMfz7D5.js","assets/Tresorerie-DNFdX84c.js","assets/Tresorerie-DZETscyM.css","assets/trone-C95MP1EK.js","assets/trone-ELV82omE.css","assets/ui-BRVJ-a2q.js","assets/une-piece-un-message-By_muhN7.js","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-BofH0q7a.js","assets/useClotureDuJour-Ho-nOX-2.js","assets/vente-JgRCjpEv.css","assets/visios-GOJ28aEE.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-DrDy6_EP.js","assets/_admin-CKl6SKJk.js","assets/_contrat-D9D8gcvM.js","assets/_piece-B8y8teat.js","assets/_reuni-D8u7vIDy.js","assets/_shared-CFtB5uvO.js","assets/_signature-C-EPYfRy.js","assets/_ui-CneftTfQ.js","assets/_ui-DArw8I-7.css"];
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
