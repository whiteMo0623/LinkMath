import {origin,pages,pathFor} from '../config/site';
export const GET=()=>new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+[false,true].flatMap(en=>pages.map(p=>'<url><loc>'+origin+pathFor(en,p)+'</loc></url>')).join('')+'</urlset>',{headers:{'Content-Type':'application/xml'}});
