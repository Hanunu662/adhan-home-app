import json,re,difflib,os,numpy as np,soundfile as sf
from kokoro import KPipeline
import whisper
from scipy.signal import lfilter
J=json.load(open('exp.json'));v=os.environ['V'];S=os.environ['S']
P=KPipeline(lang_code='a',repo_id='hexgrad/Kokoro-82M');M=whisper.load_model('large-v3-turbo')
bare=lambda s:re.sub(r'[^\u0621-\u064a]','',re.sub(r'[\u064b-\u0652\u0670]','',s)).replace('أ','ا').replace('إ','ا').replace('آ','ا').replace('ى','ا').replace('ة','ه')
lat=lambda s:re.sub(r'[^a-z]','',s.lower())
for k in J:
  if k[0]!=S: continue
  A=[];E=[];d=[]
  for ar,en,ipa in J[k]:
    a=np.concatenate([r.audio.numpy() for r in P(f'[x](/{ipa}/). [x](/{ipa}/).',voice=v,speed=0.95)]);sf.write('/tmp/a.wav',a,24000)
    t=M.transcribe('/tmp/a.wav',language='ar',fp16=False,temperature=0,initial_prompt='أسماء من القرآن والسيرة')['text'].strip()
    r=max(difflib.SequenceMatcher(None,bare(ar)*n,bare(t)).ratio() for n in(1,2));A.append(r)
    a=np.concatenate([r.audio.numpy() for r in P(f'In the story we hear about [x](/{ipa}/) again.',voice=v,speed=0.95)]);sf.write('/tmp/a.wav',a,24000)
    e=M.transcribe('/tmp/a.wav',language='en',fp16=False,temperature=0,initial_prompt='Stories of the prophets in Islam, with Arabic names.')['text'].strip()
    e=re.sub(r'(?i).*hear about','',e);e=re.sub(r'(?i)\s*again.*','',e).strip();q=difflib.SequenceMatcher(None,lat(en),lat(e)).ratio();E.append(q)
    d.append(f'{en}>{t}/{e}')
  print('RESULT',v,k,'ar',round(float(np.mean(A)),3),'en',round(float(np.mean(E)),3),' | '.join(d),flush=True)
