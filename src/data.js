// 站点共享数据与小工具（首页与图库页共用，图库页懒加载分包时避免重复打包）
import { imageManifest } from './image-manifest.js'

export const copy = {
  company: '东莞市宏途运动用品有限公司',
  companyEn: 'Dongguan Hongtu Sporting Goods Co., Ltd.',
  contact: '提交合作需求',
  email: '906714419@qq.com',
  phone: '15360031954',
  contactPerson: '戴先生',
  address: '中国广东省东莞市',
}

export const navItems = [
  { id: 'top', label: '首页', href: '/#top', type: 'section' },
  { id: 'about', label: '公司实力', href: '/#about', type: 'section' },
  { id: 'gallery', label: '产品图库', href: '/gallery', type: 'page' },
  { id: 'factory', label: '生产能力', href: '/#factory', type: 'section' },
  { id: 'certs', label: '认证体系', href: '/#certs', type: 'section' },
  { id: 'custom', label: '定制服务', href: '/#custom', type: 'section' },
  { id: 'contact', label: '联系我们', href: '/#contact', type: 'section' },
]

export const languageOptions = [
  ['zh', '中文'],
  ['en', 'English'],
  ['es', 'Español'],
  ['fr', 'Français'],
  ['de', 'Deutsch'],
  ['ja', '日本語'],
  ['ko', '한국어'],
  ['ru', 'Русский'],
]

export function translateUrl(lang) {
  if (typeof window === 'undefined') return '#'
  if (lang === 'zh') return `${window.location.origin}${window.location.pathname}${window.location.hash}`
  return `https://translate.google.com/translate?sl=zh-CN&tl=${lang}&u=${encodeURIComponent(window.location.href)}`
}

export const img = {
  reception: '/hongtu-new/optimized/company-reception-clean.jpg',
  rd: '/hongtu-new/optimized/rd-screen.jpg',
  forming: '/hongtu-new/optimized/forming-line.jpg',
  machine: '/hongtu-new/optimized/machine-room.jpg',
  workshop: '/hongtu-new/optimized/workshop-wide.jpg',
  logo: '/hongtu-assets/hongtu-072.png',
  wechatQr: '/hongtu-new/wechat-qr-crop.jpg',
  lifestyleGallery: '/hongtu-new/optimized/lifestyle-gallery-hero.jpg',
  lifestyleRiding: '/hongtu-new/optimized/lifestyle-riding-pair.jpg',
  lifestyleFemale: '/hongtu-new/optimized/lifestyle-female-rider.jpg',
  lifestyleDuo: '/hongtu-new/optimized/lifestyle-duo-standing.jpg',
}

export const products = [
  ['自行车头盔', '适合骑行品牌、跨境渠道和运动零售客户。', '城市骑行、公路入门、日常运动', 'LOGO、颜色、内衬、织带、包装', '可配合 CE / CPSC 等测试需求', '支持现有模具快速打样', ['/hongtu-selected/normalized/road-70ld-blue-01.jpg', '/hongtu-selected/normalized/road-70ld-white-01.jpg', '/hongtu-selected/normalized/road-72ld-dark-side.jpg', '/hongtu-selected/normalized/bike-black-front.jpg', '/hongtu-selected/normalized/bike-white-side.jpg']],
  ['城市通勤头盔', '适合城市骑行、日常通勤、轻运动品牌与跨境渠道客户。', '城市通勤、共享出行、日常骑行', 'LOGO、颜色、内衬、织带、包装', '可根据目标市场配合测试', '支持现有模具快速打样', ['/hongtu-selected/normalized/city-black-visor.jpg', '/hongtu-selected/normalized/city-white-visor.jpg', '/hongtu-selected/normalized/city-white-shell.jpg', '/hongtu-selected/normalized/bike-white-side.jpg', '/hongtu-selected/normalized/road-70ld-white-side.jpg']],
  ['公路骑行头盔', '适合骑行装备品牌、俱乐部渠道和训练入门产品线。', '公路骑行、周末训练、运动渠道', '外壳配色、LOGO、内衬、织带', '可配合 CE / CPSC 等测试需求', '可按项目评估开发方式', ['/hongtu-selected/normalized/road-72ld-dark-side.jpg', '/hongtu-selected/normalized/road-72ld-white-side.jpg', '/hongtu-selected/normalized/road-72ld-black-side.jpg', '/hongtu-selected/normalized/road-70ld-black-gold.jpg', '/hongtu-selected/normalized/road-70ld-blue-01.jpg']],
  ['儿童头盔', '适合儿童运动、防护用品、平衡车和礼品渠道客户。', '儿童骑行、平衡车、滑行运动', '图案、尺码、内衬、包装', '按目标市场配合儿童产品测试', '现有款可快速评估打样', ['/hongtu-selected/normalized/kid-animal-blue.jpg', '/hongtu-selected/normalized/kid-unicorn-orange.jpg', '/hongtu-selected/normalized/kid-unicorn-green.jpg', '/hongtu-selected/normalized/skate-black-pink.jpg', '/hongtu-selected/normalized/skate-black-gold.jpg']],
  ['滑雪头盔', '适合雪具品牌、户外渠道和季节性运动产品采购。', '滑雪、户外运动、防护用品', 'LOGO、内衬、风镜、包装', '可配合 ASTM / CE 等测试需求', '根据结构配置评估打样', ['/hongtu-selected/normalized/snow-pink-side.jpg', '/hongtu-selected/normalized/snow-white-side.jpg', '/hongtu-selected/normalized/city-white-shell.jpg', '/hongtu-selected/normalized/city-black-visor.jpg']],
  ['轮滑 / 滑板头盔', '适合青少年运动、线下零售、跨境平台和渠道客户。', '轮滑、滑板、平衡车、轻运动', '颜色、LOGO、织带、包装', '可根据销售区域配合测试', '支持批量与多尺码方案', ['/hongtu-selected/normalized/skate-black-pink.jpg', '/hongtu-selected/normalized/skate-black-gold.jpg', '/hongtu-selected/normalized/kid-animal-blue.jpg', '/hongtu-selected/normalized/kid-unicorn-green.jpg', '/hongtu-selected/normalized/city-white-shell.jpg']],
]

