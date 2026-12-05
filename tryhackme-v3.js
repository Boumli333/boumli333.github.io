// Traductions des noms. Colonnes : anglais (original)|fr|es|de|pt|it|nl|zh|ja|ru|hi|ko
const THM_COLS = ['en','fr','es','de','pt','it','nl','zh','ja','ru','hi','ko'];
const THM_NAMES = `
Networking…|Réseaux…|Redes…|Netzwerke…|Redes…|Reti…|Netwerken…|网络…|ネットワーク…|Сети…|नेटवर्किंग…|네트워킹…
Introductory Networking|Initiation aux réseaux|Introducción a las redes|Einführung in Netzwerke|Introdução a redes|Introduzione alle reti|Inleiding netwerken|网络入门|ネットワーク入門|Введение в сети|नेटवर्किंग परिचय|네트워크 입문
DNS in Detail|Le DNS en détail|DNS en detalle|DNS im Detail|DNS em detalhes|Il DNS in dettaglio|DNS in detail|DNS 详解|DNS詳解|DNS подробно|DNS विस्तार से|DNS 상세
HTTP in Detail|Le HTTP en détail|HTTP en detalle|HTTP im Detail|HTTP em detalhes|HTTP in dettaglio|HTTP in detail|HTTP 详解|HTTP詳解|HTTP подробно|HTTP विस्तार से|HTTP 상세
OWASP Top 10…|Top 10 OWASP…|Top 10 de OWASP…|OWASP Top 10…|Top 10 da OWASP…|Top 10 OWASP…|OWASP Top 10…|OWASP 十大风险…|OWASPトップ10…|Топ-10 OWASP…|OWASP शीर्ष 10…|OWASP 톱 10…
Web Security…|Sécurité web…|Seguridad web…|Websicherheit…|Segurança web…|Sicurezza web…|Webbeveiliging…|Web 安全…|Webセキュリティ…|Веб-безопасность…|वेब सुरक्षा…|웹 보안…
Neighbour|Voisin|Vecino|Nachbar|Vizinho|Vicino|Buur|邻居|隣人|Сосед|पड़ोसी|이웃
Blog|Blogue|Bitácora|Blog|Blog|Blog|Blog|博客|ブログ|Блог|ब्लॉग|블로그
Security Analys…|Analyste sécu…|Analista de seg…|Sicherheitsanalys…|Analista de seg…|Analista della sic…|Securityanalist…|安全分析…|セキュリティ分析…|Аналитик безоп…|सुरक्षा विश्ले…|보안 분석…
SOC Role in Blue Team|Le rôle du SOC dans la Blue Team|El papel del SOC en el equipo azul|Die Rolle des SOC im Blue Team|O papel do SOC no time azul|Il ruolo del SOC nel Blue Team|De rol van het SOC in het blue team|SOC 在蓝队中的角色|ブルーチームにおけるSOCの役割|Роль SOC в синей команде|ब्लू टीम में SOC की भूमिका|블루팀에서 SOC의 역할
Detecting Web…|Détection web…|Detección web…|Web-Erkennung…|Detecção web…|Rilevamento web…|Webdetectie…|检测 Web…|Web検知…|Обнаружение веб-…|वेब पहचान…|웹 탐지…
Just a VPN Login|Juste une connexion VPN|Solo un inicio de sesión VPN|Nur ein VPN-Login|Apenas um login de VPN|Solo un accesso VPN|Gewoon een VPN-login|只是一次 VPN 登录|ただのVPNログイン|Всего лишь вход по VPN|बस एक VPN लॉगिन|그저 VPN 로그인
SOC L2 Alert…|Alerte SOC niveau 2…|Alerta SOC nivel 2…|SOC-L2-Alarm…|Alerta SOC nível 2…|Allerta SOC livello 2…|SOC L2-melding…|SOC 二级告警…|SOC L2アラート…|Оповещение SOC L2…|SOC L2 अलर्ट…|SOC L2 경보…
SOC…|SOC…|SOC…|SOC…|SOC…|SOC…|SOC…|安全运营中心…|SOC…|SOC…|SOC…|SOC…
Defensive…|Défensif…|Defensiva…|Defensive…|Defensiva…|Difensiva…|Defensieve…|防御…|防御…|Защитная…|रक्षात्मक…|방어…
Splunk: Explorin…|Splunk : explor…|Splunk: explor…|Splunk: Erkund…|Splunk: explor…|Splunk: esplor…|Splunk: verken…|Splunk：探索…|Splunk：探索…|Splunk: изучаем…|Splunk: खोज…|Splunk: 탐색…
Monitoring Active Directory|Surveiller Active Directory|Monitorización de Active Directory|Active Directory überwachen|Monitoramento do Active Directory|Monitorare Active Directory|Active Directory monitoren|监控活动目录|Active Directoryの監視|Мониторинг Active Directory|Active Directory की निगरानी|Active Directory 모니터링
Entra ID Monitoring|Surveiller Entra ID|Monitorización de Entra ID|Entra ID überwachen|Monitoramento do Entra ID|Monitorare Entra ID|Entra ID monitoren|监控 Entra ID|Entra IDの監視|Мониторинг Entra ID|Entra ID की निगरानी|Entra ID 모니터링
Exploring Wazuh|Explorer Wazuh|Explorando Wazuh|Wazuh erkunden|Explorando o Wazuh|Esplorare Wazuh|Wazuh verkennen|探索 Wazuh|Wazuhを探る|Изучаем Wazuh|Wazuh की खोज|Wazuh 살펴보기
Threat Hunting:…|Chasse aux menaces :…|Caza de amenazas:…|Bedrohungssuche:…|Caça a ameaças:…|Caccia alle minacce:…|Dreigingsjacht:…|威胁狩猎：…|脅威ハンティング：…|Поиск угроз:…|खतरों की खोज:…|위협 헌팅:…
Accessing a…|Accéder à un…|Acceder a un…|Zugriff auf ein…|Acessando um…|Accedere a un…|Toegang tot een…|访问一个…|アクセスする…|Доступ к…|एक्सेस करना…|접근하기…
Key Artifacts fo…|Artefacts clés po…|Artefactos clave pa…|Wichtige Artefakte fü…|Artefatos-chave pa…|Artefatti chiave pe…|Belangrijke artefacten vo…|关键痕迹…|重要アーティファクト…|Ключевые артефакты дл…|प्रमुख आर्टिफ़ैक्ट…|핵심 아티팩트…
Introduction to…|Introduction à…|Introducción a…|Einführung in…|Introdução a…|Introduzione a…|Inleiding tot…|…入门|…入門|Введение в…|…का परिचय|… 입문
Inside a Comput…|Dans un ordina…|Dentro de un orden…|Im Inneren eines Comput…|Por dentro de um comput…|Dentro un comput…|Binnenin een comput…|计算机内部…|コンピュータの内部…|Внутри компьют…|कंप्यूटर के अंदर…|컴퓨터 내부…
Linux…|Linux…|Linux…|Linux…|Linux…|Linux…|Linux…|Linux 系统…|リナックス…|Линукс…|लिनक्स…|리눅스…
Windows…|Windows…|Windows…|Windows…|Windows…|Windows…|Windows…|Windows 系统…|ウィンドウズ…|Виндовс…|विंडोज़…|윈도우…
REmux The Tmux|Remixer Tmux|Remezclando Tmux|Tmux neu gemischt|Remixando o Tmux|Remix di Tmux|Tmux geremixt|重玩 Tmux|Tmuxを使いこなす|Ремикс Tmux|Tmux का रीमिक्स|Tmux 리믹스
Data…|Données…|Datos…|Daten…|Dados…|Dati…|Data…|数据…|データ…|Данные…|डेटा…|데이터…
Data Encoding|Encodage des données|Codificación de datos|Datenkodierung|Codificação de dados|Codifica dei dati|Datacodering|数据编码|データのエンコード|Кодирование данных|डेटा एन्कोडिंग|데이터 인코딩
Cryptography…|Cryptographie…|Criptografía…|Kryptografie…|Criptografia…|Crittografia…|Cryptografie…|密码学…|暗号技術…|Криптография…|क्रिप्टोग्राफ़ी…|암호학…
W1seGuy|P'tit malin|Listillo|Schlaumeier|Espertinho|Sapientone|Wijsneus|聪明人|知恵者|Умник|होशियार|똑똑이
Python Basics|Les bases de Python|Fundamentos de Python|Python-Grundlagen|Fundamentos de Python|Basi di Python|Python-basis|Python 基础|Pythonの基礎|Основы Python|Python की बुनियाद|Python 기초
AI Threat…|Menaces IA…|Amenazas de IA…|KI-Bedrohung…|Ameaças de IA…|Minacce IA…|AI-dreiging…|AI 威胁…|AIの脅威…|Угрозы ИИ…|AI खतरे…|AI 위협…
AI Security Path…|Parcours sécurité IA…|Ruta de seguridad de IA…|Lernpfad KI-Sicherheit…|Trilha de segurança de IA…|Percorso sicurezza IA…|Leerpad AI-security…|AI 安全学习路径…|AIセキュリティパス…|Курс безопасности ИИ…|AI सुरक्षा पथ…|AI 보안 경로…
AI Security…|Sécurité de l'IA…|Seguridad de la IA…|KI-Sicherheit…|Segurança de IA…|Sicurezza dell'IA…|AI-beveiliging…|AI 安全…|AIセキュリティ…|Безопасность ИИ…|AI सुरक्षा…|AI 보안…
Agent Design|Conception d'agents|Diseño de agentes|Agentendesign|Design de agentes|Progettazione di agenti|Agentontwerp|智能体设计|エージェント設計|Проектирование агентов|एजेंट डिज़ाइन|에이전트 설계
Agent Discovery|Découverte d'agents|Descubrimiento de agentes|Agentenerkennung|Descoberta de agentes|Scoperta degli agenti|Agentdetectie|智能体发现|エージェントの発見|Обнаружение агентов|एजेंट खोज|에이전트 탐색
CupidBot|Robot Cupidon|Bot Cupido|Amor-Bot|Robô Cupido|Bot Cupido|Cupidobot|丘比特机器人|キューピッドボット|Бот-купидон|क्यूपिड बॉट|큐피드 봇
Training Impact …|Impact de la formation …|Impacto de la formación …|Wirkung der Schulung …|Impacto do treinamento …|Impatto della formazione …|Effect van training …|培训影响…|トレーニングの効果…|Эффект обучения …|प्रशिक्षण का प्रभाव…|교육 효과…
Search Skills|Techniques de recherche|Técnicas de búsqueda|Suchtechniken|Técnicas de busca|Tecniche di ricerca|Zoekvaardigheden|搜索技能|検索スキル|Навыки поиска|खोज कौशल|검색 기술
Careers in Cyber|Métiers de la cybersécurité|Profesiones en ciberseguridad|Berufe in der Cybersicherheit|Carreiras em cibersegurança|Carriere nella cybersicurezza|Loopbanen in cybersecurity|网络安全职业|サイバー業界のキャリア|Карьера в кибербезопасности|साइबर में करियर|사이버 보안 직업
Starting Out In Cyber Sec|Débuter en cybersécurité|Primeros pasos en ciberseguridad|Einstieg in die Cybersicherheit|Começando em cibersegurança|Iniziare nella cybersicurezza|Starten in cybersecurity|网络安全起步|サイバーセキュリティ入門|Первые шаги в кибербезопасности|साइबर सुरक्षा की शुरुआत|사이버 보안 첫걸음
Hack2Win: How…|Pirater pour gagner : comment…|Hackea para ganar: cómo…|Hacken und gewinnen: Wie…|Hackeie para ganhar: como…|Hackera per vincere: come…|Hacken om te winnen: hoe…|黑客赢奖：如何…|ハックして勝つ：方法…|Взламывай и побеждай: как…|हैक करके जीतें: कैसे…|해킹하고 우승: 방법…
Offensive…|Offensif…|Ofensiva…|Offensive…|Ofensiva…|Offensiva…|Offensieve…|进攻…|攻撃…|Наступательная…|आक्रामक…|공격…
Advent of Cyber…|Calendrier de l'Avent cyber…|Adviento cibernético…|Cyber-Advent…|Advento cibernético…|Avvento cyber…|Cyberadvent…|网络安全降临节…|サイバー・アドベント…|Кибер-адвент…|साइबर एडवेंट…|사이버 어드벤트…
Adventure Time|L'heure de l'aventure|Hora de aventuras|Abenteuerzeit|Hora de aventura|Ora di avventura|Avonturentijd|探险时光|アドベンチャー・タイム|Время приключений|रोमांच का समय|모험의 시간
0day|Faille zero-day|Día cero|Zero-Day|Dia zero|Giorno zero|Zeroday|零日漏洞|ゼロデイ|Нулевой день|ज़ीरो-डे|제로데이
Anonforce|Force anonyme|Fuerza anónima|Anonyme Truppe|Força anônima|Forza anonima|Anonieme macht|匿名力量|アノンフォース|Анонимная сила|गुमनाम बल|익명 부대
Agent Sudo|Agent Sudo|Agente Sudo|Agent Sudo|Agente Sudo|Agente Sudo|Agent Sudo|Sudo 特工|エージェントSudo|Агент Sudo|एजेंट Sudo|에이전트 Sudo
Anthem|Hymne|Himno|Hymne|Hino|Inno|Volkslied|颂歌|アンセム|Гимн|गान|찬가
Anonymous|Anonyme|Anónimo|Anonym|Anônimo|Anonimo|Anoniem|匿名者|アノニマス|Аноним|गुमनाम|익명
Anonymous…|Anonyme…|Anónimo…|Anonym…|Anônimo…|Anonimo…|Anoniem…|匿名…|匿名の…|Аноним…|गुमनाम…|익명…
Aster|Astère|Áster|Aster|Áster|Astro|Aster|紫菀|アスター|Астра|एस्टर|애스터
Crocc Crew|La bande des crocos|La banda del cocodrilo|Die Kroko-Bande|A turma do crocodilo|La banda dei coccodrilli|De krokobende|鳄鱼帮|ワニ軍団|Банда крокодилов|मगरमच्छ टोली|악어 패거리
Capture Returns|Le retour de la capture|El regreso de la captura|Die Rückkehr der Erfassung|O retorno da captura|Il ritorno della cattura|De terugkeer van de vangst|夺旗归来|キャプチャーの帰還|Возвращение захвата|कैप्चर की वापसी|캡처의 귀환
Basic Pentesting|Test d'intrusion : les bases|Pentesting básico|Pentesting-Grundlagen|Pentest básico|Penetration test di base|Basis pentesten|渗透测试基础|ペンテスト基礎|Основы пентеста|बुनियादी पेनटेस्टिंग|기초 모의 침투
Biohazard|Danger biologique|Riesgo biológico|Biogefahr|Risco biológico|Rischio biologico|Biogevaar|生化危机|バイオハザード|Биологическая угроза|जैविक खतरा|생물학적 위험
Blueprint|Plan détaillé|Plano|Blaupause|Planta|Progetto|Blauwdruk|蓝图|設計図|Чертёж|ख़ाका|청사진
Blue|Bleu|Azul|Blau|Azul|Blu|Blauw|蓝色|ブルー|Синий|नीला|블루
Boiler CTF|CTF Chaudière|CTF Caldera|Kessel-CTF|CTF Caldeira|CTF Caldaia|Ketel-CTF|锅炉夺旗赛|ボイラーCTF|CTF «Котёл»|बॉयलर CTF|보일러 CTF
Borderlands|Terres frontalières|Tierras fronterizas|Grenzland|Terras fronteiriças|Terre di confine|Grensland|无主之地|国境地帯|Пограничье|सीमावर्ती भूमि|국경지대
Bolt|Éclair|Rayo|Blitz|Raio|Fulmine|Bliksem|闪电|ボルト|Молния|बिजली|번개
Red Queen…|Reine rouge…|Reina roja…|Rote Königin…|Rainha vermelha…|Regina rossa…|Rode koningin…|红皇后…|赤の女王…|Красная королева…|लाल रानी…|붉은 여왕…
Vulnerabilities…|Vulnérabilités…|Vulnerabilidades…|Schwachstellen…|Vulnerabilidades…|Vulnerabilità…|Kwetsbaarheden…|漏洞…|脆弱性…|Уязвимости…|कमज़ोरियाँ…|취약점…
Spring AI: CVE-…|Spring AI : CVE-…|Spring AI: CVE-…|Spring AI: CVE-…|Spring AI: CVE-…|Spring AI: CVE-…|Spring AI: CVE-…|Spring AI 漏洞：CVE-…|Spring AIの脆弱性：CVE-…|Уязвимость Spring AI: CVE-…|Spring AI की खामी: CVE-…|Spring AI 취약점: CVE-…
Web Framework…|Framework web…|Framework web…|Web-Framework…|Framework web…|Framework web…|Webframework…|Web 框架…|Webフレームワーク…|Веб-фреймворк…|वेब फ़्रेमवर्क…|웹 프레임워크…
Bypass Disable…|Contourner la désactiv…|Eludir la desactiv…|Deaktivierung umgeh…|Contornar a desativ…|Aggirare la disattiv…|Uitschakeling omzeil…|绕过禁用…|無効化の回避…|Обход отключ…|निष्क्रियता बायपास…|비활성화 우회…
Sudo Security…|Sécurité de Sudo…|Seguridad de Sudo…|Sudo-Sicherheit…|Segurança do Sudo…|Sicurezza di Sudo…|Sudo-beveiliging…|Sudo 安全…|Sudoのセキュリティ…|Безопасность Sudo…|Sudo सुरक्षा…|Sudo 보안…
Sudo Buffer…|Tampon de Sudo…|Búfer de Sudo…|Sudo-Puffer…|Buffer do Sudo…|Buffer di Sudo…|Sudo-buffer…|Sudo 缓冲区…|Sudoのバッファ…|Буфер Sudo…|Sudo बफ़र…|Sudo 버퍼…
Baron Samedit|Le Baron Samedit|Barón Samedit|Baron Samedit|Barão Samedit|Barone Samedit|Baron Samedit|萨梅迪男爵|サメディ男爵|Барон Самедит|बैरन समेडिट|사메디 남작
OverlayFS - CVE…|OverlayFS - faille CVE…|OverlayFS - fallo CVE…|OverlayFS - Lücke CVE…|OverlayFS - falha CVE…|OverlayFS - falla CVE…|OverlayFS - lek CVE…|OverlayFS 漏洞 - CVE…|OverlayFSの脆弱性 - CVE…|Уязвимость OverlayFS - CVE…|OverlayFS खामी - CVE…|OverlayFS 취약점 - CVE…
Polkit: CVE-202…|Polkit : faille CVE-202…|Polkit: fallo CVE-202…|Polkit: Lücke CVE-202…|Polkit: falha CVE-202…|Polkit: falla CVE-202…|Polkit: lek CVE-202…|Polkit 漏洞：CVE-202…|Polkitの脆弱性：CVE-202…|Уязвимость Polkit: CVE-202…|Polkit खामी: CVE-202…|Polkit 취약점: CVE-202…
AttackerKB|Base de savoir de l'attaquant|Base de conocimiento del atacante|Angreifer-Wissensdatenbank|Base de conhecimento do atacante|Base di conoscenza dell'attaccante|Kennisbank van de aanvaller|攻击者知识库|攻撃者ナレッジベース|База знаний атакующего|हमलावर ज्ञानकोश|공격자 지식 베이스
Hydra|Hydre|Hidra|Hydra|Hidra|Idra|Hydra|九头蛇|ヒドラ|Гидра|हाइड्रा|히드라
Metasploit:…|Metasploit :…|Metasploit:…|Metasploit:…|Metasploit:…|Metasploit:…|Metasploit:…|Metasploit 框架：…|メタスプロイト：…|Метасплойт:…|मेटास्प्लॉइट:…|메타스플로잇:…
History of…|Histoire des…|Historia de…|Geschichte der…|História de…|Storia di…|Geschiedenis van…|…的历史|…の歴史|История…|…का इतिहास|…의 역사
Basic Malware RE|Rétro-ingénierie de malwares : les bases|Ingeniería inversa básica de malware|Grundlagen Malware-Reverse-Engineering|Engenharia reversa básica de malware|Reverse engineering di base del malware|Basis reverse engineering van malware|恶意软件逆向基础|マルウェア解析の基礎|Основы реверса вредоносов|बुनियादी मैलवेयर रिवर्स इंजीनियरिंग|악성코드 리버싱 기초
Attacktive…|Annuaire attaqué…|Directorio atacado…|Angegriffenes Verzeichnis…|Diretório atacado…|Directory sotto attacco…|Aangevallen directory…|攻击目录…|攻撃ディレクトリ…|Атакуемый каталог…|हमलावर डायरेक्टरी…|공격 디렉터리…
Wi-Fi…|Wi-Fi…|Wi-Fi…|WLAN…|Wi-Fi…|Wi-Fi…|Wifi…|无线网络…|無線LAN…|Вай-фай…|वाई-फ़ाई…|와이파이…
Attacking ICS…|Attaque de systèmes industriels…|Ataque a sistemas industriales…|Angriff auf Industriesteuerungen…|Ataque a sistemas industriais…|Attacco ai sistemi industriali…|Aanval op industriële systemen…|攻击工控系统…|産業制御システムへの攻撃…|Атака на АСУ ТП…|औद्योगिक प्रणालियों पर हमला…|산업 제어 시스템 공격…
Phantom Fob|Télécommande fantôme|Llave fantasma|Phantom-Funkschlüssel|Chaveiro fantasma|Telecomando fantasma|Spooksleutel|幽灵遥控钥匙|幻のキーフォブ|Призрачный брелок|भूतिया रिमोट चाबी|유령 스마트키
Sapphire League|Ligue Saphir|Liga Zafiro|Saphir-Liga|Liga Safira|Lega Zaffiro|Saffierliga|蓝宝石联赛|サファイアリーグ|Сапфировая лига|नीलम लीग|사파이어 리그
Webbed|Pris dans la toile|Atrapado en la red|Im Netz|Preso na teia|Nella ragnatela|In het web|蛛网缠身|クモの巣|В паутине|जाल में|거미줄
Advent of Cyber 3|Avent cyber 3|Adviento cibernético 3|Cyber-Advent 3|Advento cibernético 3|Avvento cyber 3|Cyberadvent 3|网络安全降临节 3|サイバー・アドベント3|Кибер-адвент 3|साइबर एडवेंट 3|사이버 어드벤트 3
Platinum League|Ligue Platine|Liga Platino|Platin-Liga|Liga Platina|Lega Platino|Platinaliga|铂金联赛|プラチナリーグ|Платиновая лига|प्लैटिनम लीग|플래티넘 리그
Session Held|Session tenue|Sesión mantenida|Sitzung gehalten|Sessão mantida|Sessione mantenuta|Sessie behouden|会话保持|セッション維持|Сессия удержана|सत्र कायम|세션 유지
Christmas 2019|Noël 2019|Navidad 2019|Weihnachten 2019|Natal 2019|Natale 2019|Kerst 2019|2019 圣诞节|クリスマス2019|Рождество 2019|क्रिसमस 2019|크리스마스 2019
SOC Level-Up|Montée en niveau SOC|Subida de nivel SOC|SOC-Aufstieg|Subida de nível SOC|Salto di livello SOC|SOC-niveau omhoog|SOC 升级|SOCレベルアップ|Повышение уровня SOC|SOC स्तर उन्नति|SOC 레벨 업
7 Day Streak|Série de 7 jours|Racha de 7 días|7-Tage-Serie|Sequência de 7 dias|Serie di 7 giorni|Reeks van 7 dagen|连续 7 天|7日連続|Серия 7 дней|लगातार 7 दिन|7일 연속
3 Day Streak|Série de 3 jours|Racha de 3 días|3-Tage-Serie|Sequência de 3 dias|Serie di 3 giorni|Reeks van 3 dagen|连续 3 天|3日連続|Серия 3 дня|लगातार 3 दिन|3일 연속
Cyber Ready|Prêt pour le cyber|Listo para la ciberseguridad|Bereit für Cyber|Pronto para o cyber|Pronto per il cyber|Klaar voor cyber|网络安全就绪|サイバー準備完了|Готов к киберзадачам|साइबर के लिए तैयार|사이버 준비 완료
First Four|Les quatre premiers|Los primeros cuatro|Die ersten vier|Os quatro primeiros|I primi quattro|De eerste vier|首个四连|最初の4つ|Первая четвёрка|पहले चार|첫 네 개
`.trim().split('\n').reduce((m, line) => { const c = line.split('|'); m[c[0]] = c; return m; }, {});

