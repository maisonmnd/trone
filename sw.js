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
const BUILD = "20261218072114";
const A_GARDER = ["./","assets/abonnements-B22jLY6v.js","assets/Abonnements-DrVDfnki.js","assets/Abonnements-DTY7p2DH.css","assets/Academie---IheLbP.js","assets/Acces-Bss913nV.js","assets/accord-des-nouvelles-pur-BllP2XE7.js","assets/adresse-de-la-caisse-pur-fLyTXBHf.js","assets/afaire-BP52zCWd.js","assets/AFaire-CjVAguJj.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-DHnzbb8G.js","assets/agents-donnees-DG2jg3cK.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-DieawPSf.js","assets/AlbumDeLaTete-CYIiDfCV.js","assets/Analytics-DL2glx4j.js","assets/App-bgQ98IAF.js","assets/Appels-DHFrV4cv.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-Ci3fKcOi.js","assets/Assistants-CKuDhoa_.css","assets/AtelierDesContenus-CZe3r_qu.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-DJluwidt.js","assets/Aujourdhui-CJl_oLLM.js","assets/Aujourdhui-CwKyNONI.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-CEMUCv1p.js","assets/avant-le-fauteuil-lecture-B959dhhH.js","assets/AvantLeFauteuil-Bc8OR3Do.js","assets/avis-fiches-CHuMbuFK.js","assets/avis-google-pont-BttEBgbc.js","assets/AvisGoogle-DaPXfwX9.css","assets/AvisGoogle-tpwiz835.js","assets/BadgeEssai-Ve9xXVlk.js","assets/BadgeSuggere-B0FkA65f.js","assets/besoins-Dmaa1lC_.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-DuUoQrDw.js","assets/bilan-B-bfPYR0.css","assets/bilan-DdZJD73S.js","assets/BilanMensuel-DctzsYEz.js","assets/Branches-DeH72o3M.js","assets/bridges-DkA0_Go5.js","assets/browser-BzBbrBKd.js","assets/cagnotte-LTf9eJTd.js","assets/Caisse-BmaS815d.css","assets/Caisse-BQEk0ZYp.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-CQjlZcK4.js","assets/caisse-du-soir-CotRtuzr.js","assets/caisse-fluide-pur-eiQye0iE.js","assets/Caisses-7xXX9KRu.js","assets/Calendrier--nC3Rqz8.js","assets/Calendrier-BiJY9Wdf.css","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-DgAwNHkH.js","assets/Carnet-CKwi-g0E.js","assets/carte-C5XPlz4e.js","assets/carte-_W_-xBPj.css","assets/CarteModal-B7wOj2Tq.js","assets/CartesCadeaux-B6ug9rEy.js","assets/Catalogue-C6AJjnBs.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-CmsH8C5M.js","assets/ce-que-savait-la-fenetre-pur-CTqlqXJP.js","assets/CentreDeCommande-Du8kyJhp.css","assets/CentreDeCommande-knSdbH19.js","assets/Cercle-DwA08N61.js","assets/certificat-BLVJV5Vp.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-CpfnXozB.js","assets/ChiffreDesPrestations-zG_LA123.js","assets/classement-CgwsxsOW.js","assets/Classement-CpxUKsbf.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-PESWI8eP.js","assets/cloture-du-jour-BAx-TFbk.js","assets/ClotureDuTiroir-BxuWteCw.js","assets/Coffre-MrZuWBBd.js","assets/collecte-mtn-DaYLpP4i.js","assets/components-dJcTpKiZ.js","assets/compte-courant-ByzulCEN.js","assets/compte-D4BaCB1Q.js","assets/CompteCourant-DDJlF-iY.js","assets/Comptes-CadhcVuu.js","assets/compteur-des-remises-pur-dApd08qT.js","assets/Comptoir-D7sd9is0.js","assets/consultation-CRW6QcWf.css","assets/consultation-xJfL2mUF.js","assets/Consultations-CpQupItg.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/ConsultationsVisios-Ssr-7j26.js","assets/consultNotes-BHDMqtHi.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-CkFEk-XI.js","assets/Conversations-D4WwB5Zo.css","assets/Conversations-DpkIFpUO.js","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-DuIHr5Up.js","assets/currency-Cd0clE4P.js","assets/Customers-CDlBrdR1.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-DmuwzAqI.js","assets/dates-BXJ2n7c8.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-BSxT9LJu.js","assets/Demandes-BVNCw0OR.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-D5L9cGZA.js","assets/Depenses-CODfPBva.js","assets/depenses-saisie-9Es7dmdS.js","assets/devis-7UTOxtO1.css","assets/devis-B3B9-ldP.js","assets/devis-remis-jLV1rAht.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-D6ezDda7.js","assets/diagnostic-locks-D5-TUDMg.js","assets/diagnostics-au-trone-C4X2CKii.js","assets/Dictee-Bi5cVl7x.js","assets/Dictee-C-pUYYFA.css","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-DZgCE3sh.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-CSl44SzM.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-rFyldg6U.js","assets/Encaissements-SRP9B3ex.js","assets/EnDirect-Pxb8X7GB.js","assets/enfants-0UwrsR4m.js","assets/Engagements-BMKhRMTE.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-TQMHUjhX.js","assets/engagements-du-mois-CrW1cYXg.js","assets/EntreDeuxSeances-38hohcVt.js","assets/envoi-de-la-piece-CidC1gM_.js","assets/Equilibre-BUHIQiME.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-SlV9PZNS.js","assets/es-B72LVIqD.js","assets/EtoileDeLAvent-D-UeyiKU.js","assets/etoiles-pur-D8W59OJs.js","assets/Evaluation-C6O84TTY.js","assets/facture-COOkFJ2T.js","assets/Factures-4qo0T5Mh.js","assets/FenetreDeLAgent-C6ONG-S7.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDesCivilites-_VgaJBbr.js","assets/FenetreDuPoint-BUrSP4e_.js","assets/Fil-BrP1oFOD.js","assets/finances-C8x7Mn4-.css","assets/fon-DnxgehE0.js","assets/fon-pur-CgVkbJ8O.js","assets/fournisseurs-Q_NJ7rdU.js","assets/Fournisseurs-rez3ErDE.js","assets/foyer-D0E_sreN.js","assets/gamme-payee-CozwdPcn.js","assets/Gerard-BMdLyIBh.js","assets/gerard-donnees-C3vcwdOr.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-DJaNivRe.js","assets/gestes-du-dossier-3_yBka2A.js","assets/GestesDuRendezVous-BCs3bWft.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-CXrIJPbB.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-Bed5Z-nu.js","assets/ia-centre-BMdJVchs.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-DWBDINJE.js","assets/index.es-h45ktCOf.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-MtAH5T_w.js","assets/jspdf.es.min-Cb1kqRfo.js","assets/JustePrix-DZcwO2C1.js","assets/kkiapay-oXPFgRUo.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-BBvtnd8t.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-DJ_RgLfT.js","assets/Laboratoire-SKG_Qk4c.js","assets/LaConsultation-BT8xleRw.css","assets/LaConsultation-DYVZYQoD.js","assets/LaJournee-B286MytR.js","assets/LaJournee-Bn_G0HCt.css","assets/LaMargeReelle-B5WmqM_z.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-BYY8mhGp.js","assets/le-paiement-pur-COf_hKTA.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-BkcTzJ55.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-D1_k0bdJ.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-nxToIhtA.js","assets/les-paiements-BlMuc6Hl.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-DcdKc0o5.js","assets/LettresAuDossier-9ztD8UIH.js","assets/LienMndPay-Cscun9bn.js","assets/Marketing-BHqJpDOi.js","assets/MarketingBranche-CD7aJt62.js","assets/Marque-C1objua-.js","assets/MesPourboires-CD2_MB9D.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-ClKDFyfd.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-DBYuxuGm.js","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-BVK--kew.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-C6YTBRZb.js","assets/objectifs-Bh18tiAR.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-h6KZTd6g.js","assets/Occupation-BUOeu-Fj.js","assets/Occupation-DN4LWQ5V.css","assets/opale-D-jKj0os.js","assets/opale-plafond-pur-CFZdbtRX.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-eIwBR2Hb.js","assets/PaieParMtn-CVXKMnsD.js","assets/paliers-CdA8oeCt.js","assets/pannes-des-moyens-DhFvshvp.js","assets/Parametres-DAma1E1-.js","assets/parcours-CYjs2JD8.js","assets/Parrainages-Ck7Z9wRi.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-BYGa0s7D.js","assets/pdf-Bf1Lo-7p.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-BjAtODRD.js","assets/Personnel-DKFe-a_I.js","assets/photo-BatTal1T.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-mt60VPyM.js","assets/Pourboires-BD12XDvB.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-t4-XZ4jh.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-B2eEKJ0F.js","assets/Prets-Do2kceEN.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/PrevisionDuMois-DvFUnkOs.js","assets/Previsions-9BU2Vg1T.css","assets/Previsions-O9_SKOOl.js","assets/previsions-pur-DOzwWfTy.js","assets/primes-de-seuil-pur-DA8xa_TE.js","assets/processus-pur-BQfB0v1T.js","assets/Projets-Cb1HfhOs.js","assets/Projets-COO7WDEE.css","assets/projets-pur-2fUYbQuM.js","assets/projets-xhC5WGGQ.js","assets/protocoles-BBLhCAoV.js","assets/purify.es-BwoZCkIS.js","assets/qr-DPX8WMXk.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-j--GMucQ.js","assets/quiz-5qMPWZVi.js","assets/Rapport-BvuxXg-S.js","assets/RattacherUneCarte-B_z_k7cv.js","assets/recherche-des-clientes-pur-C2NYXFgc.js","assets/Recommandations-Bv7K_LkR.js","assets/regler-D6lVMcdf.css","assets/regler-gs_fslAp.js","assets/regler-la-seance-B4mQ8ioQ.js","assets/regler-la-seance-serveur-B3KE-AWG.js","assets/regler-par-fedapay-pur-BPOrxZi4.js","assets/releve-des-avis-CX5n_F2S.js","assets/SalonFoyer-BJst7F3J.js","assets/sante-des-moyens-DqdCxLLg.js","assets/sceau-BdSZfexw.js","assets/secretariat-admin-DaRsvaDo.js","assets/Secretariat-BQxbpc0z.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-BF49aVjW.js","assets/seuils-DeJq-K_U.css","assets/Signatures-C8XpDBr6.js","assets/SignerUnPdf-DRlAEn4S.js","assets/SonProchainRituel-Bo-DEa4u.js","assets/SonProchainRituel-DG_BqWZr.css","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-CoGRxo8W.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-BXMYDDQS.js","assets/systeme-BT1eBXHN.css","assets/tableau-de-bord-donnees-XEv83V0w.js","assets/Tableau-DSiaQfPF.js","assets/temps-fVhhl9nn.js","assets/Textes-CWJ7wUS6.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-D-tJUuD1.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-DZYpSqJ6.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-DRVe25UB.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/TpeDePoche-DoCbAIdD.js","assets/TraceDuMoyen-DqfN6SI7.js","assets/Tresorerie-CfKWE_9U.js","assets/Tresorerie-DZETscyM.css","assets/trone--wvT7eSA.js","assets/trone-CVe5vcbK.css","assets/ui-CLkQKtFC.js","assets/une-piece-un-message-BhCCj75v.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-B2zRfECb.js","assets/useClotureDuJour-CZN3KqtW.js","assets/vente-JgRCjpEv.css","assets/visios-DrJHxzpc.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-D20-v1D_.js","assets/_admin-BUF9Z9h7.js","assets/_contrat-CmK7mpnn.js","assets/_piece-BUDaGGN0.js","assets/_reuni-CQizmCiN.js","assets/_shared-l7Vh9NiL.js","assets/_signature-z04yWQ6Q.js","assets/_ui-Bm4prNOz.js","assets/_ui-DArw8I-7.css"];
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
