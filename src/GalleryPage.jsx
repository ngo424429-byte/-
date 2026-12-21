import React, { useEffect, useState } from 'react'
import { ArrowRight, X } from 'lucide-react'
import {
  img, galleryItems, galleryCategories, gallerySummary, galleryTags,
  setMetaDescription, productInquiryHref, goToHomeContact, imgProps,
} from './data.js'
import { useModalA11y } from './useModalA11y.js'

export default function GalleryPage({ Reveal, LanguageSelector, Footer, MobileContactBar }) {
  const [category, setCategory] = useState('全部')
  const [preview, setPreview] = useState(null)
  const [copiedId, setCopiedId] = useState('')
  const visibleItems = category === '全部' ? galleryItems : galleryItems.filter((item) => item.category === category)
  const modalRef = useModalA11y(Boolean(preview), () => setPreview(null))

  useEffect(() => {
    document.title = '运动头盔产品图库｜自行车头盔、儿童头盔、滑雪头盔 ODM/OEM 款式选型'
    setMetaDescription('查看宏途运动头盔部分现有产品款式，覆盖自行车头盔、城市通勤头盔、儿童头盔、滑雪头盔、轮滑滑板头盔，支持 LOGO、颜色、包装、认证测试与 ODM/OEM 定制。')
  }, [])

  function handleCopyProductId(id) {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(id).catch(() => {})
    }
    setCopiedId(id)
    window.setTimeout(() => setCopiedId(''), 1600)
  }

  return (
    <main>
      <header className="gallery-nav">
        <a href="/" className="brand">
          <img {...imgProps(img.logo, '96px')} alt="Hongtu Sport logo" />
          <span>HONGTU</span>
        </a>
        <div>
          <a href="/">返回首页</a>
          <LanguageSelector />
          <a className="nav-cta" href="/#contact" onClick={goToHomeContact}>获取报价</a>
        </div>
      </header>
      <section className="gallery-hero">
        <div className="gallery-hero-layout">
          <Reveal>
            <p className="eyebrow">Product Gallery</p>
            <h1>
              <span>完整产品图库</span>
              <span>按类别快速选型</span>
            </h1>
            <p>以下展示部分现有运动头盔款式，适合品牌方、采购商和跨境卖家在打样前进行方向筛选。具体颜色、LOGO、结构、包装和认证要求可进一步沟通确认。</p>
            <div className="gallery-hero-actions">
              <a className="btn light" href="/#contact" onClick={goToHomeContact}>联系工厂获取报价<ArrowRight size={16} /></a>
              <a className="btn ghost" href="/">返回官网首页</a>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="gallery-hero-image">
            <img {...imgProps(img.lifestyleGallery, '(max-width: 1120px) 100vw, 560px')} alt="宏途骑行头盔真实骑行场景" loading="eager" fetchPriority="high" />
            <div>
              <span>REAL RIDING SCENARIO</span>
              <strong>Product selection with market-ready visual reference.</strong>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="gallery-section">
        <div className="gallery-section-inner">
          <div className="gallery-filter" aria-label="产品分类筛选">
            {galleryCategories.map((item) => (
              <button key={item} type="button" className={item === category ? 'active' : ''} aria-pressed={item === category} onClick={() => setCategory(item)}>
                {item}
              </button>
            ))}
          </div>
          <div className="gallery-count">
            <span>{visibleItems.length} 款图片 · 点击图片可放大查看</span>
            <a href="/#contact" onClick={goToHomeContact}>发送目标款式编号，获取报价</a>
          </div>
          <div className="gallery-grid">
            {visibleItems.map((item, index) => (
              <Reveal key={`${item.id}-${item.src}`} delay={index * 0.01} className="gallery-item">
                <button className="gallery-image-button" type="button" onClick={() => setPreview(item)} aria-label={`查看${item.id}大图`}>
                  <img {...imgProps(item.src, '(max-width: 760px) 100vw, (max-width: 1120px) 50vw, 380px')} alt={`${item.category} ${item.id}`} loading="lazy" />
                </button>
                <div className="gallery-card-body">
                  <div className="gallery-card-head">
                    <div>
                      <span>{item.id}</span>
                      <h3>{item.category}</h3>
                    </div>
                  </div>
                  <p className="gallery-card-summary">{gallerySummary(item)}</p>
                  <div className="gallery-tags" aria-label={`${item.id}产品标签`}>
                    {galleryTags(item).map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                  <div className="gallery-card-actions">
                    <button className="gallery-copy-btn" type="button" onClick={() => handleCopyProductId(item.id)}>
                      {copiedId === item.id ? '产品编号已复制' : '复制产品编号'}
                    </button>
                    <a className="gallery-mail-btn" href={productInquiryHref(item)}>发送此款询盘</a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="gallery-inquiry-panel">
            <div>
              <p className="eyebrow">Inquiry Guidance</p>
              <h2>没有找到完全匹配的款式？</h2>
              <span>可以发送参考图片、目标市场、预计数量、LOGO / 包装需求。宏途可基于现有模具快速选型，也可评估来样开发和模具定制方案。</span>
            </div>
            <a className="btn light" href="/#contact" onClick={goToHomeContact}>查看联系方式<ArrowRight size={16} /></a>
          </Reveal>
        </div>
      </section>
      {preview && (
        <div className="cert-modal" role="dialog" aria-modal="true" aria-label={`${preview.id}产品预览`} ref={modalRef}>
          <button className="cert-modal-backdrop" type="button" onClick={() => setPreview(null)} aria-label="关闭产品预览" />
          <div className="gallery-modal-panel">
            <button className="cert-modal-close" type="button" onClick={() => setPreview(null)} aria-label="关闭">
              <X size={20} />
            </button>
            <img {...imgProps(preview.src, '(max-width: 1120px) 100vw, 640px')} alt={`${preview.category} ${preview.id}大图`} />
            <div>
              <span>{preview.id}</span>
              <h3>{preview.category}</h3>
              <p>{preview.desc}</p>
              <dl>
                <div><dt>产品编号</dt><dd>{preview.id}</dd></div>
                <div><dt>产品类别</dt><dd>{preview.category}</dd></div>
                <div><dt>适用场景</dt><dd>{preview.scene}</dd></div>
                <div><dt>可定制内容</dt><dd>{preview.custom}</dd></div>
                <div><dt>认证支持</dt><dd>{preview.cert}</dd></div>
                <div><dt>目标市场</dt><dd>按客户销售区域与目标标准确认</dd></div>
                <div><dt>开发方式</dt><dd>{preview.dev}</dd></div>
                <div><dt>包装方式</dt><dd>支持彩盒、说明书、吊牌、外箱标签等方案</dd></div>
              </dl>
              <div className="gallery-modal-actions">
                <button className="gallery-copy-btn" type="button" onClick={() => handleCopyProductId(preview.id)}>
                  {copiedId === preview.id ? '产品编号已复制' : '复制产品编号'}
                </button>
                <a className="btn light" href={productInquiryHref(preview)}>发送此款询盘<ArrowRight size={16} /></a>
              </div>
            </div>
          </div>
        </div>
      )}
      <Footer />
      <MobileContactBar />
    </main>
  )
}
