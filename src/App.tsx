import { useState } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'

const materials = [
  { name: '텐셀 모달', en: 'TENCEL™ MODAL', desc: '부드러운 감촉과 편안한 일상을 위한 소재', tone: 'modal' },
  { name: 'PCM', en: 'PHASE CHANGE MATERIAL', desc: '쾌적한 수면 환경을 생각하는 스마트 소재', tone: 'pcm' },
  { name: '데오텍스', en: 'DEOTEX', desc: '생활 속 산뜻함을 더하는 기능성 소재', tone: 'deotex' },
  { name: '네이처밤', en: 'BAMBOO MODAL', desc: '자연에서 영감을 얻은 뱀부모달 소재', tone: 'bamboo' },
  { name: '보타닉 멜란', en: 'BOTANIC MELANGE', desc: '자연스러운 색감과 텍스처의 조화', tone: 'botanic' },
  { name: '아이스린', en: 'ICELIN COOLING', desc: '시원하고 쾌적한 촉감을 위한 냉감섬유', tone: 'ice' },
  { name: '한지섬유', en: 'HANJI FIBER', desc: '전통의 지혜를 담은 섬유 소재', tone: 'hanji' },
  { name: '콜라겐 섬유', en: 'COLLAGEN FIBER', desc: '새로운 감각을 제안하는 기능성 소재', tone: 'collagen' },
]

const routeLabels: Record<string, string> = {
  '/about': '회사소개', '/materials': '스마트섬유', '/collection': '컬렉션',
  '/news': '새소식', '/contact': '온라인 문의', '/privacy': '개인정보처리방침', '/terms': '이용약관',
}

function Header() {
  const [open, setOpen] = useState(false)
  return <header className="header"><div className="header-inner">
    <Link to="/" className="brand" aria-label="신일섬유 홈"><span className="brand-mark">S</span><span>SHINIL <b>TEXTILE</b></span></Link>
    <button className="menu-toggle" aria-label="메뉴 열기" aria-expanded={open} onClick={() => setOpen(!open)}><i/><i/></button>
    <nav className={open ? 'nav nav-open' : 'nav'}>{[['ABOUT','/about'],['MATERIAL','/materials'],['COLLECTION','/collection'],['NEWS','/news'],['CONTACT','/contact']].map(([name,path]) => <Link key={name} to={path} onClick={() => setOpen(false)}>{name}</Link>)}</nav>
  </div></header>
}

function ImageWell({ tone, label }: { tone: string; label: string }) {
  return <div className={`image-well ${tone}`} role="img" aria-label={`${label} 소재 이미지 자리`}><span className="image-note">TEXTILE STUDY <b>·</b> IMAGE PLACEHOLDER</span><span className="swatch-mark"/></div>
}

