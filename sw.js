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
const BUILD = "20261227094931";
const A_GARDER = ["./","assets/a-ranger-pur-Bk_dwRly.js","assets/abonnements-6nez1Ejy.js","assets/Abonnements-BSO1QRX8.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-NCBUX2KP.js","assets/Acces-xUsURvGF.js","assets/accord-des-nouvelles-pur-DLEAQuwL.js","assets/adresse-de-la-caisse-pur-BLx4ZDi3.js","assets/AFaire-DLkhuu7U.js","assets/afaire-JbRyxolc.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-CYUQWmy1.js","assets/agents-donnees-BkAx5cpb.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-C2r7Pko_.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-DszuKXH1.js","assets/Analytics-DTaT2h8-.js","assets/App-CzRs17Hz.js","assets/Appels-B1t6mI7P.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CKuDhoa_.css","assets/Assistants-ClfBphDB.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-fkCBijhZ.js","assets/Audience-CT4Tu2Pi.js","assets/Aujourdhui-By5vjaUD.js","assets/Aujourdhui-CA814B87.css","assets/Aujourdhui-w00g51w6.js","assets/auth-DiA6bJxO.js","assets/avant-le-fauteuil-lecture-DaE2NzDl.js","assets/AvantLeFauteuil-Dds44m5o.js","assets/avis-fiches-bRwV9ZlQ.js","assets/avis-google-pont-DdJ-rw02.js","assets/AvisGoogle-CAukJ82X.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-B4YFx4_3.js","assets/BadgeSuggere-B_53TYho.js","assets/besoins-CE4QMlVc.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-Y-Wq7O8-.js","assets/bilan-B-bfPYR0.css","assets/bilan-C9sKhSeq.js","assets/BilanMensuel-o2ZRCcEo.js","assets/Branches-DKm9D0HE.js","assets/bridges-CYwgWL4h.js","assets/browser-BzBbrBKd.js","assets/BureauDOpale-CjaEVCHb.js","assets/BureauDOpale-F5NjeJZf.css","assets/cagnotte-BhFmE0li.js","assets/Caisse-B8FfaTlC.js","assets/Caisse-BmaS815d.css","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-Cng2jeNY.js","assets/caisse-du-soir-CSZi7BrP.js","assets/caisse-fluide-pur-CPHqpNiv.js","assets/Caisses-Buda63is.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-C_tLb4a5.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-BcoTQb4U.js","assets/Carnet-BORMrVUn.js","assets/carte-CgHWgPKT.js","assets/carte-j3mrFVrn.css","assets/CarteModal-B457VqOz.js","assets/CartesCadeaux-DFoYNbmB.js","assets/Catalogue-DL0_fZu8.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-Do3YAIge.js","assets/ce-que-savait-la-fenetre-pur-Sq8umVxM.js","assets/CentreDeCommande-BYe9S73g.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-B3tz6cgB.js","assets/certificat-C8Z_aV6i.css","assets/certificat-l4r8087v.js","assets/certificats-coffre-D2ZkUffx.js","assets/chiffre-du-jour-pur-DIXch3IG.js","assets/ChiffreDesPrestations-D8U_-DXa.js","assets/classement-COTzX-uG.js","assets/Classement-DIGIsyiq.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-DvK-3bjl.js","assets/ClotureDuTiroir-MJ67getP.js","assets/Coffre-mpNpt6WN.js","assets/collecte-mtn-DE5V5pIy.js","assets/components-DFGaubjs.js","assets/compte-C79m_wmb.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-P1Y4_9Q-.js","assets/Comptes-CsV0Odz_.js","assets/compteur-des-remises-pur-BWPukGef.js","assets/Comptoir-CiE6lxBE.js","assets/consultation-DFjurbmo.js","assets/consultation-DyMtnRqI.css","assets/Consultations-CzoEzgXC.js","assets/consultations-rubis-CPzyOq7D.js","assets/ConsultationsVisios-CCBNk0kI.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-CM7ljhRb.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-wMHiQfSg.js","assets/Conversations-D4WwB5Zo.css","assets/Conversations-yhYPvYfW.js","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-UFyb_9tV.js","assets/currency-Cd0clE4P.js","assets/Customers-ClAVy0c3.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-DK8dz2Zx.js","assets/dates-D5CN4IOx.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-DGDekbpF.js","assets/Demandes-BzZ65YIn.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-qgk_LbJm.js","assets/Depenses-lO7jRsTr.js","assets/depenses-saisie-UOyIqZdp.js","assets/devis-7UTOxtO1.css","assets/devis-BVebcvEb.js","assets/devis-remis-28rOGCVa.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-k1FnHUqy.js","assets/diagnostic-locks-D6Pm6jOP.js","assets/diagnostics-au-trone-DY-IARZw.js","assets/Dictee-Cdur-Msk.css","assets/Dictee-DYTDF-xw.js","assets/dictee-pur-j0FjZVcE.js","assets/Discussions-BszdzCkk.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-iAziv76B.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-BPUvjQ-s.js","assets/Encaissements-qajOgGcv.js","assets/EnDirect-CBeiOvdQ.js","assets/enfants-Da-tfafp.js","assets/Engagements-anQgfgtT.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-BnxUqT5J.js","assets/engagements-du-mois--qr6toHD.js","assets/EntreDeuxSeances-BxKrPFp1.js","assets/envoi-de-la-piece-B2FX8tQA.js","assets/Equilibre-B0PFwTFc.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-lEvIYnmx.js","assets/es-D-VBTWbI.js","assets/EtoileDeLAvent-CXj1znyP.js","assets/etoiles-pur-mV5wezHG.js","assets/Evaluation-cIw32UCS.js","assets/facture-Ci8-Bbl3.js","assets/Factures-vCi0d4wD.js","assets/FenetreDeLAgent-vqkEkPzC.js","assets/FenetreDesCivilites-wggG5iq-.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-yGOXXRTl.js","assets/Fil-BR5JHn-H.js","assets/finances-C8x7Mn4-.css","assets/fon-CSpk2k9-.js","assets/fon-pur-CgVkbJ8O.js","assets/Fournisseurs-DMlcXO_3.js","assets/fournisseurs-W8LRk-DP.js","assets/foyer-BYKrczoQ.js","assets/gamme-payee-2Nk8rEN1.js","assets/Gerard-D8BtSZdG.js","assets/gerard-donnees-CX-VCXGB.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-CsxdPrTF.js","assets/gestes-du-dossier-DCol9wx3.js","assets/GestesDuRendezVous-41YB8SqD.js","assets/groupes-de-facture-pur-A5rCqKu5.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-Cu2LcSEq.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-CDjk2n2-.js","assets/ia-centre-Z88dFRVM.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-BVITaVjp.js","assets/index.es-cSbs-XWx.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-2X2Ba8di.js","assets/jspdf.es.min-ChYaFx_J.js","assets/JustePrix-C5HkKvQs.js","assets/kkiapay-DDLZ5nOS.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-D9L3pXhd.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-R6PRaTvq.js","assets/Laboratoire-DDZj5tL_.js","assets/LaConsultation-BT8xleRw.css","assets/LaConsultation-ClEM4WD3.js","assets/LaFenetreDesPrix-BuF4obNk.css","assets/LaFenetreDesPrix-DPkbfd14.js","assets/LaJournee-DXio-605.js","assets/LaJournee-rDrhyzWJ.css","assets/LaMargeReelle-a0cT8Hn8.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-KI3jTbPj.js","assets/le-paiement-pur-CbXxBzw5.js","assets/le-sceau-pur-QK-JF44I.js","assets/le-stock-pur-G2jp-tZK.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-B0YL9MVj.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-C3Kg8HCY.js","assets/les-paiements-CKx4vJDF.js","assets/LesPaiements-B8qtJBkx.js","assets/LesPaiements-C9cEZlne.css","assets/LesRegles-Dp8LmTVb.js","assets/LettresAuDossier-vUQ-oyY1.js","assets/Marketing-BQIsWsb1.js","assets/MarketingBranche-BMPjRFU-.js","assets/Marque-DMlBaMEs.js","assets/memoire-des-prix-VJQkUSla.js","assets/MesPourboires-CAhD9a-V.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-J1yAxAXT.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-Dh5ncpOP.js","assets/MonMois-B7GrSWQ7.js","assets/MonMois-BLe9pkni.css","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-wAh3K11p.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-C8FvlfRj.js","assets/objectifs-ZWA8UUBe.js","assets/Occupation-CoamMFE4.js","assets/Occupation-DN4LWQ5V.css","assets/opale-hDOCiKmt.js","assets/opale-plafond-pur-Dr9sTyLs.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-DYBVN_zq.js","assets/PaieParMtn-BCl2ByBo.js","assets/paliers-CsLetKzY.js","assets/pannes-des-moyens-BcDs4Kgu.js","assets/Parametres-Bo2LJv8c.js","assets/parcours-ZzRqsvw9.js","assets/Parrainages-DhcDPaqC.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-Br4t5HVM.js","assets/pdf-BG_W5oJ8.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-CfgonGWv.js","assets/Personnel-B7o_fCTi.js","assets/photo-BsfScD7O.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-BO-Iig4F.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Pourboires-GZdE5hhU.js","assets/Predictions-xAIkClEs.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-oJsQ50R6.js","assets/Prets-DF7-xX39.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-8JZr7KyZ.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-DY-wn0gJ.js","assets/previsions-pur-1C_SZtbs.js","assets/primes-de-seuil-pur-CtoVbufL.js","assets/processus-pur-BQfB0v1T.js","assets/programme-du-devis-pur-Dmxp3wF3.js","assets/projets-B_mVdGlm.js","assets/Projets-COO7WDEE.css","assets/Projets-DV4z8ZQY.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-vHT3fQlC.js","assets/purify.es-BwoZCkIS.js","assets/qr-gFWr-gZc.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-CJO4fBYQ.js","assets/quiz-5qMPWZVi.js","assets/Rapport-TRr1EYnA.js","assets/RattacherUneCarte-DamzlMEw.js","assets/Recommandations-BK3wNuoj.js","assets/reference-d-un-credit-CmndDmBP.js","assets/reference-d-un-credit-pur-FmJX_Ev0.js","assets/regler-BGG1tdC2.js","assets/regler-D6lVMcdf.css","assets/regler-la-seance-Ba0D0Okm.js","assets/regler-la-seance-serveur-CpaSo-ue.js","assets/regler-par-fedapay-pur-CCmPSyYn.js","assets/releve-des-avis-DL1z5ulh.js","assets/Repas-B0lNf5Rx.js","assets/rubis-catalogue-pur-Dm_rKj0f.js","assets/rubis-effets-pur-5C5QLYW-.js","assets/rubis-fiches-pur-add_K_cj.js","assets/SalonFoyer-CdKvTDKl.js","assets/sante-des-moyens-eJTVyryI.js","assets/sceau-DdRL1oSE.js","assets/secretariat-admin-BatsFtvf.js","assets/Secretariat-CaRhrCXz.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-C5v1QlsH.js","assets/seuils-DeJq-K_U.css","assets/Signatures-CFOgDIuH.js","assets/SignerUnPdf-CzkNpcWA.js","assets/SonProchainRituel-D5TAl5Ak.js","assets/SonProchainRituel-rwPrJFN1.css","assets/SonProgramme-BD_Rn0jk.js","assets/SonProgramme-BjVt4RRB.css","assets/supabase-Bwq_Z6ZK.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-Blh-GpEw.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-CtbSJQWb.js","assets/systeme-BT1eBXHN.css","assets/tableau-de-bord-donnees-zWDZJ0T9.js","assets/Tableau-hk5TBGkq.js","assets/temps-P7mQcsx6.js","assets/Textes-BNKVjXax.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-C55jL3m8.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-DhFyog1o.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-kkiapay-Bav3KH9J.js","assets/tpe-kkiapay-pur-Cgi-qlre.js","assets/tpe-Kx7ErmPV.js","assets/TpeDePoche-LtfpeZVT.js","assets/TraceDuMoyen-B3yrisl7.js","assets/Tresorerie-DZETscyM.css","assets/Tresorerie-Om58gJHH.js","assets/trone-CFhNDH2X.js","assets/trone-NrD5LcxW.css","assets/ui-CnWrSnyp.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-CRNBGhFY.js","assets/useClotureDuJour-BvdcVzN2.js","assets/vente-Ch4tUC71.css","assets/visios-BFeY3Far.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-D9mr8Gyk.js","assets/_admin-DVrN8hz6.js","assets/_contrat-iwpZwNeZ.js","assets/_piece-DRHHfvCs.js","assets/_reuni-SFlcod2e.js","assets/_shared-CuEPrmSp.js","assets/_signature-_pb_06JO.js","assets/_ui-B9OnEs2-.css","assets/_ui-ZKfIuA-z.js"];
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
