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
const BUILD = "20261207213449";
const A_GARDER = ["./","assets/abonnements-BiT8Rp0D.js","assets/Abonnements-D0JN-Grl.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-CJSKdvkf.js","assets/Acces-CF75XA6C.js","assets/accord-des-nouvelles-pur-A4j0BFep.js","assets/afaire-Be586ROL.js","assets/AFaire-BkcAktU7.js","assets/agenda-pur-BJ0g3izI.js","assets/agents-donnees-BjA817X-.js","assets/Agents-DtIIbzjV.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-l0HuheML.js","assets/AlbumDeLaTete-B0bLhR4s.js","assets/Analytics-rVvoQfon.js","assets/App-CjTfnRZq.js","assets/Appels-Dncao19c.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-C8S0BbY-.css","assets/Assistants-UJaqCu7F.js","assets/AtelierDesContenus-CeueLfoM.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-BntfXmbb.js","assets/Aujourdhui-B6LQ5OQa.js","assets/Aujourdhui-DjRwKu3V.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-DFmiRwDM.js","assets/avant-le-fauteuil-lecture-BQkFDVQs.js","assets/AvantLeFauteuil-C72F-A1F.js","assets/avis-fiches-C5IDhkDi.js","assets/avis-google-pont-wwJZuSmQ.js","assets/AvisGoogle-DaPXfwX9.css","assets/AvisGoogle-WLhegY21.js","assets/BadgeEssai-BBQEk14f.js","assets/BadgeSuggere-CK7k6ZaS.js","assets/besoins-DLlPgBhd.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-Dc5p6A6a.js","assets/bilan-B-bfPYR0.css","assets/bilan-BL0RToEH.js","assets/BilanMensuel-B2nMJDdV.js","assets/Branches-CzKyUynn.js","assets/bridges-ChxVv6ku.js","assets/browser-BzBbrBKd.js","assets/Caisse-2hy2erA5.js","assets/caisse-du-jour-pur-BRfe2vV7.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-soir-675OqdSp.js","assets/caisse-fluide-pur-C_kGPFsC.js","assets/Caisses-Drlf-uuv.js","assets/calendrier-79MvbSf2.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-DpLlWoaO.js","assets/campagnes-pur-CGOiLk84.js","assets/Carnet-MZWicSZD.js","assets/carte-Cl0PgrIa.js","assets/carte-_W_-xBPj.css","assets/CarteModal-CvhK5u40.js","assets/CartesCadeaux-DCg0rsHp.js","assets/Catalogue-CJG5OGbu.js","assets/catalogue-pur-iba9InCO.js","assets/CentreDeCommande-cANWwJTM.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-CexaB3rX.js","assets/certificat-BPlgug6r.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-DXgRDSXT.js","assets/ChiffreDesPrestations-FlvEIAZL.js","assets/Classement-4Csqx7Vi.js","assets/classement-D-odUq6U.js","assets/classement-pur-s0dz7K5-.js","assets/Classement-T9x-HPwd.css","assets/client-C7Bo6Lz-.js","assets/cloture-du-jour-Be1hhXYM.js","assets/ClotureDuTiroir-Dtq1wy7V.js","assets/Coffre-D0dILZf-.js","assets/components-Zmkh3E5s.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-BNbJv6qX.js","assets/Comptes-BLL_1ex1.js","assets/compteur-des-remises-pur-m_CkRzzL.js","assets/consultation-BL4VgP99.js","assets/consultation-CRW6QcWf.css","assets/Consultations-B-M2vuha.js","assets/ConsultationsVisios-CV23Ydmi.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-Bvp9l-H-.js","assets/contenu-Cdum_v-A.js","assets/contexte-de-la-reponse-CV6zC6Z7.js","assets/Conversations-D4WwB5Zo.css","assets/Conversations-DB1i9OwY.js","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-B2R6aX6P.js","assets/currency-Cd0clE4P.js","assets/Customers-DDL3H0WH.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-DoWw5ZQP.js","assets/dates-DLqwJFq-.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-C9clYVOJ.js","assets/Demandes-DvRERrxG.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-DvqQv0id.js","assets/Depenses-BQcEKYta.js","assets/depenses-saisie-B1xxVmEG.js","assets/devis-D-h_DLBj.css","assets/devis-k5x8kIl1.js","assets/devis-remis-Tk-juzWp.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-CO86iZoa.js","assets/diagnostics-au-trone-BZUAkG9U.js","assets/Dictee-Bq_Py6Ij.js","assets/Dictee-C-pUYYFA.css","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-dQIW-fLh.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-1a727WKj.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-DI5JSSei.js","assets/Encaissements-Ben-Uiqd.js","assets/EnDirect-BI6-VX5f.js","assets/enfants-Bdu0NdKd.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-CyVBA8-c.js","assets/engagements-du-mois-GO-o1jur.js","assets/Engagements-DV29l13Q.js","assets/EntreDeuxSeances-DWW3czcL.js","assets/es-CWViWGco.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-DVIMldgo.js","assets/facture-pq-19yQf.js","assets/Factures-CJwVRs1X.js","assets/FenetreDeLAgent-dSicAjbi.js","assets/FenetreDesCivilites-C37IHwd6.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-CfZiLaT9.js","assets/Fil-C1kkb8_f.js","assets/finances-C8x7Mn4-.css","assets/fon-B-pt7GLl.js","assets/fournisseurs-B7eb6vF8.js","assets/Fournisseurs-CqyJco1W.js","assets/foyer-BaISZpcw.js","assets/gerard-donnees-BDX0zb_a.js","assets/Gerard-jehyrU9_.css","assets/Gerard-TIJ2WS1Q.js","assets/gestes-conversation-CetneHd1.js","assets/gestes-du-dossier-lm-timt9.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-BZQkmves.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-DfK-nQRr.js","assets/ia-centre-ohULgRnO.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-CmZG5TS4.js","assets/index.es-DNpWG8BR.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-D56qoEtA.js","assets/jspdf.es.min-C47Hg0OU.js","assets/JustePrix-CBaNzXWt.js","assets/kkiapay-BrxfLvxY.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-CmkUVL_e.js","assets/Laboratoire-DC0Mi5z5.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-HeA4sDRA.js","assets/LaMargeReelle-DGUI8Vjk.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-CeymG-of.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/le-stock-pur-1CU95xm1.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-Dl_205Vx.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-ya8oqsgc.js","assets/les-paiements-CpalQLEp.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-Ck0Rq2fh.js","assets/LettresAuDossier-le8cNehc.js","assets/LienMndPay-CUrQi0uv.js","assets/Marketing-CSoW_5T5.js","assets/MarketingBranche-loAvUUYg.js","assets/Marque-Ca_IoaVB.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-DvXrnpTH.js","assets/message-du-foyer-pur-BLliq-CG.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-CFe0kn2L.js","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-CtZoj7ys.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-Bx0kc1qC.js","assets/objectifs-bk5T52Fi.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-DKd3HuYh.js","assets/Occupation-BkM-IgYG.js","assets/Occupation-DN4LWQ5V.css","assets/opale-CR8YjQde.js","assets/opale-plafond-pur-CMOraXoF.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-CteC0sLs.js","assets/PaieParMtn-BsogGJ6B.js","assets/paliers-CAgmpcrv.js","assets/Parametres-EJaGo7JZ.js","assets/parcours-BHFRzPpb.js","assets/Parrainages-DHKn0kdA.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-s7BIFh1E.js","assets/pdf-DfcfjYyK.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-PGL32kNs.js","assets/Personnel-CoWyhnRH.js","assets/photo-1LEeNe4F.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-DdiSYKO2.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Pourboires-DkXFaMTB.js","assets/Predictions-CcjEYh9Q.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-Bv3RLpMs.js","assets/Prets-Brw5Xhl1.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/PrevisionDuMois-s4994ESO.js","assets/Previsions-9BU2Vg1T.css","assets/previsions-pur-CH0AHa1g.js","assets/Previsions-XQxmpbb4.js","assets/primes-de-seuil-pur-CX3iWDQi.js","assets/processus-pur-BQfB0v1T.js","assets/projets-C6oAij7i.js","assets/Projets-COO7WDEE.css","assets/Projets-MqWbiXhm.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-pe2Z905s.js","assets/purify.es-BwoZCkIS.js","assets/qr-D1jlp9m2.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-Dg3mGCpV.js","assets/quiz-5qMPWZVi.js","assets/Rapport-WHd8xAD6.js","assets/Recommandations-DAsInC8j.js","assets/regler-AB9eHlsD.js","assets/regler-D6lVMcdf.css","assets/regler-par-fedapay-pur-DKEHwvJC.js","assets/releve-des-avis-DWFzzpnv.js","assets/SalonFoyer-Cjb35AM2.js","assets/sceau-w60-WoX_.js","assets/secretariat-admin-D7WsjyVT.js","assets/Secretariat-Bz7WWvjy.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-DeJq-K_U.css","assets/seuils-MJLatSrd.js","assets/Signatures-Br8UuwwU.js","assets/SignerUnPdf-C5MUq4c_.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-CFOGCod8.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-Dhfl3xVd.js","assets/systeme-BT1eBXHN.css","assets/Tableau-DbC0F1I0.js","assets/tableau-de-bord-donnees-BzWBShcR.js","assets/temps-x_XjLfKI.js","assets/Textes-D4muZjiV.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-fH6_N0-j.js","assets/tpe-B3lRNx3d.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-BQlgWjeK.js","assets/tpe-de-poche-pur-DhNW6dtF.js","assets/TpeDePoche-CAtSTBNd.js","assets/Tresorerie-DEsqEweJ.js","assets/Tresorerie-DZETscyM.css","assets/trone-DVZKTows.js","assets/trone-f6FSAwQL.css","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-1iMHiXv5.js","assets/useClotureDuJour-CZHfbQZf.js","assets/visios-DPVRrM3u.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-CxD6WUu6.js","assets/_admin-CoaZDKV0.js","assets/_contrat-B1l-vaxh.js","assets/_piece-7kx6NE9Q.js","assets/_reuni-xreB8H4T.js","assets/_shared-BOAL7ER5.js","assets/_signature-FWsu2Tq2.js","assets/_ui-BPgf1vWe.js","assets/_ui-BrUDlmuM.css"];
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