// niveaux (i, e, m, h, x) puis unité « minutes »
const THM_LEVELS = {
  fr:["Info","Facile","Moyen","Difficile","Extrême","min"], en:["Info","Easy","Medium","Hard","Insane","min"],
  es:["Informativa","Fácil","Media","Difícil","Extrema","min"], de:["Info","Leicht","Mittel","Schwer","Extrem","Min."],
  pt:["Informativa","Fácil","Média","Difícil","Extrema","min"], it:["Informativa","Facile","Media","Difficile","Estrema","min"],
  nl:["Info","Makkelijk","Gemiddeld","Moeilijk","Extreem","min"], zh:["资讯","简单","中等","困难","极难","分钟"],
  ja:["情報","初級","中級","上級","最難関","分"], ru:["Инфо","Лёгкая","Средняя","Сложная","Безумная","мин"],
  hi:["जानकारी","आसान","मध्यम","कठिन","अति कठिन","मिनट"], ko:["정보","쉬움","보통","어려움","극악","분"],
};
function thmName(en){ const row = THM_NAMES[en]; return (row && row[THM_COLS.indexOf(getLang())]) || en; }
// Page TryHackMe. Salles transcrites depuis des captures du profil ("…" = titre coupé sur la capture).
// Une salle : "Titre~niveau~minutes" (i = Info, e = Easy, m = Medium, h = Hard, x = Insane)
const THM_THEMES = [ // [compétences, salles] — même ordre que les thèmes traduits plus bas
 [["1.1","3.3"],["Networking…~e~60","Introductory Networking~e~20"]],
 [["1.3","2.1"],["DNS in Detail~e~45","HTTP in Detail~e~30"]],
 [["3.5","3.2"],["OWASP Top 10…~e~30","Web Security…~e~60","Neighbour~e~4","Blog~m~75"]],
 [["1.2","3.4"],["Security Analys…~e~15","SOC Role in Blue Team~e~30","Detecting Web…~e~60","Just a VPN Login~e~45","SOC L2 Alert…~e~45","SOC…~e~45","Defensive…~e~45"]],
 [["3.4","3.2"],["Splunk: Explorin…~m~60","Monitoring Active Directory~m~60","Entra ID Monitoring~m~60","Exploring Wazuh~m~60","Threat Hunting:…~e~60","Accessing a…~m~60","Key Artifacts fo…~m~60","Introduction to…~e~60"]],
 [["1.1","3.3"],["Inside a Comput…~e~45","Linux…~e~15","Windows…~i~30","Windows…~i~30","REmux The Tmux~i~30"]],
 [["2.3","3.1"],["Data…~e~45","Data Encoding~e~45","Cryptography…~e~45","W1seGuy~e~30"]],
 [["2.1"],["Python Basics~e~80"]],
 [["3.5"],["AI Threat…~e~15","AI Security Path…~i~1","AI Security…~e~30","Agent Design~e~45","Agent Discovery~e~30","CupidBot~e~60"]],
 [["1.6"],["Training Impact …~i~30","Search Skills~e~15","Careers in Cyber~e~10","Starting Out In Cyber Sec~e~10","Hack2Win: How…~i~5","Offensive…~e~15"]],
 [["1.6","3.4"],["Advent of Cyber…~e~45","Advent of Cyber…~e~45","Advent of Cyber…~e~1440"]],
 [["3.4"],["Adventure Time~h~120","0day~m~75","Anonforce~e~45","Agent Sudo~e~45","Anthem~e~45","Anonymous~m~75","Anonymous…~h~120","Aster~m~75","Crocc Crew~x~180","Capture Returns~h~240","Basic Pentesting~e~45","Biohazard~m~75","Blueprint~e~45","Blue~e~30","Boiler CTF~m~75","Borderlands~h~120","Bolt~e~45","Red Queen…~e~45"]],
 [["2.2","3.5"],["Vulnerabilities…~e~20","Spring AI: CVE-…~m~45","Web Framework…~m~60","Bypass Disable…~i~60","Sudo Security…~i~30","Sudo Buffer…~i~30","Baron Samedit~i~30","OverlayFS - CVE…~i~30","Polkit: CVE-202…~i~30"]],
 [["3.4"],["AttackerKB~e~45","Hydra~e~45","Metasploit:…~e~30"]],
 [["3.3"],["History of…~i~30","Basic Malware RE~m~75"]],
 [["3.3","3.4"],["Attacktive…~m~75","Wi-Fi…~e~60","Attacking ICS…~e~45","Phantom Fob~m~60"]],
];
const THM_BADGES = ["Sapphire League","Webbed","Blue","Advent of Cyber 3","Platinum League","Session Held","Christmas 2019","SOC Level-Up","7 Day Streak","3 Day Streak","Cyber Ready","First Four"];
const THM_SKILLS = [["1.1","1.2","1.3","1.4","1.5","1.6"],["2.1","2.2","2.3"],["3.1","3.2","3.3","3.4","3.5"]];

