import fs from 'fs';
import path from 'path';
import { initializeApp, getApps, getApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';

function loadFirebaseConfig(): { projectId: string } {
  const candidates = [
    path.resolve(process.cwd(), 'firebase-applet-config.json'),
    new URL('../../firebase-applet-config.json', import.meta.url),
  ];
  for (const target of candidates) {
    try {
      if (fs.existsSync(target)) {
        return JSON.parse(fs.readFileSync(target, 'utf8')) as { projectId: string };
      }
    } catch {
      // try next candidate
    }
  }
  return { projectId: process.env['GOOGLE_CLOUD_PROJECT'] || 'carbon-phalanx-06t0w' };
}

const firebaseConfig = loadFirebaseConfig();

const adminApp = getApps().length
  ? getApp()
  : initializeApp({
      projectId: firebaseConfig.projectId,
    });

export const adminAuth = getAuth(adminApp);
