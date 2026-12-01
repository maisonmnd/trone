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
const BUILD = "20261201162356";
const A_GARDER = ["./","assets/abonnements-ByqwaZ6A.js","assets/Abonnements-Cp-0DF2y.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-BhUgzh7-.js","assets/Acces-C0xOghks.js","assets/accord-des-nouvelles-pur-DLTo_ru2.js","assets/AFaire-B5pDV-3r.js","assets/afaire-DAv0nDFv.js","assets/Agents-5W_TkJSH.js","assets/agents-donnees-DJkTCuIP.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/Analytics-CyUcwOsD.js","assets/App-BOeco54x.js","assets/Appels-Bd0oVeRA.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-D9i2Xwmg.css","assets/Assistants-DIYny8Zu.js","assets/AtelierDesContenus-BCG3Cbcj.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-CRqt5kCZ.js","assets/Aujourdhui-BgFNb51H.css","assets/Aujourdhui-CRjpWgDh.js","assets/Aujourdhui-Do7PGl3P.js","assets/auth-BEkqg_uK.js","assets/avant-le-fauteuil-lecture-DAiq30-f.js","assets/AvantLeFauteuil-D4QuiV0h.js","assets/avis-fiches-BlUBjfJu.js","assets/avis-google-pont-ByyAwEOT.js","assets/AvisGoogle-D-_qJIYR.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-DqFPY8lH.js","assets/BadgeSuggere-D3EeCCAT.js","assets/besoins-D93zZ_Pt.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-VbVg26JC.js","assets/bilan-B-bfPYR0.css","assets/bilan-C5hm_iuH.js","assets/BilanMensuel-DS4v9xRF.js","assets/Branches-HqrOjOdX.js","assets/bridges-ByFxeM3i.js","assets/browser-c3U3mMxj.js","assets/caisse-du-jour-pur-Bc-7YNko.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-soir-SnxjGNMz.js","assets/caisse-fluide-pur-EV__3-vk.js","assets/Caisse-yPK5DSae.js","assets/Caisses-DvScQORJ.js","assets/Calendrier-B06VKwKP.js","assets/calendrier-BdB9P_Ft.js","assets/Calendrier-BiJY9Wdf.css","assets/campagnes-pur-mSO_bVbk.js","assets/Carnet-Be1xyWir.js","assets/carte-N5Zb5F5K.js","assets/carte-_W_-xBPj.css","assets/CarteModal--9XDSbjZ.js","assets/CartesCadeaux-BLRd6grJ.js","assets/Catalogue-n2F46jgH.js","assets/CentreDeCommande-C0jsBrkC.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-DBOQqZ6x.js","assets/certificat-CSRM06Jy.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-BqIDhmDb.js","assets/chiffre-du-jour-pur-B8zkFuOq.js","assets/ChiffreDesPrestations-D1eaJP8b.js","assets/classement-Au9mKhFb.js","assets/Classement-CouNg-q6.js","assets/classement-pur-s0dz7K5-.js","assets/Classement-T9x-HPwd.css","assets/client-CmUGIp6N.js","assets/cloture-du-jour-DjuLQlUc.js","assets/ClotureDuTiroir-DI1jVxOF.js","assets/Coffre-ss2Tn8fJ.js","assets/components-CgVg0-h3.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-BPyad2_b.js","assets/Comptes-DL-kJzQt.js","assets/consultation-CQcY0--E.js","assets/consultation-CRW6QcWf.css","assets/Consultations-C0AO-cQw.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/ConsultationsVisios-qQ__jz3J.js","assets/consultNotes-CCHfiJ8G.js","assets/contexte-de-la-reponse-DFYZDsg3.js","assets/Conversations-CBgvHJx2.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-GseiLTOE.js","assets/currency-Cd0clE4P.js","assets/Customers-1bKMo2by.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-DvUenewO.js","assets/dates-TbC4rgPY.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-_d9NFnJS.js","assets/Demandes-B6BNuf73.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-BNZyK_F9.js","assets/Depenses-I9eGZV9_.js","assets/depenses-saisie-CeuP2JFA.js","assets/devis-CdIRAvZk.css","assets/devis-CNAyNaxu.js","assets/devis-remis-CqqR4tZ2.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-C2auYvu4.js","assets/diagnostics-au-trone-fmTHopxf.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-Dh3CSIYn.js","assets/dictee-pur-6AkiUPwb.js","assets/Discussions-BHlDHvUL.js","assets/dist-9vv0te18.js","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-CN1dJBxI.js","assets/Encaissements-DW1qAB-F.js","assets/EnDirect-B7X1GUPu.js","assets/enfants-BK4qB5_A.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-BK_5Rmqp.js","assets/Engagements-SuLVKuUV.js","assets/EntreDeuxSeances-B2hSP472.js","assets/es-CNdKj-mF.js","assets/etoiles-pur-CgRPMSHm.js","assets/Evaluation-U29CSdUw.js","assets/facture-D-GxRDkv.js","assets/Factures-p5FWJaqz.js","assets/FenetreDeLAgent-CPFTCpG8.js","assets/FenetreDesCivilites-DzyblzDH.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-BLPSZvkf.js","assets/Fil-DUF2V34q.js","assets/finances-C8x7Mn4-.css","assets/fon-rrWhsIFe.js","assets/Fournisseurs-BgF38_7W.js","assets/fournisseurs-Bpf0kf7M.js","assets/foyer-Cd-P0GcT.js","assets/Gerard-6WWAZj_A.js","assets/Gerard-Bnv6rIij.css","assets/gerard-donnees-rvgxLfF5.js","assets/gestes-conversation-B3LS0ohz.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-DRSeH7eV.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-BW0qX0sd.js","assets/ia-centre-CxuFx1l8.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-p6UvREJe.js","assets/identite-CjPdkBi7.js","assets/index.es-DlIojdEs.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-C3xoFcdY.js","assets/jspdf.es.min-CVEXoUFb.js","assets/JustePrix-CaS6EBkN.js","assets/kkiapay-D4dYmP-A.js","assets/kkiapay-widget-CaHBoBVm.js","assets/Laboratoire-B7EQd5s3.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-CAbp9YH3.js","assets/le-caissier-pur-Bu10Guop.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/LePoint-B_HurXA0.css","assets/LePoint-D_LrLYRE.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-DWfn6oib.js","assets/LettresAuDossier-LwVTreW6.js","assets/LienMndPay-CK7h0IRQ.js","assets/Marketing-BJ7FEgBT.js","assets/MarketingBranche-DiKuOSun.js","assets/Marque-CB6Hu62V.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-DnVgfxpz.js","assets/message-du-foyer-pur-D0-g0CmR.js","assets/MesTaches-7zMuVi7I.js","assets/MesTaches-Cc4XUDf6.css","assets/momo-C2ZVfV9J.js","assets/MonMois-BPjHcrXW.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-B2ZfTiVx.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-DNZQ-hoM.js","assets/Occupation-Bvo4B8sN.js","assets/Occupation-DN4LWQ5V.css","assets/opale-CzK8HaBl.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-C_qv0So3.js","assets/paie-du-5-DeJq-K_U.css","assets/paie-du-5-pur-CPiCK8fv.js","assets/paie-par-mtn-OyYk5Vho.js","assets/PaieParMtn-BPkjEWlm.js","assets/paliers-BdseHS4R.js","assets/Parametres-CAEfx3bE.js","assets/parcours-DxFgMJp4.js","assets/Parrainages-DSM51GbN.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-CzFdNktH.js","assets/pdf-BfW7qYna.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-xSFcDlMN.js","assets/Personnel-BM7b2ptm.js","assets/photo-DAzebmEU.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-CGVWw-IM.js","assets/Pourboires-C52jkEHR.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-BMocAXOa.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-DGZd1IeE.js","assets/Prets-oLIE0VWy.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/PrevisionDuMois-DQo4FXeC.js","assets/Previsions-0ZXCfXyQ.js","assets/Previsions-9BU2Vg1T.css","assets/previsions-pur-OyI4MRcD.js","assets/processus-pur-R6U5QcCi.js","assets/projets-c45wymcZ.js","assets/Projets-COO7WDEE.css","assets/Projets-Dp0kRBtk.js","assets/projets-pur-2ZEMRNDU.js","assets/protocoles-D80mZaLM.js","assets/purify.es-BwoZCkIS.js","assets/qr-CahIlJua.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-Ch91-JYA.js","assets/quiz-5qMPWZVi.js","assets/Rapport-iceTo3HK.js","assets/Recommandations-CUVrvzKr.js","assets/regler-DVB8DCRa.css","assets/regler-par-fedapay-pur-DNOeqR07.js","assets/regler-QYOXf17Q.js","assets/releve-des-avis-4NMTv5Ix.js","assets/SalonFoyer-CJbgMMmo.js","assets/sceau-D7Sap29u.js","assets/secretariat-admin-OluvOjrL.js","assets/Secretariat-C5i1kGKj.js","assets/Secretariat-Cy79Zw30.css","assets/Signatures-CKfcAicA.js","assets/SignerUnPdf-Cc6jG7I6.js","assets/Synthese-e22oYrbF.js","assets/SyntheseGraphes-BP8Rzsyo.js","assets/systeme-BT1eBXHN.css","assets/Tableau-BTal7v-u.js","assets/tableau-de-bord-donnees-C6QhhlQm.js","assets/temps-M2M6O4aj.js","assets/Textes-BH3A1rGT.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-D5wMsWU9.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-pur-BE5B0FWf.js","assets/tpe-DipB6wqE.js","assets/TpeDePoche-Bb1vIRI3.js","assets/trone-C1Vlckip.css","assets/trone-Dc5DU70T.js","assets/useAudiences-BOgI_8ep.js","assets/useClotureDuJour-CI9-bri1.js","assets/visios-S-QKlguR.js","assets/Vitrine-Bw0Wskui.js","assets/Vitrine-BWilTqQJ.css","assets/_admin-D3nplPEF.js","assets/_contrat-DKGbTY_l.js","assets/_piece-DLg6iQ1X.js","assets/_reuni-U-KvFGk1.js","assets/_shared-CimbI7Q_.js","assets/_signature-DnUKu8tn.js","assets/_ui-BrUDlmuM.css","assets/_ui-DlMQxEBm.js"];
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
