import json,re,os,subprocess,urllib.request,urllib.parse
from check_audio import flat,plain
UA={'User-Agent':'AdhanestAudioCheck/1.0'}
get=lambda u:urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=120).read()
os.makedirs('out',exist_ok=True)
cat=json.loads(get('https://opendua.org/v0.0.5/catalogue.json'))
T=[plain(t) for t in ['السلام عليكم','ورحمة الله','ربنا لك الحمد','ربنا ولك الحمد','وبركاته','آمين','أستغفر الله','المباركات','الزاكيات']]
from faster_whisper import WhisperModel
M=WhisperModel('large-v3-turbo',device='cpu',compute_type='int8')
def words(p):
    s,_=M.transcribe(p,language='ar',beam_size=5,word_timestamps=True); return [[w.word.strip(),round(w.start,2),round(w.end,2)] for g in s for w in g.words]
seen=set()
for e in cat['entries']:
    v=(e.get('variations') or [{}])[0]; n=str(e.get('sourceReference') or e.get('id'))
    for i,s in enumerate(flat(v.get('steps',[]))):
        recs=s.get('recordings') or []; ar=' '.join((it.get('dua') or {}).get('arabic','') for it in (s.get('items') or []))
        if recs and any(t in plain(ar) for t in T) and len(ar)<420:
            u=recs[0]['url']
            if u in seen: continue
            seen.add(u); f='out/od-'+u.split('/')[-1]; open(f,'wb').write(get(u))
            print('OD',n,i,u,'|',ar[:200],'|',json.dumps(words(f),ensure_ascii=False)[:1500],flush=True)
qs=['السلام عليكم ورحمة الله','taslim prayer','salam prayer islam','ربنا ولك الحمد','rabbana lakal hamd','as-salamu alaykum','sami allahu liman hamidah','salah prayer','water pouring','tap water running','washing hands water','water splash']
for q in qs:
    try:
        r=json.loads(get('https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode({'action':'query','format':'json','generator':'search','gsrsearch':q+' filetype:audio','gsrnamespace':6,'gsrlimit':12,'prop':'imageinfo','iiprop':'url|extmetadata|size','iiextmetadatafilter':'LicenseShortName|Artist|LicenseUrl'})))
        for p in (r.get('query') or {}).get('pages',{}).values():
            i=p['imageinfo'][0]; m=i['extmetadata']; print('WC',q,'|',p['title'],'|',m.get('LicenseShortName',{}).get('value'),'|',re.sub('<[^>]+>','',m.get('Artist',{}).get('value',''))[:50],'|',i.get('duration'),i['size'],i['url'],flush=True)
    except Exception as x: print('WC',q,x)
