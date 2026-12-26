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
const BUILD = "20261226072455";
const A_GARDER = ["./","assets/a-ranger-pur-Bk_dwRly.js","assets/abonnements-DnTZoxVp.js","assets/Abonnements-DTY7p2DH.css","assets/Abonnements-DZABk7sR.js","assets/Academie-CIhB5b59.js","assets/Acces-CBrnTdjK.js","assets/accord-des-nouvelles-pur-DLEAQuwL.js","assets/adresse-de-la-caisse-pur-BLx4ZDi3.js","assets/AFaire-BHS8yNda.js","assets/afaire-tbY_eB6V.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-Bw8iWUFZ.js","assets/agents-donnees-B3LRrkK7.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-jKn7iqX-.js","assets/AlbumDeLaTete-QvP6J0oi.js","assets/Analytics-Vb4sBkGT.js","assets/App-nB0fw-2E.js","assets/Appels-X-uZdrJu.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-Bx6q7V2t.js","assets/Assistants-CKuDhoa_.css","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-D6hEAD-S.js","assets/Audience-rh6k_Vto.js","assets/Aujourdhui-CA814B87.css","assets/Aujourdhui-CXJ7xDII.js","assets/Aujourdhui-DzoB5XOw.js","assets/auth-Cp0YHCh_.js","assets/avant-le-fauteuil-lecture-DCgpAxmC.js","assets/AvantLeFauteuil-IBQ6dp40.js","assets/avis-fiches-ChBfZZgq.js","assets/avis-google-pont-C7kXFP9L.js","assets/AvisGoogle-BROY7HeP.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-XJaq85H-.js","assets/BadgeSuggere-C2FuycGg.js","assets/besoins-BLniScBc.js","assets/BesoinsEtRegles-0RS4KCEC.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/bilan-B-bfPYR0.css","assets/bilan-D01e_hVc.js","assets/BilanMensuel-DHfiMD4V.js","assets/Branches-BacaDx11.js","assets/bridges-DHWVbUdB.js","assets/browser-BzBbrBKd.js","assets/BureauDOpale-BpFT7wno.js","assets/BureauDOpale-F5NjeJZf.css","assets/cagnotte-ZvI70Ib-.js","assets/Caisse-BmaS815d.css","assets/Caisse-DdSIp8xC.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-ESxMsuC5.js","assets/caisse-du-soir-CLLjht9b.js","assets/caisse-fluide-pur-msWWkQTB.js","assets/Caisses-D8_a1HYn.js","assets/Calendrier-Bf3XSEKO.js","assets/Calendrier-BiJY9Wdf.css","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-DJUy6J6v.js","assets/Carnet-DJsdhxTF.js","assets/carte-BKpFF38E.js","assets/carte-j3mrFVrn.css","assets/CarteModal-Ds5l3MP8.js","assets/CartesCadeaux-dEoI6-4F.js","assets/Catalogue-gPahvjYf.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-DoS1EDUA.js","assets/ce-que-savait-la-fenetre-pur-Sq8umVxM.js","assets/CentreDeCommande-CFm-1XLi.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-CknCMf0h.js","assets/certificat-C8Z_aV6i.css","assets/certificat-CL-JW9fD.js","assets/certificats-coffre-D2ZkUffx.js","assets/chiffre-du-jour-pur-BNXax3ou.js","assets/ChiffreDesPrestations-DA98-1Hl.js","assets/Classement-DbpsWDph.js","assets/classement-De2tQ71V.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-pf3hBohr.js","assets/ClotureDuTiroir-CwdbdtXe.js","assets/Coffre-1nLB72Go.js","assets/collecte-mtn-IAVgq4A8.js","assets/components-bFUbPrC2.js","assets/compte-BVFVDU7I.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-DPm48BIg.js","assets/Comptes-DycImef8.js","assets/compteur-des-remises-pur-CouhBLwy.js","assets/Comptoir-lkLQTeq9.js","assets/consultation-BQBHwTYc.js","assets/consultation-DyMtnRqI.css","assets/Consultations-DMXUZeaG.js","assets/consultations-rubis-B55TTTAW.js","assets/ConsultationsVisios-D1B7oe_g.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-BWlvG9JE.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-BWAv543w.js","assets/Conversations-CYOZmWlw.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-BbTU7CTd.js","assets/currency-Cd0clE4P.js","assets/Customers-h6USvBZv.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-CGgftspI.js","assets/dates-4w91SSg0.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-D1eMSwkr.js","assets/Demandes-DikjCPpP.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-CVzd2-JT.js","assets/Depenses-CVAMkI-5.js","assets/depenses-saisie-DLaMt4Kh.js","assets/devis-7UTOxtO1.css","assets/devis-DW1nG_Hi.js","assets/devis-remis-DldRxVo4.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-vXWoSTq1.js","assets/diagnostic-locks-DV8aASXh.js","assets/diagnostics-au-trone-V12C9S0p.js","assets/Dictee-Cdur-Msk.css","assets/Dictee-DeroHRB_.js","assets/dictee-pur-j0FjZVcE.js","assets/Discussions-B-lXQoDk.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-6i9Sqqgn.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-CPG43Pxd.js","assets/Encaissements-BReimVge.js","assets/EnDirect-QCmilg44.js","assets/enfants-iF3PhZ2O.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-837QU7Ze.js","assets/Engagements-DjXkjad-.js","assets/engagements-du-mois-tHBnVzB7.js","assets/EntreDeuxSeances-BJMFPOaJ.js","assets/envoi-de-la-piece-DfHd19EF.js","assets/Equilibre-Bt27jTqz.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-CM1Sqwol.js","assets/es-BpOuBzrQ.js","assets/EtoileDeLAvent-Aam8K6vn.js","assets/etoiles-pur-mV5wezHG.js","assets/Evaluation-LJ67zgT4.js","assets/facture-B4xzqq_P.js","assets/Factures-BHNJk7ld.js","assets/FenetreDeLAgent-OtUMlPmv.js","assets/FenetreDesCivilites-BkifdmVt.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-BR3M_C6B.js","assets/Fil-COaybGXi.js","assets/finances-C8x7Mn4-.css","assets/fon-CMZwtteb.js","assets/fon-pur-CgVkbJ8O.js","assets/Fournisseurs-arHql6X3.js","assets/fournisseurs-CNUHvMCn.js","assets/foyer-N01y_D1i.js","assets/gamme-payee-CUrMZdWI.js","assets/Gerard-BQtDOX99.js","assets/gerard-donnees-DaNmUCaX.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-9wZ-gITs.js","assets/gestes-du-dossier-SJLT68YB.js","assets/GestesDuRendezVous-C9TJMNIs.js","assets/groupes-de-facture-pur-A5rCqKu5.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-BBol9Te1.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-BGGmLB5o.js","assets/ia-centre-Du0QzMwa.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-CuhZagCf.js","assets/index.es-BeAKr0ep.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-CMd4jzOI.js","assets/jspdf.es.min-DKSEsNxP.js","assets/JustePrix-C2LMmJk-.js","assets/kkiapay-B50LuoGD.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-lvCab19z.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-XPaq5_fu.js","assets/Laboratoire-C9KV1Xsr.js","assets/LaConsultation-BT8xleRw.css","assets/LaConsultation-CTa6MMUu.js","assets/LaFenetreDesPrix-BAhv4_8i.js","assets/LaFenetreDesPrix-BuF4obNk.css","assets/LaJournee-DqaroTun.js","assets/LaJournee-rDrhyzWJ.css","assets/LaMargeReelle-CfxPd55B.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-DshFT894.js","assets/le-paiement-pur-CCBdXPYn.js","assets/le-sceau-pur-QK-JF44I.js","assets/le-stock-pur-CzCxLWi5.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-B0Nj2R2k.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-BaDwzXqZ.js","assets/LePoint-B_HurXA0.css","assets/les-paiements-DhN29rCO.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-DdkEUI69.js","assets/LesRegles-CovNn2pN.js","assets/LettresAuDossier-Bx7-Am4Y.js","assets/Marketing-0RRq-xTm.js","assets/MarketingBranche-BNly26dq.js","assets/Marque-DITlWJwS.js","assets/memoire-des-prix-U0rFTvrJ.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-Cgo0oKSm.js","assets/message-du-foyer-pur-xQhAbQ3S.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-CZc1DV0e.js","assets/MonMois-6_gqxECf.js","assets/MonMois-BLe9pkni.css","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-B00EzGeQ.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-B71qPbWw.js","assets/objectifs-MWMQtNvV.js","assets/Occupation-B1F8tZAv.js","assets/Occupation-DN4LWQ5V.css","assets/opale-DWE8U3Yn.js","assets/opale-plafond-pur-CR77od5A.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-CLXfivdV.js","assets/PaieParMtn-CeoEi-Go.js","assets/paliers-BsNTeeFZ.js","assets/pannes-des-moyens-1PcxKWZ1.js","assets/Parametres-CaNUiFtC.js","assets/parcours-DbAkrPKu.js","assets/Parrainages-DrklK5J_.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-DxYzXgbC.js","assets/pdf-BKYTwhGJ.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-BytJb9R1.js","assets/Personnel-Dj_4vQfQ.js","assets/photo-rjPuJjB9.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-YJ0TC_we.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Pourboires-GqvIgZjj.js","assets/Predictions-CYQh7x6X.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-152oyQ-Q.js","assets/Prets-hB_T6qoo.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-BWlAebzg.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-C1U7133Y.js","assets/previsions-pur-DhwthS9A.js","assets/primes-de-seuil-pur-DOoD8Z1x.js","assets/processus-pur-BQfB0v1T.js","assets/programme-du-devis-pur-DVo09q8P.js","assets/Projets-B5fYw_Hy.js","assets/projets-C92hKkek.js","assets/Projets-COO7WDEE.css","assets/projets-pur-2fUYbQuM.js","assets/protocoles-C4UqDOO1.js","assets/purify.es-BwoZCkIS.js","assets/qr-Hiuj8Q-B.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-BLXOEWQh.js","assets/quiz-5qMPWZVi.js","assets/Rapport-UwfezgFX.js","assets/RattacherUneCarte-CF5Tqwrz.js","assets/Recommandations-BViLto7-.js","assets/reference-d-un-credit-DjPP53TD.js","assets/reference-d-un-credit-pur-BMjqJWEm.js","assets/regler-B7UyyYMi.js","assets/regler-D6lVMcdf.css","assets/regler-la-seance-B6fo1486.js","assets/regler-la-seance-serveur-CpaSo-ue.js","assets/regler-par-fedapay-pur-CCmPSyYn.js","assets/releve-des-avis-DlM1rI3K.js","assets/Repas-CArjP076.js","assets/rubis-catalogue-pur-Dm_rKj0f.js","assets/rubis-effets-pur-CIUabU7I.js","assets/rubis-fiches-pur-Dkp19EBt.js","assets/SalonFoyer-qUSpN4-w.js","assets/sante-des-moyens-BhtZQp-y.js","assets/sceau-CRtG__ow.js","assets/secretariat-admin-CJ9_Zfjg.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-D9WDNTAz.js","assets/seuils-CwMZ2r0G.js","assets/seuils-DeJq-K_U.css","assets/Signatures-CayvfG_0.js","assets/SignerUnPdf-CGWtVhA6.js","assets/SonProchainRituel-C3_biAr5.js","assets/SonProchainRituel-rwPrJFN1.css","assets/SonProgramme-BjVt4RRB.css","assets/SonProgramme-BN_8cYQY.js","assets/supabase-Bwq_Z6ZK.js","assets/Synthese-8HYWlcf_.css","assets/synthese-graphes-pur-d_uku1W5.js","assets/Synthese-_PE8T-IL.js","assets/SyntheseGraphes-B-yfE_EC.js","assets/systeme-BT1eBXHN.css","assets/Tableau-BvOrlIwx.js","assets/tableau-de-bord-donnees-Cv51s6DP.js","assets/temps-Cd-_KoXg.js","assets/Textes-A26XpTvo.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-4KXdLTkm.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-DgW1-90W.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-Dq9U22Zm.js","assets/tpe-kkiapay-Cw_tZ5YT.js","assets/tpe-kkiapay-pur-Cgi-qlre.js","assets/TpeDePoche-BmOhFZeu.js","assets/TraceDuMoyen-tK1LiHhb.js","assets/Tresorerie-BNmrEC6T.js","assets/Tresorerie-DZETscyM.css","assets/trone-DbGROc4U.js","assets/trone-NrD5LcxW.css","assets/ui-DQuUD1_7.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-CSRUgi5w.js","assets/useClotureDuJour-Z8ubdhko.js","assets/vente-Ch4tUC71.css","assets/visios-DUIR_-rY.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-GLElbNDE.js","assets/_admin-AI9-3ktK.js","assets/_contrat-CcxA80bM.js","assets/_piece-BCIyrl-q.js","assets/_reuni-BE7XMyVr.js","assets/_shared-BRYoztIZ.js","assets/_signature-AxSX3pu3.js","assets/_ui-B9OnEs2-.css","assets/_ui-r0gYbSrA.js"];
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
