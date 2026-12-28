from core import *
Q4=[('fis-casamorati-1','FISENCE','fisence',('Frasco azul de Casamorati, en FISENCE','Blue Casamorati bottle, on FISENCE','FISENCEのCasamorati、青いボトル')),('5th-hajine-1','5th Essence','5th',('Detalle de un frasco oscuro de Hajine, en 5th Essence','Close-up of a dark Hajine bottle, on 5th Essence','5th EssenceのHajine、黒いボトルの細部')),('5th-omahata-1','Montale','montale',('Omahata Love de Montale entre una rosa y frambuesas','Montale Omahata Love with a rose and raspberries','バラとラズベリーに囲まれたMontaleのOmahata Love')),('man-poppy-1','Mancera','mancera',('Xplicit Poppy de Mancera con una tela roja','Mancera Xplicit Poppy with red fabric','赤い布とManceraのXplicit Poppy'))]
def trio(): return '<span class="ph q4">'+''.join(img(f,T(*a),"(max-width:820px) 24vw, 14vw",want=480) for f,_,_,a in Q4)+'</span>'
def quad(): return '<ul class="q4 big4">'+''.join(f'<li>{img(f,T(*a),"(max-width:820px) 45vw, 15vw",True,want=960)}<b>{n}</b></li>' for f,n,_,a in Q4)+'</ul>'
SEA='''<svg viewBox="0 0 1200 420" preserveAspectRatio="none" aria-hidden="true"><path d="M0 250 90 205 150 222 262 120 330 168 398 96 470 172 560 60 668 178 742 128 850 214 940 160 1040 226 1120 190 1200 232V420H0Z" fill="#1d1a15"/><path d="M560 60 520 150 566 132 590 200 616 122 668 178" fill="none" stroke="#c98d5b" stroke-width="2"/><path d="M0 250 90 205 150 222 262 120 330 168 398 96 470 172 560 60 668 178 742 128 850 214 940 160 1040 226 1120 190 1200 232" fill="none" stroke="#c98d5b" stroke-width="2.5"/><path d="M0 290c60-26 120-26 180 0s120 26 180 0 120-26 180 0 120 26 180 0 120-26 180 0 120 26 180 0 80-18 120-10V420H0Z" fill="#12100d"/><g fill="none" stroke="#f3ead9" stroke-width="2" opacity=".75"><path d="M0 290c60-26 120-26 180 0s120 26 180 0 120-26 180 0 120 26 180 0 120-26 180 0 120 26 180 0 80-18 120-10"/><path d="M0 326c60-24 120-24 180 0s120 24 180 0 120-24 180 0 120 24 180 0 120-24 180 0 120 24 180 0 80-16 120-8" opacity=".6"/><path d="M0 362c60-22 120-22 180 0s120 22 180 0 120-22 180 0 120 22 180 0 120-22 180 0 120 22 180 0 80-14 120-6" opacity=".35"/></g></svg>'''
def plate(): return f'<span class="plate">{SEA}<span class="kn" lang="ja">マシア</span><span>Mar i Muntanya · Ginza</span></span>'
def nev(): return sum(len(z['events']) for z in EV['zones'])
def card(page,ph,title,meta,fact,go,cls='',sub=''):
    return f'<a class="card {cls}" href="{href(page)}">{ph}<span><span class="d" style="display:block" role="heading" aria-level="3">{title}</span><span class="meta" style="display:block">{meta}</span><span class="fact" style="display:block">{fact}</span><span class="go" style="display:block">{go}</span></span></a>'
def cards():
    go=T('Ver caso','View case study','事例を見る')
    ev=f'<span class="ph">{img("antoni-macaya",T("Antoni Ruiz en el escenario del Palau Macaya, con su libro sobre la mesa","Antoni Ruiz on stage at Palau Macaya, with his book on the table","バルセロナのEscola del Treballで聴衆を前に対談するアントニ・ルイスとアルベルト・ボスク"),"(max-width:820px) 100vw, 50vw")}</span>'
    return f'''<div class="pick">{card('5th-essence',trio(),T('Cuatro marcas, una estrategia adaptada a cada una','Four brands, a strategy shaped for each','4つのブランド、それぞれに合わせた戦略'),
 T('5th Essence Square · Community Manager · Desde octubre de 2026','5th Essence Square · Community Manager · Since October 2026','5th Essence Square · コミュニティマネージャー · 2026年10月〜'),
 T('FISENCE pasa de 672 a 1.005 seguidores en Instagram en diez semanas.','FISENCE went from 672 to 1,005 Instagram followers in ten weeks.','FISENCEのInstagramフォロワーが10週間で672人から1,005人に。'),go)}
{card('antoni-ruiz',ev,T('De un proyecto de divulgación a una red nacional','From an outreach project to a national network','啓発プロジェクトから全国ネットワークへ'),
 T('Learn2PF · Marketing integral · 2022 – 2026','Learn2PF · Integrated marketing · 2022 – 2026','Learn2PF · 統合マーケティング · 2022〜2026年'),
 T(f'Marketing para Antoni Ruiz, divulgador de FP: más de 200 libros vendidos el primer mes y un mapa con {nev()} actividades.',f'Marketing for vocational-education advocate Antoni Ruiz: more than 200 books sold in the first month and a map of {nev()} activities.',f'職業教育の啓発活動を行うアントニ・ルイスのマーケティング。最初の1か月で200冊以上の本を販売、{nev()}件の活動マップ。'),go)}
{card('masia','<span class="ph m3">'+img('masia-aperitivos',T('Aperitivos de MASIA servidos sobre una corteza','MASIA appetisers served on a piece of bark','樹皮の上に盛られたMASIAのアペリティフ'),'(max-width:820px) 50vw, 34vw')+img('masia-sala',T('Comedor de MASIA en Ginza','MASIA dining room in Ginza','銀座・MASIAの店内'),'(max-width:820px) 50vw, 34vw')+'</span>',T('Comunicación intercultural en Ginza','Cross-cultural communication in Ginza','銀座での異文化コミュニケーション'),
 T('MASIA, Tokio · Servicio de sala y experiencia de marca · 2025 – 2026','MASIA, Tokyo · Front of house service and brand experience · 2025 – 2026','MASIA（東京）· ホールサービス・ブランド体験 · 2025〜2026年'),
 T('Explicar una propuesta gastronómica catalana a clientes de todo el mundo, mesa a mesa.','Explaining a Catalan dining concept to guests from around the world, one table at a time.','カタルーニャ料理のコンセプトを、世界中のお客様に一卓ずつ伝える仕事。'),T('Ver experiencia','View experience','経験を見る'),'wide')}</div>'''
