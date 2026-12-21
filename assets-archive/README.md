# 图片归档（非部署目录）

- `originals/`：站内在用图片的原图。线上使用 `public/` 下的 WebP 分档图
  （由 `scripts/generate-webp.py` 生成，清单 `src/image-manifest.js`），
  需要回滚或重新生成时从这里取原图。例外：`hongtu-selected/road-72ld-dark-side.jpg`
  因 OG/Twitter 分享图保留在 `public/`。
- `unused/`：v7 审计确认未被代码引用的图片（49 个），移出 `public/` 不再随部署上传，
  需要时移回即可。
