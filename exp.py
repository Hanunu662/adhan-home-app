import json,sys,itertools,numpy as np,soundfile as sf,re,difflib,os
from kokoro import KPipeline
import whisper
J=json.load(open('exp.json'))
P=KPipeline(lang_code='a',repo_id='hexgrad/Kokoro-82M')
M=whisper.load_model(os.environ.get('W','large-v3-turbo'))
bare=lambda s:re.sub(r'[^\u0621-\u064a ]','',re.sub(r'[\u064b-\u0652\u0670]','',s)).replace('أ','ا').replace('إ','ا').replace('آ','ا').replace('ى','ا').replace('ة','ه').strip()
out=[]
for v in [os.environ['V']]:
  for var,items in [(k,x) for k,x in J.items() if k.split('-')[0]==os.environ['S']]:
    tot=[];det=[]
    for ar,ipa in items:
      a=np.concatenate([r.audio.numpy() for r in P(f'[x](/{ipa}/).',voice=v,speed=0.9)])
      sf.write('/tmp/a.wav',a,24000)
      t=M.transcribe('/tmp/a.wav',language='ar',fp16=False,temperature=0)['text']
      r=difflib.SequenceMatcher(None,bare(ar).replace(' ',''),bare(t).replace(' ','')).ratio(); tot.append(r); det.append(f'{ar}>{t.strip()}:{r:.2f}')
    print(v,var,round(float(np.mean(tot)),3),' | '.join(det),flush=True)