PK=[('quien-soy','Montserrat',1236,.081,.482),('aficiones','La Mola',1104,.314,.525),('japon','Fuji',3776,.574,.288),('trabajos','Alpes',4806,.84,.332)]
def peaks():
    L=[T('Sobre mí','About me','プロフィール'),T('Aficiones','Interests','趣味'),T('Vivir en Japón','Life in Japan','日本での生活'),T('Proyectos','Projects','プロジェクト')]
    N=['Montserrat','La Mola',T('Monte Fuji','Mount Fuji','富士山'),T('Los Alpes','The Alps','アルプス')]
    return [(p,N[i],alt,x,y,L[i]) for i,(p,_,alt,x,y) in enumerate(PK)]
def ridge(cur):
    """Las cuatro cumbres como navegación al pie de cada página."""
    V=[(0,40,3.4),(18,46,3.4),(37,22,2.5),(62,26,2.7)]; o=''
    for i,(p,n,alt,_,_,l) in enumerate(peaks()):
        x,y,s=V[i]; on=p==cur
        o+=f'<a href="{href(p)}"'+(' aria-current="true"' if on else '')+f'><span class="rp" aria-hidden="true">{img("cumbres","","90vw",style=f"width:{s*100:.0f}%;margin-left:-{x*s:.0f}%;margin-top:-{y*s*.5628:.0f}%")}</span><b>{l}</b><span>{n}, {num(alt)} m</span>'+(f'<em>{T("Estás aquí","You are here","現在地")}</em>' if on else '')+'</a>'
    return f'<section class="wrap ridge" aria-labelledby="t-rg"><h2 id="t-rg">{T("Sigue la ruta","Follow the route","ルートを進む")}</h2><nav aria-labelledby="t-rg">{o}</nav></section>'