export const galleryItems = products.flatMap(([category, desc, scene, custom, cert, dev, gallery], categoryIndex) =>
  gallery.map((src, imageIndex) => ({
    id: `HT-${String(categoryIndex + 1).padStart(2, '0')}-${String(imageIndex + 1).padStart(2, '0')}`,
    category,
    desc,
    scene,
    custom,
    cert,
    dev,
    src,
  })),
)

export const galleryCategories = ['全部', ...products.map(([category]) => category)]

export const gallerySummaryMap = {
  自行车头盔: '适合骑行品牌、跨境渠道和入门产品线。',
  城市通勤头盔: '适合城市骑行、日常通勤与轻运动场景。',
  公路骑行头盔: '适合公路入门、俱乐部渠道和训练产品线。',
  儿童头盔: '适合儿童骑行、滑板和日常安全防护。',
  滑雪头盔: '适合滑雪、户外运动与冬季装备渠道。',
  '轮滑 / 滑板头盔': '适合滑板、轮滑、校园和运动渠道。',
}

export const galleryTagMap = {
  自行车头盔: ['骑行品牌', 'LOGO 定制', 'CE / CPSC', 'ODM / OEM'],
  城市通勤头盔: ['城市骑行', '包装定制', 'LOGO 定制', '快速打样'],
  公路骑行头盔: ['公路入门', '运动渠道', 'CE / CPSC', '配色定制'],
  儿童头盔: ['儿童骑行', '图案定制', '包装定制', '测试配合'],
  滑雪头盔: ['滑雪户外', '风镜配置', 'ASTM / CE', '冬季渠道'],
  '轮滑 / 滑板头盔': ['滑板轮滑', '多尺码', 'LOGO 定制', '渠道客户'],
}

export function gallerySummary(item) {
  return gallerySummaryMap[item.category] || item.desc
}

export function galleryTags(item) {
  return (galleryTagMap[item.category] || ['ODM / OEM', 'LOGO 定制', '包装定制', '测试配合']).slice(0, 4)
}

export function setMetaDescription(content) {
  if (typeof document === 'undefined') return
  let meta = document.querySelector('meta[name="description"]')
  if (!meta) {
    meta = document.createElement('meta')
    meta.name = 'description'
    document.head.appendChild(meta)
  }
  meta.setAttribute('content', content)
}

export function productInquiryHref(item) {
  const body = [
    `Product ID: ${item.id}`,
    `Product category: ${item.category}`,
    'Target market:',
    'Estimated quantity:',
    'Customization needs:',
    'Certification requirements:',
    'Expected delivery time:',
    'Contact name:',
    'Phone / WhatsApp / WeChat:',
  ].join('\n')

  return `mailto:${copy.email}?subject=${encodeURIComponent(`Helmet ODM/OEM Inquiry - ${item.id}`)}&body=${encodeURIComponent(body)}`
}

export function goToHomeContact(event) {
  event.preventDefault()
  window.location.href = '/#contact'
}


// 响应式图片：原图路径 -> WebP 分档 src/srcSet（清单由 scripts/generate-webp.py 生成，
// 原图归档在 assets-archive/，git 可回滚）。未登记路径原样返回。
export function imgProps(src, sizes) {
  const widths = imageManifest[src]
  if (!widths) return { src }
  const variant = (width) => src.replace(/\.(?:jpg|jpeg|png)$/, `-${width}.webp`)
  return {
    src: variant(widths[widths.length - 1]),
    srcSet: widths.map((width) => `${variant(width)} ${width}w`).join(', '),
    sizes,
  }
}