// ui : profil, badges, salles, compétences, aucune salle, voir le profil, salles (compteur), points, note
const THM_TEXT = {
fr:{ui:["MON PROFIL","BADGES","SALLES COMPLÉTÉES","COMPÉTENCES DU BTS SIO","Aucune salle reliée pour le moment.","VOIR LE PROFIL","SALLES","POINTS","Les titres suivis de « … » sont abrégés."],
blocks:["Bloc n° 1 — Support et mise à disposition de services informatiques","Bloc n° 2 — Conception et développement d’applications (SLAM)","Bloc n° 3 — Cybersécurité des services informatiques (SLAM)"],
skills:["Gérer le patrimoine informatique","Répondre aux incidents et aux demandes d’assistance et d’évolution","Développer la présence en ligne de l’organisation","Travailler en mode projet","Mettre à disposition des utilisateurs un service informatique","Organiser son développement professionnel","Concevoir et développer une solution applicative","Assurer la maintenance corrective ou évolutive d’une solution applicative","Gérer les données","Protéger les données à caractère personnel","Préserver l’identité numérique de l’organisation","Sécuriser les équipements et les usages des utilisateurs","Garantir la disponibilité, l’intégrité et la confidentialité des services informatiques et des données de l’organisation face à des cyberattaques","Assurer la cybersécurité d’une solution applicative et de son développement"],
themes:["Réseaux|Bases et fonctionnement des réseaux informatiques.","Protocoles du web|Comprendre les échanges DNS et HTTP.","Sécurité web|Failles courantes des sites web et moyens de s’en protéger.","SOC et alertes|Métier d’analyste : examiner et qualifier des alertes de sécurité.","Surveillance et investigation|Exploiter journaux et traces pour détecter une activité suspecte.","Systèmes et matériel|Prise en main des ordinateurs, des systèmes et du terminal.","Données et chiffrement|Représentation, encodage et protection des données.","Programmation|Bases du développement avec Python.","Sécurité de l’IA|Menaces visant les systèmes et agents d’intelligence artificielle.","Orientation et méthode|Découverte des métiers, de la plateforme et des techniques de recherche.","Avent cyber|Événement de fin d’année proposant des défis de cybersécurité.","Machines à défis|Exercices pratiques de test d’intrusion dans un environnement d’entraînement.","Vulnérabilités et correctifs|Étude de failles connues et de l’importance des mises à jour.","Outils de sécurité|Découverte d’outils utilisés lors des audits.","Logiciels malveillants|Histoire et analyse des programmes malveillants.","Infrastructures et objets|Sécurité des annuaires, réseaux sans fil, systèmes industriels et objets."]},
en:{ui:["MY PROFILE","BADGES","COMPLETED ROOMS","BTS SIO COMPETENCIES","No room linked yet.","VIEW PROFILE","ROOMS","POINTS","Titles ending in “…” are shortened."],
blocks:["Block 1 — IT service support and delivery","Block 2 — Application design and development (SLAM)","Block 3 — Cybersecurity of IT services (SLAM)"],
skills:["Manage IT assets","Respond to incidents and to support and change requests","Develop the organisation’s online presence","Work in project mode","Make an IT service available to users","Organise one’s professional development","Design and develop an application solution","Provide corrective or evolutionary maintenance of an application","Manage data","Protect personal data","Preserve the organisation’s digital identity","Secure users’ equipment and practices","Guarantee the availability, integrity and confidentiality of the organisation’s IT services and data against cyberattacks","Ensure the cybersecurity of an application and its development"],
themes:["Networking|How computer networks work.","Web protocols|Understanding DNS and HTTP exchanges.","Web security|Common website flaws and how to guard against them.","SOC and alerts|The analyst’s job: reviewing and triaging security alerts.","Monitoring and investigation|Using logs and traces to spot suspicious activity.","Systems and hardware|Getting to grips with computers, operating systems and the terminal.","Data and encryption|Representing, encoding and protecting data.","Programming|Development basics with Python.","AI security|Threats against AI systems and agents.","Careers and method|Discovering careers, the platform and research techniques.","Advent of Cyber|End-of-year event with cybersecurity challenges.","Challenge machines|Hands-on penetration testing in a training environment.","Vulnerabilities and patches|Studying known flaws and why updates matter.","Security tools|An introduction to tools used in audits.","Malware|History and analysis of malicious software.","Infrastructure and devices|Security of directories, wireless networks, industrial systems and devices."]},
es:{ui:["MI PERFIL","INSIGNIAS","SALAS COMPLETADAS","COMPETENCIAS DEL BTS SIO","Ninguna sala vinculada por ahora.","VER PERFIL","SALAS","PUNTOS","Los títulos con «…» están abreviados."],
blocks:["Bloque 1 — Soporte y puesta a disposición de servicios informáticos","Bloque 2 — Diseño y desarrollo de aplicaciones (SLAM)","Bloque 3 — Ciberseguridad de los servicios informáticos (SLAM)"],
skills:["Gestionar el patrimonio informático","Responder a incidentes y a peticiones de asistencia y evolución","Desarrollar la presencia en línea de la organización","Trabajar por proyectos","Poner un servicio informático a disposición de los usuarios","Organizar su desarrollo profesional","Diseñar y desarrollar una solución de software","Asegurar el mantenimiento correctivo o evolutivo de una aplicación","Gestionar los datos","Proteger los datos personales","Preservar la identidad digital de la organización","Proteger los equipos y los usos de los usuarios","Garantizar la disponibilidad, integridad y confidencialidad de los servicios y datos de la organización frente a ciberataques","Asegurar la ciberseguridad de una aplicación y de su desarrollo"],
themes:["Redes|Funcionamiento de las redes informáticas.","Protocolos web|Comprender los intercambios DNS y HTTP.","Seguridad web|Fallos habituales de los sitios web y cómo protegerse.","SOC y alertas|El trabajo de analista: revisar y clasificar alertas de seguridad.","Vigilancia e investigación|Usar registros y rastros para detectar actividad sospechosa.","Sistemas y hardware|Manejo de ordenadores, sistemas y terminal.","Datos y cifrado|Representación, codificación y protección de datos.","Programación|Bases del desarrollo con Python.","Seguridad de la IA|Amenazas contra sistemas y agentes de IA.","Orientación y método|Descubrir profesiones, la plataforma y técnicas de búsqueda.","Adviento cibernético|Evento de fin de año con retos de ciberseguridad.","Máquinas de retos|Práctica de pruebas de intrusión en un entorno de entrenamiento.","Vulnerabilidades y parches|Estudio de fallos conocidos y de la importancia de actualizar.","Herramientas de seguridad|Introducción a herramientas usadas en auditorías.","Software malicioso|Historia y análisis del malware.","Infraestructuras y dispositivos|Seguridad de directorios, redes inalámbricas, sistemas industriales y objetos."]},
de:{ui:["MEIN PROFIL","ABZEICHEN","ABGESCHLOSSENE RÄUME","BTS-SIO-KOMPETENZEN","Noch kein Raum zugeordnet.","PROFIL ANSEHEN","RÄUME","PUNKTE","Titel mit „…“ sind gekürzt."],
blocks:["Block 1 — Support und Bereitstellung von IT-Diensten","Block 2 — Entwurf und Entwicklung von Anwendungen (SLAM)","Block 3 — Cybersicherheit von IT-Diensten (SLAM)"],
skills:["Den IT-Bestand verwalten","Auf Störungen, Support- und Änderungsanfragen reagieren","Den Online-Auftritt der Organisation ausbauen","Projektorientiert arbeiten","Benutzern einen IT-Dienst bereitstellen","Die eigene berufliche Entwicklung planen","Eine Anwendungslösung entwerfen und entwickeln","Anwendungen korrigierend und weiterentwickelnd warten","Daten verwalten","Personenbezogene Daten schützen","Die digitale Identität der Organisation wahren","Geräte und Nutzung durch die Anwender absichern","Verfügbarkeit, Integrität und Vertraulichkeit der IT-Dienste und Daten gegen Cyberangriffe gewährleisten","Die Cybersicherheit einer Anwendung und ihrer Entwicklung sicherstellen"],
themes:["Netzwerke|Funktionsweise von Computernetzwerken.","Webprotokolle|DNS- und HTTP-Kommunikation verstehen.","Websicherheit|Häufige Schwachstellen von Websites und Schutzmaßnahmen.","SOC und Alarme|Analystenarbeit: Sicherheitsalarme prüfen und einstufen.","Überwachung und Analyse|Verdächtige Aktivitäten anhand von Logs und Spuren erkennen.","Systeme und Hardware|Umgang mit Rechnern, Betriebssystemen und Terminal.","Daten und Verschlüsselung|Daten darstellen, kodieren und schützen.","Programmierung|Grundlagen der Entwicklung mit Python.","KI-Sicherheit|Bedrohungen für KI-Systeme und -Agenten.","Orientierung und Methodik|Berufe, Plattform und Recherchetechniken kennenlernen.","Cyber-Advent|Jahresendaktion mit Cybersicherheits-Aufgaben.","Challenge-Maschinen|Praktische Penetrationstests in einer Übungsumgebung.","Schwachstellen und Patches|Bekannte Lücken und die Bedeutung von Updates.","Sicherheitswerkzeuge|Einführung in Werkzeuge für Audits.","Schadsoftware|Geschichte und Analyse von Malware.","Infrastruktur und Geräte|Sicherheit von Verzeichnisdiensten, Funknetzen, Industrieanlagen und Geräten."]},
pt:{ui:["MEU PERFIL","EMBLEMAS","SALAS CONCLUÍDAS","COMPETÊNCIAS DO BTS SIO","Nenhuma sala vinculada por enquanto.","VER PERFIL","SALAS","PONTOS","Títulos com “…” estão abreviados."],
blocks:["Bloco 1 — Suporte e disponibilização de serviços de TI","Bloco 2 — Projeto e desenvolvimento de aplicações (SLAM)","Bloco 3 — Cibersegurança dos serviços de TI (SLAM)"],
skills:["Gerenciar o patrimônio de TI","Responder a incidentes e a pedidos de suporte e evolução","Desenvolver a presença on-line da organização","Trabalhar por projetos","Disponibilizar um serviço de TI aos usuários","Organizar o próprio desenvolvimento profissional","Projetar e desenvolver uma solução de software","Garantir a manutenção corretiva ou evolutiva de uma aplicação","Gerenciar dados","Proteger dados pessoais","Preservar a identidade digital da organização","Proteger os equipamentos e o uso pelos usuários","Garantir a disponibilidade, integridade e confidencialidade dos serviços e dados da organização contra ciberataques","Garantir a cibersegurança de uma aplicação e do seu desenvolvimento"],
themes:["Redes|Como funcionam as redes de computadores.","Protocolos web|Entender as trocas DNS e HTTP.","Segurança web|Falhas comuns em sites e como se proteger.","SOC e alertas|O trabalho de analista: examinar e classificar alertas de segurança.","Monitoramento e investigação|Usar logs e rastros para detectar atividades suspeitas.","Sistemas e hardware|Uso de computadores, sistemas e terminal.","Dados e criptografia|Representação, codificação e proteção de dados.","Programação|Fundamentos de desenvolvimento com Python.","Segurança de IA|Ameaças a sistemas e agentes de IA.","Carreira e método|Conhecer profissões, a plataforma e técnicas de pesquisa.","Advento cibernético|Evento de fim de ano com desafios de cibersegurança.","Máquinas de desafio|Prática de testes de invasão em ambiente de treino.","Vulnerabilidades e correções|Estudo de falhas conhecidas e da importância das atualizações.","Ferramentas de segurança|Introdução a ferramentas usadas em auditorias.","Malware|História e análise de programas maliciosos.","Infraestrutura e dispositivos|Segurança de diretórios, redes sem fio, sistemas industriais e dispositivos."]},
it:{ui:["IL MIO PROFILO","DISTINTIVI","STANZE COMPLETATE","COMPETENZE DEL BTS SIO","Nessuna stanza collegata per ora.","VEDI PROFILO","STANZE","PUNTI","I titoli con «…» sono abbreviati."],
blocks:["Blocco 1 — Supporto ed erogazione di servizi informatici","Blocco 2 — Progettazione e sviluppo di applicazioni (SLAM)","Blocco 3 — Cybersicurezza dei servizi informatici (SLAM)"],
skills:["Gestire il patrimonio informatico","Rispondere a incidenti e a richieste di assistenza ed evoluzione","Sviluppare la presenza online dell’organizzazione","Lavorare per progetti","Mettere un servizio informatico a disposizione degli utenti","Organizzare il proprio sviluppo professionale","Progettare e sviluppare una soluzione applicativa","Assicurare la manutenzione correttiva o evolutiva di un’applicazione","Gestire i dati","Proteggere i dati personali","Preservare l’identità digitale dell’organizzazione","Proteggere i dispositivi e gli usi degli utenti","Garantire disponibilità, integrità e riservatezza dei servizi e dei dati dell’organizzazione contro i cyberattacchi","Assicurare la cybersicurezza di un’applicazione e del suo sviluppo"],
themes:["Reti|Il funzionamento delle reti informatiche.","Protocolli web|Capire gli scambi DNS e HTTP.","Sicurezza web|Falle comuni dei siti e come difendersi.","SOC e allarmi|Il lavoro dell’analista: esaminare e classificare gli allarmi.","Monitoraggio e indagine|Usare log e tracce per rilevare attività sospette.","Sistemi e hardware|Uso di computer, sistemi operativi e terminale.","Dati e cifratura|Rappresentare, codificare e proteggere i dati.","Programmazione|Basi dello sviluppo con Python.","Sicurezza dell’IA|Minacce ai sistemi e agli agenti di IA.","Orientamento e metodo|Scoprire professioni, piattaforma e tecniche di ricerca.","Avvento cyber|Evento di fine anno con sfide di cybersicurezza.","Macchine sfida|Pratica di penetration test in un ambiente di addestramento.","Vulnerabilità e patch|Studio di falle note e importanza degli aggiornamenti.","Strumenti di sicurezza|Introduzione agli strumenti usati negli audit.","Malware|Storia e analisi dei software malevoli.","Infrastrutture e dispositivi|Sicurezza di directory, reti wireless, sistemi industriali e oggetti."]},
nl:{ui:["MIJN PROFIEL","BADGES","VOLTOOIDE ROOMS","BTS SIO-COMPETENTIES","Nog geen room gekoppeld.","BEKIJK PROFIEL","ROOMS","PUNTEN","Titels met ‘…’ zijn ingekort."],
blocks:["Blok 1 — Ondersteuning en levering van IT-diensten","Blok 2 — Ontwerp en ontwikkeling van applicaties (SLAM)","Blok 3 — Cybersecurity van IT-diensten (SLAM)"],
skills:["Het IT-park beheren","Reageren op incidenten en verzoeken om hulp en aanpassingen","De online aanwezigheid van de organisatie ontwikkelen","Projectmatig werken","Een IT-dienst beschikbaar stellen aan gebruikers","De eigen professionele ontwikkeling organiseren","Een applicatie ontwerpen en ontwikkelen","Correctief en adaptief onderhoud van een applicatie verzorgen","Gegevens beheren","Persoonsgegevens beschermen","De digitale identiteit van de organisatie bewaken","Apparatuur en gebruik door gebruikers beveiligen","Beschikbaarheid, integriteit en vertrouwelijkheid van IT-diensten en gegevens waarborgen tegen cyberaanvallen","De cybersecurity van een applicatie en de ontwikkeling ervan waarborgen"],
themes:["Netwerken|Hoe computernetwerken werken.","Webprotocollen|DNS- en HTTP-verkeer begrijpen.","Webbeveiliging|Veelvoorkomende lekken in websites en bescherming ertegen.","SOC en meldingen|Het werk van de analist: beveiligingsmeldingen beoordelen.","Monitoring en onderzoek|Verdachte activiteit opsporen met logs en sporen.","Systemen en hardware|Omgaan met computers, besturingssystemen en de terminal.","Data en versleuteling|Gegevens weergeven, coderen en beschermen.","Programmeren|Basis van ontwikkelen met Python.","AI-beveiliging|Dreigingen voor AI-systemen en -agents.","Loopbaan en methode|Beroepen, het platform en zoektechnieken ontdekken.","Cyberadvent|Eindejaarsevenement met cybersecurityuitdagingen.","Challengemachines|Praktische penetratietests in een oefenomgeving.","Kwetsbaarheden en patches|Bekende lekken en het belang van updates.","Beveiligingstools|Kennismaking met tools voor audits.","Malware|Geschiedenis en analyse van schadelijke software.","Infrastructuur en apparaten|Beveiliging van directory’s, draadloze netwerken, industriële systemen en apparaten."]},
zh:{ui:["我的主页","徽章","已完成的房间","BTS SIO 能力要求","暂无关联房间。","查看主页","个房间","积分","带“…”的标题为缩写。"],
blocks:["模块 1 — IT 服务支持与交付","模块 2 — 应用设计与开发（SLAM）","模块 3 — IT 服务网络安全（SLAM）"],
skills:["管理 IT 资产","响应故障、支持与变更请求","发展组织的线上形象","以项目方式工作","向用户提供 IT 服务","规划自身职业发展","设计并开发应用解决方案","对应用进行纠错性或演进性维护","管理数据","保护个人数据","维护组织的数字身份","保障用户设备与使用安全","保障组织 IT 服务与数据在网络攻击下的可用性、完整性和机密性","确保应用及其开发过程的网络安全"],
themes:["网络|计算机网络的工作原理。","Web 协议|理解 DNS 与 HTTP 通信。","Web 安全|网站常见漏洞及防护方法。","SOC 与告警|分析员工作：查看并分级安全告警。","监控与调查|利用日志和痕迹发现可疑活动。","系统与硬件|熟悉计算机、操作系统和终端。","数据与加密|数据的表示、编码与保护。","编程|Python 开发基础。","AI 安全|针对 AI 系统与智能体的威胁。","职业与方法|了解职业方向、平台和搜索技巧。","网络安全降临节|年末网络安全挑战活动。","挑战靶机|在训练环境中实践渗透测试。","漏洞与补丁|研究已知漏洞与更新的重要性。","安全工具|了解审计中使用的工具。","恶意软件|恶意程序的历史与分析。","基础设施与设备|目录服务、无线网络、工业系统和设备的安全。"]},
ja:{ui:["プロフィール","バッジ","クリアしたルーム","BTS SIOの能力項目","関連するルームはまだありません。","プロフィールを見る","ルーム","ポイント","「…」付きのタイトルは省略形です。"],
blocks:["ブロック1 — ITサービスの支援と提供","ブロック2 — アプリケーションの設計と開発（SLAM）","ブロック3 — ITサービスのサイバーセキュリティ（SLAM）"],
skills:["IT資産を管理する","障害、支援依頼、改善要望に対応する","組織のオンラインでの存在感を高める","プロジェクト形式で働く","利用者にITサービスを提供する","自身のキャリア開発を計画する","アプリケーションを設計・開発する","アプリケーションの修正保守と機能拡張を行う","データを管理する","個人データを保護する","組織のデジタルアイデンティティを守る","利用者の機器と利用を安全にする","サイバー攻撃に対し、ITサービスとデータの可用性・完全性・機密性を保証する","アプリケーションとその開発のサイバーセキュリティを確保する"],
themes:["ネットワーク|コンピュータネットワークの仕組み。","Webプロトコル|DNSとHTTPの通信を理解する。","Webセキュリティ|Webサイトの代表的な脆弱性と対策。","SOCとアラート|アナリストの仕事：警告の確認と分類。","監視と調査|ログや痕跡から不審な活動を見つける。","システムとハードウェア|コンピュータ、OS、端末操作に慣れる。","データと暗号|データの表現、符号化、保護。","プログラミング|Pythonによる開発の基礎。","AIセキュリティ|AIシステムやエージェントへの脅威。","進路と学び方|職種、プラットフォーム、検索技術を知る。","サイバー・アドベント|年末のサイバーセキュリティ課題イベント。","チャレンジマシン|練習環境での侵入テスト実習。","脆弱性と修正|既知の欠陥と更新の重要性を学ぶ。","セキュリティツール|監査で使うツールの入門。","マルウェア|悪意あるソフトの歴史と解析。","インフラと機器|ディレクトリ、無線、産業システム、機器の安全。"]},
ru:{ui:["МОЙ ПРОФИЛЬ","ЗНАЧКИ","ПРОЙДЕННЫЕ КОМНАТЫ","КОМПЕТЕНЦИИ BTS SIO","Пока нет связанных комнат.","ОТКРЫТЬ ПРОФИЛЬ","КОМНАТ","ОЧКОВ","Названия с «…» сокращены."],
blocks:["Блок 1 — Поддержка и предоставление ИТ-услуг","Блок 2 — Проектирование и разработка приложений (SLAM)","Блок 3 — Кибербезопасность ИТ-услуг (SLAM)"],
skills:["Управлять ИТ-активами","Реагировать на инциденты и запросы помощи и изменений","Развивать присутствие организации в сети","Работать в проектном режиме","Предоставлять пользователям ИТ-услугу","Планировать профессиональное развитие","Проектировать и разрабатывать приложения","Обеспечивать исправление и развитие приложения","Управлять данными","Защищать персональные данные","Оберегать цифровую идентичность организации","Защищать оборудование и работу пользователей","Гарантировать доступность, целостность и конфиденциальность услуг и данных организации при кибератаках","Обеспечивать кибербезопасность приложения и его разработки"],
themes:["Сети|Как работают компьютерные сети.","Веб-протоколы|Понимание обмена по DNS и HTTP.","Веб-безопасность|Типичные уязвимости сайтов и защита от них.","SOC и оповещения|Работа аналитика: разбор и оценка сигналов безопасности.","Мониторинг и расследование|Поиск подозрительной активности по журналам и следам.","Системы и оборудование|Освоение компьютеров, ОС и терминала.","Данные и шифрование|Представление, кодирование и защита данных.","Программирование|Основы разработки на Python.","Безопасность ИИ|Угрозы системам и агентам ИИ.","Карьера и метод|Знакомство с профессиями, платформой и поиском информации.","Кибер-адвент|Предновогоднее событие с задачами по кибербезопасности.","Учебные машины|Практика тестирования на проникновение в учебной среде.","Уязвимости и исправления|Изучение известных уязвимостей и важности обновлений.","Инструменты безопасности|Знакомство с инструментами аудита.","Вредоносное ПО|История и анализ вредоносных программ.","Инфраструктура и устройства|Безопасность каталогов, беспроводных сетей, промышленных систем и устройств."]},
hi:{ui:["मेरी प्रोफ़ाइल","बैज","पूरे किए गए रूम","BTS SIO दक्षताएँ","अभी कोई रूम जुड़ा नहीं है।","प्रोफ़ाइल देखें","रूम","अंक","“…” वाले शीर्षक संक्षिप्त हैं।"],
blocks:["ब्लॉक 1 — आईटी सेवाओं का समर्थन और उपलब्धता","ब्लॉक 2 — एप्लिकेशन डिज़ाइन और विकास (SLAM)","ब्लॉक 3 — आईटी सेवाओं की साइबर सुरक्षा (SLAM)"],
skills:["आईटी संपत्ति का प्रबंधन","घटनाओं, सहायता और बदलाव के अनुरोधों का उत्तर देना","संगठन की ऑनलाइन उपस्थिति बढ़ाना","प्रोजेक्ट पद्धति में काम करना","उपयोगकर्ताओं को आईटी सेवा उपलब्ध कराना","अपने पेशेवर विकास को व्यवस्थित करना","एप्लिकेशन समाधान डिज़ाइन और विकसित करना","एप्लिकेशन का सुधारात्मक या विकासात्मक रखरखाव","डेटा का प्रबंधन","व्यक्तिगत डेटा की सुरक्षा","संगठन की डिजिटल पहचान की रक्षा","उपयोगकर्ताओं के उपकरण और उपयोग को सुरक्षित करना","साइबर हमलों के विरुद्ध सेवाओं और डेटा की उपलब्धता, अखंडता और गोपनीयता सुनिश्चित करना","एप्लिकेशन और उसके विकास की साइबर सुरक्षा सुनिश्चित करना"],
themes:["नेटवर्क|कंप्यूटर नेटवर्क कैसे काम करते हैं।","वेब प्रोटोकॉल|DNS और HTTP संचार को समझना।","वेब सुरक्षा|वेबसाइटों की आम खामियाँ और बचाव।","SOC और अलर्ट|विश्लेषक का काम: सुरक्षा अलर्ट जाँचना और वर्गीकृत करना।","निगरानी और जाँच|लॉग और निशानों से संदिग्ध गतिविधि पहचानना।","सिस्टम और हार्डवेयर|कंप्यूटर, ऑपरेटिंग सिस्टम और टर्मिनल से परिचय।","डेटा और एन्क्रिप्शन|डेटा का निरूपण, एन्कोडिंग और सुरक्षा।","प्रोग्रामिंग|Python से विकास की बुनियाद।","AI सुरक्षा|AI सिस्टम और एजेंटों पर खतरे।","करियर और पद्धति|पेशों, प्लेटफ़ॉर्म और खोज तकनीकों से परिचय।","साइबर एडवेंट|साल के अंत का साइबर सुरक्षा चुनौती आयोजन।","चुनौती मशीनें|प्रशिक्षण वातावरण में पेनेट्रेशन टेस्ट का अभ्यास।","कमज़ोरियाँ और पैच|ज्ञात खामियों और अपडेट के महत्व का अध्ययन।","सुरक्षा उपकरण|ऑडिट में प्रयुक्त उपकरणों का परिचय।","मैलवेयर|दुर्भावनापूर्ण सॉफ़्टवेयर का इतिहास और विश्लेषण।","अवसंरचना और उपकरण|डायरेक्टरी, वायरलेस, औद्योगिक सिस्टम और उपकरणों की सुरक्षा।"]},
ko:{ui:["내 프로필","배지","완료한 룸","BTS SIO 역량","아직 연결된 룸이 없습니다.","프로필 보기","개 룸","점","‘…’가 붙은 제목은 줄인 것입니다."],
blocks:["블록 1 — IT 서비스 지원 및 제공","블록 2 — 애플리케이션 설계 및 개발 (SLAM)","블록 3 — IT 서비스 사이버 보안 (SLAM)"],
skills:["IT 자산 관리","장애, 지원 및 개선 요청 대응","조직의 온라인 존재감 확대","프로젝트 방식으로 업무 수행","사용자에게 IT 서비스 제공","자기 경력 개발 관리","애플리케이션 설계 및 개발","애플리케이션의 수정·개선 유지보수","데이터 관리","개인정보 보호","조직의 디지털 정체성 보호","사용자의 장비와 이용 환경 보안","사이버 공격에 대비해 IT 서비스와 데이터의 가용성·무결성·기밀성 보장","애플리케이션과 개발 과정의 사이버 보안 확보"],
themes:["네트워크|컴퓨터 네트워크의 작동 원리.","웹 프로토콜|DNS와 HTTP 통신 이해.","웹 보안|웹사이트의 흔한 취약점과 대응.","SOC와 경보|분석가 업무: 보안 경보 검토와 분류.","모니터링과 조사|로그와 흔적으로 의심 활동 탐지.","시스템과 하드웨어|컴퓨터, 운영체제, 터미널 익히기.","데이터와 암호화|데이터 표현, 인코딩, 보호.","프로그래밍|Python 개발 기초.","AI 보안|AI 시스템과 에이전트에 대한 위협.","진로와 학습법|직무, 플랫폼, 검색 기법 알아보기.","사이버 어드벤트|연말 사이버 보안 챌린지 행사.","챌린지 머신|훈련 환경에서의 모의 침투 실습.","취약점과 패치|알려진 결함과 업데이트의 중요성.","보안 도구|감사에 쓰이는 도구 입문.","악성코드|악성 소프트웨어의 역사와 분석.","인프라와 기기|디렉터리, 무선망, 산업 시스템, 기기 보안."]},
};

