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
const BUILD = "20261216223112";
const A_GARDER = ["./","assets/Abonnements-BFqMXrMK.js","assets/abonnements-CG6IVskQ.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-BQWIXhZH.js","assets/Acces-ChDGYK8g.js","assets/accord-des-nouvelles-pur-kjhRZQsH.js","assets/adresse-de-la-caisse-pur-DIRN3yL4.js","assets/afaire-CndjT7xT.js","assets/AFaire-I0FblcnM.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-1Q-VdJjJ.js","assets/agents-donnees-GJCr3urJ.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-DOYaL4gr.js","assets/AlbumDeLaTete-BJPxjqaN.js","assets/Analytics-emGdQpeU.js","assets/App-D26HpTno.js","assets/Appels-Bwtdc239.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CKuDhoa_.css","assets/Assistants-DMgGxvGJ.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-Q2xqM0ju.js","assets/Audience-DaDvdVbp.js","assets/Aujourdhui-D30_IWHx.js","assets/Aujourdhui-hDgMRlk9.css","assets/Aujourdhui-kHvjslHI.js","assets/auth-BFiwP4nG.js","assets/avant-le-fauteuil-lecture-B2I2B-lN.js","assets/AvantLeFauteuil-DRe_IHlG.js","assets/avis-fiches-DdsK2Wwu.js","assets/avis-google-pont-CrvCZ081.js","assets/AvisGoogle-DaPXfwX9.css","assets/AvisGoogle-DZ7_bqXC.js","assets/BadgeEssai-BlQ5udRh.js","assets/BadgeSuggere-BNmFOWf5.js","assets/besoins-D5tN7daO.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-iblp-vyT.js","assets/bilan-B-bfPYR0.css","assets/bilan-hDIcnv1V.js","assets/BilanMensuel-D4fkjfrX.js","assets/Branches-C4es_QB_.js","assets/bridges-B4HREP8A.js","assets/browser-BzBbrBKd.js","assets/cagnotte-Bu_TVMQU.js","assets/Caisse-BmaS815d.css","assets/Caisse-CwGfQ4fq.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-DGl0NMKb.js","assets/caisse-du-soir-BE62I7dT.js","assets/caisse-fluide-pur-B_8fzWuT.js","assets/Caisses-nXx7tGfv.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-BSnwnUym.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-_Du6uMGg.js","assets/Carnet-Bcu-9TNq.js","assets/carte-Cj7ejNGi.js","assets/carte-_W_-xBPj.css","assets/CarteModal-CYXWIP93.js","assets/CartesCadeaux-BxU84rYS.js","assets/Catalogue-Dr7uOhNR.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-BHzIQKjR.js","assets/ce-que-savait-la-fenetre-pur-vuf3oRKT.js","assets/CentreDeCommande-B76NqKCM.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-BlHC9m-p.js","assets/certificat-CbaKR1kN.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-CSOXiVnA.js","assets/ChiffreDesPrestations-CvPr4flr.js","assets/Classement-B2JlKqTn.js","assets/classement-BJxijuix.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-7mqYBK57.js","assets/cloture-du-jour-Cecb728O.js","assets/ClotureDuTiroir-BKdKdoOh.js","assets/Coffre-CINCKSZd.js","assets/collecte-mtn-BK_A80n6.js","assets/components-jSn4Ufpl.js","assets/compte-courant-ByzulCEN.js","assets/compte-CzxRhJhc.js","assets/CompteCourant-tGMiWLKk.js","assets/Comptes-C0NWQ6xy.js","assets/compteur-des-remises-pur-7T_ASxy-.js","assets/Comptoir-BXLYNuDF.js","assets/consultation-CRW6QcWf.css","assets/consultation-PPdmipv2.js","assets/Consultations-BCF4WZ9y.js","assets/ConsultationsVisios-C7pAN6Z0.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-7Xv3Rbh9.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-C82pE1H9.js","assets/Conversations-B35eeNTg.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-D0oGPRhr.js","assets/currency-Cd0clE4P.js","assets/Customers-BnuQH70D.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-DqpYxWHN.js","assets/dates-Zv6MQlpV.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-DYFrYe2u.js","assets/Demandes-DP-j61wE.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-CdI69TZE.js","assets/Depenses-CW1q9op-.js","assets/depenses-saisie-ye8jlfCx.js","assets/devis-CqYBryJl.js","assets/devis-D-h_DLBj.css","assets/devis-remis-D22iwVF2.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-coqHeMBx.js","assets/diagnostics-au-trone-C0TRQ7Ri.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-COhi-tCS.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-DH0XecEy.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-C3oeMjbT.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-DhwP_pVM.js","assets/Encaissements-DeQDIyOL.js","assets/EnDirect-Cz13YseA.js","assets/enfants-Te7-r0M5.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-BOD39G3C.js","assets/Engagements-CuOfyU_W.js","assets/engagements-du-mois-DixbBTof.js","assets/EntreDeuxSeances-C1JIQjEi.js","assets/envoi-de-la-piece-Vp0MIg-p.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-D_a8G3QX.js","assets/Equilibre-SRM3Ycta.js","assets/es-oRJT2FGJ.js","assets/EtoileDeLAvent-DAKlKrfO.js","assets/etoiles-pur-D8W59OJs.js","assets/Evaluation-DONK6Pvd.js","assets/facture-TkOX2RiH.js","assets/Factures-BT2eC00u.js","assets/FenetreDeLAgent-B-teZNVp.js","assets/FenetreDesCivilites-Bdru5MnK.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-xQEkuAEi.js","assets/Fil-B-UnkUqt.js","assets/finances-C8x7Mn4-.css","assets/fon-DKwqRTJR.js","assets/fon-pur-CgVkbJ8O.js","assets/Fournisseurs-DLi_u3tl.js","assets/fournisseurs-h4r2NuSU.js","assets/foyer-CrlR8HcL.js","assets/gamme-payee-DG9Yp9ZR.js","assets/Gerard-BeFwwT3v.js","assets/gerard-donnees-BM9pU_6W.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-DvKm0UBI.js","assets/gestes-du-dossier-CdfNpUFc.js","assets/GestesDuRendezVous-Bk0G_YgK.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-CZJIuteB.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-CIbsjSRf.js","assets/ia-centre-CGt2SriL.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-igRifJko.js","assets/index.es-B_YA1FOJ.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-ATDIzUuH.js","assets/jspdf.es.min-BLA4lgWf.js","assets/JustePrix-BwNM95e4.js","assets/kkiapay-BhNG0hYA.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-DeQQuJl1.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-DtJLyWQX.js","assets/Laboratoire-CVnXjr78.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-DAb-gMQA.js","assets/LaMargeReelle-CN4c2eh8.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-BbElDjbE.js","assets/le-paiement-pur-eBy9x8bk.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-Bzpc4pE5.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-B8AVKg-m.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-DftMuVqR.js","assets/les-paiements-CkQEdNy2.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-Dag3Z90-.js","assets/LettresAuDossier-BUD5_2AR.js","assets/LienMndPay-GyuiOWzR.js","assets/Marketing-Bf6NUdMq.js","assets/MarketingBranche-Brl6qPYC.js","assets/Marque-DdrHhvEc.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-nCDdicg2.js","assets/message-du-foyer-pur-2Ianmec7.js","assets/MesTaches-5_XQvsXF.js","assets/MesTaches-Cc4XUDf6.css","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-Ch9zCAJl.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-C5eAtu5a.js","assets/objectifs-CRMhGQ27.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-atL6SJ2H.js","assets/Occupation-DN4LWQ5V.css","assets/Occupation-R7LXokbs.js","assets/opale-DTeLOHIF.js","assets/opale-plafond-pur-BGheTiVS.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-Dr9K7Qlt.js","assets/PaieParMtn-ZTq0Sdy2.js","assets/paliers-ZIGgleEJ.js","assets/pannes-des-moyens-B1N3TBk6.js","assets/Parametres-CaRfzX6c.js","assets/parcours-DoFlLH3B.js","assets/Parrainages-gAHAPB_6.css","assets/Parrainages-Td06VoGu.js","assets/PassageAvantLeFauteuil-BGExI7pf.js","assets/pdf-CUAGN6pF.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-JOQ0589Z.js","assets/Personnel-CNVkciO9.js","assets/photo-BrRZzvsS.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-D3HBygWG.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Pourboires-T6PmSbh4.js","assets/Predictions-CtQOZ6Vk.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-Bxm7FjXU.js","assets/Prets-CrENSCg9.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/PrevisionDuMois-khFoCVJe.js","assets/Previsions-9BU2Vg1T.css","assets/Previsions-CgcCYgNc.js","assets/previsions-pur-BglosOnn.js","assets/primes-de-seuil-pur-DCgLqEZc.js","assets/processus-pur-BQfB0v1T.js","assets/Projets-BxDfPxB0.js","assets/Projets-COO7WDEE.css","assets/projets-CXzIz3YG.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-GQhK91e-.js","assets/purify.es-BwoZCkIS.js","assets/qr-Dgo9j6Ne.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-nTmL_cLf.js","assets/quiz-5qMPWZVi.js","assets/Rapport-DVhAA9aE.js","assets/RattacherUneCarte-W_0E59Ye.js","assets/Recommandations-D80I5D4E.js","assets/regler-D6lVMcdf.css","assets/regler-la-seance-CG1tWwir.js","assets/regler-la-seance-serveur-B3KE-AWG.js","assets/regler-par-fedapay-pur-CEo-ssKG.js","assets/regler-v8FgRRAY.js","assets/releve-des-avis-CRdLtU0K.js","assets/SalonFoyer-CKp2L_0x.js","assets/sante-des-moyens-CHEnzYJS.js","assets/sceau-Cxu3Gm0h.js","assets/secretariat-admin-D3dNfRv4.js","assets/Secretariat-CW-t2yTe.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-CMCXiE7S.js","assets/seuils-DeJq-K_U.css","assets/Signatures--QhkSUSs.js","assets/SignerUnPdf-DKpKMIIx.js","assets/SonProchainRituel-CvaJ8ZHB.js","assets/SonProchainRituel-DG_BqWZr.css","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-D5EwyyMD.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-mnCIjuSj.js","assets/systeme-BT1eBXHN.css","assets/tableau-de-bord-donnees-BOmSozZh.js","assets/Tableau-iJdkckaJ.js","assets/temps-SALeGt0k.js","assets/Textes-BE5GbQ_n.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-3qk1pMo-.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-9dN4Gl0u.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-3Jh4PsGl.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/TpeDePoche-EBtD08G-.js","assets/TraceDuMoyen-DzDfiuci.js","assets/Tresorerie-CK7P5G7e.js","assets/Tresorerie-DZETscyM.css","assets/trone-C1NOndXr.js","assets/trone-CVe5vcbK.css","assets/ui-ehFQ3sa7.js","assets/une-piece-un-message-B2Azs30X.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-DHphnp3a.js","assets/useClotureDuJour-hza4edy1.js","assets/vente-JgRCjpEv.css","assets/visios-B0CUd5sU.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-D1uy3l8t.js","assets/_admin-CoLg5PiP.js","assets/_contrat-BvWIBoDT.js","assets/_piece-9erk1yls.js","assets/_reuni-CuMcQApu.js","assets/_shared-r2TpL7dO.js","assets/_signature-B1jnvFs_.js","assets/_ui-DArw8I-7.css","assets/_ui-yJ_Lfblw.js"];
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
