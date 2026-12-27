"""Retrieve only documented freely licensed Wikimedia Commons photographs.
Save attribution manifest and images; failed or unclear-license files are not used."""
import json,re,html,urllib.parse,urllib.request,urllib.error,os,io,unicodedata,time
from pathlib import Path
from PIL import Image
root=Path(__file__).parent
agent='FamilyShow/4.9 (family educational quiz; Wikimedia Commons attribution)'
def get(u,params=None):
 if params:u+='?'+urllib.parse.urlencode(params)
 with urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':agent}),timeout=24) as r:return r.read()
def api(u,params):return json.loads(get(u,params))
s=(root/'bank49.js').read_text();rows=s.split('const visuals=`',1)[1].split('`;',1)[0].strip().splitlines()
manifest=root/'photo-manifest.js'
try:items=json.loads(manifest.read_text().split('=',1)[1].strip().rstrip(';'))
except (OSError,ValueError):items={}
rows=[x for x in rows if urllib.parse.unquote(x.split('|')[0]) not in items]
if not rows:print('All photos present');raise SystemExit(0)
titles=[urllib.parse.unquote(x.split('|')[0]).replace('_',' ') for x in rows]
wd=api('https://www.wikidata.org/w/api.php',{'action':'wbgetentities','sites':'enwiki','titles':'|'.join(titles),'props':'claims|sitelinks','format':'json'})
lookup={}
for e in wd.get('entities',{}).values():
 title=e.get('sitelinks',{}).get('enwiki',{}).get('title');c=e.get('claims',{}).get('P18',[])
 if title and c:lookup[title.casefold()]=[v for x in c if (v:=x.get('mainsnak',{}).get('datavalue',{}).get('value'))]
def strip(s):return html.unescape(re.sub(r'<[^>]+>',' ',s or '')).strip()
def job(row):
 page=urllib.parse.unquote(row.split('|')[0]); name=page.replace('_',' ')
 candidates=lookup.get(name.casefold(),[])[:3]
 for file in candidates:
  if not re.search(r'\.(?:jpg|jpeg|png|webp)$',file,re.I):continue
  try:
   d=api('https://commons.wikimedia.org/w/api.php',{'action':'query','titles':'File:'+file,'prop':'imageinfo','iiprop':'url|extmetadata','iiurlwidth':720,'iilimit':1,'format':'json'})
   p=next(iter(d['query']['pages'].values()));info=p['imageinfo'][0]; meta=info.get('extmetadata',{})
   def m(k):return strip(meta.get(k,{}).get('value',''))
   lic=m('LicenseShortName');url=m('LicenseUrl')
   if not (re.match(r'^CC (BY|BY-SA)(?:[- ]|$)',lic,re.I) or lic.lower() in ['public domain','cc0','cc0 1.0','cc-pd-mark']):continue
   if re.match(r'^CC (BY|BY-SA)',lic,re.I) and not url.startswith('https://creativecommons.org/'):continue
   imgurl=info.get('thumburl',info['url'])
   if urllib.parse.urlparse(imgurl).hostname not in ['upload.wikimedia.org','thumb.wikimedia.org']:continue
   img=Image.open(io.BytesIO(get(imgurl)));img.load()
   if img.width<180 or img.height<160:continue
   img.thumbnail((900,900))
   slug=re.sub('[^a-z0-9]+','-',unicodedata.normalize('NFKD',page).encode('ascii','ignore').decode().lower()).strip('-')
   path='mystery-'+slug+'.jpg'
   img.convert('RGB').save(root/'photos'/path,format='JPEG',quality=84,optimize=True)
   item={'file':path,'source':info.get('descriptionurl','https://commons.wikimedia.org/wiki/'+urllib.parse.quote(p['title'].replace(' ','_'))),'author':m('Artist')[:800] or 'Auteur indiqué sur la fiche Commons','license':lic,'licenseUrl':url,'title':p['title'],'width':img.width,'height':img.height}
   print('OK',page,lic,flush=True);return (page,item)
  except urllib.error.HTTPError as e:
   if e.code==429: print('Wikimedia rate limit: stop, try later',flush=True);raise
   print('SKIP',page,str(e)[:100],flush=True)
  except Exception as e: print('SKIP',page,str(e)[:100],flush=True)
 print('SKIP',page,flush=True)
 return (page,None)
for row in rows:
 try:
  k,v=job(row)
  if v:items[k]=v
  manifest.write_text('const MYSTERY_PHOTOS = '+json.dumps(items,ensure_ascii=False,indent=2)+';\n',encoding='utf-8')
  time.sleep(3)
 except urllib.error.HTTPError as e:
  if e.code==429:break
  raise
print('VERIFIED TOTAL',len(items),flush=True)
