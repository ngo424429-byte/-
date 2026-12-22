#!/usr/bin/env python3
"""生成 WebP 分档图片与 src/image-manifest.js。

原图查找顺序：public/<path> -> assets-archive/originals/<path>。
分档：产品/场景图 480/800/1200，首屏与全幅图保留原宽档，
logo 128/256、微信二维码 256/512、证书 320/原宽。
用法：python3 scripts/generate-webp.py（需 Pillow）
"""
import json
import pathlib
import re

from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent


def referenced_images():
    refs = set()
    for path in [*ROOT.glob('src/*.jsx'), *ROOT.glob('src/*.js'), ROOT / 'index.html']:
        if path.name == 'image-manifest.js':
            continue
        refs.update(re.findall(r'/hongtu-[\w-]+(?:/[\w-]+)?/[\w.-]+\.(?:jpg|jpeg|png)', path.read_text()))
    return sorted(refs)


def widths_for(ref, width):
    if 'hongtu-072' in ref:  # logo，显示高 34px
        return [128, 256]
    if 'wechat-qr' in ref:  # 二维码，显示 168-260px，保扫码清晰度
        return [256, 512]
    if width < 600:  # 证书图
        return [320, width]
    if width < 1200:  # 雪盔带 / 生活方式竖图
        return [480, 800, width]
    if '/normalized/' in ref:  # 产品卡/图库，最大展示约 700px
        return [480, 800, 1200]
    if 'workshop-wide' in ref:  # 联系区全幅背景
        return [480, 800, 1200, width]
    if ref.startswith('/hongtu-selected/'):  # 首屏主图，舞台宽约 1180px
        return [480, 800, 1200, width]
    return [480, 800, 1200]


def quality_for(ref):
    if 'wechat-qr' in ref:
        return 92
    if 'hongtu-072' in ref:
        return 90
    if '/hongtu-selected/' in ref:
        return 80
    if '/hongtu-assets/' in ref:
        return 82
    return 76


def main():
    manifest = {}
    for ref in referenced_images():
        original = ROOT / 'public' / ref.lstrip('/')
        if not original.exists():
            original = ROOT / 'assets-archive' / 'originals' / ref.lstrip('/')
        if not original.exists():
            raise SystemExit(f'原图不存在: {ref}')
        image = Image.open(original)
        variants = []
        for target in widths_for(ref, image.width):
            out = ROOT / 'public' / ref.lstrip('/')
            out = out.with_name(f'{out.stem}-{target}.webp')
            out.parent.mkdir(parents=True, exist_ok=True)
            resized = image.resize(
                (target, round(image.height * target / image.width)), Image.LANCZOS
            )
            resized.save(out, 'WEBP', quality=quality_for(ref), method=6)
            variants.append((target, '/' + str(out.relative_to(ROOT / 'public'))))
        manifest[ref] = [width for width, _ in variants]
        print(ref, '->', [w for w, _ in variants])
    body = json.dumps(manifest, ensure_ascii=False, separators=(',', ':'))
    (ROOT / 'src' / 'image-manifest.js').write_text(
        '// 由 scripts/generate-webp.py 生成，勿手改。原图归档在 assets-archive/originals/。\n'
        f'export const imageManifest = {body}\n'
    )
    print(f'manifest: {len(manifest)} images')


if __name__ == '__main__':
    main()
