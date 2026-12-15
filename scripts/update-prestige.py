"""Rebuild the six static files from Kabam and mcoc.gg. Run from any directory."""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.request import urlopen
import json
import re
import time
import unicodedata

DATA = Path(__file__).resolve().parents[1] / 'data' / 'prestige'
KABAM = 'https://summoners-hub.shared.mcoc-cdn.net/production/'
CLASSES = ('Science', 'Mystic', 'Cosmic', 'Skill', 'Tech', 'Mutant')
MATCH = {'ghostrider_reyes': 'Ghost Rider (Robbie Reyes)',
         'hobgoblin_philurich': 'Hobgoblin', 'spiderwoman': 'Spider-Woman'}


def key(name):
    name = unicodedata.normalize('NFD', name.lower().replace('æ', 'ae'))
    return re.sub('[^a-z0-9]', '', name)


def fetch(url):
    for attempt in range(3):
        try:
            with urlopen(url, timeout=40) as response:
                return json.load(response)
        except OSError:
            if attempt == 2:
                raise
            time.sleep(2 ** attempt)


def curves(champ_id):
    source = fetch(f'{KABAM}{champ_id}/{champ_id}.json')
    if source['id'] != champ_id:
        raise ValueError(champ_id)
    result = {}
    for bp in source['blueprints']:
        if bp['rarity_num'] not in (6, 7):
            continue
        ranks = result[str(bp['rarity_num'])] = {}
        for rank, attr in bp['attributes'].items():
            levels = attr['dynamic']
            points = levels[max(levels, key=int)]['prestige_by_sig']
            if sorted(map(int, points)) != list(range(0, 201, 10)):
                raise ValueError(f'Check signature intervals for {champ_id}')
            ranks[rank] = [points[str(sig)]['prestige'] for sig in range(0, 201, 10)]
    return result


def build(champions, ranking, names, reader=curves):
    by_name = {key(c['name']): c for c in ranking}
    groups = {k: [] for k in CLASSES}
    with ThreadPoolExecutor(5) as pool:
        for champ, ranks in zip(champions, pool.map(reader, [c['id'] for c in champions])):
            if not ranks:
                continue
            cid = champ['id']
            meta = by_name[key(MATCH.get(cid, champ['en']))]
            limit = min(4, meta.get('ascend_max') or 4) if meta.get('ascend') else 0
            name = names.get(cid, meta['name'])
            entry = dict(id=cid, name=name, en=meta['name'], asc=limit, ranks=ranks)
            groups[champ['class']].append(entry)
    return groups


def save(groups, previous):
    rows = {c['id']: c for group in groups.values() for c in group}
    if not previous.keys() <= rows.keys() or len(rows) < 330:
        raise ValueError('Check missing champions before publishing')
    for champ in rows.values():
        for stars, ranks in champ['ranks'].items():
            if len(ranks) != (5 if stars == '6' else 6):
                raise ValueError(champ['id'])
            for values in ranks.values():
                if len(values) != 21 or min(values) <= 0 or sorted(values) != values:
                    raise ValueError(champ['id'])
    DATA.mkdir(exist_ok=True)
    for group, items in groups.items():
        lines = [json.dumps(item, ensure_ascii=False, separators=(',', ':')) for item in items]
        (DATA / (group.lower()+'.json')).write_text('[\n'+',\n'.join(lines)+'\n]\n', encoding='utf8')
    print(len(rows), 'champions')


if __name__ == '__main__':
    labels = {c['id']: c['name'] for path in DATA.glob('*.json')
              for c in json.loads(path.read_text(encoding='utf8'))}
    save(build(fetch(KABAM+'champions_map.json'), fetch('https://mcoc.gg/json/champions.json')['data'],
               labels), labels)
