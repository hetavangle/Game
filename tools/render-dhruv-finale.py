"""Original short vocal-style synth sting; no external recording or voice clone."""
from array import array
import math
from pathlib import Path
import random
import sys
import wave

sr=32000
length=5.0
n=round(sr*length)
lr=[[0.0]*n for _ in range(2)]
rng=random.Random(1524)
TAU=math.tau
def hz(midi):return 440*2**((midi-69)/12)
def env(t,total,a=.09,r=.13):
 q=max(0,min(1,t/a));s=max(0,min(1,(total-t)/r))
 return (q*q*(3-2*q))*(s*s*(3-2*s))
def place(i,value,pan):
 if 0<=i<n:
  lr[0][i]+=value*math.sqrt((1-pan)/2)
  lr[1][i]+=value*math.sqrt((1+pan)/2)
def vowel(start,duration,note,volume,pan,open_,detune=0):
 base=hz(note)*2**(detune/1200)
 count=int(duration*sr);off=int(start*sr)
 form=[(445+open_*315,155,.95),(1030+open_*340,245,.60),(2380,360,.23)]
 amplitudes=[(.19+sum(g*math.exp(-((base*k-f)/w)**2) for f,w,g in form))/k**.86 for k in range(1,13)]
 norm=sum(amplitudes);amplitudes=[v/norm for v in amplitudes]
 phase=0.0
 for j in range(count):
  t=j/sr;f=base*(1-.031*math.exp(-t/.052)+.0115*min(1,t/.24)*math.sin(TAU*5.3*t+.16))
  phase+=TAU*f/sr
  raw=sum(v*math.sin((i+1)*phase+i*.18) for i,v in enumerate(amplitudes))
  signal=(raw+.019*rng.uniform(-1,1))*env(t,duration,.07,.145)*volume*(.91+.09*math.sin(TAU*3.1*t))
  place(off+j,signal,pan)
  if j%1==0:
   place(off+j+int(sr*.105),signal*.115,-pan*.80-.15)
   place(off+j+int(sr*.198),signal*.060,pan*.64+.16)
def pad(start,duration,notes,vol):
 off=round(start*sr)
 for k,note in enumerate(notes):
  f=hz(note);pan=[-.53,.29,.61,-.29][k%4];p=k*.71
  for j in range(round(duration*sr)):
   t=j/sr
   v=(math.sin(TAU*f*t+p)+.16*math.sin(TAU*f*2*t+p)+.10*math.sin(TAU*f*1.003*t))*vol
   place(off+j,v*env(t,duration,.23,.41),pan)
def pulse(at,amp,bright=False):
 off=round(at*sr)
 for j in range(round(sr*(.68 if bright else .38))):
  t=j/sr
  attack=min(1,t/.009)
  low=math.sin(TAU*(51*t+5.4*(1-math.exp(-t*6))))*math.exp(-t*10.5)
  high=(math.sin(TAU*660*t)+.43*math.sin(TAU*990*t))*math.exp(-t*13)
  noise=rng.uniform(-1,1)*math.exp(-t*32)
  place(off+j,amp*attack*(.70*low+.23*high+.16*noise),0)
pad(.18,1.62,[45,52,57,60],.034)
pad(1.50,1.38,[41,53,57,60],.029)
pad(2.58,2.32,[43,55,62,64],.033)
pad(3.63,1.32,[45,57,64,69],.025)
for at,dur,note,vol,v in [(.54,.51,64,.39,.2),(1.00,.63,67,.46,.38),(1.62,.70,69,.51,.69),(2.35,.44,67,.43,.52),(2.77,.56,71,.52,.78),(3.28,1.31,76,.60,1)]:
 vowel(at,dur,note,vol,-.09,v)
 if at>=2.75:
  vowel(at+.028,dur-.05,note-5,vol*.27,-.38,.59,-6.8)
  vowel(at+.037,dur-.06,note-12,vol*.34,.48,.46,7.5)
for a,v in [(1.13,.13),(1.87,.15),(2.74,.19),(3.91,.33)]:pulse(a,v,a>3.5)
for ch in lr:
 for i,x in enumerate(ch):
  t=i/sr;ch[i]=math.tanh(1.37*x)*min(1,(length-t)/.18)
peak=max(max(abs(x) for x in c) for c in lr)
assert peak>.10
gain=.83/peak
pcm=array('h')
for l,r in zip(*lr):pcm.extend((round(max(-1,min(1,l*gain))*32767),round(max(-1,min(1,r*gain))*32767)))
out=Path(sys.argv[1]);out.parent.mkdir(parents=True,exist_ok=True)
with wave.open(str(out),'wb') as w:
 w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes(pcm.tobytes())
print("Original stereo vocal-synth sting:",length,"seconds; peak",round(20*math.log10(.83),2),"dBFS")