function Home() {
  return <>
    <section className="hero" id="top"><div className="hero-texture"/><div className="hero-content"><p className="eyebrow light">MATERIALS FOR BETTER LIVING <span>— SINCE 1989</span></p><h1>Better Materials,<br/><em>Better Living.</em></h1><p className="hero-sub">더 좋은, 더 안전한, 더 새로운 것을 만들어갑니다.</p><a className="button button-light" href="#materials">EXPLORE MATERIALS <span>↗</span></a></div><div className="hero-index">01 <span>/</span> 03</div><div className="hero-caption">A quiet study of texture, nature and everyday comfort.</div></section>
    <section className="intro section-pad" id="about"><div className="section-kicker">01 <span>ABOUT SHINIL</span></div><div className="intro-grid"><div><p className="eyebrow">A TEXTILE COMPANY, SINCE 1989</p><h2>더 좋은, 더 안전한,<br/>더 새로운 것을<br/><em>만들어갑니다.</em></h2></div><div className="intro-copy"><p className="lead">섬유의 가능성을 연구하고, 일상에 필요한 소재를 만듭니다.</p><p>(주)신일섬유는 1989년 설립하여 끊임없는 연구와 개발로 뛰어난 기술력과 특허제품을 보유하고 있습니다. 또한 현재 국내외 침구소재 트렌드를 이끌어가는 선두주자로서 섬유업계 최고를 목표로 하는 혁신기업입니다.</p><Link className="text-link" to="/about">신일섬유 알아보기 <span>↗</span></Link></div></div><div className="values"><div><span>01 / ORIGIN</span><b>국내제작</b><p>전 공정 100%</p></div><div><span>02 / MATERIAL</span><b>좋은 소재</b><p>정직한 소재</p></div><div><span>03 / EXPERTISE</span><b>노하우</b><p>믿을 수 있는 기술력</p></div><div><span>04 / VALUE</span><b>가성비</b><p>가격 대비 높은 품질</p></div></div></section>
    <section className="materials section-pad" id="materials"><div className="section-kicker">02 <span>SMART MATERIALS</span></div><div className="section-heading"><div><p className="eyebrow">THOUGHTFUL BY DESIGN</p><h2>소재가 만드는<br/><em>새로운 감각.</em></h2></div><p>일상에 필요한 감촉과 기능을 고민하며<br/>다양한 섬유 소재를 연구합니다.</p></div><div className="material-grid">{materials.map((item,i)=><Link className="material-card" key={item.name} to={`/materials/${i+1}`}><ImageWell tone={item.tone} label={item.name}/><div className="card-meta"><span>{item.en}</span><span className="card-arrow">↗</span></div><h3>{item.name}</h3><p>{item.desc}</p></Link>)}</div><Link className="text-link centered" to="/materials">모든 소재 보기 <span>↗</span></Link></section>
    <section className="collection section-pad" id="collection"><div className="section-kicker">03 <span>COLLECTION</span></div><div className="section-heading"><div><p className="eyebrow">MADE TO BE TOUCHED</p><h2>결과 패턴,<br/><em>그리고 이야기.</em></h2></div><p>패턴과 조직의 조합으로<br/>패브릭의 새로운 표정을 제안합니다.</p></div><div className="collection-grid"><Link className="collection-card collection-large" to="/collection/print"><ImageWell tone="print" label="프린트섬유"/><span className="collection-label"><small>01 / PRINT</small><b>프린트섬유</b><i>↗</i></span></Link><Link className="collection-card" to="/collection/jacquard"><ImageWell tone="jacquard" label="자카드섬유"/><span className="collection-label"><small>02 / JACQUARD</small><b>자카드섬유</b><i>↗</i></span></Link><Link className="collection-card" to="/collection/samplebook"><ImageWell tone="sample" label="샘플북"/><span className="collection-label"><small>03 / SAMPLE BOOK</small><b>샘플북</b><i>↗</i></span></Link></div></section>
    <section className="sustainability"><div className="sustain-image"><ImageWell tone="nature" label="자연과 섬유의 텍스처"/></div><div className="sustain-copy"><p className="eyebrow light">04 / SUSTAINABILITY</p><h2>자연과 함께,<br/><em>더 나은 내일로.</em></h2><p className="sustain-lead">탄소중립 실천<br/>자연과 함께하는 신일섬유</p><p>깨끗한 지구의 미래와 쾌적하고 안전한 삶을 위해 신일섬유가 함께 합니다.</p><Link className="button button-outline" to="/about">OUR COMMITMENT <span>↗</span></Link><div className="sustain-index">NATURE <span>·</span> PEOPLE <span>·</span> HEALTH</div></div></section>
    <section className="contact section-pad" id="contact"><div className="section-kicker">05 <span>GET IN TOUCH</span></div><div className="contact-grid"><div><p className="eyebrow">LET’S MAKE SOMETHING BETTER</p><h2>새로운 소재의 가능성,<br/><em>함께 이야기해요.</em></h2></div><div className="contact-side"><p>제품과 소재에 대한 문의를 남겨주세요.<br/>신일섬유가 함께 고민하겠습니다.</p><Link to="/contact" className="button button-dark">온라인 문의 <span>↗</span></Link><div className="contact-detail"><span>CALL US</span><a href="tel:02-577-3236">02-577-3236</a><span>EMAIL</span><a href="mailto:shinil0501@empas.com">shinil0501@empas.com</a></div></div></div></section>
  </>
}

function Footer() { return <footer className="footer"><div className="footer-main"><Link to="/" className="brand footer-brand"><span className="brand-mark">S</span><span>SHINIL <b>TEXTILE</b></span></Link><div className="footer-nav"><Link to="/about">ABOUT</Link><Link to="/materials">MATERIAL</Link><Link to="/collection">COLLECTION</Link><Link to="/news">NEWS</Link><Link to="/contact">CONTACT</Link></div><a className="back-top" href="#top">BACK TO TOP ↑</a></div><div className="footer-info"><p>상호 : (주)신일섬유 <span>|</span> 대표이사 : 신병윤 <span>|</span> 사업자등록번호 : 214-86-61857</p><p>전화 : 02-577-3236 <span>|</span> 팩스 : 02-577-3325 <span>|</span> 이메일 : shinil0501@empas.com</p><p>주소 : 서울시 강남대로12길 32(양재동) 2층 <span>|</span> 호스팅제공자 : (주)식스샵</p></div><div className="footer-bottom"><span>© SHINIL TEXTILE. ALL RIGHTS RESERVED.</span><div><Link to="/terms">이용약관</Link><Link to="/privacy">개인정보처리방침</Link></div></div></footer> }

function Placeholder() {
  const { pathname } = useLocation()
  const label = routeLabels[pathname] ?? (pathname.startsWith('/materials/') ? '소재 상세' : pathname.startsWith('/collection/') ? '컬렉션 상세' : '준비 중인 페이지')
  return <main className="placeholder"><p className="eyebrow">SHINIL TEXTILE / {label.toUpperCase()}</p><h1>{label}</h1><p>이 페이지는 현재 준비 중입니다.<br/>제품 및 서비스에 관한 문의는 온라인 문의를 이용해 주세요.</p><Link className="button button-dark" to="/contact">온라인 문의 <span>↗</span></Link><Link className="text-link" to="/">메인으로 돌아가기</Link></main>
}

export default function App() { return <><Header/><Routes><Route path="/" element={<Home/>}/><Route path="*" element={<Placeholder/>}/></Routes><Footer/></> }