// Réalisations hors TryHackMe : compétence -> numéros de textes (même ordre dans chaque langue)
// 0-1, 3, 7, 9 = Nao'Hed ; 2, 4-6, 8 = stage
const THM_PROOFS = {"1.3":[0],"1.4":[2,1],"1.5":[3],"1.6":[4],"2.1":[5],"2.2":[6,7],"2.3":[8],"3.2":[9]};
const THM_STAGE = [2,4,5,6,8];
const THM_PROOF_TEXT = {
 "fr": [
  "Développement et maintenance des pages web de l’association ; plus de 270 visuels et publications (Instagram, Twitter/X, Facebook).",
  "Président-fondateur : en charge de pages web et de publications pour l’association.",
  "Travail sur la partie backend d’un projet de l’entreprise.",
  "Maintenance des pages web de l’association, consultables en ligne.",
  "Expérience en entreprise en tant que stagiaire développeur backend.",
  "Construction d’appels API vers les fournisseurs (PHP, cURL, Postman, Bruno).",
  "Normalisation des appels API des fournisseurs pour les rendre compatibles avec l’API de l’entreprise.",
  "Maintenance des pages web de l’association.",
  "Extraction, auprès des fournisseurs, des informations sur les produits vendus.",
  "Publications au nom de l’association sur les réseaux sociaux."
 ],
 "en": [
  "Development and maintenance of the association’s web pages; more than 270 visuals and posts (Instagram, Twitter/X, Facebook).",
  "President and founder: in charge of web pages and posts for the association.",
  "Work on the backend part of a company project.",
  "Maintenance of the association’s web pages, available online.",
  "Company experience as a backend developer intern.",
  "Building API calls to suppliers (PHP, cURL, Postman, Bruno).",
  "Normalising suppliers’ API calls to make them compatible with the company’s API.",
  "Maintenance of the association’s web pages.",
  "Retrieving information on the products sold from suppliers.",
  "Posting on social media on behalf of the association."
 ],
 "es": [
  "Desarrollo y mantenimiento de las páginas web de la asociación; más de 270 diseños y publicaciones (Instagram, Twitter/X, Facebook).",
  "Presidente fundador: a cargo de páginas web y publicaciones de la asociación.",
  "Trabajo en la parte backend de un proyecto de la empresa.",
  "Mantenimiento de las páginas web de la asociación, accesibles en línea.",
  "Experiencia en empresa como desarrollador backend en prácticas.",
  "Construcción de llamadas API a los proveedores (PHP, cURL, Postman, Bruno).",
  "Normalización de las llamadas API de los proveedores para hacerlas compatibles con la API de la empresa.",
  "Mantenimiento de las páginas web de la asociación.",
  "Obtención de información de los productos vendidos a través de los proveedores.",
  "Publicaciones en redes sociales en nombre de la asociación."
 ],
 "de": [
  "Entwicklung und Pflege der Webseiten des Vereins; über 270 Grafiken und Beiträge (Instagram, Twitter/X, Facebook).",
  "Vorsitzender und Gründer: zuständig für Webseiten und Beiträge des Vereins.",
  "Arbeit am Backend-Teil eines Firmenprojekts.",
  "Pflege der online verfügbaren Webseiten des Vereins.",
  "Praxiserfahrung als Praktikant in der Backend-Entwicklung.",
  "Erstellung von API-Aufrufen an Lieferanten (PHP, cURL, Postman, Bruno).",
  "Vereinheitlichung der Lieferanten-API-Aufrufe für die Kompatibilität mit der Firmen-API.",
  "Pflege der Webseiten des Vereins.",
  "Abruf von Informationen zu den verkauften Produkten bei den Lieferanten.",
  "Beiträge in sozialen Netzwerken im Namen des Vereins."
 ],
 "pt": [
  "Desenvolvimento e manutenção das páginas web da associação; mais de 270 artes e publicações (Instagram, Twitter/X, Facebook).",
  "Presidente-fundador: responsável por páginas web e publicações da associação.",
  "Trabalho na parte backend de um projeto da empresa.",
  "Manutenção das páginas web da associação, disponíveis on-line.",
  "Experiência em empresa como estagiário de desenvolvimento backend.",
  "Construção de chamadas de API aos fornecedores (PHP, cURL, Postman, Bruno).",
  "Padronização das chamadas de API dos fornecedores para torná-las compatíveis com a API da empresa.",
  "Manutenção das páginas web da associação.",
  "Obtenção, junto aos fornecedores, de informações sobre os produtos vendidos.",
  "Publicações nas redes sociais em nome da associação."
 ],
 "it": [
  "Sviluppo e manutenzione delle pagine web dell’associazione; oltre 270 grafiche e pubblicazioni (Instagram, Twitter/X, Facebook).",
  "Presidente fondatore: responsabile di pagine web e pubblicazioni dell’associazione.",
  "Lavoro sulla parte backend di un progetto aziendale.",
  "Manutenzione delle pagine web dell’associazione, consultabili online.",
  "Esperienza in azienda come stagista sviluppatore backend.",
  "Creazione di chiamate API verso i fornitori (PHP, cURL, Postman, Bruno).",
  "Normalizzazione delle chiamate API dei fornitori per renderle compatibili con l’API aziendale.",
  "Manutenzione delle pagine web dell’associazione.",
  "Recupero dai fornitori delle informazioni sui prodotti venduti.",
  "Pubblicazioni sui social a nome dell’associazione."
 ],
 "nl": [
  "Ontwikkeling en onderhoud van de webpagina’s van de vereniging; meer dan 270 visuals en posts (Instagram, Twitter/X, Facebook).",
  "Voorzitter en oprichter: verantwoordelijk voor webpagina’s en posts van de vereniging.",
  "Werk aan de backend van een bedrijfsproject.",
  "Onderhoud van de online beschikbare webpagina’s van de vereniging.",
  "Bedrijfservaring als stagiair backendontwikkelaar.",
  "API-aanroepen naar leveranciers bouwen (PHP, cURL, Postman, Bruno).",
  "API-aanroepen van leveranciers normaliseren voor compatibiliteit met de API van het bedrijf.",
  "Onderhoud van de webpagina’s van de vereniging.",
  "Productinformatie over de verkochte artikelen bij leveranciers ophalen.",
  "Posts op sociale media namens de vereniging."
 ],
 "zh": [
  "协会网页的开发与维护；超过 270 个视觉素材和帖子（Instagram、Twitter/X、Facebook）。",
  "会长兼创始人：负责协会的网页和帖子。",
  "参与公司一个项目的后端部分。",
  "维护协会可在线访问的网页。",
  "以后端开发实习生身份获得企业经验。",
  "编写对供应商的 API 调用（PHP、cURL、Postman、Bruno）。",
  "标准化供应商 API 调用，使其与公司 API 兼容。",
  "维护协会网页。",
  "从供应商处提取所售产品的信息。",
  "代表协会在社交媒体发布内容。"
 ],
 "ja": [
  "団体のWebページの開発と保守。270点以上のビジュアルと投稿（Instagram、Twitter/X、Facebook）。",
  "代表・創設者として団体のWebページと投稿を担当。",
  "会社のプロジェクトのバックエンド部分を担当。",
  "オンラインで公開している団体のWebページを保守。",
  "バックエンド開発インターンとしての企業経験。",
  "仕入先へのAPI呼び出しを構築（PHP、cURL、Postman、Bruno）。",
  "仕入先のAPI呼び出しを自社APIと互換になるよう正規化。",
  "団体のWebページの保守。",
  "販売製品の情報を仕入先から取得。",
  "団体としてSNSに投稿。"
 ],
 "ru": [
  "Разработка и поддержка веб-страниц ассоциации; более 270 визуалов и публикаций (Instagram, Twitter/X, Facebook).",
  "Президент и основатель: отвечаю за веб-страницы и публикации ассоциации.",
  "Работа над бэкендом проекта компании.",
  "Поддержка веб-страниц ассоциации, доступных в интернете.",
  "Опыт работы в компании стажёром-бэкенд-разработчиком.",
  "Создание API-запросов к поставщикам (PHP, cURL, Postman, Bruno).",
  "Унификация API-запросов поставщиков для совместимости с API компании.",
  "Поддержка веб-страниц ассоциации.",
  "Получение от поставщиков информации о продаваемых товарах.",
  "Публикации в соцсетях от имени ассоциации."
 ],
 "hi": [
  "संस्था के वेब पेजों का विकास और रखरखाव; 270 से अधिक ग्राफ़िक्स और पोस्ट (Instagram, Twitter/X, Facebook)।",
  "अध्यक्ष व संस्थापक: संस्था के वेब पेज और पोस्ट की ज़िम्मेदारी।",
  "कंपनी के एक प्रोजेक्ट के बैकएंड भाग पर काम।",
  "संस्था के ऑनलाइन उपलब्ध वेब पेजों का रखरखाव।",
  "बैकएंड डेवलपर इंटर्न के रूप में कंपनी का अनुभव।",
  "आपूर्तिकर्ताओं के लिए API कॉल बनाना (PHP, cURL, Postman, Bruno)।",
  "आपूर्तिकर्ताओं के API कॉल को कंपनी के API के अनुकूल मानकीकृत करना।",
  "संस्था के वेब पेजों का रखरखाव।",
  "आपूर्तिकर्ताओं से बेचे जाने वाले उत्पादों की जानकारी निकालना।",
  "संस्था की ओर से सोशल मीडिया पर पोस्ट।"
 ],
 "ko": [
  "단체 웹페이지 개발 및 유지보수, 270개 이상의 비주얼과 게시물 (Instagram, Twitter/X, Facebook).",
  "회장 겸 설립자: 단체의 웹페이지와 게시물 담당.",
  "회사 프로젝트의 백엔드 부분 작업.",
  "온라인에 공개된 단체 웹페이지 유지보수.",
  "백엔드 개발 인턴으로 쌓은 기업 경험.",
  "공급업체 대상 API 호출 구축 (PHP, cURL, Postman, Bruno).",
  "공급업체 API 호출을 회사 API와 호환되도록 표준화.",
  "단체 웹페이지 유지보수.",
  "공급업체에서 판매 제품 정보 추출.",
  "단체 이름으로 소셜 미디어 게시."
 ]
};

