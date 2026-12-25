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
const BUILD = "20261225152526";
const A_GARDER = ["./","assets/a-ranger-pur-Bk_dwRly.js","assets/abonnements-2NoxS5_x.js","assets/Abonnements-CdRHy5cC.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-oVHhoL9D.js","assets/Acces-BHUwxuU8.js","assets/accord-des-nouvelles-pur-DLEAQuwL.js","assets/adresse-de-la-caisse-pur-BLx4ZDi3.js","assets/AFaire-BPBWtA1Z.js","assets/afaire-C6395ADz.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-BW_39BPe.js","assets/agents-donnees-Ck5-Ngc0.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-B72_B4zv.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-D_yf7wt3.js","assets/Analytics-DHkbZ6Kt.js","assets/App-BupS2yvx.js","assets/Appels-DUz3FAjY.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-Bx18-g6v.js","assets/Assistants-CKuDhoa_.css","assets/AtelierDesContenus-By2cP1bS.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-x_BV5BMX.js","assets/Aujourdhui-BxpSKGaE.js","assets/Aujourdhui-CA814B87.css","assets/Aujourdhui-DLa90why.js","assets/auth-CJ8Up8rQ.js","assets/avant-le-fauteuil-lecture-cingbTcR.js","assets/AvantLeFauteuil-Ci2Hpduc.js","assets/avis-fiches-C1h59tjW.js","assets/avis-google-pont-0Eird2Cf.js","assets/AvisGoogle-Bh2z6Zot.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-DPCVJEz4.js","assets/BadgeSuggere-Daw2XVA7.js","assets/besoins-BkpVYdz3.js","assets/BesoinsEtRegles-BArFYAJW.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/bilan--AzSMCzP.js","assets/bilan-B-bfPYR0.css","assets/BilanMensuel-BAYST7uZ.js","assets/Branches-b3U3ggid.js","assets/bridges-cy5DuKLy.js","assets/browser-BzBbrBKd.js","assets/BureauDOpale-7RP0jxr2.js","assets/BureauDOpale-F5NjeJZf.css","assets/cagnotte-B9P9pLKQ.js","assets/Caisse-BmaS815d.css","assets/Caisse-DLfn48s6.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-DTrgVIA9.js","assets/caisse-du-soir-CJibwTUf.js","assets/caisse-fluide-pur-B1xCAEDO.js","assets/Caisses-CPv4xDT-.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-BWg9fCul.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-DIaQiLTv.js","assets/Carnet-CvWGSIKc.js","assets/carte-j3mrFVrn.css","assets/carte-JcmN3120.js","assets/CarteModal-BXDT7F2K.js","assets/CartesCadeaux-BUbGSTpi.js","assets/Catalogue-CzpvSDUb.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-aw7Qwz7A.js","assets/ce-que-savait-la-fenetre-pur-Sq8umVxM.js","assets/CentreDeCommande-CKaTy0_r.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-BuPEy_x3.js","assets/certificat-C8Z_aV6i.css","assets/certificat-DPQXAzFy.js","assets/certificats-coffre-D2ZkUffx.js","assets/chiffre-du-jour-pur-DE-RCCtA.js","assets/ChiffreDesPrestations-C2bFmFYf.js","assets/Classement-BL-yxGcs.js","assets/classement-pur-DgNYRo7t.js","assets/classement-qC44F_Uh.js","assets/classement-T9x-HPwd.css","assets/client-435IaRQZ.js","assets/ClotureDuTiroir-BbNfKzFY.js","assets/Coffre-D0ydmKE9.js","assets/collecte-mtn-iVS-kmdp.js","assets/components-D5ZJWLvw.js","assets/compte-CCL02M1p.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-B21UuK0E.js","assets/Comptes-BdpiSyEp.js","assets/compteur-des-remises-pur-DkGQuULS.js","assets/Comptoir-CtVp8IKl.js","assets/consultation-CAhDSU-j.js","assets/consultation-DyMtnRqI.css","assets/Consultations-DGmIJlsE.js","assets/consultations-rubis-DjtEjSPA.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/ConsultationsVisios-Drlh86r9.js","assets/consultNotes-CqswE0bb.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-BevZu6vY.js","assets/Conversations-CHyAC3gk.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-xPaAHJju.js","assets/currency-Cd0clE4P.js","assets/Customers-_CCTsBtI.js","assets/Dashboard-B5kMT24f.js","assets/Dashboard-BTJPE8sY.css","assets/dates-C1SByIe2.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-CPlCxdXV.js","assets/Demandes-y6G2baMx.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-CPCnBGtB.js","assets/Depenses-BTpyK0Lq.js","assets/depenses-saisie-Cidk0-8K.js","assets/devis-7UTOxtO1.css","assets/devis-CsOjwvbE.js","assets/devis-remis-DjT1SMKp.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-DNOKqWaf.js","assets/diagnostic-locks-DFUZyaii.js","assets/diagnostics-au-trone-HTZnmx4H.js","assets/Dictee-C-pUYYFA.css","assets/dictee-pur-j0FjZVcE.js","assets/Dictee-xD4v9WPV.js","assets/Discussions-C7oXjSbV.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-BL5FwsAp.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-CuBobMAi.js","assets/Encaissements-DHiHHQqj.js","assets/EnDirect-C8N6jBvX.js","assets/enfants-B6CUeItR.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-K5-G_uIH.js","assets/engagements-du-mois-CUyCquZy.js","assets/Engagements-gj3xZGtd.js","assets/EntreDeuxSeances-BY90DPGU.js","assets/envoi-de-la-piece-1myWY61h.js","assets/Equilibre-B0K-p5SJ.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-Bn2ENPBB.js","assets/es-BiOcRTr5.js","assets/EtoileDeLAvent-DAZPzVOK.js","assets/etoiles-pur-mV5wezHG.js","assets/Evaluation-Bz41FaU2.js","assets/facture-DMWSu7x5.js","assets/Factures-CtwNBwqv.js","assets/FenetreDeLAgent-Dieyrxpu.js","assets/FenetreDesCivilites-BTJlLfDA.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-_lsWrQ-H.js","assets/Fil-BYLZT6wF.js","assets/finances-C8x7Mn4-.css","assets/fon-CaMSDX51.js","assets/fon-pur-CgVkbJ8O.js","assets/Fournisseurs-BrMuU4gz.js","assets/fournisseurs-DF6Wg7wS.js","assets/foyer-CAbVLZcA.js","assets/gamme-payee-BJ-V2-MB.js","assets/Gerard-AGdTewzy.js","assets/gerard-donnees-DnpN5q-x.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-Cl0jhD9D.js","assets/gestes-du-dossier-D96nw5Q0.js","assets/GestesDuRendezVous-wE5C3cpq.js","assets/groupes-de-facture-pur-A5rCqKu5.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-C3uswZnY.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-9gsU-hK_.js","assets/ia-centre-GubJ3Jpb.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-DCiRFlQ2.js","assets/index.es-CXSnAIDR.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-BB5pWmER.js","assets/jspdf.es.min-BKFsSUyP.js","assets/JustePrix-DtLtmtvF.js","assets/kkiapay-widget-CgvmrgJz.js","assets/kkiapay-_mPKKN8B.js","assets/l-equipe-voit-son-mois-pur-5r1mrHvZ.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-BZdrY8lP.js","assets/Laboratoire-C37n0ay8.js","assets/LaConsultation-BJ4VhPQp.js","assets/LaConsultation-BT8xleRw.css","assets/LaFenetreDesPrix-BuF4obNk.css","assets/LaFenetreDesPrix-BYiWNRLB.js","assets/LaJournee-CDjHYY1d.js","assets/LaJournee-rDrhyzWJ.css","assets/LaMargeReelle-BG84M0TE.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-Dny4L8XU.js","assets/le-paiement-pur-CjTrmWBD.js","assets/le-sceau-pur-QK-JF44I.js","assets/le-stock-pur-B_QGnXZ4.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-DFz8Id3r.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-BPsw-i0y.js","assets/LePoint-B_HurXA0.css","assets/les-paiements-DdUdcLSx.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-xtT3zu8A.js","assets/LesRegles-DN2BiZoZ.js","assets/LettresAuDossier-IKkl18q7.js","assets/Marketing-fV33jJYA.js","assets/MarketingBranche-Hdc2AmWI.js","assets/Marque-D0Xl-Qgb.js","assets/memoire-des-prix-_8jK7Frj.js","assets/MesPourboires-az0fEYLT.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-09bibG8v.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-CJA0B-k4.js","assets/MonMois-BLe9pkni.css","assets/MonMois-DK4inMn6.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-DfcpuE2G.js","assets/objectifs-CO2UfJEY.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-vGGR4u88.js","assets/Occupation-D77M8EtS.js","assets/Occupation-DN4LWQ5V.css","assets/opale-BRlcbs5d.js","assets/opale-plafond-pur-pubpxtDq.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-S9GulvIl.js","assets/PaieParMtn-CzaNoUH4.js","assets/paliers-T_wI_G8-.js","assets/pannes-des-moyens-ChpUidWa.js","assets/Parametres-BB3T88Pj.js","assets/parcours-BUy7EEwC.js","assets/Parrainages-BHLGx-Y0.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-C79b0tnd.js","assets/pdf-CCoOm0Gu.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-6S4_DOkr.js","assets/Personnel-BMWeUeGy.js","assets/photo-DD11YU27.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-gJNbaTb_.js","assets/Pourboires-B-3X2kjO.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-IUAulDsJ.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-DjaUz2WV.js","assets/Prets-C0G8RKmq.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/PrevisionDuMois-iOyBpFdf.js","assets/Previsions-9BU2Vg1T.css","assets/Previsions-BeL2EXOB.js","assets/previsions-pur-C4OoeX-x.js","assets/primes-de-seuil-pur-DMq20w2D.js","assets/processus-pur-BQfB0v1T.js","assets/programme-du-devis-pur-CXR8LKfA.js","assets/Projets-COO7WDEE.css","assets/Projets-D96WbLUp.js","assets/projets-IBGeKavr.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-D3mNwqR8.js","assets/purify.es-BwoZCkIS.js","assets/qr-DFgq61DE.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-B8nkyCKH.js","assets/quiz-5qMPWZVi.js","assets/Rapport-HfLC7WAH.js","assets/RattacherUneCarte-C6Nl-IeO.js","assets/Recommandations-IWlQTL2-.js","assets/reference-d-un-credit-DoGFRPwp.js","assets/reference-d-un-credit-pur-yOIPkQOH.js","assets/regler-D6lVMcdf.css","assets/regler-DgToradu.js","assets/regler-la-seance-D-Mhbsh7.js","assets/regler-la-seance-serveur-CpaSo-ue.js","assets/regler-par-fedapay-pur-CCmPSyYn.js","assets/releve-des-avis-CQ8SL8lv.js","assets/Repas-CPGd3yKu.js","assets/rubis-catalogue-pur-Dm_rKj0f.js","assets/rubis-effets-pur-BLTd7oTL.js","assets/rubis-fiches-pur-DQlc4qDu.js","assets/SalonFoyer-Ce4aIYc8.js","assets/sante-des-moyens-CYuL6Dbz.js","assets/sceau-8qQkG0MF.js","assets/Secretariat-2G50PQcv.js","assets/secretariat-admin-CewkT-Bz.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-BXLTNVw8.js","assets/seuils-DeJq-K_U.css","assets/Signatures-CGmNFmwi.js","assets/SignerUnPdf-Zv60BYjT.js","assets/SonProchainRituel-DG_BqWZr.css","assets/SonProchainRituel-DJsIAh_C.js","assets/SonProgramme-BjVt4RRB.css","assets/SonProgramme-DWsrlk_I.js","assets/supabase-Bwq_Z6ZK.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-BgaG_0-C.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-DqK4mCrS.js","assets/systeme-BT1eBXHN.css","assets/tableau-de-bord-donnees-1yCJX3hs.js","assets/Tableau-Vw9rcsGN.js","assets/temps-FdkLyHjO.js","assets/Textes-DElT7iMw.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-8kXbZgwz.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-7Qbj6R_3.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-COP-LArr.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-kkiapay-ByIlUjwM.js","assets/tpe-kkiapay-pur-Cgi-qlre.js","assets/TpeDePoche-Dh9Y_5Iu.js","assets/TraceDuMoyen-B1bpJfRF.js","assets/Tresorerie-AD0t5mI5.js","assets/Tresorerie-DZETscyM.css","assets/trone-DimBx-aR.js","assets/trone-NrD5LcxW.css","assets/ui-XaA8_kII.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-DTj3McS1.js","assets/useClotureDuJour-wGFyCrQz.js","assets/vente-ByJp6BG0.css","assets/visios-Bi-ZblQk.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-Us35MEb5.js","assets/_admin-6N1mIdJA.js","assets/_contrat-BPkcOxM1.js","assets/_piece-CBkFFtq4.js","assets/_reuni-xR7Y3_Ov.js","assets/_shared-Bj9hSLdl.js","assets/_signature-2spvW00i.js","assets/_ui-DArw8I-7.css","assets/_ui-DMnHGm3c.js"];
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
