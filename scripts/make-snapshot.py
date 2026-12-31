"""Save the public shop pages of a running API, so the demo opens while the free API wakes up.
Usage: python3 scripts/make-snapshot.py http://127.0.0.1:8000/api/v1/"""
import json, sys, urllib.request
api = sys.argv[1]
opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))
snap = {}
def get(path):
    try:
        with opener.open(urllib.request.Request(api + path, headers={'Accept': 'application/json'}), timeout=30) as r:
            snap[path] = json.load(r)
            return snap[path]
    except urllib.error.HTTPError as e:
        print('skipped', e.code, path)
for p in ['settings', 'banners', 'flashsale', 'preorder', 'products', 'regions', 'warranties', 'slider', 'section/one', 'section/two']: get(p)
cats, subs, brands = get('category-tree'), get('subcategories'), get('brands')
get('categories')
for b in get('bankemis') or []: get(f"bankemi/{b['id']}")
rows = lambda d: d if isinstance(d, list) else d['data']
get('filter-products?page=1')
get('product/brand/0/limit/100')
for c in rows(cats):
    for p in (f"product/category/{c['id']}/limit/4", f"product/category/{c['id']}/limit/8", f"category/subcategory/{c['id']}", f"filter-products?page=1&cat_ids={c['id']}"): get(p)
for s in rows(subs): get(f"filter-products?page=1&subcat_ids={s['id']}")
for b in rows(brands):
    for p in (f"product/brand/{b['id']}/limit/100", f"filter-products?page=1&brand_ids={b['id']}"): get(p)
for p in rows(get('find/front/product')): get(f"product/{p['product_slug']}")
json.dump(snap, open('public/demo/api.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print(len(snap), 'responses saved')