function renderTHM(){
  const T = THM_TEXT[getLang()] || THM_TEXT.fr;
  const LV = THM_LEVELS[getLang()] || THM_LEVELS.fr;
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
  const root = document.getElementById('thm-root');
  root.innerHTML = '';
  // mêmes composants que les autres pages : section / section-inner / section-title
  const section = (title, alt) => {
    const s = root.appendChild(el('section', alt ? 'alt' : ''));
    const inner = s.appendChild(el('div', 'section-inner'));
    inner.appendChild(el('h2', 'section-title', title));
    return inner;
  };
  const total = THM_THEMES.reduce((n, t) => n + t[1].length, 0);

  // Profil : carte de dresseur (comme l'accueil)
  const profile = section(T.ui[0]).appendChild(el('div', 'trainer-card'));
  profile.appendChild(el('div', 'portrait')).innerHTML = badgeSVG(45);
  const info = profile.appendChild(el('div'));
  info.appendChild(el('h3', '', 'TRYHACKME'));
  info.appendChild(el('div', '', '85 ' + T.ui[6] + ' · 12534 ' + T.ui[7]));
  const cta = info.appendChild(el('a', 'cta-button thm-cta', T.ui[5]));
  cta.href = 'https://tryhackme.com/p/debruyne.lucas'; cta.target = '_blank'; cta.rel = 'noopener';

  // Badges : cartes des langues (comme la page Compétences)
  const badges = section(T.ui[1] + ' (' + THM_BADGES.length + ')', true).appendChild(el('div', 'lang-list thm-badges'));
  THM_BADGES.forEach((name, i) => {
    const card = badges.appendChild(el('div', 'lang-card'));
    card.title = name;
    card.innerHTML = badgeSVG(i * 30);
    card.appendChild(el('span', '', thmName(name)));
  });

  // Salles : panneaux dépliables (comme la page Formation) contenant des fiches (comme la page CV)
  const rooms = section(T.ui[2] + ' (' + total + ')');
  rooms.appendChild(el('p', '', T.ui[8]));
  THM_THEMES.forEach(([, list], i) => {
    const [title, desc] = T.themes[i].split('|');
    const card = rooms.appendChild(el('details', 'route-sign thm-card'));
    card.appendChild(el('summary')).appendChild(el('h3', '', title + ' (' + list.length + ')'));
    card.appendChild(el('div', '', desc));
    const grid = card.appendChild(el('ul', 'item-list'));
    list.forEach(r => {
      const [n, l, m] = r.split('~');
      const li = grid.appendChild(el('li', 'item-row thm-room'));
      li.title = n;
      li.appendChild(el('span', 'thm-name', thmName(n)));
      const meta = li.appendChild(el('div', 'thm-meta'));
      meta.appendChild(el('span', 'tag lv-' + l, LV['iemhx'.indexOf(l)]));
      meta.appendChild(el('span', 'tag', m + ' ' + LV[5]));
    });
  });

  // Compétences : itinéraire (comme la page Formation)
  const comps = section(T.ui[3], true);
  let k = 0;
  THM_SKILLS.forEach((ids, b) => {
    comps.appendChild(el('h3', 'thm-block', T.blocks[b]));
    const path = comps.appendChild(el('div', 'route-path'));
    ids.forEach(id => {
      const card = path.appendChild(el('div', 'route-stop')).appendChild(el('div', 'route-sign'));
      card.appendChild(el('h3', '', T.skills[k++]));
      const linked = THM_THEMES.map((t, i) => [t, i]).filter(([t]) => t[0].includes(id));
      const proofs = THM_PROOFS[id] || [];
      if (!linked.length && !proofs.length) card.appendChild(el('div', '', T.ui[4]));
      if (linked.length) {
        const chips = card.appendChild(el('div', 'thm-chips'));
        linked.forEach(([t, i]) => chips.appendChild(el('span', 'tag', 'TryHackMe : ' + T.themes[i].split('|')[0] + ' (' + t[1].length + ')')));
      }
      if (!proofs.length) return;
      const ul = card.appendChild(el('ul', 'thm-proofs'));
      proofs.forEach(n => {
        const stage = THM_STAGE.includes(n);
        const li = ul.appendChild(el('li'));
        const a = li.appendChild(el('a', '', stage ? t('nav.internship') + ' — IP Développement' : "Nao'Hed"));
        a.href = stage ? 'stage.html' : 'https://naohed.fr/';
        if (!stage) { a.target = '_blank'; a.rel = 'noopener'; }
        li.appendChild(document.createTextNode(' : ' + (THM_PROOF_TEXT[getLang()] || THM_PROOF_TEXT.fr)[n]));
      });
    });
  });
  decorateLinks();
}

onReady(() => {
  renderTHM();
  new MutationObserver(renderTHM).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
});
