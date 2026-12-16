import {defineConfig,loadEnv} from 'vite'
import tailwindcss from '@tailwindcss/vite'
export default defineConfig(({mode})=>{
 const env=loadEnv(mode,'.','')
 const site=env.VITE_SITE_URL || (env.VERCEL_PROJECT_PRODUCTION_URL?'https://'+env.VERCEL_PROJECT_PRODUCTION_URL:'http://localhost:4173')
 return {plugins:[tailwindcss(),{name:'site-metadata',
 transformIndexHtml(html){return html.replace('content="/preview.jpg"','content="'+site+'/preview.jpg"')},
 generateBundle(){
 this.emitFile({type:'asset',fileName:'sitemap.xml',source:'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>'+site+'/</loc></url>'+['gt3-rs','gt4-rs','turbo-s','918-spyder'].map(id=>'<url><loc>'+site+'/?model='+id+'</loc></url>').join('')+'</urlset>'})
 this.emitFile({type:'asset',fileName:'robots.txt',source:'User-agent: *\nAllow: /\nSitemap: '+site+'/sitemap.xml'})
 }}]}
})