def index():
    P=peaks(); K=[T('De dónde vengo','Where I come from','私の出発点'),T('Lo que me mueve','What moves me','私を動かすもの'),T('Lo que me cambió','What changed me','私を変えた経験'),T('Hasta dónde he llegado','How far I’ve come','これまでの到達点')]
    poly=['0,941 0,515 45,477 83,493 112,453 159,460 197,509 243,555 294,646 365,718 430,941','300,941 262,688 294,586 354,570 430,539 499,533 526,494 562,532 620,548 688,575 738,655 792,941','650,941 636,570 721,469 813,375 924,280 995,273 1090,367 1188,467 1274,546 1207,686 1120,941','1090,941 1118,674 1190,552 1270,433 1340,390 1403,312 1459,352 1513,365 1560,402 1610,361 1672,416 1672,941']
    H=[T('Amanecer','Dawn','夜明け'),T('Mediodía','Midday','真昼'),T('Atardecer','Sunset','夕暮れ'),T('Noche','Night','夜')]
    W=['Portfolio']+[T('Sobre mí','About me','プロフィール'),T('Aficiones','Interests','趣味'),T('Japón','Japan','日本'),T('Proyectos','Projects','プロジェクト')]
    rot=''.join(f'<span class="pal{" ja" if S.lang=="ja" and k else ""}{" til" if any(c in "íóÍÓ" for c in w) else ""}" data-k="{k}" style="--n:{len(w)}">'+''.join(f'<i style="--i:{n}">{"&nbsp;" if c==" " else c}</i>' for n,c in enumerate(w))+'</span>' for k,w in enumerate(W))
    caps=''.join(f'<a href="{href(p)}" data-peak="{i+1}" data-hora="{H[i]}" data-nom="{W[i+1]}"><b>{l}</b><span><em>{n}</em> {K[i]}</span></a>' for i,(p,n,alt,x,y,l) in enumerate(P))
    hit=''.join(f'<a href="{href(P[i][0])}" data-peak="{i+1}" tabindex="-1" aria-hidden="true"><polygon points="{q}"></polygon></a>' for i,q in enumerate(poly))
    from urllib.parse import quote as uq
    def masc(q): return 'data:image/svg+xml,'+uq(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1672 941" preserveAspectRatio="none"><filter id="f"><feGaussianBlur stdDeviation="26"/></filter><polygon points="{q}" filter="url(#f)"/></svg>',safe='')
    foco=''.join(f'<div class="foco" data-k="{i+1}"></div>' for i in range(4))
    fcss=f'.foco{{background-image:url({url("cumbres",2400)})}}'+''.join(f'.foco[data-k="{i+1}"]{{-webkit-mask-image:url("{masc(q)}");mask-image:url("{masc(q)}")}}' for i,q in enumerate(poly))
    KP=[('+333',T('seguidores en FISENCE en diez semanas','FISENCE followers in ten weeks','FISENCEのフォロワー増（10週間）'),'5th-essence','#resultados'),('+200',T('libros vendidos el primer mes','books sold in the first month','最初の1か月に売れた本'),'antoni-ruiz','#libro'),(T('15,5 mil','15.5K','1.55万'),T('visualizaciones en un solo reel','views on a single reel','1本のリールの再生数'),'antoni-ruiz','#reels'),('8',T('newsletters en cinco semanas','newsletters in five weeks','5週間のニュースレター'),'5th-essence','#email')]
    kp=''.join(f'<li><a href="{href(p,h)}"><b>{a}</b><span>{b}</span></a></li>' for a,b,p,h in KP)
    body=f'''<section class="cima" data-on="0" aria-labelledby="t-home"><div class="cielo" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
<div class="escena"><div class="astro" aria-hidden="true"><div class="sol"></div></div><div class="rot" aria-hidden="true">{rot}</div>
<div class="sierra">{img('cumbres','','(max-width:820px) 250vw, 105vw',True,want=2400)}{foco}<svg viewBox="0 0 1672 941" aria-hidden="true">{hit}</svg></div></div>
<div class="entra4" aria-hidden="true"><span></span><b></b></div>
<div class="pie4"><div class="yo"><h1 id="t-home">{T("Marketing digital, contenido y marca","Digital marketing, content &amp; brand","デジタルマーケティング、コンテンツ、ブランド")}</h1><p>{T("Arnau Ruiz Roca, en Barcelona. Elige una montaña.","Arnau Ruiz Roca, in Barcelona. Pick a mountain.","バルセロナのArnau Ruiz Rocaです。山を選んでください。")}</p></div><a class="btn pri" href="{href('trabajos')}">{T("Ver proyectos","See projects","プロジェクトを見る")}</a></div>
<nav class="cap4" aria-label="{T("Cuatro montañas, cuatro capítulos","Four mountains, four chapters","4つの山、4つの章")}">{caps}</nav></section>
<section class="wrap hola" aria-labelledby="t-hola"><figure>{img('arnau-retrato',T('Arnau Ruiz Roca de perfil, con gafas y chaqueta de cuero, en un taxi en Tokio','Arnau Ruiz Roca in profile, wearing glasses and a leather jacket, in a Tokyo taxi','東京のタクシーに乗る、眼鏡と革ジャケット姿のArnau Ruiz Rocaの横顔'),'(max-width:820px) 100vw, 34vw',want=1200)}</figure><div><h2 id="t-hola">{T("Soy Arnau. Decido qué contar, lo creo, lo publico y miro qué ha funcionado.","I’m Arnau. I decide what to say, make it, publish it and check what worked.","Arnauです。何を伝えるかを決め、つくり、公開し、成果を確かめます。")}</h2><p class="lead">{T("Trabajo en marketing digital en Barcelona. Hoy llevo cuatro marcas de perfumería y belleza; antes, una marca personal desde sus inicios y casi un año en Tokio.","I work in digital marketing in Barcelona. Today I run four fragrance and beauty brands; before that, a personal brand from its early days and most of a year in Tokyo.","バルセロナでデジタルマーケティングをしています。現在は香水・美容の4ブランドを担当。その前は、パーソナルブランドの立ち上げと、東京での約1年間。")}</p><ul class="kp">{kp}</ul></div></section>
<section class="wrap sec rule" id="ruta" aria-labelledby="t-sel"><h2 id="t-sel">{T("Proyectos seleccionados","Selected projects","主なプロジェクト")}</h2>{cards()}</section>'''
    return dict(title=T('Arnau Ruiz Roca | Marketing digital, contenido y marca','Arnau Ruiz Roca | Digital Marketing Portfolio','Arnau Ruiz Roca | デジタルマーケティング ポートフォリオ'),
      desc=T('Portfolio de Arnau Ruiz Roca, profesional de marketing digital, contenido y marca en Barcelona, con experiencia en Tokio.','Portfolio of Arnau Ruiz Roca, a digital marketing, content and brand professional in Barcelona with experience in Tokyo.','バルセロナ在住、東京での経験を持つデジタルマーケティング担当者、Arnau Ruiz Rocaのポートフォリオ。'),body=body,
      css=fcss+f'.site:has(.cima) .end{{--m:max(100vw,760px);border:0;padding-bottom:calc(var(--m)*.17);background:linear-gradient(transparent 70%,#0b0b0b),url({url("cumbres",2400)}) 50% calc(100% + var(--m)*.23)/var(--m) auto no-repeat #0b0b0b}}',h=2600)
LOGOS={'tandem':[('logo-magic','Màgic BDN Running'),('logo-fcb','FC Barcelona'),('logo-trrf','The Ricky Rubio Foundation')],'sports':[('logo-intersport','INTERSPORT')]}
def logos(k): return '<ul class="logos">'+''.join(f'<li>{img(n,a,"200px",want=400)}</li>' for n,a in LOGOS[k])+'</ul>'
MAGIC=lambda: ext('https://www.instagram.com/magicbdnrunning/','@magicbdnrunning')
JOBS=[('5th',2026,10,2026,12),('masia',2025,12,2026,9),('sports',2024,1,2025,8),('tandem',2023,5,2023,12),('l2',2022,11,2026,6)]
def quien():
    o=lambda y,m:(y-2022)*12+m-10+1
    I={'5th':('5th Essence Square','Community Manager',T('Redes, contenido, newsletters y campañas para FISENCE, 5th Essence y las boutiques de Montale y Mancera en Barcelona.','Social, content, newsletters and campaigns for FISENCE, 5th Essence and the Montale and Mancera boutiques in Barcelona.','FISENCE、5th Essence、バルセロナのMontaleとManceraのブティックのSNS、コンテンツ、ニュースレター、広告。'),'5th-essence'),
     'masia':('MASIA, Ginza',T('Servicio de sala y experiencia de marca','Front of house service and brand experience','ホールサービス・ブランド体験'),T('Restaurante catalán en Tokio. Durante parte de la estancia seguí colaborando en remoto con Learn2PF, por eso las fechas coinciden.','Catalan restaurant in Tokyo. I kept working remotely for Learn2PF for part of my stay, which is why the dates overlap.','東京のカタルーニャ料理店。滞在中の一部期間はLearn2PFの仕事もリモートで続けていたため、時期が重なっています。'),'masia'),
     'sports':('Sports Maresme / INTERSPORT',T('Asistente de marketing y ventas','Marketing and sales assistant','マーケティング・販売アシスタント'),T('Venta, visual merchandising y apoyo a promociones.','Sales, visual merchandising and support for promotions.','販売、ビジュアルマーチャンダイジング、プロモーションの補助。'),None),
     'tandem':('Tandem Projects',T('Prácticas de asistente de marketing','Marketing assistant intern','マーケティングアシスタント研修'),T('Llevé el Instagram de la Màgic BDN Running. También creatividades, programación de publicaciones y apoyo en eventos deportivos y campañas de Google Ads Display.','I ran the Màgic BDN Running Instagram. Also creative assets, post scheduling and support with sports events and Google Ads Display campaigns.','Màgic BDN RunningのInstagramを運用。クリエイティブ制作、投稿の予約、スポーツイベントとGoogle広告（ディスプレイ）の補助も担当。'),None),
     'l2':('Learn2PF',T('Apoyo de marketing digital y contenidos','Digital marketing and content support','デジタルマーケティング・コンテンツ支援'),T('Contenido, web, publicidad y comunicación para Antoni Ruiz, consultor y divulgador de FP. En Barcelona y en remoto desde Tokio.','Content, web, paid campaigns and communications for vocational-education consultant Antoni Ruiz. In Barcelona and remotely from Tokyo.','職業教育コンサルタント、アントニ・ルイスのコンテンツ、ウェブ、広告、広報。バルセロナと東京からのリモート。'),'antoni-ruiz')}
    rows=''
    for k,y1,m1,y2,m2 in JOBS:
        n,r,t,p=I[k]; now=k=='5th'
        when=month(y1,m1)+' – '+(T('actualidad','present','現在') if now else month(y2,m2))
        l=f'<a class="lnk" href="{href(p)}">{T("Ver","View","見る")}<span class="vh"> {n}</span></a>' if p else '<span>'+ext('https://tandemprojects.cat/es/','Web')+'<br>'+MAGIC()+'</span>' if k=='tandem' else '<span></span>'
        rows+=f'<li class="job{" now" if now else ""}"><span class="bar" style="grid-column: {o(y1,m1)} / {o(y2,m2)+1}" aria-hidden="true"></span><div class="tx"><div><h3>{n}</h3><p>{r}</p><p class="when">{when}</p></div><p>{t}</p>{l}</div></li>'
    yrs=''.join(f'<span style="grid-column: {c} / span {s}">{y}</span>' for y,c,s in ((2023,4,12),(2024,16,12),(2025,28,12),(2026,40,12)))
    P=[('antoni-ruiz',T('Pienso en el objetivo','I start from the goal','目的から考える'),T('Conecto contenido, campaña y canal con lo que el proyecto necesita conseguir.','I connect content, campaign and channel to what the project needs to achieve.','コンテンツ、広告、チャネルを、プロジェクトの目的につなげます。'),'Learn2PF'),('5th-essence',T('Adapto el mensaje','I adapt the message','メッセージを合わせる'),T('Cuatro marcas de perfumería con públicos, formatos y voces diferentes.','Four fragrance brands with different audiences, formats and voices.','顧客、形式、語り口の異なる4つの香水ブランド。'),'5th Essence Square'),('masia',T('Trabajo con personas','I work with people','人と働く'),T('Atención y comunicación multicultural en un restaurante de Tokio.','Service and cross-cultural communication at a restaurant in Tokyo.','東京のレストランでの接客と異文化コミュニケーション。'),'MASIA')]
    pr=''.join(f'<li><h3>{a}</h3><p>{b}</p><a class="lnk" href="{href(p)}">{T("Caso","See","事例：")} {c}</a></li>' for p,a,b,c in P)
    SK=[(T('Estrategia','Strategy','戦略'),T('Planificación editorial, análisis de resultados y reporting.','Editorial planning, performance analysis and reporting.','編集計画、結果分析、レポート。')),(T('Publicidad digital','Paid media','広告運用'),T('Meta Ads: unos 18 meses de experiencia en campañas en Learn2PF, y ahora en 5th Essence.','Meta Ads: around 18 months of campaign experience at Learn2PF, and now at 5th Essence.','Meta広告：Learn2PFで約18か月の運用経験、現在は5th Essenceで担当。')),(T('Creatividad','Creative','クリエイティブ'),'Canva, Illustrator, Figma'+T(' y edición de vídeo para reels.',' and video editing for reels.','、リール用の動画編集。')),(T('Canales','Channels','チャネル'),'Instagram, TikTok, LinkedIn, '+T('newsletters y web. SEO, Hootsuite y analítica digital.','newsletters and web. SEO, Hootsuite and digital analytics.','ニュースレター、ウェブ。SEO、Hootsuite、デジタル分析。')),(T('Estudios','Education','学歴'),T('Técnico superior en Marketing y Publicidad. Monlau, Barcelona, 2022 – 2024.','Higher vocational qualification in Marketing and Advertising. Monlau, Barcelona, 2022 – 2024.','マーケティング・広告 高等職業課程修了。Monlau（バルセロナ）、2022〜2024年。')),(T('Formación complementaria','Certifications','資格・研修'),'Google Ads Display, Hootsuite Platform.')]
    sk=''.join(f'<div><dt>{a}</dt><dd>{b}</dd></div>' for a,b in SK)
    body=f'''<section class="wrap hero"><div class="split" style="align-items:center"><div class="c7"><h1>{T("Marketing con curiosidad y criterio.","Marketing with curiosity and intent.","好奇心と判断力のマーケティング")}</h1>
<p class="lead">{T("Soy Arnau Ruiz Roca, técnico superior en Marketing y Publicidad. He trabajado en marketing integral, campañas digitales, contenido y comunicación de marcas. Actualmente gestiono la comunicación digital de varias cuentas del sector de la perfumería de autor en 5th Essence Square.","I’m Arnau Ruiz Roca, a digital marketing and content professional with experience in integrated marketing, paid campaigns and brand communication. I currently work in niche fragrance at 5th Essence Square.","Arnau Ruiz Rocaです。統合マーケティング、デジタル広告、コンテンツ、ブランドコミュニケーションに携わってきました。現在は5th Essence Squareで、ニッチフレグランス分野の複数アカウントのデジタルコミュニケーションを担当しています。")}</p>
<p class="lead mut" style="margin-top:14px">{T("Antes de volver a Barcelona, viví y trabajé en Tokio, donde aprendí a adaptarme rápido, a escuchar y a comunicarme con gente muy distinta.","Living and working in Tokyo taught me to adapt, listen and communicate across cultures.","バルセロナに戻る前は東京で暮らし、働きました。そこで、すばやく適応し、耳を傾け、さまざまな人と伝え合うことを学びました。")}</p>
<div class="btns" style="margin-top:28px"><a class="btn pri" href="#experiencia">{T("Ver mi experiencia","See my experience","経歴を見る")}</a>{cv_btns()}</div></div>
<figure class="c5">{img('arnau-retrato',T('Arnau Ruiz Roca de perfil, con gafas y chaqueta de cuero, en un taxi en Tokio','Arnau Ruiz Roca in profile, wearing glasses and a leather jacket, in a Tokyo taxi','東京のタクシーに乗る、眼鏡と革ジャケット姿のArnau Ruiz Rocaの横顔'),'(max-width:820px) 100vw, 40vw',True,'aspect-ratio:4/5;object-fit:cover;object-position:50% 30%;width:100%')}<figcaption class="cap">{T("Tokio, durante mi etapa en Japón.","Tokyo, during my time in Japan.","東京にて。日本で暮らしていた頃。")}</figcaption></figure></div></section>
<section class="wrap sec rule" aria-labelledby="t-como"><h2 id="t-como">{T("Cómo trabajo","How I work","仕事の進め方")}</h2><ul class="princ">{pr}</ul></section>
<section class="wrap sec rule" id="experiencia" aria-labelledby="t-xp"><h2 id="t-xp">{T("Experiencia","Experience","職歴")}</h2><div class="gantt"><div class="yrs" aria-hidden="true">{yrs}</div><ol>{rows}</ol></div></section>
{__import__("pages2").says()}
<section class="wrap sec rule" aria-labelledby="t-sk"><h2 id="t-sk">{T("Qué sé hacer","What I can do","できること")}</h2><dl class="skills">{sk}</dl></section>
<section class="wrap sec rule" aria-labelledby="t-id"><h2 id="t-id">{T("Idiomas","Languages","言語")}</h2><ul class="langs"><li><b lang="es">Hola</b><span>{T("Español, nativo","Spanish, native","スペイン語・母語")}</span></li><li><b lang="ca">Bon dia</b><span>{T("Catalán, nativo","Catalan, native","カタルーニャ語・母語")}</span></li><li><b lang="en">Hello</b><span>{T("Inglés, avanzado","English, advanced","英語・上級")}</span></li><li><b lang="ja">こんにちは</b><span>{T("Japonés, básico, aprendido allí","Japanese, basic, learned there","日本語・初級（現地で習得）")}</span></li></ul></section>{ridge("quien-soy")}'''
    return dict(title=T('Sobre mí | Arnau Ruiz Roca, marketing digital','About | Arnau Ruiz Roca, digital marketing','プロフィール | Arnau Ruiz Roca'),desc=T('Experiencia, habilidades e idiomas de Arnau Ruiz Roca: marketing integral, Meta Ads, contenido y comunicación de marca.','Experience, skills and languages of Arnau Ruiz Roca: integrated marketing, Meta Ads, content and brand communication.','Arnau Ruiz Rocaの職歴、スキル、言語。統合マーケティング、Meta広告、コンテンツ、ブランドコミュニケーション。'),body=body,h=3500)
# Tira de fotos: archivo, texto. Para añadir una, pasa el original por src/images.py y ponla aquí.
MM=data('mapamundi.json')
# Sitios del mapa de «Viajar»: clave, nombre, texto alternativo, imagen, origen en Unsplash (None = foto de Arnau). El origen es solo de control: no sale en la web.
SITIOS=[('japon',('Japón','Japan','日本'),('El monte Fuji entre nubes','Mount Fuji among the clouds','雲の中の富士山'),'viajes-fuji',None),
 ('tailandia',('Tailandia','Thailand','タイ'),('Gran Palacio, Bangkok','Grand Palace, Bangkok','バンコクの王宮'),'viajes-tailandia',None),
 ('kuwait',('Kuwait','Kuwait','クウェート'),('Las Kuwait Towers','The Kuwait Towers','クウェート・タワー'),'mapa-kuwait',('Masrur Rahman','RvBN5Maxg5c')),
 ('nyork',('Nueva York','New York','ニューヨーク'),('Manhattan','Manhattan','マンハッタン'),'mapa-nyork',('Fabien Bazanegue','fEdPmPFLhLw')),
 ('dominicana',('República Dominicana','Dominican Republic','ドミニカ共和国'),('Una playa del Caribe','A Caribbean beach','カリブ海のビーチ'),'mapa-dominicana',('Alexis Plasencia','tTHLZtGL4Os')),
 ('holanda',('Holanda','Netherlands','オランダ'),('Canal de Ámsterdam','Amsterdam canal','アムステルダムの運河'),'mapa-holanda',('Jonne Mäkikyrö','knbve9xxH4U')),
 ('belgica',('Bélgica','Belgium','ベルギー'),('Gante al anochecer','Ghent at dusk','夕暮れのゲント'),'mapa-belgica',('Christian Lue','bKYVb8IW_7U')),
 ('copenhague',('Copenhague','Copenhagen','コペンハーゲン'),('Nyhavn','Nyhavn','ニューハウン'),'mapa-copenhague',('Julia Cheperis','mEwH5vb1f6A')),
 ('paris',('París','Paris','パリ'),('Montmartre','Montmartre','モンマルトル'),'mapa-paris',('Jeff Frenette','NLrBr0KQRLg')),
 ('marsella',('Marsella','Marseille','マルセイユ'),('El Puerto Viejo','The Old Port','旧港'),'mapa-marsella',('Rémi Metin','VmiC2eitwBw')),
 ('alpes',('Alpes','Alps','アルプス'),('Cerca de Chamonix','Near Chamonix','シャモニー近郊'),'mapa-alpes',('Daniel J. Schwarz','XtNw_dYrLyQ')),
 ('pirineos',('Pirineos','Pyrenees','ピレネー山脈'),('San Juan de Plan, Huesca','San Juan de Plan, Spain','スペイン、サン・フアン・デ・プラン'),'mapa-pirineos',('Dina Spencer','Z3xzpCS_39Y')),
 ('milan',('Milán','Milan','ミラノ'),('El Duomo','The Duomo','ミラノ大聖堂'),'mapa-milan',('Caleb Stokes','xEQLO9EGu64')),
 ('roma',('Roma','Rome','ローマ'),('El Coliseo, al final de la calle','The Colosseum, at the end of the street','通りの先のコロッセオ'),'mapa-roma',('Jason Steele','bs_j7bVA8kQ')),
 ('bucarest',('Bucarest','Bucharest','ブカレスト'),('Palacio del Parlamento','Palace of the Parliament','国民の館'),'mapa-bucarest',('Liliana Moraru','nYfOXFVMSCk')),
 ('malta',('Malta','Malta','マルタ'),('La Valeta','Valletta','バレッタ'),'viajes-malta',None),
 ('tunez',('Túnez','Tunisia','チュニジア'),('Sidi Bou Said','Sidi Bou Said','シディ・ブ・サイド'),'mapa-tunez',('Ayoub Chebbi','sOYnDSB7clQ')),
 ('marruecos',('Marruecos','Morocco','モロッコ'),('Medina de Marrakech','Marrakech medina','マラケシュの旧市街'),'mapa-marruecos',('Mounir Abdi','oC8VCuNYKtE'))]
def mapamundi():
    def mapa(k,extra=''):
        m=MM[k]; pins=''
        for n,(c,nom,*_) in enumerate(SITIOS):
            z,x,y=MM['pin'][c]
            if z==k: pins+=f'<button type="button" class="mpin" data-s="{n}" style="left:{x}%;top:{y}%"'+f'><span>{T(*nom)}</span></button>'
        return f'<div class="mapam {k}" style="aspect-ratio:{m["W"]}/{m["H"]}"><svg viewBox="0 0 {m["W"]} {m["H"]}" aria-hidden="true"><path d="{m["all"]}" fill="#2b2a28"/><path d="{m["vis"]}" fill="#6d5a40"/></svg>{extra}{pins}</div>'
    mx,my,mw,mh=MM['marco']; marco=f'<i class="marco" style="left:{mx}%;top:{my}%;width:{mw}%;height:{mh}%" aria-hidden="true"></i>'
    fig=''
    for n,(c,nom,pie,im,au) in enumerate(SITIOS):
        fig+=f'<figure class="sit" data-n="{n}">{img(im,f"{T(*nom)}. {T(*pie)}","260px")}<figcaption class="d">{T(*nom)}</figcaption></figure>'
    return f'''<div class="mm"><div class="mapas">{mapa("mundo",marco)}{mapa("europa")}</div><div class="sits">{fig}</div></div>'''
# Fotos de Arnau para «Hacer fotos»: archivo y pie
ARTE=[('foto-kamakura', ('El Gran Buda de Kamakura', 'The Great Buddha of Kamakura', '鎌倉の大仏')),
 ('foto-ciervo', ('Un ciervo en Nara', 'A deer in Nara', '奈良の鹿')),
 ('foto-gokokuji', ('Puerta del templo Gokoku-ji, Tokio', 'Gate of Gokoku-ji temple, Tokyo', '東京・護国寺の門')),
 ('foto-ueno', ('Estanque Shinobazu, Ueno', 'Shinobazu Pond, Ueno', '上野・不忍池')),
 ('foto-cerezo', ('Cerezo en flor', 'Cherry blossom', '満開の桜')),
 ('foto-coche', ('Un coche en la calle', 'A car on the street', '街角の車')),
 ('foto-atardecer', ('Atardecer sobre la ciudad', 'Sunset over the city', '街に沈む夕日')),
 ('foto-arashiyama', ('Arashiyama, Kioto', 'Arashiyama, Kyoto', '京都・嵐山')),
 ('foto-todaiji', ('Tōdai-ji, Nara', 'Tōdai-ji, Nara', '奈良・東大寺')),
 ('foto-sin-cara', ('Sin Cara, en su tren', 'No-Face, on his train', '電車のカオナシ')),
 ('foto-fuji', ('El monte Fuji', 'Mount Fuji', '富士山')),
 ('foto-casa-jardin', ('Una casa entre árboles', 'A house among trees', '木々に囲まれた家')),
 ('foto-totoro', ('Totoro bajo el paraguas', 'Totoro under an umbrella', '傘をさすトトロ')),
 ('foto-puente', ('Puente rojo sobre el agua', 'Red bridge over the water', '水辺の赤い橋')),
 ('foto-rio', ('Campos junto al río', 'Fields by the river', '川沿いのグラウンド')),
 ('foto-casa', ('Una casa con pino', 'A house with a pine tree', '松のある家')),
 ('foto-shinchan', ('Tienda de Shin-chan', 'Shin-chan shop', 'クレヨンしんちゃんの店'))]
def lightbox(first=None):
    if not first and not ARTE: return ''
    return f'''<dialog class="lb" aria-label="{T("Foto ampliada","Enlarged photo","拡大写真")}"><div class="bar"><span data-cap></span><button type="button" class="ctl" data-x>{T("Cerrar","Close","閉じる")}</button></div><div class="zoom"><div class="hoja"><img src="{url(first or ARTE[0][0],1200)}" alt="">{MARCA if not first else ""}</div></div><div class="bar"><button type="button" class="ctl" data-p>← {T("Anterior","Previous","前へ")}</button><button type="button" class="ctl" data-z data-on="{T("Alejar","Zoom out","縮小")}" data-off="{T("Acercar","Zoom in","拡大")}">{T("Acercar","Zoom in","拡大")}</button><button type="button" class="ctl" data-nx>{T("Siguiente","Next","次へ")} →</button></div></dialog>'''
G={'foto-kamakura':'g','foto-atardecer':'g','foto-fuji':'g','foto-ueno':'w','foto-coche':'w'}  # tamaños en la galería: g grande, w apaisada
PORTADA=['foto-gokokuji','foto-kamakura','foto-cerezo','foto-arashiyama','foto-atardecer','foto-ciervo','foto-todaiji','foto-fuji','foto-sin-cara']  # mosaico de la página: la primera va en grande
MARCA='<small class="marca" aria-hidden="true">Arnau Ruiz Roca</small>'
def galeria():
    if not ARTE: return ''
    N=len(ARTE); pie=dict(ARTE); mos=''; li=''
    for k,n in enumerate(PORTADA):
        mas=f'<b>+{N-len(PORTADA)}</b>' if k==len(PORTADA)-1 else ''
        mos+=f'<span>{img(n,"","(max-width:820px) 50vw, 32vw" if k==0 else "(max-width:820px) 25vw, 16vw",want=640 if not S.canvas else 1200)}{MARCA}{mas}</span>'
    for n,c in ARTE:
        t=T(*c); k=G.get(n,''); li+=f'<li{f' class="{k}"' if k else ''}><button type="button" data-full="{url(n,1600)}" data-txt="{esc(t)}">{img(n,t,"(max-width:820px) 100vw, 50vw" if k else "(max-width:820px) 50vw, 25vw",want=1200)}<span>{t}</span>{MARCA}</button></li>'
    return f'''<button type="button" class="mosa js-only" data-gal aria-label="{T(f"Abrir la galería, {N} fotos",f"Open the gallery, {N} photos",f"ギャラリーを開く、{N}枚")}">{mos}</button>
<dialog class="gal" aria-labelledby="t-g"><div class="gb"><h2 id="t-g">{T("Fotos","Photos","写真")}</h2><span>{N}</span><button type="button" class="ctl" data-gx>{T("Cerrar","Close","閉じる")}</button></div><ul class="gr">{li}</ul></dialog>'''
# Libros de Arnau: (color, texto del lomo, autor debajo). El último grupo son los clásicos.
def LIBROS(): return [(T('Fantasía y ciencia ficción','Fantasy and science fiction','ファンタジーとSF'),[('#1f3b57',T('Brandon Sanderson','Brandon Sanderson','ブランドン・サンダースン'),''),('#7a2f27',T('Patrick Rothfuss','Patrick Rothfuss','パトリック・ロスファス'),''),('#e9dfcb',T('J. K. Rowling','J. K. Rowling','J・K・ローリング'),''),('#2d4a37',T('El señor de los anillos','The Lord of the Rings','指輪物語'),T('J. R. R. Tolkien','J. R. R. Tolkien','トールキン'))]),
 (T('Clásicos','Classics','古典'),[('#b98d55',T('El conde de Montecristo','The Count of Monte Cristo','モンテ・クリスト伯'),T('Alejandro Dumas','Alexandre Dumas','デュマ'))])]
FONDO={'deporte':'#c8401f','montana':'#24508a','viajar':'#2f86cf','fotos':'#e6d3b3','leer':'#17453b'}  # color de la pantalla al abrirse
# Iconos en 3D propios (src/iconos): docs/img/v2/app-*.webp
def ico(k): return f'<i class="ico"><img src="{url("app-"+k,512)}" alt="" width="512" height="512"></i>'
def libros():
    H=[250,232,218,262,244]; W=[74,66,60,84,92]; n=0; o=''
    for g,L in LIBROS():
        li=''
        for c,t,a in L:
            li+=f'<li style="--b:{c};--h:{H[n]}px;--w:{W[n]}px"'+(' class="cl"' if c in('#e9dfcb','#b98d55') else '')+f'><b>{t}</b>'+(f'<span>{a}</span>' if a else '')+'</li>'; n+=1
        o+=f'<div><ul>{li}</ul><p>{g}</p></div>'
    return f'<div class="balda">{o}</div>'
def aficiones():
    dep=lambda k,al,t,x,pos: f'<li><div class="fill">{img(k,al,"(max-width:820px) 100vw, 45vw",want=1024,style="object-position:"+pos)}</div><div class="dt2"><h3 class="d">{t}</h3><p>{x}</p></div></li>'
    vid=S.blobs.get('video/esqui.mp4','/_blob/esqui.mp4') if S.canvas else root()+'video/esqui.mp4'
    if S.canvas: S.used.add('video/esqui.mp4')
    # Fotos de Unsplash (licencia libre): 7JH2-xHTS-4 y 3i1V5rbBN0w. Para poner las de Arnau, cambia estos dos archivos.
    deporte=f'''<ul class="duel">{dep('deporte-futbol',T('Portería en un campo de césped artificial de noche, con el foco encendido','Goal on an artificial pitch at night under the floodlight','夜の人工芝グラウンド、照明に照らされたゴール'),T('Fútbol','Football','サッカー'),T('Jugar en equipo, leer el partido y correr por el compañero.','Playing as a team, reading the game and running for your teammate.','チームで戦い、試合を読み、仲間のために走る。'),'50% 52%')}{dep('deporte-jiujitsu',T('Dos personas entrenan jiu-jitsu a contraluz sobre el tatami','Two people training jiu-jitsu on the mat, backlit by the windows','窓からの逆光の中、畳の上で柔術の練習をする2人'),T('Jiu-jitsu','Jiu-jitsu','柔術'),T('Lo que más me engancha ahora. Pensar con calma bajo presión.','What has me hooked right now. Thinking calmly under pressure.','今いちばん夢中。プレッシャーの中で冷静に考える。'),'50% 38%')}<li class="ski"><div class="fill"><video src="{vid}" poster="{url('esqui',720)}" muted loop playsinline preload="none" aria-label="{T('Bajando una pista de esquí, vídeo sin sonido grabado por Arnau','Skiing down a slope, silent video filmed by Arnau','スキー場の斜面を滑り降りる、Arnau撮影の無音動画')}"></video></div><div class="dt2"><h3 class="d">{T('Esquí','Skiing','スキー')}</h3><p>{T('Mi plan de invierno. Aquí, bajando con el móvil en la mano.','My winter plan. Here, heading down with my phone in hand.','冬の楽しみ。スマートフォンを片手に滑っています。')}</p></div><button type="button" class="vps js-only" data-on="{T('Pausar el vídeo','Pause the video','動画を一時停止')}" data-off="{T('Reproducir el vídeo','Play the video','動画を再生')}" aria-label="{T('Reproducir el vídeo','Play the video','動画を再生')}"></button></li></ul>'''
    montana=f'''<div class="duo"><figure class="fill">{img('montana-nieve',T('Una persona de espaldas lleva un perro al hombro por un camino nevado','Someone seen from behind carries a dog on their shoulder along a snowy road','雪道で犬を肩に乗せて歩く人の後ろ姿'),'(max-width:820px) 100vw, 55vw')}</figure><figure class="fill">{img('montana-hito',T('Hito de piedras sobre una roca con musgo','Cairn on a mossy rock','苔むした岩の上に積まれた石のケルン'),'(max-width:820px) 100vw, 50vw')}</figure></div>'''
    japon_=f'''<a class="card wide" style="margin-top:clamp(28px,3.4vw,48px)" href="{href('japon')}"><span class="ph">{img('japon-bici-rio',T('Calle comercial de Tokio con rótulos de colores','Shopping street in Tokyo with colourful signs','色とりどりの看板が並ぶ東京の繁華街'),'(max-width:820px) 100vw, 40vw',style='object-position:50% 60%')}</span><span><span class="d" style="display:block">{T("Un viaje se convirtió en mi vida cotidiana","One trip became my everyday life","旅が日常になった")}</span><span class="fact" style="display:block">{T("Viví y trabajé en Tokio. Esa etapa tiene su propio capítulo.","I lived and worked in Tokyo. That period has a chapter of its own.","東京で暮らし、働きました。その日々は別の章で紹介しています。")}</span><span class="go" style="display:block">{T("Subir al tren","Board the train","電車に乗る")}</span></span></a>'''
    A=[('deporte',T('Deporte','Sport','スポーツ'),T("Lo que más me gusta. El fútbol se juega en equipo y el jiu-jitsu, cuerpo a cuerpo. Los dos me enseñan lo mismo: constancia, respeto y volver a intentarlo. Y en invierno, a esquiar.","What I love most. Football is played as a team, jiu-jitsu one-on-one. Both teach me the same: consistency, respect and trying again. And in winter, I ski.","いちばん好きなもの。サッカーはチームで、柔術は一対一で。どちらも教えてくれるのは、続けること、敬意、もう一度挑むこと。冬はスキーです。"),deporte),
     ('montana',T('Montaña','Mountains','山'),T("Me gusta recorrer montañas y descubrir nuevas rutas. De ahí nacen las cuatro cumbres de este portfolio.","I like walking in the mountains and finding new routes. That’s where the four peaks of this portfolio come from.","山を歩き、新しいルートを見つけるのが好きです。このポートフォリオの4つの峰もそこから生まれました。"),montana),
     ('viajar',T('Viajar','Travel','旅'),T("Me gusta mucho conocer sitios nuevos. Pasa por el mapa para ver dónde he estado.","I love getting to know new places. Move over the map to see where I have been.","新しい場所を知るのが大好きです。地図をたどって、訪れた場所をご覧ください。"),mapamundi()+japon_),
     ('fotos',T('Fotos','Photos','写真'),T("Me gusta la fotografía porque me sirve para recordar los sitios a los que viajo. Abre la galería para verlas todas.","I like photography because it helps me remember the places I travel to. Open the gallery to see them all.","写真が好きなのは、旅した場所を思い出させてくれるからです。ギャラリーを開くと、すべての写真を見られます。"),galeria())]
    A.append(('leer',T('Leer','Reading','読書'),T("Me encanta leer, sobre todo fantasía y ciencia ficción. Y algún clásico.","I love reading, mostly fantasy and science fiction. And the odd classic.","読書が大好きです。主にファンタジーとSF、ときどき古典も。"),libros()))
    dock=''.join(f'<li><a href="#{k}" data-app="{k}" style="--c:{FONDO[k]}">{ico(k)}<span>{n}</span></a></li>' for k,n,*_ in A)
    pan=''
    for i,(k,n,x,h) in enumerate(A):
        k2,n2=A[(i+1)%len(A)][:2]
        pan+=f'<section class="ap" id="{k}" aria-labelledby="t-{k}"><header><h2 id="t-{k}" tabindex="-1">{n}</h2><p class="lead">{x}</p></header>{h}<p class="sig js-only"><a href="#{k2}" data-app="{k2}">{T("Siguiente","Next","次へ")}: {n2} →</a></p></section>'
    body=f'''<section class="big">{img('japon-puente-arashiyama',T('Arnau de espaldas, con mochila, mirando un río entre montañas desde un puente','Arnau from behind with a backpack, looking at a river among mountains from a bridge','橋の上から山あいの川を眺める、バックパック姿のArnauの後ろ姿'),'(max-width:820px) 160vw, 70vw',True,'object-position:50% 62%',want=2400)}<div class="wrap"><h1>{T("Lo que me mueve","Beyond the screen","画面の外で")}</h1><p class="lead">{T("Esto es lo que llevo siempre abierto. Toca una y entra.","This is what I always keep open. Tap one and step in.","いつも開いているアプリです。ひとつ選んでください。")}</p></div></section>
<div class="wrap movil"><nav class="apps" aria-label="{T("Mis aficiones","My interests","私の趣味")}"><ul>{dock}</ul></nav>{pan}</div>{ridge("aficiones")}{lightbox()}'''
    return dict(title=T('Aficiones | Arnau Ruiz Roca','Interests | Arnau Ruiz Roca','趣味 | Arnau Ruiz Roca'),desc=T('Fútbol, jiu-jitsu, esquí, montaña, viajes, fotografía y lectura: lo que mueve a Arnau Ruiz Roca fuera del trabajo.','Football, jiu-jitsu, skiing, mountains, travel, photography and reading: what moves Arnau Ruiz Roca outside work.','サッカー、柔術、スキー、山、旅、写真、読書。仕事の外でArnau Ruiz Rocaを動かすもの。'),body=body,h=3900)
MATEU={'jp':('“One of his most notable achievements is his rapid progress in Japanese, which has enabled him to communicate effectively with colleagues, suppliers, and guests.”',('Uno de sus logros más destacados es su rápido progreso con el japonés, que le ha permitido comunicarse eficazmente con compañeros, proveedores y clientes.','','特筆すべき成果のひとつは日本語の急速な上達で、同僚や取引先、お客様と効果的に意思疎通できるようになりました。')),
 'adapt':('“He quickly adapted to the demanding standards of fine dining and has shown continuous improvement and a strong willingness to learn.”',('Se adaptó rápidamente a los exigentes estándares de la alta cocina y ha mostrado una mejora continua y muchas ganas de aprender.','','高級レストランの厳しい基準にすぐに適応し、継続的な成長と強い学習意欲を示してくれました。')),
 'masia':('“He maintains a positive attitude under pressure, consistently delivers excellent guest experiences, and responds to feedback with immediate and effective improvement.”',('Mantiene una actitud positiva bajo presión, ofrece de forma constante experiencias excelentes a los clientes y responde a las observaciones mejorando de forma inmediata y eficaz.','','プレッシャーの中でも前向きな姿勢を保ち、常にお客様に素晴らしい体験を提供し、指摘にはすぐに的確な改善で応えてくれます。'))}
def quote(k):
    q,t=MATEU[k]; tr=T(*t); who=T('Mateu Villaret, chef y propietario de MASIA','Mateu Villaret, chef and owner of MASIA','マテウ・ビジャレット、MASIAシェフ兼オーナー')
    tr=T(f' Traducción: «{tr}»','',f' 訳：「{tr}」')
    return f'<blockquote class="q"><p lang="en">{q}</p><footer>{who}{T('.','.','。')}{tr}</footer></blockquote>'
def credito():
    return T('Fotos','Photos','写真')+': MASIA / Diego Arenas, '+T('vía ','via ','出典：')+ext('https://guide.michelin.com/jp/en/tokyo-region/tokyo/restaurant/MASIA',T('Guía Michelin','Michelin Guide','ミシュランガイド'),'')+T(' e ',' and ','、')+ext('https://www.instagram.com/masia_tokyo/','Instagram','')+'.'
