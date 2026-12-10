# Make the narration for "The Fall of Constantinople": one clip per line with edge-tts.
#   pip install edge-tts
#   python tts.py --voice en-US-AndrewNeural --rate +0%
# Output: vo/<id>.mp3 for every line in lines.json, plus vo/durations.json, then vo.zip
import argparse, asyncio, json, os, subprocess, zipfile
import edge_tts

ap = argparse.ArgumentParser()
ap.add_argument('--voice', default='en-US-AndrewNeural')
ap.add_argument('--rate', default='+0%')
ap.add_argument('--pitch', default='+0Hz')
a = ap.parse_args()
here = os.path.dirname(os.path.abspath(__file__))
lines = json.load(open(os.path.join(here, 'lines.json'), encoding='utf-8'))
out = os.path.join(here, 'vo'); os.makedirs(out, exist_ok=True)

async def one(l):
    p = os.path.join(out, l['id'] + '.mp3')
    if os.path.exists(p) and os.path.getsize(p) > 1000: return
    for tries in range(4):
        try:
            await edge_tts.Communicate(l['text'], a.voice, rate=a.rate, pitch=a.pitch).save(p); return
        except Exception as e:
            print('retry', l['id'], e); await asyncio.sleep(2 + tries * 3)
    raise SystemExit('failed ' + l['id'])

async def main():
    sem = asyncio.Semaphore(4)
    async def run(l):
        async with sem: await one(l)
    await asyncio.gather(*(run(l) for l in lines))
asyncio.run(main())

dur = {}
for l in lines:
    p = os.path.join(out, l['id'] + '.mp3')
    r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True)
    dur[l['id']] = float(r.stdout.strip())
json.dump({'voice': a.voice, 'rate': a.rate, 'durations': dur}, open(os.path.join(out, 'durations.json'), 'w'), indent=1)
with zipfile.ZipFile(os.path.join(here, 'vo.zip'), 'w') as z:
    for f in sorted(os.listdir(out)): z.write(os.path.join(out, f), 'vo/' + f)
print('done', len(dur), 'clips,', round(sum(dur.values()) / 60, 2), 'min of narration ->', os.path.join(here, 'vo.zip'))
