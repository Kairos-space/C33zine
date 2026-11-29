import Link from 'next/link';
import Image from 'next/image';
import {Fragment} from 'react';
import {LanguageLinks} from './Controls';
import {categoryNames,type Locale} from '@/lib/edition/types';
export default function Shell({locale,children,home=false}:{locale:Locale;children:React.ReactNode;home?:boolean}){const en=locale==='en';return <div className={`edition${home?' edition--home':''}`} lang={en?'en':'zh-CN'}>
 <a href="#edition-main" className="ed-skip">{en?'Skip to content':'跳到正文'}</a>
 <header className="ed-header">
 <div className="ed-top"><span>{en?'An independent magazine':'时尚、艺术与文化独立刊物'}</span><LanguageLinks locale={locale}/></div>
 <div className="ed-mast"><Link href={`/${locale}`} aria-label={en?'C33 home':'C33 首页'}><Image src="/logo-c33-magazine.svg" width={1000} height={197} alt="C33 Magazine" priority/></Link><p>{en?'Fashion, art & culture.':'时尚、艺术与文化。'}</p><Link className="ed-subscribe" href={`/${locale}/contact#subscribe`}>{en?'Subscribe ↗':'订阅 ↗'}</Link></div>
 <nav className="ed-nav" aria-label={en?'Main navigation':'主导航'}><div>{Object.entries(categoryNames).map(([key,label])=><Fragment key={key}><Link href={`/${locale}/${key}`}>{label[locale]}</Link>{key==='culture'&&<Link href={`/${locale}/film`}>{en?'Film':'电影'}</Link>}</Fragment>)}<Link href={`/${locale}/about`}>{en?'About':'关于'}</Link></div><div className="ed-nav-tools"><Link href={`/${locale}/search`}>{en?'Search':'搜索'}</Link><Link href={`/${locale}/saved`}>{en?'Reading list':'收藏'}</Link></div></nav>
 </header>
 <main id="edition-main" className="ed-main">{children}</main>
 <footer className="ed-footer"><div><Link href={`/${locale}`} className="ed-footer-logo" aria-label={en?'C33 home':'C33 首页'}><Image src="/logo-c33-magazine.svg" width={1000} height={197} alt="C33 Magazine"/></Link><p>{en?'An independent magazine covering fashion, art and culture.':'一本关注时尚、艺术与文化的独立刊物。'}</p></div><nav aria-label={en?'More from C33':'更多内容'}><Link href={`/${locale}/archive`}>{en?'All articles':'全部文章'}</Link><Link href={`/${locale}/topics`}>{en?'Topics':'专题'}</Link><Link href={`/${locale}/issues`}>{en?'Issues':'期刊'}</Link><Link href={`/${locale}/masthead`}>{en?'Masthead':'版权页'}</Link><Link href={`/${locale}/letter`}>{en?'Letter from the editor':'编者的信'}</Link><Link href={`/${locale}/contact`}>{en?'Contact & submissions':'联系与投稿'}</Link><a href="https://www.instagram.com/c33zine/">Instagram ↗</a><Link href={`/${locale}/legal`}>{en?'Legal information':'法律信息'}</Link></nav><div className="ed-footer-bottom"><span>© C33 · 2026</span></div></footer>
 </div>}
