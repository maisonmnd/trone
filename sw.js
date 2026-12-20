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
const BUILD = "20261220053954";
const A_GARDER = ["./","assets/a-ranger-pur-Bk_dwRly.js","assets/Abonnements-BQ2lWY2q.js","assets/abonnements-CLx7oEzn.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-C65oxrmg.js","assets/Acces-CqfN8L1z.js","assets/accord-des-nouvelles-pur-DLEAQuwL.js","assets/adresse-de-la-caisse-pur-Dn44dQDE.js","assets/AFaire-B8vFFEJf.js","assets/afaire-C5RqF9lt.js","assets/agenda-pur-agrUOwFv.js","assets/agents-donnees-BhD_X-sb.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/Agents-uARZo2eR.js","assets/album-Cqgw9zmy.css","assets/album-Mmx7tuTL.js","assets/AlbumDeLaTete-C28-i1_g.js","assets/Analytics-D8cbyua1.js","assets/App-DEj0PFX1.js","assets/Appels-BB3_0jUJ.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CKuDhoa_.css","assets/Assistants-DlJhRw0D.js","assets/AtelierDesContenus-BgE_tn_L.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-6WmUktEQ.js","assets/Aujourdhui-DsTVQPsB.js","assets/Aujourdhui-DuOF943k.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-__T6gNo5.js","assets/avant-le-fauteuil-lecture-DccAdwyY.js","assets/AvantLeFauteuil-CqNDezOm.js","assets/avis-fiches-DNmfq6YN.js","assets/avis-google-pont-DHz-9eeR.js","assets/AvisGoogle-DaPXfwX9.css","assets/AvisGoogle-kzTjvO9A.js","assets/BadgeEssai-yPfGSs1B.js","assets/BadgeSuggere-BO5G2ZTw.js","assets/besoins-lEerEJwJ.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-CqLJn447.js","assets/bilan-B-bfPYR0.css","assets/bilan-C_gsF_XW.js","assets/BilanMensuel-DPtUVGjO.js","assets/Branches-CzUmj33g.js","assets/bridges-B8wmyTqc.js","assets/browser-BzBbrBKd.js","assets/cagnotte-VLHLPjKs.js","assets/Caisse-BmaS815d.css","assets/Caisse-Bxcrbuce.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-DlaGXuuQ.js","assets/caisse-du-soir-afdVchW6.js","assets/caisse-fluide-pur-BDssAuQg.js","assets/Caisses-5eUV2XJ9.js","assets/Calendrier--P2FKMX8.js","assets/Calendrier-BiJY9Wdf.css","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-BrIunevy.js","assets/Carnet-D3mCfB6d.js","assets/carte-EGwMtkXm.js","assets/carte-j3mrFVrn.css","assets/CarteModal-BpdH_SqM.js","assets/CartesCadeaux-EUwXflZp.js","assets/Catalogue-BHbtc5pE.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-D4D3A3rX.js","assets/ce-que-savait-la-fenetre-pur-Sq8umVxM.js","assets/CentreDeCommande-Du8kyJhp.css","assets/CentreDeCommande-D_1-QyDq.js","assets/Cercle-JrLN1EKQ.js","assets/certificat-BBPNZyJo.js","assets/certificat-C8Z_aV6i.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-BMODXfTH.js","assets/ChiffreDesPrestations-6KdQRC1I.js","assets/Classement-B3Pi0rgC.js","assets/classement-CleawSQ1.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-BJWYfyz9.js","assets/cloture-du-jour-D6PefQv3.js","assets/ClotureDuTiroir-BL8oGQPB.js","assets/Coffre-C3OQ05yA.js","assets/collecte-mtn-DKd8HWhD.js","assets/components-GMJaR2GH.js","assets/compte-CNHTf-wl.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-BeRx42lB.js","assets/Comptes-rYfAJPJ-.js","assets/compteur-des-remises-pur-BgBmH_QD.js","assets/Comptoir-CeiB7D7k.js","assets/consultation-92hZOlI_.js","assets/consultation-DyMtnRqI.css","assets/Consultations-rQPclpBa.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/ConsultationsVisios-DUW6VJj8.js","assets/consultNotes-BedkVCSl.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-S2xw5lre.js","assets/Conversations-CeIhEXY8.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-Bo-_bVsm.js","assets/currency-Cd0clE4P.js","assets/Customers-BqXiU8Bj.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-DLeuAdmf.js","assets/dates-Czq7K_30.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-qD7LYDJ2.js","assets/Demandes-5dYRoEiW.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-CBxeyJ3T.js","assets/Depenses-lO-WHGh1.js","assets/depenses-saisie-DIMBTC6J.js","assets/devis-7UTOxtO1.css","assets/devis-D6qpntqy.js","assets/devis-remis-Bv6HHLQC.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-C-fl11i0.js","assets/diagnostic-locks-D0sAsAch.js","assets/diagnostics-au-trone-Wj3VgJ4w.js","assets/Dictee-BqS4GHcP.js","assets/Dictee-C-pUYYFA.css","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-DbA0-mTu.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-BfDpIIiP.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-BAEVSBaK.js","assets/Encaissements-BK00JI5U.js","assets/EnDirect-D1F5PfKf.js","assets/enfants-CzR53lee.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-DY1j09HB.js","assets/engagements-du-mois-CeQOxPnF.js","assets/Engagements-JN1qB2W3.js","assets/EntreDeuxSeances-BAyvIc58.js","assets/envoi-de-la-piece-CNiZI1Xk.js","assets/Equilibre-Be1Pxk60.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-B_JKoalA.js","assets/es-CfO1Czqq.js","assets/EtoileDeLAvent-DPN-BI7a.js","assets/etoiles-pur-D8W59OJs.js","assets/Evaluation-BI_neTrM.js","assets/facture-DGxwBaOR.js","assets/Factures-BAmUFZ6j.js","assets/FenetreDeLAgent-BJRmbUwF.js","assets/FenetreDesCivilites-rUWSPIeF.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-CK_qeCWK.js","assets/Fil-C6JtEGnT.js","assets/finances-C8x7Mn4-.css","assets/fon-CroL8Pk5.js","assets/fon-pur-CgVkbJ8O.js","assets/Fournisseurs-B0fx75ox.js","assets/fournisseurs-DXPRhHoU.js","assets/foyer-D5e7WkEl.js","assets/gamme-payee-wSEUb6G8.js","assets/Gerard-chgMIgEp.js","assets/gerard-donnees-CS8j4ZQM.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-DyPGURfV.js","assets/gestes-du-dossier-DckfHbsN.js","assets/GestesDuRendezVous-B39NdItR.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-CzkOBniA.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-DI_VWgaF.js","assets/ia-centre-Cq_WdcVC.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-CJx_jY8S.js","assets/index.es-BWcEKbyz.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-CLdGsvxT.js","assets/jspdf.es.min-exct8pKH.js","assets/JustePrix-DyEtmzoS.js","assets/kkiapay-CPxTXw3E.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-CRsULJB-.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-D3au1t8_.js","assets/Laboratoire-CH6vTAZR.js","assets/LaConsultation-BLg8AauE.js","assets/LaConsultation-BT8xleRw.css","assets/LaJournee-D2e2CsJG.js","assets/LaJournee-J2vOXOlf.css","assets/LaMargeReelle-B0XVIotm.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-CXOygmeG.js","assets/le-paiement-pur-CKxu5aV9.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-BNn_wI0y.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-ccc8bWAp.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-CV8zm3xh.js","assets/les-paiements-DItQVX8U.js","assets/LesPaiements-C2q4JWgg.js","assets/LesPaiements-C9cEZlne.css","assets/LesRegles-DH61XgAi.js","assets/LettresAuDossier-bFrruVWD.js","assets/Marketing-Dwd3dyq6.js","assets/MarketingBranche-BgOFByaa.js","assets/Marque-CNJeB6M-.js","assets/MesPourboires-C0Xqis2e.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-DqYlYx4h.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-hBFBU62k.js","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-DCYX5hXr.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-DFnd65z4.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-Dqjnm6_h.js","assets/objectifs-du-mois-B4MtwYZg.js","assets/Occupation-Bk4texvn.js","assets/Occupation-DN4LWQ5V.css","assets/opale-COb8dPuQ.js","assets/opale-plafond-pur-Dxuek0OV.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-B-FP_A_B.js","assets/PaieParMtn-BlhotlZ8.js","assets/paliers-B8z3E_ho.js","assets/pannes-des-moyens-DbAs6chN.js","assets/Parametres-CQPthez1.js","assets/parcours--6vKsR3q.js","assets/Parrainages-Cdb9LOij.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-dLHUAIXr.js","assets/pdf-CK4XBuI0.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-reuYO_16.js","assets/Personnel-amC6Y4VK.js","assets/photo-TAqRV8_u.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-BjSYK1Sv.js","assets/Pourboires-CGbSFEPI.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-DYgcGeEe.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-9sNclshi.js","assets/Prets-CBPza2UJ.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DhW42JQX.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/previsions-pur-Qqo3BZy3.js","assets/Previsions-z-w9ZDHZ.js","assets/primes-de-seuil-pur-CwByT3wF.js","assets/processus-pur-BQfB0v1T.js","assets/programme-du-devis-pur-4xIEGGTc.js","assets/Projets-BC5JJR7i.js","assets/projets-C0AgcEfj.js","assets/Projets-COO7WDEE.css","assets/projets-pur-2fUYbQuM.js","assets/protocoles-D9nJy9ZA.js","assets/purify.es-BwoZCkIS.js","assets/qr-Ng6ZRuFS.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-DWU9mWNT.js","assets/quiz-5qMPWZVi.js","assets/Rapport-DfLEvDSe.js","assets/RattacherUneCarte-Dg6z-KP5.js","assets/recherche-des-clientes-pur-C2NYXFgc.js","assets/Recommandations-DjSKy779.js","assets/regler-CUVA4uai.js","assets/regler-D6lVMcdf.css","assets/regler-la-seance-Do8cq-VB.js","assets/regler-la-seance-serveur-ChScWbnA.js","assets/regler-par-fedapay-pur-CCmPSyYn.js","assets/releve-des-avis-CsuVOp9p.js","assets/rubis-effets-pur-B9sFhBnf.js","assets/SalonFoyer-DZB7kx7-.js","assets/sante-des-moyens-BClnfKC7.js","assets/sceau-DnTgCcvp.js","assets/secretariat-admin-BWgC5M5-.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-rxw8WcLc.js","assets/seuils-DeJq-K_U.css","assets/seuils-DvafGEVW.js","assets/Signatures-Swt33y4H.js","assets/SignerUnPdf-DCc4wHFq.js","assets/SonProchainRituel-BvcSAuh_.js","assets/SonProchainRituel-DG_BqWZr.css","assets/SonProgramme-BjVt4RRB.css","assets/SonProgramme-D_8jmE54.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-CK4RgtFu.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-BDWbIeQY.js","assets/systeme-BT1eBXHN.css","assets/Tableau-BJ-ERBWM.js","assets/tableau-de-bord-donnees-DcehSTfH.js","assets/temps-C5LB_4DE.js","assets/Textes-CeteeD8q.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-Bfr0HIlR.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-D58Pcwir.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-DMK4u-Nu.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/TpeDePoche-Bhhdiiko.js","assets/TraceDuMoyen-C9Ikcd5u.js","assets/Tresorerie-Dz-qSNX6.js","assets/Tresorerie-DZETscyM.css","assets/trone-BsxYW3Ra.css","assets/trone-C6T5K1nn.js","assets/ui-BX8c8Qup.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-DA-ogkvG.js","assets/useClotureDuJour-DQdKj40m.js","assets/vente-B273bM6r.css","assets/visios-D3EBY8Qv.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-DPKAQ40r.js","assets/_admin-CeMaZk1_.js","assets/_contrat-dEvijdvK.js","assets/_piece-CHxxPD5B.js","assets/_reuni-Co9I8-jM.js","assets/_shared-Bu61HChq.js","assets/_signature-GUTcOB1o.js","assets/_ui-B72UOMt6.js","assets/_ui-DArw8I-7.css"];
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
