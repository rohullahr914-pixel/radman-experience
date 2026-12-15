/**
 * Studio Content Data
 * 
 * This file contains all content items for the Studio monitor tower.
 * Each item will be displayed on a monitor in the tower.
 * 
 * Platforms: 'youtube', 'blog', 'tiktok'
 */

export const PLATFORM_CONFIG = {
    youtube: {
        color: '#FF0000',
        accentColor: '#cc0000',
        icon: '▶',
        label: 'YouTube',
        shape: 'tv', // Wide CRT style
    },
    blog: {
        color: '#4A90D9',
        accentColor: '#2d6cb5',
        icon: '📝',
        label: 'Blog',
        shape: 'monitor', // Thin desktop monitor
    },
    tiktok: {
        color: '#00F2EA',
        accentColor: '#FF0050',
        icon: '🎵',
        label: 'TikTok',
        shape: 'phone', // Vertical phone
    },
    instagram: {
        color: '#E1306C',
        accentColor: '#C13584',
        icon: '📷',
        label: 'Instagram',
        shape: 'phone',
    },
    x: {
        color: '#000000',
        accentColor: '#14171A',
        icon: '𝕏',
        label: 'X (Twitter)',
        shape: 'monitor',
    },
    linkedin: {
        color: '#0077B5',
        accentColor: '#005E93',
        icon: 'in',
        label: 'LinkedIn',
        shape: 'monitor',
    },
    codrops: {
        color: '#0099FF',
        accentColor: '#0077CC',
        icon: '💧',
        label: 'Codrops',
        shape: 'monitor',
    },
};

import { projects, profile, socialItems } from '../../../../radman-data';
export const CONTENT_DATA = [...projects.map((p,i)=>({id:p.id,platform:['blog','youtube','tiktok'][i%3],title:p.name,description:p.description,url:p.live||(p.repo ? `${profile.github}/${p.repo}` : profile.github),date:'',frontTexture:`/media/monitors/${p.id}.webp`,paintedFrontTexture:`/media/monitors/${p.id}-painted.webp`})), ...socialItems];
export const getContentByPlatform = platform => platform === 'all' ? CONTENT_DATA : CONTENT_DATA.filter(p=>p.platform===platform);
export const getLatestContent = () => CONTENT_DATA[0];
