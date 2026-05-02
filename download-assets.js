/**
 * Run ONCE to download all image assets from the original site.
 * Usage: node download-assets.js
 */

const https = require('https');
const fs = require('fs');
const path = require('path');

const BASE_URL = 'https://shoply-dashboard.com';

const ASSETS = [
  // ── /assets/ ──────────────────────────────────────────────────────────────
  { url: '/assets/shopify-logo-white_1763395219039-BbUD03Kv.png',              dest: 'public/assets/shopify-logo-white_1763395219039-BbUD03Kv.png' },
  { url: '/assets/Untitled%20design%20(1)%20copy%2015_1763399865100-C_lTy3ZR.png', dest: 'public/assets/Untitled design (1) copy 15_1763399865100-C_lTy3ZR.png' },
  { url: '/assets/Untitled%20design%20(1)%20copy%2013_1763396454833-CjdRp6xm.png', dest: 'public/assets/Untitled design (1) copy 13_1763396454833-CjdRp6xm.png' },
  { url: '/assets/Untitled%20design%20(1)%20copy%2014_1763396457392-B3uNWanf.png',  dest: 'public/assets/Untitled design (1) copy 14_1763396457392-B3uNWanf.png' },
  // Sidebar nav icons
  { url: '/assets/Untitled%20design%20(1)_1763397310646-5ang9ESm.png',             dest: 'public/assets/Untitled design (1)_1763397310646-5ang9ESm.png' },
  { url: '/assets/Untitled%20design%20(1)%20copy_1763397312560-4EGLXb_q.png',      dest: 'public/assets/Untitled design (1) copy_1763397312560-4EGLXb_q.png' },
  { url: '/assets/Untitled%20design%20(1)%20copy%202_1763397314371-CgmDhxXk.png',  dest: 'public/assets/Untitled design (1) copy 2_1763397314371-CgmDhxXk.png' },
  { url: '/assets/Untitled%20design%20(1)%20copy%203_1763397316277-DtIgK_pK.png',  dest: 'public/assets/Untitled design (1) copy 3_1763397316277-DtIgK_pK.png' },
  { url: '/assets/Untitled%20design%20(1)%20copy%204_1763397318499-WNe-bzIn.png',  dest: 'public/assets/Untitled design (1) copy 4_1763397318499-WNe-bzIn.png' },
  { url: '/assets/Untitled%20design%20(1)%20copy%205_1763397320305-DA_jc-ii.png',  dest: 'public/assets/Untitled design (1) copy 5_1763397320305-DA_jc-ii.png' },
  { url: '/assets/Untitled%20design%20(1)%20copy%206_1763397322521-CqWu1XrB.png',  dest: 'public/assets/Untitled design (1) copy 6_1763397322521-CqWu1XrB.png' },
  { url: '/assets/Untitled%20design%20(1)%20copy%207_1763397324802-Bm00mAqt.png',  dest: 'public/assets/Untitled design (1) copy 7_1763397324802-Bm00mAqt.png' },
  { url: '/assets/Untitled%20design%20(1)%20copy%208_1763397326578-C--8XQLR.png',  dest: 'public/assets/Untitled design (1) copy 8_1763397326578-C--8XQLR.png' },
  { url: '/assets/Untitled%20design%20(1)%20copy%209_1763397328421-J1cAnIng.png',  dest: 'public/assets/Untitled design (1) copy 9_1763397328421-J1cAnIng.png' },
  { url: '/assets/Untitled%20design%20(1)%20copy%2010_1763397334088-2LCumwbA.png', dest: 'public/assets/Untitled design (1) copy 10_1763397334088-2LCumwbA.png' },
  { url: '/assets/Untitled%20design%20(1)%20copy%2011_1763397335821-oE1YtlkG.png', dest: 'public/assets/Untitled design (1) copy 11_1763397335821-oE1YtlkG.png' },
  { url: '/assets/Untitled%20design%20(1)%20copy%2012_1763397337999-DNnMu_yc.png', dest: 'public/assets/Untitled design (1) copy 12_1763397337999-DNnMu_yc.png' },
  // Analytics toolbar icons
  { url: '/assets/Untitled%20design%20(1)_1763416122412-Dq97Fldo.png',            dest: 'public/assets/Untitled design (1)_1763416122412-Dq97Fldo.png' },
  { url: '/assets/Untitled%20design%20(1)%20copy_1763416123900-CwizgNHG.png',     dest: 'public/assets/Untitled design (1) copy_1763416123900-CwizgNHG.png' },
  { url: '/assets/Untitled%20design%20(1)%20copy%202_1763416125340-cL0uKEW9.png', dest: 'public/assets/Untitled design (1) copy 2_1763416125340-cL0uKEW9.png' },
  { url: '/assets/Untitled%20design%20(1)%20copy%203_1763415647516-DGunn93T.png', dest: 'public/assets/Untitled design (1) copy 3_1763415647516-DGunn93T.png' },
  { url: '/assets/Untitled%20design%20(1)%20copy%204_1763415649256-BnqFHXCb.png', dest: 'public/assets/Untitled design (1) copy 4_1763415649256-BnqFHXCb.png' },
  { url: '/assets/Untitled%20design%20(1)%20copy%205_1763415650810-BoeMKmDh.png', dest: 'public/assets/Untitled design (1) copy 5_1763415650810-BoeMKmDh.png' },
  // KPI mini-charts
  { url: '/assets/3_1763673785265-B47OVGye.png',  dest: 'public/assets/3_1763673785265-B47OVGye.png' },
  { url: '/assets/4_1763673786482-BFd0lUrO.png',  dest: 'public/assets/4_1763673786482-BFd0lUrO.png' },
  { url: '/assets/5_1763673787771-BXk2Hy_M.png',  dest: 'public/assets/5_1763673787771-BXk2Hy_M.png' },
  { url: '/assets/6_1763673789158-BnjnG5EA.png',  dest: 'public/assets/6_1763673789158-BnjnG5EA.png' },
  // Mobile home cards
  { url: '/assets/7_1773927995623-CdoZYsmu.png',  dest: 'public/assets/7_1773927995623-CdoZYsmu.png' },
  { url: '/assets/8_1773927995623-2s3L1GWt.png',  dest: 'public/assets/8_1773927995623-2s3L1GWt.png' },
  { url: '/assets/9_1773927995623-CRXhlqKn.png',  dest: 'public/assets/9_1773927995623-CRXhlqKn.png' },
  { url: '/assets/10_1773927995624-yay18o1H.png', dest: 'public/assets/10_1773927995624-yay18o1H.png' },
  // Conversion funnel images
  { url: '/assets/Untitled%20design%20(1)_1763582562490-BEWFWlMI.png',            dest: 'public/assets/Untitled design (1)_1763582562490-BEWFWlMI.png' },
  { url: '/assets/Screenshot%202025-11-19%20at%2020.57.33_1763582564431-CAPgU6Lb.png', dest: 'public/assets/Screenshot 2025-11-19 at 20.57.33_1763582564431-CAPgU6Lb.png' },
  { url: '/assets/Untitled%20design%20(1)%20copy%202_1763582567998-FIPthOr9.png', dest: 'public/assets/Untitled design (1) copy 2_1763582567998-FIPthOr9.png' },
  // Landing bg
  { url: '/assets/Untitled_Artwork_1771948574917-BzeFk31f.jpg', dest: 'public/assets/Untitled_Artwork_1771948574917-BzeFk31f.jpg' },
  // ── / root ────────────────────────────────────────────────────────────────
  { url: '/favicon.webp',        dest: 'public/favicon.webp' },
  { url: '/apple-touch-icon.png',dest: 'public/apple-touch-icon.png' },
  { url: '/nav-search.png',      dest: 'public/nav-search.png' },
  { url: '/nav-home.png',        dest: 'public/nav-home.png' },
  { url: '/nav-tray.png',        dest: 'public/nav-tray.png' },
  { url: '/nav-tag.png',         dest: 'public/nav-tag.png' },
  { url: '/nav-menu.png',        dest: 'public/nav-menu.png' },
  { url: '/nav-face.png',        dest: 'public/nav-face.png' },
  { url: '/icon-safari.png',     dest: 'public/icon-safari.png' },
  { url: '/icon-share.png',      dest: 'public/icon-share.png' },
  { url: '/icon-reports.png',    dest: 'public/icon-reports.png' },
  { url: '/yt-shopping.png',     dest: 'public/yt-shopping.png' },
  { url: '/shopify-logo-white_1763395219039.png', dest: 'public/shopify-logo-white_1763395219039.png' },
];

function download(urlPath, destPath) {
  return new Promise((resolve, reject) => {
    const fullUrl = BASE_URL + urlPath;
    const absPath = path.join(__dirname, destPath);
    fs.mkdirSync(path.dirname(absPath), { recursive: true });
    const file = fs.createWriteStream(absPath);
    https.get(fullUrl, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        file.close();
        try { fs.unlinkSync(absPath); } catch(e) {}
        const loc = res.headers.location.startsWith('http')
          ? res.headers.location.replace(BASE_URL, '')
          : res.headers.location;
        return download(loc, destPath).then(resolve).catch(reject);
      }
      res.pipe(file);
      file.on('finish', () => { file.close(); resolve(); });
    }).on('error', (err) => {
      try { fs.unlinkSync(absPath); } catch(e) {}
      reject(err);
    });
  });
}

(async () => {
  console.log('Downloading assets from shoply-dashboard.com...\n');
  for (const asset of ASSETS) {
    try {
      await download(asset.url, asset.dest);
      console.log('✓', asset.dest);
    } catch (e) {
      console.error('✗', asset.dest, '-', e.message);
    }
  }
  console.log('\nDone! Now run: npm install && npm start');
})();
