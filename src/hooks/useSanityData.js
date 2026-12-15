// Local RADMAN content adapter for the original ITom scene contracts.
import { projects, credentials, resumes, socialItems, projectDestination } from '../radman-data';
export const isSanityConfigured = false;
const gallery = projects.map(p => ({
  ...p,
  title: p.name.toUpperCase(),
  front: `/media/cards/${p.id}-radman-v2.webp`,
  painted: ['auto-top','radmio','hesabko','soul-x','darsai','emroz'].includes(p.id) ? `/media/cards/${p.id}-color-v1.webp` : `/media/cards/${p.id}-radman-v2.webp`,
  hasColorArtwork: ['auto-top','radmio','hesabko','soul-x','darsai','emroz'].includes(p.id),
  url: projectDestination(p),
  techStack: p.stack || [],
}));
const content = projects.map((p) => ({
  id: p.id,
  title: p.name,
  platform: 'radman',
  device: p.stack?.includes('Android') ? 'phone' : p.id === 'rooh' ? 'tv' : 'monitor',
  description: p.description,
  url: projectDestination(p),
  repo: p.repo,
  live: p.live,
  apk: p.apk,
  poster: p.poster,
  artworkAspect: p.artworkAspect,
  frontTexture: `/media/monitors/${p.id}-radman-v2.webp`,
  paintedFrontTexture: ['auto-top','radmio','hesabko','soul-x','darsai','emroz'].includes(p.id) ? `/media/monitors/${p.id}-color-v1.webp` : `/media/monitors/${p.id}-radman-v2.webp`,
  hasColorArtwork: ['auto-top','radmio','hesabko','soul-x','darsai','emroz'].includes(p.id),
  date: '',
  images: p.images,
}));
content.push(...socialItems);
const category = (title, items) => ({title,layout:'certificate_grid',items:items.map(c=>({label:c.name, date:c.date, image:c.image, description:c.detail, document:c.document, pages:c.pages, category:c.category})), platformConfig:{label:'CREDENTIALS',color:'#1a1a1a',icon:'✦'}});
const awards = { sotd:category('Experience',credentials.filter(c=>/NeuroFive|NexByte/.test(c.name))), sotm:category('Membership',credentials.filter(c=>/Koweex/.test(c.name))), other:category('Achievements & Resumes',[...credentials.filter(c=>!/NeuroFive|NexByte|Koweex/.test(c.name)),...resumes]), featured:category('Credentials & Resumes',[...credentials,...resumes]) };
export function loadSanityData(){return Promise.resolve({projects:gallery,content,awards,loaded:true});}
export function isSanityDataLoaded(){return true;}
export function useGalleryProjects(){return gallery;}
export function useStudioContent(){return content;}
export function useAwards(){return awards;}
