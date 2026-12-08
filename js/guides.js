/*
 * dennismit2n.github.io — short guides per tool
 *
 * Deliberately NOT the README: that is a developer document (licence, layout,
 * build notes). What stands here is what someone needs who wants to use the
 * tool. The pointer to the README sits underneath.
 *
 * RULE: claim nothing the tools do not actually hold up — no "no tracking",
 * no blanket "nothing leaves your device", no "offline" without the "after the
 * first visit" qualifier, no "encrypted". The pitfalls are not fine print,
 * they are the reason this page exists.
 *
 * Fields per tool: purpose, steps (exactly three), pitfalls, docs — each with
 * one entry per language: de en es fr it nl pl pt tr ru hi zh ja ko, same order
 * as in i18n.js. Optional: full (an array of paragraphs), so far only used by
 * fontART, the one tool with a paid full version.
 *
 * Optional since 22.09.2026: shots — screenshots shown under "What it looks
 * like", right after purpose. Each one is either { file, w, h, alt } for one
 * picture in every language, or { files: { de: [file, w, h], … }, alt } for one
 * per language (English is the fallback). An animation adds still: the last
 * frame, shown instead to whoever asked for reduced motion. The files live in
 * assets/anleitung/ as copies; w and h must be the file's own pixels: they set
 * the aspect ratio, and w also caps the width so no picture is shown larger
 * than its file. alt describes the picture in the reader's language, even
 * where the interface in the picture speaks another one.
 */
'use strict';

var GUIDES = {
  ram: {
    purpose: {
      de: 'Wenn Windows nach Stunden Spielzeit ruckelt, weil der Standby-Cache vollgelaufen ist: Real_RAM_cooler leert ihn über dieselbe Windows-Schnittstelle, die auch RAMMap und ISLC benutzen, und zeigt vorher und nachher, wie viel das gebracht hat.',
      en: 'When Windows starts stuttering after hours of gaming because the standby cache has filled up: Real_RAM_cooler purges it through the same Windows interface that RAMMap and ISLC use, and shows before and after how much that freed.',
      es: 'Cuando Windows da tirones tras horas de juego porque la caché en espera se ha llenado: Real_RAM_cooler la vacía a través de la misma interfaz de Windows que usan también RAMMap e ISLC, y muestra antes y después cuánto se ha ganado con ello.',
      fr: 'Quand Windows saccade après des heures de jeu parce que le cache de veille s’est rempli : Real_RAM_cooler le vide par la même interface Windows qu’utilisent aussi RAMMap et ISLC, et montre, avant et après, ce que cela a rapporté.',
      it: 'Quando Windows comincia ad andare a scatti dopo ore di gioco perché la cache standby si è riempita: Real_RAM_cooler la svuota attraverso la stessa interfaccia di Windows che usano anche RAMMap e ISLC, e mostra prima e dopo quanto è servito.',
      nl: 'Als Windows na uren spelen gaat haperen omdat de standby-cache is volgelopen: Real_RAM_cooler leegt hem via dezelfde Windows-interface die RAMMap en ISLC ook gebruiken, en laat vooraf en achteraf zien hoeveel dat heeft opgeleverd.',
      pl: 'Kiedy Windows po godzinach grania zaczyna się szarpać, bo zapełniła się pamięć podręczna standby: Real_RAM_cooler opróżnia ją przez ten sam interfejs Windows, którego używają też RAMMap i ISLC, i pokazuje przed i po, ile to dało.',
      pt: 'Quando o Windows começa a travar depois de horas de jogo porque o cache de standby encheu: o Real_RAM_cooler esvazia o cache pela mesma interface do Windows que o RAMMap e o ISLC também usam, e mostra antes e depois quanto isso liberou.',
      tr: 'Saatler süren oyunun ardından bekleme önbelleği dolup taştığı için Windows takılmaya başladığında: Real_RAM_cooler bu önbelleği, RAMMap ve ISLC’nin de kullandığı aynı Windows arabirimi üzerinden boşaltır ve öncesiyle sonrasını göstererek bunun ne kadar yer açtığını ortaya koyar.',
      ru: 'Когда Windows начинает подтормаживать после нескольких часов игры, потому что переполнился кэш ожидания (standby): Real_RAM_cooler очищает его через тот же интерфейс Windows, которым пользуются RAMMap и ISLC, и показывает значения до и после, то есть сколько памяти это освободило.',
      hi: 'जब घंटों गेम खेलने के बाद Windows अटक-अटक कर चलने लगे, क्योंकि स्टैंडबाय कैश भर गया है: Real_RAM_cooler उसे उसी Windows इंटरफ़ेस के ज़रिए खाली करता है जिसे RAMMap और ISLC भी इस्तेमाल करते हैं, और पहले तथा बाद में दिखाता है कि इससे कितनी मेमोरी खाली हुई।',
      zh: '玩了几个小时游戏之后 Windows 开始卡顿，因为待机缓存被填满了：Real_RAM_cooler 通过 RAMMap 和 ISLC 也在用的那个 Windows 接口把它清空，并且显示清理前后各是多少，让你看到这究竟带来了什么。',
      ja: '何時間もゲームを続けたあと、スタンバイキャッシュがいっぱいになって Windows がカクつくとき: Real_RAM_cooler は、RAMMap や ISLC も使っているのと同じ Windows のインターフェースを通してそれを空にし、前と後でどれだけ空いたかを示します。',
      ko: '몇 시간 게임을 하고 나면 대기 캐시가 가득 차서 Windows가 끊기는 일이 있습니다. 그럴 때 Real_RAM_cooler는 RAMMap과 ISLC도 쓰는 바로 그 Windows 인터페이스를 통해 캐시를 비우고, 그것으로 얼마나 확보되었는지 전후를 보여 줍니다.'
    },
    shots: [
      {
        files: {
          de: ['ram-de.webp', 612, 807],
          en: ['ram-en.webp', 612, 807]
        },
        alt: {
          de: 'Das Fenster von Real_RAM_cooler: ein Balken, der zeigt, wie viel Arbeitsspeicher in Benutzung, im Standby und wirklich frei ist, darunter der Knopf zum Bereinigen fürs Gaming, ein Placebo-Knopf und die zwölf größten Speicherfresser mit den Spalten Berührt und Besitzt.',
          en: 'The Real_RAM_cooler window: a bar showing how much memory is in use, on standby and truly free, and below it the button that cleans up for gaming, a placebo button and the twelve biggest memory hogs with the columns Touches and Owns.',
          es: 'La ventana de Real_RAM_cooler: una barra que divide la memoria en ocupada, en espera y realmente libre, y debajo el botón que limpia la memoria para jugar, un botón placebo y los doce mayores devoradores de memoria, con las columnas «Touches» y «Owns».',
          fr: 'La fenêtre de Real_RAM_cooler : une barre qui sépare la mémoire utilisée, en veille et réellement libre, et en dessous le bouton qui fait le ménage pour le jeu, un bouton placebo et les douze processus les plus gourmands en mémoire, avec les colonnes « Touches » et « Owns ».',
          it: 'La finestra di Real_RAM_cooler: una barra che divide la memoria in occupata, in standby e davvero libera, e sotto il pulsante che fa pulizia per giocare, un pulsante placebo e i dodici processi più affamati di memoria, con le colonne «Touches» e «Owns».',
          nl: 'Het venster van Real_RAM_cooler: een balk die het werkgeheugen opsplitst in bezet, standby en echt vrij, daaronder de knop die het geheugen opruimt voor het gamen, een placeboknop en de twaalf grootste geheugenvreters met de kolommen Touches en Owns.',
          pl: 'Okno Real_RAM_cooler: pasek dzielący pamięć RAM na zajętą, standby i naprawdę wolną, pod nim przycisk czyszczący pamięć przed grą, przycisk placebo oraz lista dwunastu największych pożeraczy pamięci z kolumnami Touches i Owns.',
          pt: 'A janela do Real_RAM_cooler: uma barra que divide a memória em ocupada, standby e realmente livre, e embaixo o botão que limpa a memória para jogar, um botão placebo e os doze maiores devoradores de memória, com as colunas Touches e Owns.',
          tr: 'Real_RAM_cooler penceresi: belleği kullanımda, beklemede (standby) ve gerçekten boş diye bölen bir çubuk, altında da oyun için belleği temizleyen düğme, bir plasebo düğmesi ve Touches ile Owns sütunlarıyla en çok bellek yiyen on iki süreç.',
          ru: 'Окно Real_RAM_cooler: полоса, которая показывает, сколько памяти занято, сколько лежит в кэше ожидания (standby) и сколько действительно свободно, а под ней кнопка очистки памяти для игр, кнопка-плацебо и список двенадцати самых прожорливых процессов со столбцами Touches и Owns.',
          hi: 'Real_RAM_cooler की विंडो: एक पट्टी, जो मेमोरी को इस्तेमाल हो रहे, स्टैंडबाय और सचमुच खाली हिस्सों में बाँटती है, उसके नीचे गेमिंग के लिए मेमोरी साफ़ करने वाला बटन, एक प्लेसीबो बटन और Touches व Owns कॉलम के साथ सबसे ज़्यादा मेमोरी खाने वाले बारह प्रोसेस।',
          zh: 'Real_RAM_cooler 的窗口：一根把内存分为已用、待机和真正空闲三段的横条，下面是为玩游戏清理内存的按钮、一个安慰剂按钮，以及占用内存最多的十二个进程，带有“Touches”和“Owns”两列。',
          ja: 'Real_RAM_cooler のウィンドウ: メモリを使用中・スタンバイ・本当の空きに分けて示すバー。その下に、ゲーム向けにメモリを片付けるボタン、プラセボボタン、そしてメモリを食っている上位12のプロセスが「Touches」と「Owns」の列付きで並びます。',
          ko: 'Real_RAM_cooler 창: 메모리를 사용 중, 대기, 정말로 비어 있는 부분으로 나눠 보여 주는 막대, 그 아래에 게임을 위해 메모리를 정리하는 버튼과 플라시보 버튼, 그리고 ‘Touches’와 ‘Owns’ 열이 있는, 메모리를 가장 많이 잡아먹는 프로세스 열두 개.'
        }
      }
    ],
    steps: {
      de: [
        'Den Installer aus den Releases laden und ausführen. Windows meldet „Unbekannter Herausgeber“, weil die Datei nicht signiert ist. Über „Weitere Informationen“ geht es weiter.',
        'Die App starten und die Rückfrage von Windows bestätigen. Ohne Administratorrechte zeigt die App nur an, leeren kann sie dann nichts.',
        'Auf „Fürs Gaming bereinigen“ klicken. Darüber steht anschließend, wie viele Megabyte tatsächlich frei geworden sind.'
      ],
      en: [
        'Download the installer from the releases page and run it. Windows will say “unknown publisher” because the file is not signed. Continue via “more info”.',
        'Start the app and confirm the Windows prompt. Without administrator rights the app only displays values and cannot purge anything.',
        'Click “Clean up for gaming”. Above it you will then see how many megabytes were actually freed.'
      ],
      es: [
        'Descarga el instalador desde las versiones y ejecútalo. Windows avisa de «Editor desconocido» porque el archivo no está firmado. Se continúa con «Más información».',
        'Inicia la aplicación y confirma el aviso de Windows. Sin permisos de administrador la aplicación solo muestra datos: no puede vaciar nada.',
        'Haz clic en «Limpiar para jugar». Justo encima aparece después cuántos megabytes se han liberado realmente.'
      ],
      fr: [
        'Télécharger le programme d’installation depuis les releases et l’exécuter. Windows signale « Éditeur inconnu », parce que le fichier n’est pas signé. On continue via « Informations complémentaires ».',
        'Démarrer l’application et confirmer la demande de Windows. Sans droits d’administrateur, l’application se contente d’afficher les valeurs et ne peut alors rien vider.',
        'Cliquer sur « Nettoyer pour jouer ». Au-dessus s’affiche ensuite le nombre de mégaoctets réellement libérés.'
      ],
      it: [
        'Scarica l’installer dalla pagina delle release ed eseguilo. Windows segnala «Editore sconosciuto» perché il file non è firmato: prosegui con «Ulteriori informazioni».',
        'Avvia l’app e conferma la richiesta di Windows. Senza diritti di amministratore l’app si limita a mostrare i valori: non può svuotare nulla.',
        'Fai clic su «Pulisci per giocare». Sopra compare poi quanti megabyte sono stati effettivamente liberati.'
      ],
      nl: [
        'Download het installatieprogramma van de releases-pagina en voer het uit. Windows meldt ‘Onbekende uitgever’, omdat het bestand niet ondertekend is. Via ‘Meer informatie’ ga je verder.',
        'Start de app en bevestig de vraag van Windows. Zonder beheerdersrechten laat de app alleen waarden zien, maar hij kan dan niets legen.',
        'Klik op ‘Opschonen voor gaming’. Daarboven staat daarna hoeveel megabyte er werkelijk is vrijgekomen.'
      ],
      pl: [
        'Pobrać instalator ze strony wydań i uruchomić go. Windows zgłosi „Nieznany wydawca”, bo plik nie jest podpisany. Dalej prowadzi „Więcej informacji”.',
        'Uruchomić aplikację i potwierdzić pytanie Windows. Bez uprawnień administratora aplikacja tylko pokazuje wartości i niczego wtedy nie opróżni.',
        'Kliknąć „Wyczyść pod gry”. Powyżej pojawi się potem, ile megabajtów rzeczywiście się zwolniło.'
      ],
      pt: [
        'Baixar o instalador da página de versões e executar. O Windows avisa «Editor desconhecido», porque o arquivo não está assinado. Para continuar, use «Mais informações».',
        'Iniciar o aplicativo e confirmar a pergunta do Windows. Sem direitos de administrador, o aplicativo só mostra valores e não consegue esvaziar nada.',
        'Clicar em «Limpar para jogar». Acima dele aparece depois quantos megabytes foram realmente liberados.'
      ],
      tr: [
        'Kurulum dosyasını sürümler sayfasından indirin ve çalıştırın. Dosya imzalı olmadığı için Windows “Bilinmeyen yayımcı” uyarısı verir. “Daha fazla bilgi” üzerinden devam edilir.',
        'Uygulamayı başlatın ve Windows’un sorduğu onayı verin. Yönetici hakları olmadan uygulama yalnızca değerleri gösterir ve hiçbir şeyi boşaltamaz.',
        '“Oyun için temizle” düğmesine tıklayın. Hemen üstünde, kaç megabaytın gerçekten boşaldığı yazar.'
      ],
      ru: [
        'Скачайте установщик со страницы выпусков и запустите его. Windows сообщит «Неизвестный издатель», потому что файл не подписан. Продолжить можно через «Подробнее».',
        'Запустите приложение и подтвердите запрос Windows. Без прав администратора приложение только показывает значения и ничего не может очистить.',
        'Нажмите «Очистить для игр». Над кнопкой затем написано, сколько мегабайт на самом деле освободилось.'
      ],
      hi: [
        'रिलीज़ पेज से इंस्टॉलर डाउनलोड करके चलाएँ। Windows “अज्ञात प्रकाशक” की चेतावनी देता है, क्योंकि फ़ाइल पर हस्ताक्षर नहीं हैं। “अधिक जानकारी” से आगे बढ़ा जा सकता है।',
        'ऐप शुरू करें और Windows का सवाल स्वीकार करें। प्रशासक अधिकारों के बिना ऐप सिर्फ़ आँकड़े दिखाती है और तब कुछ भी खाली नहीं कर सकती।',
        '“गेमिंग के लिए साफ़ करें” पर क्लिक करें। उसके ऊपर फिर लिखा आता है कि सचमुच कितने मेगाबाइट खाली हुए।'
      ],
      zh: [
        '从发布页下载安装程序并运行。Windows 会提示“未知发布者”，因为这个文件没有签名。通过“更多信息”继续。',
        '启动应用并确认 Windows 的提示。没有管理员权限时，应用只能显示数值，什么也清不了。',
        '点击“为游戏清理”。按钮上方随后会写出实际释放了多少兆字节。'
      ],
      ja: [
        'リリースページからインストーラーをダウンロードして実行します。ファイルに署名がないため、Windows は「不明な発行元」と表示します。「詳細情報」から先に進めます。',
        'アプリを起動して、Windows の確認に応じます。管理者権限がないと、アプリは表示するだけで、空にすることはできません。',
        '「ゲーム用にクリーンアップ」をクリックします。そのすぐ上に、実際に何メガバイト空いたかが表示されます。'
      ],
      ko: [
        '릴리스 페이지에서 설치 프로그램을 내려받아 실행합니다. 파일에 서명이 없어서 Windows가 ‘알 수 없는 게시자’라고 알립니다. ‘추가 정보’를 거쳐 계속 진행하면 됩니다.',
        '앱을 실행하고 Windows의 확인 창을 승인합니다. 관리자 권한이 없으면 앱은 값을 보여 주기만 하고 아무것도 비우지 못합니다.',
        '‘게임용으로 정리’를 누릅니다. 그 위에 실제로 몇 메가바이트가 비워졌는지 표시됩니다.'
      ]
    },
    pitfalls: {
      de: [
        'Der Placebo-Knopf daneben macht absichtlich nichts Messbares. Er ist da, um vorzuführen, was die meisten „RAM-Booster“ als Hauptfunktion verkaufen.',
        'Mehr Bilder pro Sekunde gibt es nicht. Das Programm behebt nur Ruckeln, das vom vollgelaufenen Standby-Cache kommt, und ersetzt kein RAM-Aufrüsten.',
        'Zu häufiges Leeren kann mehr Ruckler erzeugen statt weniger, weil der geleerte Cache von der Platte nachgelesen werden muss. Die Automatik wartet also zwischen zwei Durchgängen.',
        'Nur Windows 10/11 in 64 Bit. Die App spricht 14 Sprachen und richtet sich nach Windows, umstellen kannst du das über ⚙ unter „Sprache / Language“. Einen Update-Prüfer gibt es nicht, neue Fassungen holst du dir selbst auf der Releases-Seite.'
      ],
      en: [
        'The placebo button next to it deliberately does nothing measurable. It is there to demonstrate what most “RAM boosters” sell as their main feature.',
        'You will not get more frames per second. It only fixes stutter caused by a bloated standby cache, and it is no substitute for more RAM.',
        'Purging too often can cause more stutter rather than less, because the emptied cache has to be read back from disk. That is why the automatic mode waits between runs.',
        'Windows 10/11, 64-bit only. The app speaks 14 languages and follows Windows, and you can switch it via ⚙ under “Sprache / Language”. There is no update checker, so you fetch new versions from the releases page yourself.'
      ],
      es: [
        'El botón placebo que hay al lado no hace nada medible, y es a propósito. Está ahí para enseñar lo que la mayoría de los «optimizadores de RAM» venden como función principal.',
        'Más fotogramas por segundo no vas a conseguir. Solo se corrigen los tirones que vienen de una caché en espera desbordada: el programa no sustituye a ampliar la RAM.',
        'Vaciar demasiado a menudo puede provocar más tirones en vez de menos, porque la caché vaciada hay que volver a leerla del disco. Por eso el modo automático espera entre dos pasadas.',
        'Solo Windows 10/11 de 64 bits. La aplicación habla 14 idiomas y sigue a Windows, puedes cambiarlo con ⚙ en «Idioma / Language». No hay comprobador de actualizaciones, así que las versiones nuevas las buscas tú en la página de versiones.'
      ],
      fr: [
        'Le bouton placebo juste à côté ne fait volontairement rien de mesurable. Il est là pour montrer ce que la plupart des « boosters de RAM » vendent comme fonction principale.',
        'Vous n’aurez pas plus d’images par seconde. Le programme ne corrige que les saccades venant d’un cache de veille rempli, et il ne remplace pas un ajout de RAM.',
        'Vider trop souvent peut produire plus de saccades au lieu de moins, parce que le cache vidé doit être relu depuis le disque. C’est pourquoi le mode automatique attend entre deux passages.',
        'Uniquement Windows 10/11 en 64 bits. L’application parle 14 langues et suit Windows, vous pouvez en changer via ⚙ sous « Langue / Language ». Il n’y a pas de vérificateur de mises à jour, les nouvelles versions, vous allez donc les chercher vous-même sur la page des releases.'
      ],
      it: [
        'Il pulsante placebo qui accanto non fa apposta niente di misurabile. Sta lì per mostrare che cosa la maggior parte dei «RAM booster» vende come funzione principale.',
        'Fotogrammi al secondo in più non ce ne sono. Vengono risolti esclusivamente gli scatti dovuti alla cache standby piena: il programma non sostituisce un aumento di RAM.',
        'Svuotare troppo spesso può creare più scatti invece che meno, perché la cache svuotata va riletta dal disco. Per questo l’automatismo aspetta fra un passaggio e l’altro.',
        'Solo Windows 10/11 a 64 bit. L’app parla 14 lingue e segue Windows, puoi cambiarla con ⚙ in «Lingua / Language». Non c’è un controllo degli aggiornamenti: le versioni nuove te le prendi da solo sulla pagina delle release.'
      ],
      nl: [
        'De placeboknop ernaast doet met opzet niets meetbaars. Hij is er om voor te doen wat de meeste ‘RAM-boosters’ als hoofdfunctie verkopen.',
        'Meer beelden per seconde krijg je er niet bij. Het programma verhelpt alleen het haperen dat door een volgelopen standby-cache komt, en het is geen vervanging voor meer RAM.',
        'Te vaak legen kan meer gehaper opleveren in plaats van minder, omdat de geleegde cache weer van de schijf gelezen moet worden. Daarom wacht de automatische modus tussen twee rondes.',
        'Alleen Windows 10/11 in 64 bit. De app spreekt 14 talen en volgt Windows, omzetten doe je via ⚙ onder ‘Taal / Language’. Een updatecontrole is er niet, nieuwe versies haal je dus zelf op de releases-pagina.'
      ],
      pl: [
        'Przycisk placebo obok celowo nie robi niczego mierzalnego. Jest po to, żeby pokazać, co większość „RAM-boosterów” sprzedaje jako główną funkcję.',
        'Więcej klatek na sekundę z tego nie będzie. Program naprawia wyłącznie szarpanie, które bierze się z zapełnionej pamięci podręcznej standby, i nie zastępuje dołożenia RAM-u.',
        'Zbyt częste opróżnianie może wywołać więcej szarpnięć zamiast mniej, bo opróżniona pamięć podręczna musi zostać doczytana z dysku. Dlatego tryb automatyczny czeka między dwoma przebiegami.',
        'Tylko Windows 10/11 w wersji 64-bitowej. Aplikacja mówi w 14 językach i dopasowuje się do Windows, zmienisz to przez ⚙ w sekcji „Język / Language”. Sprawdzania aktualizacji nie ma, więc nowe wersje pobierasz samodzielnie ze strony wydań.'
      ],
      pt: [
        'O botão placebo ao lado não faz nada mensurável, e isso é de propósito. Ele está ali para mostrar o que a maioria dos «aceleradores de RAM» vende como função principal.',
        'Não há mais quadros por segundo. O programa só corrige as travadas que vêm do cache de standby cheio, e ele não substitui comprar mais RAM.',
        'Esvaziar com frequência demais pode causar mais travadas em vez de menos, porque o cache esvaziado precisa ser lido de novo do disco. Por isso o modo automático espera entre duas execuções.',
        'Só Windows 10/11 em 64 bits. O aplicativo fala 14 idiomas e segue o Windows, e você troca isso em ⚙, na parte «Idioma / Language». Não há verificador de atualizações, então você busca as versões novas por conta própria na página de versões.'
      ],
      tr: [
        'Yanındaki plasebo düğmesi bilerek ölçülebilir hiçbir şey yapmaz. Çoğu “RAM hızlandırıcı”nın ana işlev diye sattığı şeyi göstermek için oradadır.',
        'Saniyedeki kare sayısı artmaz. Program yalnızca dolup taşmış bekleme önbelleğinden kaynaklanan takılmayı giderir ve RAM yükseltmenin yerini tutmaz.',
        'Çok sık boşaltmak, takılmayı azaltmak yerine artırabilir, çünkü boşaltılan önbelleğin diskten yeniden okunması gerekir. Bu yüzden otomatik kip iki tur arasında bekler.',
        'Yalnızca 64 bit Windows 10/11. Uygulama 14 dil konuşur ve Windows’u izler, ⚙ içindeki “Dil / Language” bölümünden değiştirebilirsiniz. Güncelleme denetleyicisi yoktur, yeni sürümleri sürümler sayfasından kendiniz alırsınız.'
      ],
      ru: [
        'Кнопка-плацебо рядом намеренно не делает ничего измеримого. Она здесь, чтобы показать, что большинство «ускорителей оперативной памяти» продают как главную функцию.',
        'Кадров в секунду больше не станет. Программа устраняет только подтормаживания от переполненного кэша ожидания и не заменяет установку дополнительной оперативной памяти.',
        'Слишком частая очистка может создавать больше рывков, а не меньше, потому что очищенный кэш приходится дочитывать с диска. Поэтому автоматика выжидает между двумя проходами.',
        'Только 64-разрядные Windows 10/11. Приложение говорит на 14 языках и следует языку Windows, сменить его можно через ⚙ в разделе «Язык / Language». Проверки обновлений нет, новые версии вы забираете сами со страницы выпусков.'
      ],
      hi: [
        'बग़ल वाला प्लेसीबो बटन जान-बूझकर कुछ भी मापने लायक नहीं करता। वह यह दिखाने के लिए है कि ज़्यादातर “RAM बूस्टर” किस चीज़ को अपनी मुख्य ख़ूबी बताकर बेचते हैं।',
        'इससे फ़्रेम प्रति सेकंड नहीं बढ़ते। यह प्रोग्राम केवल वही अटकन ठीक करता है जो भरे हुए स्टैंडबाय कैश से आती है, और RAM बढ़ाने की जगह नहीं ले सकता।',
        'बहुत बार खाली करने से अटकन कम होने के बजाय बढ़ सकती है, क्योंकि खाली किए गए कैश को डिस्क से दोबारा पढ़ना पड़ता है। इसीलिए स्वचालित मोड दो दौरों के बीच रुककर इंतज़ार करता है।',
        'केवल Windows 10/11, 64 बिट में। ऐप 14 भाषाएँ बोलता है और Windows की भाषा अपनाता है, ⚙ में “भाषा / Language” से आप इसे बदल सकते हैं। अपडेट जाँचने वाला कोई हिस्सा नहीं है, इसलिए नए संस्करण आपको खुद रिलीज़ पेज से लेने होते हैं।'
      ],
      zh: [
        '旁边那个安慰剂按钮故意不做任何可测量的事。它放在那里，是为了演示大多数“内存加速器”当作主要功能来卖的东西。',
        '不会有更高的帧数。这个程序只解决由待机缓存被填满引起的卡顿，代替不了加内存条。',
        '清得太频繁反而可能带来更多卡顿而不是更少，因为被清空的缓存必须从硬盘重新读回来。所以自动模式会在两次清理之间等待。',
        '仅限 64 位的 Windows 10/11。程序支持 14 种语言，默认跟随 Windows，可以在 ⚙ 的“语言 / Language”里切换。没有更新检查器，新版本要你自己去发布页取。'
      ],
      ja: [
        '隣にあるプラセボボタンは、わざと測定できることを何もしません。ほとんどの「RAM ブースター」が主要機能として売っているものが何なのかを実演するために置いてあります。',
        'フレームレートが上がることはありません。このプログラムが直すのは、いっぱいになったスタンバイキャッシュから来るカクつきだけで、RAM の増設の代わりにはなりません。',
        '空にしすぎると、カクつきが減るどころか増えることがあります。空にしたキャッシュをディスクから読み直さなければならないからです。だから自動モードは2回の実行のあいだに間隔を置きます。',
        'Windows 10/11 の64ビットのみです。アプリは14言語に対応し、Windows の言語に合わせます。⚙ の「言語 / Language」で切り替えられます。更新チェッカーはないので、新しい版はリリースページから自分で取ってきてください。'
      ],
      ko: [
        '옆에 있는 플라시보 버튼은 일부러 측정 가능한 일을 아무것도 하지 않습니다. 대부분의 ‘RAM 부스터’가 주요 기능이라고 파는 것이 무엇인지 보여 주려고 있는 버튼입니다.',
        '초당 프레임 수가 늘어나지는 않습니다. 고쳐지는 것은 대기 캐시가 가득 차서 생긴 끊김뿐이며, 이 프로그램이 RAM 증설을 대신하지는 못합니다.',
        '너무 자주 비우면 끊김이 줄기는커녕 늘어날 수 있습니다. 비워진 캐시를 디스크에서 다시 읽어 와야 하기 때문입니다. 그래서 자동 모드는 두 번의 실행 사이에 기다립니다.',
        'Windows 10/11 64비트 전용입니다. 앱은 14개 언어를 지원하고 Windows 언어를 따르며, ⚙의 ‘언어 / Language’에서 바꿀 수 있습니다. 업데이트 검사기는 없으니 새 버전은 릴리스 페이지에서 직접 가져와야 합니다.'
      ]
    },
    docs: {
      de: 'https://github.com/Dennismit2n/Real_RAM_cooler/blob/main/README.de.md',
      en: 'https://github.com/Dennismit2n/Real_RAM_cooler/blob/main/README.md',
      es: 'https://github.com/Dennismit2n/Real_RAM_cooler/blob/main/README.md',
      fr: 'https://github.com/Dennismit2n/Real_RAM_cooler/blob/main/README.md',
      it: 'https://github.com/Dennismit2n/Real_RAM_cooler/blob/main/README.md',
      nl: 'https://github.com/Dennismit2n/Real_RAM_cooler/blob/main/README.md',
      pl: 'https://github.com/Dennismit2n/Real_RAM_cooler/blob/main/README.md',
      pt: 'https://github.com/Dennismit2n/Real_RAM_cooler/blob/main/README.md',
      tr: 'https://github.com/Dennismit2n/Real_RAM_cooler/blob/main/README.md',
      ru: 'https://github.com/Dennismit2n/Real_RAM_cooler/blob/main/README.md',
      hi: 'https://github.com/Dennismit2n/Real_RAM_cooler/blob/main/README.md',
      zh: 'https://github.com/Dennismit2n/Real_RAM_cooler/blob/main/README.md',
      ja: 'https://github.com/Dennismit2n/Real_RAM_cooler/blob/main/README.md',
      ko: 'https://github.com/Dennismit2n/Real_RAM_cooler/blob/main/README.md'
    }
  },

  shrink: {
    purpose: {
      de: 'Fotos kleiner machen, damit sie durch ein Uploadfeld oder an eine E-Mail passen, und zwar ohne sie irgendwohin hochzuladen. Jedes Bild wird im Browser neu berechnet, dabei fallen GPS-Ort, Kameramodell und Aufnahmezeit zwangsläufig weg.',
      en: 'Make photos smaller so they fit through an upload field or into an email, without uploading them anywhere. Every image is re-encoded in your browser, which necessarily strips GPS location, camera model and capture time.',
      es: 'Hacer las fotos más pequeñas para que quepan en un campo de subida o en un correo, sin subirlas a ninguna parte. Cada imagen se vuelve a calcular en el navegador, y en ese proceso se pierden por fuerza la ubicación GPS, el modelo de cámara y la hora de la toma.',
      fr: 'Rendre des photos plus petites pour qu’elles passent par un champ d’envoi ou dans un e-mail, sans les téléverser où que ce soit. Chaque image est recalculée dans le navigateur, et ce faisant, le lieu GPS, le modèle d’appareil photo et l’heure de prise de vue disparaissent forcément.',
      it: 'Rimpicciolire le foto perché passino da un campo di caricamento o entrino in un’e-mail, senza caricarle da nessuna parte. Ogni immagine viene ricalcolata nel browser, e così spariscono inevitabilmente la posizione GPS, il modello della fotocamera e l’ora dello scatto.',
      nl: 'Foto’s kleiner maken zodat ze door een uploadveld of in een e-mail passen, zonder ze ergens naartoe te uploaden. Elk beeld wordt in je browser opnieuw berekend, en daarbij vallen gps-locatie, cameramodel en opnametijd onvermijdelijk weg.',
      pl: 'Zmniejszyć zdjęcia, żeby zmieściły się w formularzu przesyłania plików albo w e-mailu, bez wysyłania ich gdziekolwiek. Każde zdjęcie jest przeliczane na nowo w przeglądarce, a przy tym siłą rzeczy znikają lokalizacja GPS, model aparatu i czas wykonania.',
      pt: 'Deixar fotos menores para caberem em um campo de upload ou em um e-mail, sem enviá-las para lugar nenhum. Cada imagem é recodificada no navegador, e nesse processo a localização do GPS, o modelo da câmera e o horário da foto somem necessariamente.',
      tr: 'Fotoğrafları, bir yükleme alanından geçsinler ya da bir e-postaya sığsınlar diye küçültün, hem de hiçbir yere yüklemeden. Her görsel tarayıcınızda yeniden hesaplanır ve bu sırada GPS konumu, kamera modeli ve çekim zamanı kaçınılmaz olarak silinir.',
      ru: 'Уменьшить фотографии, чтобы они прошли через поле загрузки или поместились в письмо, и при этом никуда их не загружать. Каждое изображение пересчитывается в браузере, и при этом неизбежно пропадают GPS-координаты, модель камеры и время съёмки.',
      hi: 'फ़ोटो छोटी करें, ताकि वे किसी अपलोड फ़ील्ड से गुज़र सकें या ईमेल में समा जाएँ, और वह भी उन्हें कहीं अपलोड किए बिना। हर तस्वीर आपके ब्राउज़र में नए सिरे से बनाई जाती है, और इस दौरान GPS स्थान, कैमरा मॉडल और खींचने का समय अनिवार्य रूप से हट जाते हैं।',
      zh: '把照片变小，好让它们过得了上传框的大小限制，或者塞得进一封邮件，而且不用把它们上传到任何地方。每张图片都在你的浏览器里重新编码，这样一来，GPS 位置、相机型号和拍摄时间必然会丢掉。',
      ja: 'アップロード欄やメールに収まるように写真を小さくします。しかも、どこにもアップロードせずに。どの画像もブラウザーの中で計算し直されます。そのとき GPS の位置情報、カメラの機種、撮影日時は必然的に落ちます。',
      ko: '사진을 작게 만들어 업로드 칸이나 메일에 들어가게 합니다. 어디에도 올리지 않고서 말입니다. 모든 이미지는 브라우저 안에서 다시 인코딩되며, 그 과정에서 GPS 위치, 카메라 모델, 촬영 시각은 필연적으로 사라집니다.'
    },
    shots: [
      {
        file: 'shrink-de.webp', w: 1600, h: 1558,
        alt: {
          de: 'shrinkling: die Fläche zum Hineinziehen, Auswählen oder Einfügen von Bildern, darunter die vier Zielgrößen für E-Mail, Bewerbungsportale, Kleinanzeigen und das Web.',
          en: 'shrinkling: the area for dropping, choosing or pasting images, and below it the four target sizes for email, job portals, classifieds and the web.',
          es: 'shrinkling: la zona para arrastrar, elegir o pegar imágenes y, debajo, los cuatro tamaños objetivo para correo, portales de empleo, anuncios y la web.',
          fr: 'shrinkling : la zone où déposer, choisir ou coller des images et, en dessous, les quatre tailles cibles pour l’e-mail, les portails de candidature, les petites annonces et le web.',
          it: 'shrinkling: l’area in cui trascinare, scegliere o incollare le immagini e, sotto, le quattro dimensioni obiettivo per e-mail, portali per le candidature, annunci e web.',
          nl: 'shrinkling: het vlak voor het slepen, kiezen of plakken van afbeeldingen, en daaronder de vier doelgroottes voor e-mail, sollicitatieportalen, kleine advertenties en het web.',
          pl: 'shrinkling: pole do przeciągania, wybierania lub wklejania zdjęć, a pod nim cztery rozmiary docelowe dla e-maila, portali rekrutacyjnych, ogłoszeń i stron internetowych.',
          pt: 'shrinkling: a área para arrastar, escolher ou colar imagens e, embaixo, os quatro tamanhos-alvo para e-mail, portais de emprego, classificados e a web.',
          tr: 'shrinkling: görselleri sürükleyip bırakmak, seçmek ya da yapıştırmak için alan, altında da e-posta, başvuru portalları, ilan siteleri ve web için dört hedef boyut.',
          ru: 'shrinkling: поле для перетаскивания, выбора или вставки изображений, а под ним четыре целевых размера: для почты, откликов на вакансии, объявлений и веба.',
          hi: 'shrinkling: छवियाँ खींचकर छोड़ने, चुनने या पेस्ट करने की जगह, और उसके नीचे ईमेल, आवेदन पोर्टलों, पुराना सामान बेचने की साइटों और वेब के लिए चार लक्षित आकार।',
          zh: 'shrinkling：用来拖入、选择或粘贴图片的区域，下面是四种目标大小，分别用于邮件、求职申请网站、二手交易和网页。',
          ja: 'shrinkling: 画像をドロップ、選択、貼り付けできる枠と、その下のメール・応募サイト・フリマ・ウェブ向けの4つの目標サイズ。',
          ko: 'shrinkling: 이미지를 끌어다 놓거나 고르거나 붙여 넣는 영역, 그 아래에 이메일, 채용 사이트, 중고 거래, 웹용 목표 크기 네 가지.'
        }
      }
    ],
    steps: {
      de: [
        'Bilder auf die Fläche ziehen, über die Dateiauswahl öffnen oder mit Strg+V einfügen.',
        'Eine Voreinstellung wählen (E-Mail, Bewerbung, Kleinanzeigen oder Web) oder Zielgröße, längste Kante und Format selbst setzen.',
        'Einzeln herunterladen. Ab zwei fertigen Bildern gibt es zusätzlich „Alle herunterladen“ als ZIP-Datei.'
      ],
      en: [
        'Drag images onto the drop area, pick them from the file dialog, or paste with Ctrl+V.',
        'Choose a preset (email, job application, classifieds or web) or set target size, longest edge and format yourself.',
        'Download them one by one. From two finished images onward there is also “download all” as a ZIP file.'
      ],
      es: [
        'Arrastra las imágenes a la zona indicada, ábrelas desde el selector de archivos o pégalas con Ctrl+V.',
        'Elige un ajuste predefinido (correo, solicitud de empleo, anuncios clasificados o web) o fija tú el tamaño objetivo, el lado más largo y el formato.',
        'Descárgalas una a una. A partir de dos imágenes terminadas aparece además «Descargar todas» como archivo ZIP.'
      ],
      fr: [
        'Faire glisser les images sur la zone prévue, les ouvrir par le sélecteur de fichiers ou les coller avec Ctrl+V.',
        'Choisir un préréglage (e-mail, candidature, petites annonces ou web) ou régler soi-même la taille visée, le plus grand côté et le format.',
        'Les télécharger une par une. À partir de deux images terminées, il y a en plus « Tout télécharger » sous forme de fichier ZIP.'
      ],
      it: [
        'Trascina le immagini sull’area, aprile dalla finestra di scelta file oppure incollale con Ctrl+V.',
        'Scegli una preimpostazione (e-mail, candidatura, annunci o web) oppure imposta tu la dimensione di destinazione, il lato più lungo e il formato.',
        'Scaricale una per una. Da due immagini pronte in poi c’è in più «Scarica tutte» come file ZIP.'
      ],
      nl: [
        'Sleep afbeeldingen naar het vlak, open ze via de bestandskiezer of plak ze met Ctrl+V.',
        'Kies een voorinstelling (e-mail, sollicitatie, kleine advertenties of web) of stel doelgrootte, langste zijde en formaat zelf in.',
        'Download ze één voor één. Vanaf twee klaargemaakte afbeeldingen is er ook “Alles downloaden” als ZIP-bestand.'
      ],
      pl: [
        'Przeciągnąć zdjęcia na pole, otworzyć je przez wybór plików albo wkleić skrótem Ctrl+V.',
        'Wybrać ustawienie wstępne (E-mail, Podanie o pracę, Ogłoszenia albo Web) albo ręcznie ustawić rozmiar docelowy, dłuższy bok i format.',
        'Pobierać pojedynczo. Od dwóch gotowych zdjęć jest dodatkowo „Pobierz wszystko” jako plik ZIP.'
      ],
      pt: [
        'Arrastar as imagens para a área, abrir pelo seletor de arquivos ou colar com Ctrl+V.',
        'Escolher uma predefinição (e-mail, candidatura, classificados ou web) ou definir por conta própria o tamanho-alvo, o lado mais comprido e o formato.',
        'Baixar uma por uma. A partir de duas imagens prontas, ainda existe «Baixar tudo (ZIP)».'
      ],
      tr: [
        'Görselleri alana sürükleyin, dosya seçicisinden açın ya da Ctrl+V ile yapıştırın.',
        'Bir hazır ayar seçin (e-posta, iş başvurusu, ilan veya web) ya da hedef boyutu, en uzun kenarı ve biçimi kendiniz belirleyin.',
        'Tek tek indirin. İki bitmiş görselden itibaren ayrıca ZIP dosyası olarak “Tümünü indir” seçeneği çıkar.'
      ],
      ru: [
        'Перетащите изображения на поле, откройте их через диалог выбора файлов или вставьте сочетанием Ctrl+V.',
        'Выберите предустановку («Почта», «Анкета / портал», «Объявления» или «Веб») либо задайте целевой размер, длинную сторону и формат сами.',
        'Скачивайте по одному. Начиная с двух готовых изображений появляется дополнительно «Скачать всё (ZIP)».'
      ],
      hi: [
        'तस्वीरों को इस जगह पर खींचकर छोड़ें, फ़ाइल चयन से खोलें, या Ctrl+V से चिपकाएँ।',
        'एक तैयार सेटिंग चुनें (ईमेल, आवेदन, ख़रीद-बिक्री विज्ञापन या वेब) या लक्ष्य आकार, सबसे लंबा किनारा और फ़ॉर्मैट खुद तय करें।',
        'एक-एक करके डाउनलोड करें। दो तैयार तस्वीरों से आगे “सब डाउनलोड करें” भी मिलता है, ZIP फ़ाइल के रूप में।'
      ],
      zh: [
        '把图片拖到那块区域上、通过文件选择框打开，或者用 Ctrl+V 粘贴。',
        '选一个预设（邮件、求职申请、二手交易或网页），或者自己设定目标大小、最长边和格式。',
        '逐张下载。从两张处理完的图片开始，还会多出一个“全部下载”，打包成 ZIP 文件。'
      ],
      ja: [
        '画像を枠にドラッグするか、ファイル選択から開くか、Ctrl+V で貼り付けます。',
        'プリセット（メール、応募・申請、フリマアプリ、ウェブ）を選ぶか、目標サイズ、長辺、形式を自分で決めます。',
        '1枚ずつダウンロードします。2枚以上仕上がると、さらに「すべてダウンロード」で ZIP ファイルにまとめられます。'
      ],
      ko: [
        '이미지를 영역 위로 끌어다 놓거나, 파일 선택 창에서 열거나, Ctrl+V로 붙여 넣습니다.',
        '프리셋(메일, 지원서, 중고 거래, 웹)을 고르거나, 목표 용량, 긴 변의 길이, 형식을 직접 정합니다.',
        '하나씩 다운로드합니다. 완성된 이미지가 두 장부터는 “모두 다운로드”로 ZIP 파일도 받을 수 있습니다.'
      ]
    },
    pitfalls: {
      de: [
        'War das Original schon kleiner als das Ziel, wird die Datei größer statt kleiner. Die Metadaten sind trotzdem weg, und die App sagt es selbst.',
        'HEIC-Fotos vom iPhone öffnet nur Safari. Andere Browser zeigen stattdessen einen Hinweis, wie man am iPhone JPEG bekommt.',
        'Höchstens 40 Bilder pro Durchgang. Die App rechnet eins nach dem anderen, bei sehr großen Fotos kann die Oberfläche dabei kurz stocken.',
        'Auch die Voreinstellungen mit Größenangabe in Megabyte begrenzen die längste Kante: E-Mail und Bewerbung auf 2560 Pixel, Kleinanzeigen auf 1920.'
      ],
      en: [
        'If the original was already smaller than the target, the file comes out larger, not smaller. The metadata is gone either way, and the app says so itself.',
        'HEIC photos from an iPhone only open in Safari. Other browsers show a hint on how to get JPEG out of your iPhone instead.',
        'Up to 40 images per batch. They are processed one after another, and very large photos can briefly make the interface stall.',
        'The megabyte presets limit the longest edge too: email and job application to 2560 pixels, classifieds to 1920.'
      ],
      es: [
        'Si el original ya era más pequeño que el objetivo, el archivo sale más grande en vez de más pequeño. Los metadatos desaparecen igualmente, y la propia aplicación lo dice.',
        'Las fotos HEIC del iPhone solo las abre Safari. Los demás navegadores muestran en su lugar una indicación de cómo obtener JPEG en el iPhone.',
        'Como mucho 40 imágenes por pasada. Se calculan una detrás de otra: con fotos muy grandes la interfaz puede quedarse un momento parada.',
        'También los ajustes predefinidos que indican un tamaño en megabytes limitan el lado más largo: correo y solicitud de empleo a 2560 píxeles, anuncios clasificados a 1920.'
      ],
      fr: [
        'Si l’original était déjà plus petit que la cible, le fichier devient plus gros au lieu de plus petit. Les métadonnées ont malgré tout disparu, et l’application le dit elle-même.',
        'Les photos HEIC de l’iPhone ne s’ouvrent que dans Safari. Les autres navigateurs affichent à la place une indication sur la façon d’obtenir du JPEG sur l’iPhone.',
        '40 images au maximum par passage. Les images sont traitées l’une après l’autre, et avec de très grandes photos, l’interface peut se figer brièvement.',
        'Même les préréglages exprimés en mégaoctets limitent le plus grand côté : e-mail et candidature à 2560 pixels, petites annonces à 1920.'
      ],
      it: [
        'Se l’originale era già più piccolo della dimensione di destinazione, il file diventa più grande invece che più piccolo. I metadati spariscono comunque, e l’app lo dice da sé.',
        'Le foto HEIC dell’iPhone le apre solo Safari. Gli altri browser mostrano invece un’indicazione su come ottenere un JPEG sull’iPhone.',
        'Al massimo 40 immagini per passaggio. Vengono elaborate una dopo l’altra: con foto molto grandi l’interfaccia può bloccarsi per un attimo.',
        'Anche le preimpostazioni con l’indicazione della dimensione in megabyte limitano il lato più lungo: e-mail e candidatura a 2560 pixel, annunci a 1920.'
      ],
      nl: [
        'Was het origineel al kleiner dan het doel, dan wordt het bestand groter in plaats van kleiner. De metadata zijn er hoe dan ook uit, en de app zegt het zelf.',
        'HEIC-foto’s van de iPhone opent alleen Safari. Andere browsers laten in plaats daarvan een aanwijzing zien hoe je op de iPhone JPEG krijgt.',
        'Hoogstens 40 afbeeldingen per ronde. Ze worden één voor één verwerkt, en bij heel grote foto’s kan de interface even haperen.',
        'Ook de voorinstellingen met een grootte in megabyte begrenzen de langste zijde: e-mail en sollicitatie op 2560 pixels, kleine advertenties op 1920.'
      ],
      pl: [
        'Jeśli oryginał był już mniejszy niż cel, plik wyjdzie większy zamiast mniejszego. Metadane i tak znikają, a aplikacja sama to mówi.',
        'Zdjęcia HEIC z iPhone’a otwiera tylko Safari. Inne przeglądarki pokazują zamiast tego wskazówkę, jak na iPhonie uzyskać JPEG.',
        'Najwyżej 40 zdjęć na jeden przebieg. Przetwarzane są jedno po drugim, a przy bardzo dużych zdjęciach interfejs może na chwilę przystanąć.',
        'Także ustawienia wstępne z podaniem rozmiaru w megabajtach ograniczają dłuższy bok: E-mail i Podanie o pracę do 2560 pikseli, Ogłoszenia do 1920.'
      ],
      pt: [
        'Se o original já era menor do que o alvo, o arquivo fica maior em vez de menor. Os metadados somem do mesmo jeito, e o próprio aplicativo avisa.',
        'Fotos HEIC do iPhone só abrem no Safari. Os outros navegadores mostram, em vez disso, como conseguir JPEG no iPhone.',
        'No máximo 40 imagens por rodada. Elas são processadas uma depois da outra, e com fotos muito grandes a interface pode travar por um instante.',
        'As predefinições com tamanho em megabytes também limitam o lado mais comprido: e-mail e candidatura a 2560 pixels, classificados a 1920.'
      ],
      tr: [
        'Özgün dosya zaten hedeften küçükse, dosya küçülmez, büyür. Üstveriler yine de gitmiş olur ve uygulama bunu kendisi söyler.',
        'iPhone’dan gelen HEIC fotoğraflarını yalnızca Safari açar. Diğer tarayıcılar bunun yerine iPhone’da JPEG’in nasıl elde edileceğine dair bir not gösterir.',
        'Bir seferde en fazla 40 görsel. Hesaplama tek tek yapılır, bu yüzden çok büyük fotoğraflarda arayüz kısa süre takılabilir.',
        'Boyutu megabayt olarak veren hazır ayarlar da en uzun kenarı sınırlar: e-posta ve iş başvurusu 2560 piksele, ilanlar 1920’ye.'
      ],
      ru: [
        'Если оригинал уже был меньше целевого размера, файл станет больше, а не меньше. Метаданные при этом всё равно исчезнут, и приложение само об этом говорит.',
        'Фотографии HEIC с iPhone открывает только Safari. Другие браузеры вместо этого показывают подсказку, как получить JPEG на iPhone.',
        'Не больше 40 изображений за один проход. Обрабатываются они по очереди, и при очень больших фотографиях интерфейс может ненадолго подвиснуть.',
        'Предустановки с размером в мегабайтах тоже ограничивают длинную сторону: «Почта» и «Анкета / портал» до 2560 пикселей, «Объявления» до 1920.'
      ],
      hi: [
        'अगर मूल फ़ाइल पहले से ही लक्ष्य से छोटी थी, तो फ़ाइल छोटी नहीं, बड़ी निकलेगी। मेटाडेटा फिर भी हट जाता है, और ऐप खुद यह बता देती है।',
        'iPhone की HEIC तस्वीरें केवल Safari खोलता है। बाक़ी ब्राउज़र इसके बजाय बताते हैं कि iPhone पर JPEG कैसे पाया जाए।',
        'एक बार में ज़्यादा से ज़्यादा 40 तस्वीरें। गणना एक के बाद एक होती है, इसलिए बहुत बड़ी तस्वीरों पर इंटरफ़ेस थोड़ी देर अटक सकता है।',
        'मेगाबाइट में आकार बताने वाली तैयार सेटिंग्स भी सबसे लंबे किनारे को सीमित करती हैं: ईमेल और आवेदन 2560 पिक्सेल पर, ख़रीद-बिक्री विज्ञापन 1920 पर।'
      ],
      zh: [
        '如果原图本来就比目标值还小，文件会变大而不是变小。元数据无论如何都没了，应用自己也会这么说。',
        'iPhone 的 HEIC 照片只有 Safari 能打开。别的浏览器会改为显示一条提示，告诉你怎么在 iPhone 上得到 JPEG。',
        '每批最多 40 张图片。计算是一张接一张进行的，照片非常大时，界面可能会短暂卡住。',
        '即使是以兆字节给出大小的那些预设，也会限制最长边：邮件和求职申请限制到 2560 像素，二手交易限制到 1920。'
      ],
      ja: [
        '元の画像がもともと目標より小さかった場合、ファイルは小さくならずに大きくなります。それでもメタデータは消えますし、アプリ自身がそのことを伝えます。',
        'iPhone の HEIC 写真を開けるのは Safari だけです。ほかのブラウザーでは代わりに、iPhone で JPEG を得る方法の案内が出ます。',
        '1回につき最大40枚です。処理は1枚ずつ順番に行われるので、とても大きな写真では画面が一瞬止まることがあります。',
        'メガバイトで指定するプリセットも長辺を制限します: メールと応募・申請は2560ピクセル、フリマアプリは1920ピクセルです。'
      ],
      ko: [
        '원본이 이미 목표보다 작았다면 파일은 작아지지 않고 오히려 커집니다. 메타데이터는 어느 쪽이든 사라지며, 앱이 그 사실을 직접 알려 줍니다.',
        'iPhone의 HEIC 사진은 Safari에서만 열립니다. 다른 브라우저에서는 대신 iPhone에서 JPEG를 얻는 방법을 알려 주는 안내가 나옵니다.',
        '한 번에 최대 40장입니다. 하나씩 차례로 계산하므로, 아주 큰 사진에서는 화면이 잠깐 멈칫할 수 있습니다.',
        '메가바이트로 용량을 지정하는 프리셋도 긴 변을 함께 제한합니다: 메일과 지원서는 2560픽셀, 중고 거래는 1920픽셀입니다.'
      ]
    },
    docs: {
      de: 'https://github.com/Dennismit2n/shrinkling/blob/main/README.de.md',
      en: 'https://github.com/Dennismit2n/shrinkling/blob/main/README.md',
      es: 'https://github.com/Dennismit2n/shrinkling/blob/main/README.md',
      fr: 'https://github.com/Dennismit2n/shrinkling/blob/main/README.md',
      it: 'https://github.com/Dennismit2n/shrinkling/blob/main/README.md',
      nl: 'https://github.com/Dennismit2n/shrinkling/blob/main/README.md',
      pl: 'https://github.com/Dennismit2n/shrinkling/blob/main/README.md',
      pt: 'https://github.com/Dennismit2n/shrinkling/blob/main/README.md',
      tr: 'https://github.com/Dennismit2n/shrinkling/blob/main/README.md',
      ru: 'https://github.com/Dennismit2n/shrinkling/blob/main/README.md',
      hi: 'https://github.com/Dennismit2n/shrinkling/blob/main/README.md',
      zh: 'https://github.com/Dennismit2n/shrinkling/blob/main/README.md',
      ja: 'https://github.com/Dennismit2n/shrinkling/blob/main/README.md',
      ko: 'https://github.com/Dennismit2n/shrinkling/blob/main/README.md'
    }
  },

  wifi: {
    purpose: {
      de: 'Ein QR-Code, den Gäste mit der Kamera scannen und sofort im WLAN sind, ohne ein Passwort abzutippen. Netzwerkname und Passwort bleiben dabei im Browser und werden an keinen Server geschickt.',
      en: 'A QR code your guests scan with the camera to join your WiFi, without typing out a password. The network name and password stay in your browser and are never sent to a server.',
      es: 'Un código QR que los invitados escanean con la cámara y ya están en el WiFi, sin teclear ninguna contraseña. El nombre de la red y la contraseña se quedan en el navegador y no se envían a ningún servidor.',
      fr: 'Un code QR que les invités scannent avec l’appareil photo pour être aussitôt sur le Wi-Fi, sans recopier de mot de passe. Le nom du réseau et le mot de passe restent dans le navigateur et ne sont envoyés à aucun serveur.',
      it: 'Un codice QR che gli ospiti scansionano con la fotocamera e sono subito connessi, senza digitare una password. Il nome della rete e la password restano nel browser e non vengono mandati a nessun server.',
      nl: 'Een QR-code die gasten met de camera scannen en waarmee ze meteen op de wifi zitten, zonder een wachtwoord over te tikken. Netwerknaam en wachtwoord blijven daarbij in de browser en worden naar geen enkele server gestuurd.',
      pl: 'Kod QR, który goście skanują aparatem i od razu są w Wi-Fi, bez przepisywania hasła. Nazwa sieci i hasło zostają przy tym w przeglądarce i nie są wysyłane na żaden serwer.',
      pt: 'Um código QR que os convidados escaneiam com a câmera e já entram no Wi-Fi, sem digitar senha. O nome da rede e a senha ficam no navegador e não são enviados a nenhum servidor.',
      tr: 'Misafirlerinizin kamerayla taratıp anında Wi-Fi ağınıza bağlandığı bir QR kodu, hem de parola yazmadan. Ağ adı ve parola bu sırada tarayıcıda kalır ve hiçbir sunucuya gönderilmez.',
      ru: 'QR-код, который гости сканируют камерой и сразу оказываются в Wi-Fi, без набора пароля вручную. Имя сети и пароль при этом остаются в браузере и не отправляются ни на какой сервер.',
      hi: 'एक QR कोड, जिसे मेहमान कैमरे से स्कैन करते हैं और तुरंत वाई-फ़ाई में आ जाते हैं, बिना पासवर्ड टाइप किए। नेटवर्क का नाम और पासवर्ड इस दौरान ब्राउज़र में ही रहते हैं और किसी सर्वर को नहीं भेजे जाते।',
      zh: '一个二维码，客人用相机一扫就连上了 WiFi，不用手打密码。网络名称和密码始终留在浏览器里，不会被发送到任何服务器。',
      ja: 'ゲストがカメラでスキャンするだけで、すぐ Wi-Fi につながる QR コードです。パスワードを打ち込む必要はありません。ネットワーク名とパスワードはブラウザーの中にとどまり、どのサーバーにも送られません。',
      ko: '손님이 카메라로 스캔하면 곧바로 Wi-Fi에 들어오는 QR 코드입니다. 비밀번호를 받아 적을 필요가 없습니다. 네트워크 이름과 비밀번호는 그동안 브라우저 안에 머무르며 어떤 서버로도 전송되지 않습니다.'
    },
    shots: [
      {
        file: 'wifi-en.webp', w: 1600, h: 1198,
        alt: {
          de: 'WLAN-QR-Karte: links Netzwerkname, Verschlüsselung und Passwort, rechts die fertige Karte mit QR-Code, Netzwerkname und Passwort, darunter Teilen, PNG herunterladen, QR-Code als SVG, Kopieren und Drucken.',
          en: 'WiFi QR Card: network name, security and password on the left, the finished card with QR code, network name and password on the right, and below it share, download PNG, QR code as SVG, copy and print.',
          es: 'Tarjeta QR WiFi: a la izquierda, el nombre de la red, la seguridad y la contraseña, a la derecha, la tarjeta terminada con el código QR, el nombre de la red y la contraseña y, debajo, compartir, descargar como PNG, el código QR en SVG, copiar e imprimir.',
          fr: 'Carte QR Wi-Fi : à gauche, le nom du réseau, la sécurité et le mot de passe, à droite, la carte terminée avec le code QR, le nom du réseau et le mot de passe et, en dessous, partager, télécharger en PNG, le code QR en SVG, copier et imprimer.',
          it: 'Tessera QR Wi-Fi: a sinistra nome della rete, sicurezza e password, a destra la tessera finita con codice QR, nome della rete e password e, sotto, condivisione, download in PNG, codice QR in SVG, copia e stampa.',
          nl: 'Wifi-QR-kaart: links netwerknaam, beveiliging en wachtwoord, rechts de kant-en-klare kaart met QR-code, netwerknaam en wachtwoord, en daaronder delen, PNG downloaden, QR-code als SVG, kopiëren en afdrukken.',
          pl: 'Karta QR Wi-Fi: po lewej nazwa sieci, zabezpieczenie i hasło, po prawej gotowa karta z kodem QR, nazwą sieci i hasłem, a pod nią udostępnianie, pobieranie PNG, kod QR jako SVG, kopiowanie i drukowanie.',
          pt: 'Cartão QR de Wi-Fi: à esquerda, o nome da rede, a segurança e a senha, à direita, o cartão pronto com código QR, nome da rede e senha e, embaixo, compartilhar, baixar PNG, código QR em SVG, copiar e imprimir.',
          tr: 'Wi-Fi QR Kartı: solda ağ adı, güvenlik ve şifre, sağda QR kodu, ağ adı ve şifreyle hazır kart, altında da paylaşma, PNG indirme, QR kodu SVG olarak alma, kopyalama ve yazdırma düğmeleri.',
          ru: 'QR-карточка для Wi-Fi: слева имя сети, защита и пароль, справа готовая карточка с QR-кодом, именем сети и паролем, а под ней кнопки: поделиться, скачать PNG, QR-код в SVG, скопировать и распечатать.',
          hi: 'वाई-फ़ाई QR कार्ड: बाईं ओर नेटवर्क का नाम, सुरक्षा और पासवर्ड, दाईं ओर QR कोड, नेटवर्क के नाम और पासवर्ड वाला तैयार कार्ड, और उसके नीचे साझा करने, PNG डाउनलोड करने, QR कोड को SVG में लेने, कॉपी करने और प्रिंट करने के बटन।',
          zh: 'WiFi 二维码卡片：左边是网络名称、加密方式和密码，右边是做好的卡片，上面有二维码、网络名称和密码，下面是分享、下载 PNG、以 SVG 格式下载二维码、复制和打印。',
          ja: 'Wi-Fi QRカード: 左にネットワーク名、セキュリティ、パスワード、右に QR コード、ネットワーク名、パスワードの入った完成したカード、その下に共有、PNG のダウンロード、QR コードの SVG 保存、コピー、印刷。',
          ko: 'Wi-Fi QR 카드: 왼쪽에는 네트워크 이름, 보안 방식, 비밀번호, 오른쪽에는 QR 코드와 네트워크 이름, 비밀번호가 담긴 완성된 카드, 그 아래에는 공유, PNG 다운로드, QR 코드 SVG 다운로드, 복사, 인쇄.'
        }
      }
    ],
    steps: {
      de: [
        'Netzwerknamen und Passwort eintragen und die Sicherheitsart wählen, in aller Regel WPA/WPA2/WPA3.',
        'In der Vorschau prüfen, wie die Karte aussieht. Auf Wunsch lässt sich das Passwort zusätzlich im Klartext aufdrucken, für Geräte ohne Kamera.',
        'Als PNG herunterladen oder direkt drucken: als Kärtchen oder als faltbarer Tischaufsteller.'
      ],
      en: [
        'Enter the network name and password and pick the security type, in most cases WPA/WPA2/WPA3.',
        'Check the preview to see how the card looks. If you like, the password can also be printed in plain text, for devices without a camera.',
        'Download it as a PNG or print it right away: as a small card or as a foldable table tent.'
      ],
      es: [
        'Escribe el nombre de la red y la contraseña y elige el tipo de seguridad: por regla general, WPA/WPA2/WPA3.',
        'Comprueba en la vista previa qué aspecto tiene la tarjeta. Si quieres, la contraseña se puede imprimir además en texto claro, para dispositivos sin cámara.',
        'Descárgala como PNG o imprímela directamente: como tarjetita o como expositor de mesa plegable.'
      ],
      fr: [
        'Saisir le nom du réseau et le mot de passe, puis choisir le type de sécurité, en règle générale WPA/WPA2/WPA3.',
        'Vérifier dans l’aperçu à quoi ressemble la carte. Si vous le souhaitez, le mot de passe peut en plus être imprimé en clair, pour les appareils dépourvus de caméra.',
        'Télécharger en PNG ou imprimer directement : en petite carte ou en chevalet de table pliable.'
      ],
      it: [
        'Inserisci il nome della rete e la password e scegli il tipo di sicurezza: di norma WPA/WPA2/WPA3.',
        'Nell’anteprima controlla come viene la tessera. Volendo, la password si può stampare anche in chiaro, per i dispositivi senza fotocamera.',
        'Scaricala come PNG oppure stampala subito: come tesserina o come espositore da tavolo pieghevole.'
      ],
      nl: [
        'Vul netwerknaam en wachtwoord in en kies het beveiligingstype, in de regel WPA/WPA2/WPA3.',
        'Controleer in de voorvertoning hoe de kaart eruitziet. Desgewenst kan het wachtwoord er ook leesbaar bij worden gedrukt, voor apparaten zonder camera.',
        'Download de kaart als PNG of druk hem meteen af: als kaartje of als opvouwbare tafelstandaard.'
      ],
      pl: [
        'Wpisać nazwę sieci i hasło oraz wybrać rodzaj zabezpieczenia, z reguły WPA/WPA2/WPA3.',
        'W podglądzie sprawdzić, jak wygląda karta. Na życzenie hasło można dodatkowo wydrukować otwartym tekstem, dla urządzeń bez aparatu.',
        'Pobrać jako PNG albo wydrukować od razu: jako karteczkę albo jako składany stojak na stół.'
      ],
      pt: [
        'Digitar o nome da rede e a senha e escolher o tipo de segurança, em geral WPA/WPA2/WPA3.',
        'Conferir na prévia como o cartão fica. Se quiser, a senha também pode ser impressa em texto simples, para aparelhos sem câmera.',
        'Baixar como PNG ou imprimir direto: como cartãozinho ou como display de mesa dobrável.'
      ],
      tr: [
        'Ağ adını ve parolayı girin, güvenlik türünü seçin, çoğu durumda WPA/WPA2/WPA3.',
        'Kartın nasıl göründüğünü önizlemede kontrol edin. İsterseniz parola, kamerası olmayan cihazlar için ayrıca düz metin olarak da bastırılabilir.',
        'PNG olarak indirin ya da doğrudan yazdırın: küçük bir kart olarak veya katlanabilir bir masa kartı olarak.'
      ],
      ru: [
        'Впишите имя сети и пароль и выберите тип защиты, как правило WPA/WPA2/WPA3.',
        'Посмотрите в предпросмотре, как выглядит карточка. При желании пароль можно дополнительно напечатать открытым текстом для устройств без камеры.',
        'Скачайте как PNG или сразу распечатайте: «Карточка» или «Настольная табличка».'
      ],
      hi: [
        'नेटवर्क का नाम और पासवर्ड दर्ज करें और सुरक्षा का प्रकार चुनें, आमतौर पर WPA/WPA2/WPA3।',
        'पूर्वावलोकन में देखें कि कार्ड कैसा दिखता है। चाहें तो पासवर्ड साफ़ अक्षरों में भी छापा जा सकता है, उन उपकरणों के लिए जिनमें कैमरा नहीं है।',
        'PNG के रूप में डाउनलोड करें या सीधे छापें: छोटे कार्ड के रूप में या मोड़कर खड़े किए जाने वाले टेबल स्टैंड के रूप में।'
      ],
      zh: [
        '填写网络名称和密码，并选择加密方式，通常是 WPA/WPA2/WPA3。',
        '在预览里看看这张卡片长什么样。如果需要，还可以把密码以明文一并印上，供没有相机的设备使用。',
        '下载为 PNG，或者直接打印：做成小卡片，或做成可折叠的桌牌。'
      ],
      ja: [
        'ネットワーク名とパスワードを入力し、セキュリティの種類を選びます。たいていは WPA/WPA2/WPA3 です。',
        'プレビューでカードの見た目を確かめます。希望すれば、カメラのない機器のために、パスワードを平文で併せて印刷することもできます。',
        'PNG としてダウンロードするか、そのまま印刷します: 小さなカードとして、または折って立てる卓上カードとして。'
      ],
      ko: [
        '네트워크 이름과 비밀번호를 적고 보안 방식을 고릅니다. 대개는 WPA/WPA2/WPA3입니다.',
        '미리 보기에서 카드가 어떻게 보이는지 확인합니다. 원한다면 카메라가 없는 기기를 위해 비밀번호를 평문으로 함께 인쇄할 수도 있습니다.',
        'PNG로 내려받거나 바로 인쇄합니다: 작은 카드로, 또는 접어 세우는 탁상 표지판으로.'
      ]
    },
    pitfalls: {
      de: [
        'Der QR-Code ist nicht verschlüsselt. Wer die Karte abfotografiert, hat den WLAN-Zugang, also nicht ins Schaufenster hängen und nicht ins Netz stellen.',
        'Firmen- und Uni-Netze mit eigenem Anmeldenamen (WPA-Enterprise, eduroam) und Portal-Netze mit Gutscheincode lassen sich so nicht weitergeben.',
        'Kopieren und Teilen bietet nicht jeder Browser an, die Knöpfe erscheinen nur, wo das Gerät es kann. Der Download als PNG geht überall.',
        'Bei reinen WPA3-Netzen kann der Code auf einzelnen Geräten scheitern, weil die Karte immer den WPA-Typ einträgt.'
      ],
      en: [
        'The QR code is not encrypted. Anyone who photographs the card has access to your WiFi, so do not hang it in a store window or post it online.',
        'Corporate and university networks with individual logins (WPA-Enterprise, eduroam) and captive-portal networks with voucher codes cannot be shared this way.',
        'Not every browser offers copy and share. Those buttons only appear where the device supports them. Downloading a PNG works everywhere.',
        'On WPA3-only networks the code can fail on some devices, because the card always writes the WPA type.'
      ],
      es: [
        'El código QR no está cifrado. Quien fotografíe la tarjeta tendrá acceso al WiFi, así que no la cuelgues en el escaparate ni la publiques en internet.',
        'Las redes de empresa y de universidad con nombre de usuario propio (WPA-Enterprise, eduroam) y las redes con portal cautivo y código de acceso no se pueden compartir así.',
        'No todos los navegadores ofrecen copiar y compartir. Esos botones solo aparecen donde el dispositivo puede hacerlo. La descarga como PNG funciona en todas partes.',
        'En redes solo WPA3 el código puede fallar en algunos dispositivos, porque la tarjeta escribe siempre el tipo WPA.'
      ],
      fr: [
        'Le code QR n’est pas chiffré. Quiconque photographie la carte a accès au Wi-Fi, ne l’accrochez donc pas en vitrine et ne la mettez pas en ligne.',
        'Les réseaux d’entreprise et d’université à identifiant personnel (WPA-Enterprise, eduroam) et les réseaux à portail avec code d’accès ne peuvent pas être transmis ainsi.',
        'Copier et partager ne sont pas proposés par tous les navigateurs. Les boutons n’apparaissent que là où l’appareil en est capable. Le téléchargement en PNG marche partout.',
        'Sur les réseaux purement WPA3, le code peut échouer sur certains appareils, parce que la carte inscrit toujours le type WPA.'
      ],
      it: [
        'Il codice QR non è cifrato. Chi fotografa la tessera ha accesso al Wi-Fi: quindi non appenderla in vetrina e non metterla in rete.',
        'Le reti aziendali e universitarie con nome utente personale (WPA-Enterprise, eduroam) e le reti con portale e codice voucher non si possono condividere in questo modo.',
        'Non tutti i browser offrono la copia e la condivisione. I pulsanti compaiono solo dove il dispositivo lo consente. Lo scaricamento come PNG funziona ovunque.',
        'Con reti solo WPA3 il codice può fallire su alcuni dispositivi, perché la tessera inserisce sempre il tipo WPA.'
      ],
      nl: [
        'De QR-code is niet versleuteld. Wie de kaart fotografeert, heeft toegang tot je wifi, dus hang hem niet in de etalage en zet hem niet op internet.',
        'Bedrijfs- en universiteitsnetwerken met een eigen inlognaam (WPA-Enterprise, eduroam) en portaalnetwerken met een vouchercode kun je zo niet doorgeven.',
        'Kopiëren en delen biedt niet elke browser aan. Die knoppen verschijnen alleen waar het apparaat het kan. Het downloaden als PNG gaat overal.',
        'Bij zuivere WPA3-netwerken kan de code op sommige apparaten mislukken, omdat de kaart altijd het WPA-type invult.'
      ],
      pl: [
        'Kod QR nie jest zaszyfrowany. Kto sfotografuje kartę, ma dostęp do Wi-Fi, więc nie wieszać jej na wystawie i nie umieszczać w sieci.',
        'Sieci firmowych i uczelnianych z własną nazwą logowania (WPA-Enterprise, eduroam) oraz sieci z portalem i kodem-voucherem nie da się w ten sposób przekazać.',
        'Nie każda przeglądarka oferuje kopiowanie i udostępnianie. Przyciski pojawiają się tylko tam, gdzie urządzenie to potrafi. Pobranie jako PNG działa wszędzie.',
        'Przy sieciach wyłącznie WPA3 kod może zawieść na niektórych urządzeniach, bo karta zawsze wpisuje typ WPA.'
      ],
      pt: [
        'O código QR não é criptografado. Quem fotografar o cartão tem acesso ao Wi-Fi, então não pendure na vitrine nem publique na internet.',
        'Redes de empresas e universidades com login próprio (WPA-Enterprise, eduroam) e redes com portal e código de voucher não podem ser compartilhadas desse jeito.',
        'Nem todo navegador oferece copiar e compartilhar. Os botões só aparecem onde o aparelho dá conta. Baixar como PNG funciona em qualquer lugar.',
        'Em redes só com WPA3, o código pode falhar em alguns aparelhos, porque o cartão sempre grava o tipo WPA.'
      ],
      tr: [
        'QR kodu şifrelenmiş değildir. Kartın fotoğrafını çeken, Wi-Fi erişimini de almış olur, yani onu vitrine asmayın ve internete koymayın.',
        'Kendi kullanıcı adıyla girilen şirket ve üniversite ağları (WPA-Enterprise, eduroam) ile kupon kodlu portal ağları bu yolla paylaşılamaz.',
        'Kopyalamayı ve paylaşmayı her tarayıcı sunmaz. Bu düğmeler yalnızca cihazın bunu yapabildiği yerlerde görünür. PNG olarak indirme her yerde çalışır.',
        'Yalnızca WPA3 kullanan ağlarda kod bazı cihazlarda başarısız olabilir, çünkü kart her zaman WPA türünü yazar.'
      ],
      ru: [
        'QR-код не зашифрован. Кто сфотографирует карточку, тот получит доступ к Wi-Fi, так что не вешайте её в витрину и не выкладывайте в сеть.',
        'Корпоративные и университетские сети с личным именем входа (WPA-Enterprise, eduroam) и сети с порталом и кодом-ваучером так передать нельзя.',
        'Копирование и «Поделиться» предлагает не каждый браузер. Кнопки появляются только там, где устройство это умеет. Скачивание в PNG работает везде.',
        'В сетях только с WPA3 код на отдельных устройствах может не сработать, потому что карточка всегда записывает тип WPA.'
      ],
      hi: [
        'QR कोड एन्क्रिप्टेड नहीं है। जो भी कार्ड की तस्वीर खींच ले, उसके पास वाई-फ़ाई की पहुँच है, इसलिए इसे दुकान की खिड़की में न टाँगें और इंटरनेट पर न डालें।',
        'अलग-अलग लॉगिन नाम वाले कंपनी और विश्वविद्यालय नेटवर्क (WPA-Enterprise, eduroam) और वाउचर कोड वाले पोर्टल नेटवर्क इस तरह साझा नहीं किए जा सकते।',
        'कॉपी करना और साझा करना हर ब्राउज़र नहीं देता। ये बटन केवल वहीं दिखते हैं जहाँ डिवाइस यह कर सकता है। PNG के रूप में डाउनलोड हर जगह चलता है।',
        'केवल WPA3 वाले नेटवर्कों में कोड कुछ उपकरणों पर विफल हो सकता है, क्योंकि कार्ड हमेशा WPA प्रकार ही दर्ज करता है।'
      ],
      zh: [
        '二维码没有加密。谁把这张卡片拍下来，谁就有了 WiFi 的访问权，所以别挂到橱窗里，也别放到网上。',
        '使用各自登录名的公司和大学网络（WPA-Enterprise、eduroam），以及需要上网码的强制门户（Captive Portal）网络，没法用这种方式传出去。',
        '并不是每个浏览器都提供复制和分享，这些按钮只在设备支持的地方出现。下载 PNG 在哪里都行。',
        '在纯 WPA3 网络上，二维码可能在个别设备上失败，因为这张卡片写入的始终是 WPA 类型。'
      ],
      ja: [
        'QR コードは暗号化されていません。カードを写真に撮った人は、その Wi-Fi に接続できてしまいます。ショーウィンドウに貼ったり、ネットに上げたりしないでください。',
        '個別のログイン名を使う企業や大学のネットワーク（WPA-Enterprise、eduroam）や、利用コード（バウチャー）で入るポータル型のネットワークは、この方法では渡せません。',
        'コピーと共有はどのブラウザーでも用意されているわけではありません。ボタンは機器が対応している場所にだけ現れます。PNG のダウンロードはどこでもできます。',
        'WPA3 のみのネットワークでは、カードが常に WPA の種別を書き込むため、一部の機器でコードが読み取れないことがあります。'
      ],
      ko: [
        'QR 코드는 암호화되어 있지 않습니다. 카드를 사진으로 찍은 사람은 Wi-Fi에 접속할 수 있으니, 진열창에 걸지 말고 인터넷에 올리지도 마세요.',
        '개인 로그인 이름을 쓰는 회사·대학 네트워크(WPA-Enterprise, eduroam)와 쿠폰 코드를 쓰는 포털 네트워크는 이 방식으로 전달할 수 없습니다.',
        '복사와 공유는 모든 브라우저가 제공하지는 않습니다. 해당 버튼은 기기가 지원하는 곳에서만 나타납니다. PNG 내려받기는 어디서나 됩니다.',
        'WPA3 전용 네트워크에서는 일부 기기에서 코드가 작동하지 않을 수 있습니다. 카드가 언제나 WPA 유형을 적어 넣기 때문입니다.'
      ]
    },
    docs: {
      de: 'https://github.com/Dennismit2n/wifi-qr/blob/main/README.de.md',
      en: 'https://github.com/Dennismit2n/wifi-qr/blob/main/README.md',
      es: 'https://github.com/Dennismit2n/wifi-qr/blob/main/README.md',
      fr: 'https://github.com/Dennismit2n/wifi-qr/blob/main/README.md',
      it: 'https://github.com/Dennismit2n/wifi-qr/blob/main/README.md',
      nl: 'https://github.com/Dennismit2n/wifi-qr/blob/main/README.md',
      pl: 'https://github.com/Dennismit2n/wifi-qr/blob/main/README.md',
      pt: 'https://github.com/Dennismit2n/wifi-qr/blob/main/README.md',
      tr: 'https://github.com/Dennismit2n/wifi-qr/blob/main/README.md',
      ru: 'https://github.com/Dennismit2n/wifi-qr/blob/main/README.md',
      hi: 'https://github.com/Dennismit2n/wifi-qr/blob/main/README.md',
      zh: 'https://github.com/Dennismit2n/wifi-qr/blob/main/README.md',
      ja: 'https://github.com/Dennismit2n/wifi-qr/blob/main/README.md',
      ko: 'https://github.com/Dennismit2n/wifi-qr/blob/main/README.md'
    }
  },

  prismatical: {
    purpose: {
      de: 'Neue Passwörter erzeugen und dabei sehen, was sie taugen. Die Akzentfarbe der Seite ist die Stärkeanzeige: Sie wandert von Rot über Gelb und Grün bis Violett, während du an Länge und Zeichenarten drehst. Daneben stehen immer die nackten Zahlen, also Bits und geschätzte Knackzeit in vier Angriffslagen. Die Passwörter entstehen auf deinem Gerät, mit dem Zufallsgenerator des Betriebssystems.',
      en: 'Create new passwords and see what they are worth. The page’s accent color is the strength meter: it travels from red through yellow and green to violet as you change length and character types. Next to it stand the bare numbers, bits and estimated crack time in four attack situations. Everything is generated on your device, using the operating system’s random generator.',
      es: 'Generar contraseñas nuevas y ver al mismo tiempo lo que valen. El color de acento de la página es el indicador de fuerza: va del rojo al violeta pasando por el amarillo y el verde mientras cambias la longitud y los tipos de caracteres. Al lado están siempre las cifras en bruto: bits y tiempo estimado para descifrar la contraseña en cuatro situaciones de ataque. Se genera en tu dispositivo, con el generador aleatorio del sistema operativo.',
      fr: 'Créer de nouveaux mots de passe et voir en même temps ce qu’ils valent. La couleur d’accent de la page est l’indicateur de robustesse : elle va du rouge au violet en passant par le jaune et le vert, pendant que vous jouez sur la longueur et les types de caractères. À côté figurent toujours les chiffres bruts, c’est-à-dire les bits et le temps estimé pour le casser dans quatre situations d’attaque. Les mots de passe naissent sur votre appareil, avec le générateur aléatoire du système d’exploitation.',
      it: 'Generare password nuove e vedere allo stesso tempo quanto valgono. Il colore d’accento della pagina è l’indicatore di robustezza: passa dal rosso al giallo e al verde fino al violetto mentre regoli la lunghezza e le categorie di caratteri. Accanto ci sono sempre i numeri puri e semplici: bit e tempo stimato per forzare la password in quattro scenari d’attacco. La generazione avviene sul tuo dispositivo, con il generatore casuale del sistema operativo.',
      nl: 'Nieuwe wachtwoorden maken en daarbij zien wat ze waard zijn. De accentkleur van de pagina is de sterktemeter: die loopt van rood via geel en groen tot violet terwijl je aan lengte en tekensoorten draait. Daarnaast staan altijd de kale getallen, dus bits en geschatte kraaktijd in vier aanvalssituaties. De wachtwoorden ontstaan op je eigen apparaat, met de toevalsgenerator van het besturingssysteem.',
      pl: 'Tworzyć nowe hasła i przy tym widzieć, ile są warte. Kolor akcentu strony jest wskaźnikiem siły: wędruje od czerwieni przez żółć i zieleń aż po fiolet, gdy zmieniasz długość i klasy znaków. Obok są zawsze podane suche liczby, czyli bity i szacowany czas złamania w czterech scenariuszach ataku. Hasła powstają na twoim urządzeniu, za pomocą generatora losowego systemu operacyjnego.',
      pt: 'Gerar senhas novas e ver ao mesmo tempo quanto elas valem. A cor de destaque da página é o indicador de força: ela vai do vermelho, passando pelo amarelo e pelo verde, até o violeta, enquanto você mexe no comprimento e nos tipos de caracteres. Ao lado ficam sempre os números crus, ou seja, bits e tempo estimado para quebrar a senha em quatro cenários de ataque. As senhas nascem no seu dispositivo, com o gerador de números aleatórios do sistema operacional.',
      tr: 'Yeni parolalar üretin ve ne kadar işe yaradıklarını görün. Sayfanın vurgu rengi, güç göstergesidir: Uzunluğu ve karakter türlerini değiştirdikçe kırmızıdan sarıya, yeşile ve mora doğru ilerler. Yanında her zaman çıplak sayılar durur, yani bit sayısı ve dört saldırı durumunda tahmini kırılma süresi. Parolalar, işletim sisteminin rastgele sayı üretecine dayanarak cihazınızda oluşur.',
      ru: 'Создавать новые пароли и сразу видеть, чего они стоят. Акцентный цвет страницы и есть индикатор надёжности: он идёт от красного через жёлтый и зелёный к фиолетовому, пока вы меняете длину и наборы символов. Рядом всегда видны голые цифры, то есть биты и оценка времени взлома в четырёх сценариях атаки. Пароли появляются на вашем устройстве, их создаёт генератор случайных чисел операционной системы.',
      hi: 'नए पासवर्ड बनाएँ और साथ ही देखें कि वे कितने काम के हैं। पेज का एक्सेंट रंग ही मज़बूती का पैमाना है: जैसे-जैसे आप लंबाई और वर्णों के प्रकार बदलते हैं, वह लाल से पीले और हरे होते हुए बैंगनी तक जाता है। बग़ल में हमेशा कोरे आँकड़े भी दिखते रहते हैं, यानी बिट और हमले की चार स्थितियों में तोड़ने का अनुमानित समय। पासवर्ड आपके डिवाइस पर ही बनते हैं, ऑपरेटिंग सिस्टम के यादृच्छिक जनरेटर से।',
      zh: '生成新密码，同时看清它们到底顶不顶用。页面的强调色就是强度指示：当你调整长度和字符类型时，它会从红色经黄色、绿色一直走到紫色。旁边始终写着冷冰冰的数字，也就是位数（bit）以及在四种攻击场景下估算出的破解时间。密码在你的设备上生成，用的是操作系统的随机数生成器。',
      ja: '新しいパスワードを作りながら、それがどれくらいのものなのかを目で見ます。ページのアクセントカラーがそのまま強度の表示です: 長さや文字種を動かすと、色が赤から黄色、緑を通って紫へと移っていきます。その横にはいつも生の数字も並びます。ビット数と、4つの攻撃状況での推定解読時間です。パスワードは端末の中で、OS の乱数生成器を使って作られます。',
      ko: '새 비밀번호를 만들면서 그것이 얼마나 쓸 만한지 함께 봅니다. 페이지의 강조색이 곧 강도 표시입니다: 길이와 문자 종류를 바꾸면 색이 빨강에서 노랑과 초록을 거쳐 보라까지 이동합니다. 그 옆에는 언제나 있는 그대로의 숫자가 놓입니다. 비트 수와 네 가지 공격 상황에서의 예상 해독 시간입니다. 비밀번호는 운영 체제의 난수 생성기를 써서 기기 안에서 만들어집니다.'
    },
    shots: [
      {
        file: 'prismatical-en.webp', w: 1174, h: 1438,
        alt: {
          de: 'Prismatical im Theme Cyber: oben ein erzeugtes Passwort mit der höchsten Stärkestufe und 122 Bit Entropie, darunter die sechs Arten vom Passwort bis zum deterministischen Modus, Länge, Zeichenklassen und Regeln.',
          en: 'Prismatical in the Cyber theme: a generated password at the highest strength level with 122 bits of entropy at the top, below it the six kinds from password to deterministic mode, length, character classes and rules.',
          es: 'Prismatical con el tema Cyber: arriba, una contraseña generada con el nivel de fortaleza más alto y 122 bits de entropía, y debajo los seis modos, de contraseña a determinista, la longitud, las clases de caracteres y las reglas.',
          fr: 'Prismatical avec le thème Cyber : en haut, un mot de passe généré au plus haut niveau de force, avec 122 bits d’entropie, et en dessous les six modes, du mot de passe au mode déterministe, la longueur, les classes de caractères et les règles.',
          it: 'Prismatical con il tema Cyber: in alto una password generata al livello di robustezza più alto, con 122 bit di entropia, e sotto le sei modalità, dalla password a quella deterministica, la lunghezza, le classi di caratteri e le regole.',
          nl: 'Prismatical met het thema Cyber: bovenaan een gegenereerd wachtwoord met het hoogste sterkteniveau en 122 bits entropie, daaronder de zes soorten, van wachtwoord tot deterministische modus, en lengte, tekenklassen en regels.',
          pl: 'Prismatical w motywie Cyber: na górze wygenerowane hasło o najwyższym poziomie siły i entropii 122 bitów, pod nim sześć trybów, od hasła po deterministyczny, a także długość, klasy znaków i reguły.',
          pt: 'O Prismatical no tema Cyber: em cima, uma senha gerada com o nível de força mais alto e 122 bits de entropia, e embaixo os seis tipos, da senha ao modo determinístico, além do comprimento, das classes de caracteres e das regras.',
          tr: 'Cyber temasında Prismatical: üstte en yüksek güç seviyesinde, 122 bit entropili oluşturulmuş bir parola, altında da parolayla başlayıp deterministik modla biten altı tür, uzunluk, karakter sınıfları ve kurallar.',
          ru: 'Prismatical в теме Cyber: вверху сгенерированный пароль с наивысшим уровнем надёжности и 122 битами энтропии, ниже шесть режимов, от пароля до детерминированного, а также длина, классы символов и правила.',
          hi: 'Cyber थीम में Prismatical: ऊपर मज़बूती के सबसे ऊँचे स्तर और 122 बिट एंट्रॉपी वाला एक बनाया गया पासवर्ड, उसके नीचे पासवर्ड से लेकर नियतात्मक तक छह मोड, लंबाई, वर्ण श्रेणियाँ और नियम।',
          zh: '主题为 Cyber 的 Prismatical：上方是一个生成的密码，处于最高强度等级，熵为 122 比特，下面是从密码到确定性模式的六种类型，以及长度、字符类别和规则。',
          ja: 'Cyber テーマの Prismatical: 上には強度が最高レベルでエントロピー122ビットの生成済みパスワード、その下にパスワードから決定論的モードまでの6種類、長さ、文字種、ルール。',
          ko: 'Cyber 테마의 Prismatical: 위에는 강도가 가장 높은 단계이고 엔트로피가 122비트인 생성된 비밀번호, 그 아래에는 비밀번호부터 결정론적 생성까지 여섯 가지 모드, 길이, 문자 종류, 규칙.'
        }
      }
    ],
    steps: {
      de: [
        'Oben die Art wählen: Passwort, Passphrase, PIN, Aussprechbar, Nutzername oder Deterministisch. Für die meisten Konten ist „Passwort“ mit der Voreinstellung von 20 Zeichen richtig, zum Auswendiglernen nimm die Passphrase.',
        'Länge und Zeichenarten einstellen oder oben ein Preset wählen, wenn die Webseite Regeln vorschreibt („höchstens 16 Zeichen“, „nur Buchstaben und Ziffern“). Bei jeder Änderung entsteht sofort ein neues Passwort.',
        'Auf Kopieren tippen und im Passwortspeicher einfügen. Die Zwischenablage leert sich von selbst wieder, voreingestellt nach 30 Sekunden, sichtbar als Countdown.'
      ],
      en: [
        'Pick the kind at the top: password, passphrase, PIN, pronounceable, username or deterministic. For most accounts “password” with the preset 20 characters is right. For something you have to memorize, take the passphrase.',
        'Set length and character types, or pick a preset at the top when a website imposes rules (“at most 16 characters”, “letters and digits only”). Every change immediately produces a new password.',
        'Tap copy and paste it into your password manager. The clipboard clears itself again after 30 seconds by default, and a countdown shows it.'
      ],
      es: [
        'Arriba, elige el tipo: contraseña, frase de contraseña, PIN, pronunciable, nombre de usuario o determinista. Para la mayoría de las cuentas, «contraseña» con los 20 caracteres predeterminados es lo adecuado. Para aprendértela de memoria, coge la frase de contraseña.',
        'Ajusta la longitud y los tipos de caracteres, o elige arriba un preajuste cuando la página web imponga reglas («como mucho 16 caracteres», «solo letras y cifras»). Con cada cambio surge enseguida una contraseña nueva.',
        'Toca Copiar y pégala en tu gestor de contraseñas. El portapapeles se vacía solo: a los 30 segundos de forma predeterminada, visible como cuenta atrás.'
      ],
      fr: [
        'Choisir le type en haut : mot de passe, phrase secrète, code PIN, prononçable, nom d’utilisateur ou déterministe. Pour la plupart des comptes, « mot de passe » avec le réglage par défaut de 20 caractères est le bon choix. Pour apprendre par cœur, prenez la phrase secrète.',
        'Régler la longueur et les types de caractères ou choisir un préréglage en haut quand le site impose des règles (« 16 caractères au maximum », « lettres et chiffres uniquement »). À chaque modification, un nouveau mot de passe apparaît aussitôt.',
        'Appuyer sur Copier et coller dans le gestionnaire de mots de passe. Le presse-papiers se vide de lui-même au bout de 30 secondes par défaut, et un compte à rebours le montre.'
      ],
      it: [
        'In alto scegli il tipo: Password, Passphrase, PIN, Pronunciabile, Nome utente o Deterministico. Per la maggior parte degli account va bene «Password» con la preimpostazione di 20 caratteri. Per impararla a memoria prendi la passphrase.',
        'Imposta la lunghezza e le categorie di caratteri, oppure scegli in alto un preset quando il sito impone regole («al massimo 16 caratteri», «solo lettere e cifre»). A ogni modifica nasce subito una password nuova.',
        'Tocca Copia e incolla nel gestore di password. Gli appunti si svuotano da soli: per impostazione predefinita dopo 30 secondi, con un conto alla rovescia visibile.'
      ],
      nl: [
        'Kies bovenaan de soort: wachtwoord, wachtwoordzin, pincode, uitspreekbaar, gebruikersnaam of deterministisch. Voor de meeste accounts is “wachtwoord” met de voorinstelling van 20 tekens juist. Om uit je hoofd te leren neem je de wachtwoordzin.',
        'Stel lengte en tekensoorten in of kies bovenaan een preset als de website regels voorschrijft (“hoogstens 16 tekens”, “alleen letters en cijfers”). Bij elke wijziging ontstaat meteen een nieuw wachtwoord.',
        'Tik op kopiëren en plak het in je wachtwoordkluis. Het klembord leegt zichzelf weer, standaard na 30 seconden, en een aftelling laat dat zien.'
      ],
      pl: [
        'Na górze wybrać tryb: Hasło, Fraza hasłowa, PIN, Wymawialne, Nazwa użytkownika albo Deterministyczny. Do większości kont właściwe jest „Hasło” z domyślnymi 20 znakami. Do nauczenia się na pamięć weź frazę hasłową.',
        'Ustawić długość i klasy znaków albo wybrać na górze preset, gdy strona narzuca reguły („najwyżej 16 znaków”, „tylko litery i cyfry”). Przy każdej zmianie od razu powstaje nowe hasło.',
        'Stuknąć w „Kopiuj” i wkleić do menedżera haseł. Schowek czyści się potem sam, domyślnie po 30 sekundach, co widać jako odliczanie.'
      ],
      pt: [
        'Em cima, escolher o tipo: «Senha», «Frase secreta», «PIN», «Pronunciável», «Nome de usuário» ou «Determinístico». Para a maioria das contas, «Senha» com a predefinição de 20 caracteres resolve. Para memorizar, use a «Frase secreta».',
        'Definir o comprimento e os tipos de caracteres ou escolher em cima uma predefinição, quando o site impõe regras («no máximo 16 caracteres», «só letras e algarismos»). A cada alteração surge na hora uma senha nova.',
        'Tocar em Copiar e colar no gerenciador de senhas. A área de transferência se esvazia sozinha, por padrão depois de 30 segundos, e uma contagem regressiva mostra isso.'
      ],
      tr: [
        'Yukarıdan türü seçin: Parola, Parola ifadesi, PIN, Telaffuz edilebilir, Kullanıcı adı veya Deterministik. Çoğu hesap için 20 karakterlik varsayılanıyla “Parola” doğru olanıdır. Ezberlemeniz gereken bir şey içinse parola ifadesini alın.',
        'Uzunluğu ve karakter türlerini ayarlayın ya da web sitesi kural dayatıyorsa yukarıdan bir hazır ayar seçin (“en fazla 16 karakter”, “yalnızca harf ve rakam”). Her değişiklikte hemen yeni bir parola oluşur.',
        'Kopyala düğmesine dokunun ve parola yöneticinize yapıştırın. Pano varsayılan olarak 30 saniye sonra kendiliğinden yeniden boşalır ve bunu bir geri sayım gösterir.'
      ],
      ru: [
        'Наверху выберите режим: «Пароль», «Парольная фраза», «PIN-код», «Произносимый», «Имя пользователя» или «Детерминированный». Для большинства учётных записей подходит «Пароль» с предустановленными 20 символами. Чтобы запомнить наизусть, берите парольную фразу.',
        'Настройте длину и наборы символов или выберите наверху пресет, если сайт навязывает правила («не больше 16 символов», «только буквы и цифры»). При каждом изменении сразу создаётся новый пароль.',
        'Нажмите «Копировать» и вставьте пароль в менеджер паролей. Буфер обмена очищается сам, по умолчанию через 30 секунд, это видно по обратному отсчёту.'
      ],
      hi: [
        'ऊपर प्रकार चुनें: पासवर्ड, पासफ़्रेज़, PIN, बोलने योग्य, उपयोक्ता नाम या डिटर्मिनिस्टिक। ज़्यादातर खातों के लिए 20 वर्णों की पूर्व-निर्धारित सेटिंग वाला “पासवर्ड” सही है। याद रखने के लिए पासफ़्रेज़ लें।',
        'लंबाई और वर्णों के प्रकार तय करें या ऊपर कोई प्रीसेट चुनें, अगर वेबसाइट नियम थोपती है (“ज़्यादा से ज़्यादा 16 वर्ण”, “केवल अक्षर और अंक”)। हर बदलाव पर तुरंत नया पासवर्ड बन जाता है।',
        'कॉपी पर टैप करें और अपने पासवर्ड मैनेजर में चिपका दें। क्लिपबोर्ड पूर्व-निर्धारित रूप से 30 सेकंड बाद खुद ही फिर खाली हो जाता है, और उलटी गिनती यह दिखाती है।'
      ],
      zh: [
        '在上方选择类型：密码、密码短语、PIN、可发音、用户名或确定性模式。对大多数账号来说，用默认 20 个字符的“密码”就对了，要背下来的话就选密码短语。',
        '设置长度和字符类型，或者当网站规定了规则时（“最多 16 个字符”“只能用字母和数字”），在上方选一个预设。每改动一次，都会立刻生成一个新密码。',
        '点一下复制，然后粘贴到你的密码管理器里。剪贴板默认 30 秒之后会自己清空，并以倒计时显示出来。'
      ],
      ja: [
        '上で種類を選びます: パスワード、パスフレーズ、PIN、発音しやすい、ユーザー名、決定論的。たいていのアカウントには、初期設定の20文字の「パスワード」が合っています。覚えて使いたいならパスフレーズにしてください。',
        '長さと文字種を設定するか、サイトが規則を課してくるとき（「16文字まで」「英数字のみ」）は上のプリセットを選びます。変更するたびにすぐ新しいパスワードができます。',
        'コピーを押して、パスワード管理ソフトに貼り付けます。クリップボードは初期設定では30秒後にひとりでに空になり、カウントダウンとして見えます。'
      ],
      ko: [
        '위에서 종류를 고릅니다: 비밀번호, 패스프레이즈, PIN, 발음 가능, 사용자 이름, 결정론적 생성. 대부분의 계정에는 기본값 20자의 “비밀번호”가 알맞습니다. 외워서 써야 한다면 패스프레이즈를 고릅니다.',
        '길이와 문자 종류를 설정하거나, 웹사이트가 규칙을 강요할 때는 위에서 프리셋을 고릅니다(“최대 16자”, “글자와 숫자만”). 무언가를 바꿀 때마다 곧바로 새 비밀번호가 만들어집니다.',
        '복사를 누르고 비밀번호 관리자에 붙여 넣습니다. 클립보드는 기본값으로 30초 뒤에 저절로 다시 비워지며, 카운트다운으로 보입니다.'
      ]
    },
    pitfalls: {
      de: [
        'Prismatical merkt sich nichts. Es ist ein Generator, kein Passwortspeicher. Was du hier erzeugst, musst du selbst irgendwo sicher ablegen.',
        'Die automatisch geleerte Zwischenablage ist nur die halbe Miete: Windows merkt sich Kopiertes zusätzlich in seinem eigenen Verlauf (Win+V). Den kann eine Webseite nicht leeren.',
        'Der Verlauf ist ausgeschaltet und muss zweimal ausdrücklich eingeschaltet werden, bevor überhaupt etwas gespeichert wird. Der QR-Code ist ungeschützt: Wer ihn sieht, kennt das Passwort.',
        'Der deterministische Modus rechnet dasselbe Passwort immer wieder aus Merksatz, Domain und Login aus, eine Wiederherstellung gibt es dafür nicht. Vergisst du den Merksatz, sind alle damit erzeugten Passwörter weg.',
        'Der Leak-Abgleich mit Have I Been Pwned ist der einzige Teil, der überhaupt ins Netz geht, und er ist ausgeschaltet. Schaltest du ihn ein, verlassen nur die ersten fünf Zeichen einer Prüfsumme das Gerät, nie das Passwort.'
      ],
      en: [
        'Prismatical remembers nothing. It is a generator, not a password manager. Whatever you create here, you have to store somewhere safe yourself.',
        'The self-clearing clipboard is only half the job: Windows also keeps what you copied in its own history (Win+V). A website cannot clear that.',
        'The history is off and has to be switched on twice, explicitly, before anything is stored at all. The QR code is unprotected: whoever sees it knows the password.',
        'The deterministic mode recomputes the same password from a master phrase, domain and login, and there is no recovery for it. Forget the phrase and every password made with it is gone.',
        'The leak check against Have I Been Pwned is the only part that touches the internet at all, and it is switched off. If you turn it on, only the first five characters of a checksum leave the device, never the password.'
      ],
      es: [
        'Prismatical no recuerda nada. Es un generador, no un gestor de contraseñas. Lo que crees aquí tienes que guardarlo tú en algún sitio seguro.',
        'El portapapeles que se vacía solo es apenas la mitad del trabajo: Windows guarda además lo copiado en su propio historial (Win+V). Ese no lo puede vaciar una página web.',
        'El historial está desactivado y hay que activarlo dos veces de forma expresa antes de que se guarde nada. El código QR no está protegido: quien lo vea conocerá la contraseña.',
        'El modo determinista vuelve a calcular una y otra vez la misma contraseña a partir de una frase maestra, el dominio y el usuario, y para eso no hay ninguna recuperación. Si olvidas la frase maestra, todas las contraseñas creadas con ella se pierden.',
        'La comprobación de filtraciones con Have I Been Pwned es la única parte que sale a la red, y está desactivada. Si la activas, del dispositivo solo salen los cinco primeros caracteres de una suma de comprobación, nunca la contraseña.'
      ],
      fr: [
        'Prismatical ne retient rien. C’est un générateur, pas un gestionnaire de mots de passe. Ce que vous produisez ici, vous devez le ranger vous-même quelque part en lieu sûr.',
        'Le presse-papiers vidé automatiquement ne règle que la moitié du problème : Windows garde en plus ce qui a été copié dans son propre historique (Win+V). Une page web ne peut pas le vider.',
        'L’historique est désactivé et doit être activé expressément deux fois avant que quoi que ce soit ne soit enregistré. Le code QR n’est pas protégé : quiconque le voit connaît le mot de passe.',
        'Le mode déterministe recalcule toujours le même mot de passe à partir d’une phrase maîtresse, d’un domaine et d’un identifiant, et il n’existe aucun moyen de le récupérer. Si vous oubliez la phrase maîtresse, tous les mots de passe créés avec elle sont perdus.',
        'La comparaison avec les fuites de Have I Been Pwned est la seule partie qui aille sur le réseau, et elle est désactivée. Si vous l’activez, seuls les cinq premiers caractères d’une somme de contrôle quittent l’appareil, jamais le mot de passe.'
      ],
      it: [
        'Prismatical non si ricorda niente. È un generatore, non un gestore di password. Quello che crei qui devi salvarlo tu da qualche parte al sicuro.',
        'Gli appunti svuotati in automatico sono solo metà dell’opera: Windows tiene quello che hai copiato anche nella propria cronologia (Win+V). Un sito web non può svuotarla.',
        'La cronologia è disattivata e va attivata due volte in modo esplicito, prima che venga salvato alcunché. Il codice QR non è protetto: chi lo vede conosce la password.',
        'La modalità deterministica ricalcola sempre la stessa password da frase chiave, dominio e login: per questo non esiste alcun ripristino. Se dimentichi la frase chiave, tutte le password create con essa sono perse.',
        'Il confronto con le fughe di dati di Have I Been Pwned è l’unica parte che vada davvero in rete, ed è spento. Se lo accendi, lasciano il dispositivo solo i primi cinque caratteri di una somma di controllo: mai la password.'
      ],
      nl: [
        'Prismatical onthoudt niets. Het is een generator, geen wachtwoordkluis. Wat je hier maakt, moet je zelf ergens veilig opbergen.',
        'Het automatisch geleegde klembord is maar het halve werk: Windows onthoudt gekopieerde tekst daarnaast in zijn eigen geschiedenis (Win+V). Die kan een website niet legen.',
        'De geschiedenis staat uit en moet twee keer uitdrukkelijk worden aangezet voordat er überhaupt iets wordt bewaard. De QR-code is onbeschermd: wie hem ziet, kent het wachtwoord.',
        'De deterministische modus rekent hetzelfde wachtwoord steeds opnieuw uit geheugenzin, domein en login uit, en daarvoor bestaat geen herstel. Vergeet je de geheugenzin, dan zijn alle daarmee gemaakte wachtwoorden weg.',
        'De lekcontrole bij Have I Been Pwned is het enige deel dat überhaupt het net op gaat, en het staat uit. Zet je het aan, dan verlaten alleen de eerste vijf tekens van een controlesom je apparaat, nooit het wachtwoord.'
      ],
      pl: [
        'Prismatical niczego nie zapamiętuje. To generator, nie menedżer haseł. To, co tu tworzysz, musisz samodzielnie gdzieś bezpiecznie zapisać.',
        'Automatyczne czyszczenie schowka to dopiero połowa sukcesu: Windows dodatkowo zapamiętuje skopiowane treści we własnej historii (Win+V). Strona internetowa nie może jej wyczyścić.',
        'Historia jest wyłączona i musi zostać dwukrotnie wyraźnie włączona, zanim cokolwiek w ogóle zostanie zapisane. Kod QR jest niezabezpieczony: kto go zobaczy, zna hasło.',
        'Tryb deterministyczny wylicza to samo hasło raz po raz z frazy nadrzędnej, domeny i loginu, a odzyskiwania na to nie ma. Zapomnisz frazy i wszystkie utworzone nią hasła przepadają.',
        'Porównanie z wyciekami w Have I Been Pwned to jedyna część, która w ogóle wychodzi do sieci, i jest wyłączona. Jeśli ją włączysz, z urządzenia wychodzi tylko pięć pierwszych znaków sumy kontrolnej, nigdy hasło.'
      ],
      pt: [
        'O Prismatical não lembra de nada. É um gerador, não um cofre de senhas. O que você gerar aqui, precisa guardar por conta própria em um lugar seguro.',
        'A área de transferência que se esvazia sozinha é só metade da solução: o Windows ainda guarda o que foi copiado no próprio histórico (Win+V). Esse histórico uma página da web não consegue apagar.',
        'O histórico vem desligado e precisa ser ativado duas vezes, de forma explícita, antes que qualquer coisa fique salva. O código QR não é protegido: quem vê o código conhece a senha.',
        'O modo determinístico calcula sempre a mesma senha a partir da senha mestra, do domínio e do login, e não existe recuperação para isso. Se você esquecer a senha mestra, todas as senhas geradas com ela somem.',
        'A verificação de vazamentos no Have I Been Pwned é a única parte que chega a acessar a internet, e ela vem desligada. Se você ligar, só os cinco primeiros caracteres de uma soma de verificação saem do dispositivo, nunca a senha.'
      ],
      tr: [
        'Prismatical hiçbir şey hatırlamaz. O bir üreteçtir, parola yöneticisi değil. Burada ürettiğinizi güvenli bir yere kendiniz koymanız gerekir.',
        'Kendiliğinden boşalan pano işin yalnızca yarısıdır: Windows, kopyaladığınızı ayrıca kendi geçmişinde tutar (Win+V). Bir web sitesi onu boşaltamaz.',
        'Geçmiş kapalıdır ve herhangi bir şey kaydedilmeden önce iki kez açıkça açılması gerekir. QR kodu korumasızdır: Onu gören parolayı bilir.',
        'Deterministik kip, aynı parolayı her seferinde akılda kalan cümleden, alan adından ve kullanıcı adından yeniden hesaplar ve bunun bir kurtarma yolu yoktur. Cümleyi unutursanız onunla üretilmiş bütün parolalar gider.',
        'Have I Been Pwned üzerinden sızıntı karşılaştırması, ağa çıkan tek bölümdür ve kapalıdır. Açarsanız cihazdan yalnızca bir sağlama toplamının ilk beş karakteri çıkar, parola asla.'
      ],
      ru: [
        'Prismatical ничего не запоминает. Это генератор, а не хранилище паролей. То, что вы здесь создаёте, вам нужно самим где-то надёжно сохранить.',
        'Автоматически очищаемый буфер обмена решает только половину дела: Windows дополнительно запоминает скопированное в собственном журнале (Win+V). Веб-страница очистить его не может.',
        'Журнал выключен, и его нужно дважды явно включить, прежде чем вообще что-то будет сохраняться. QR-код ничем не защищён: кто его видит, тот знает пароль.',
        'Детерминированный режим снова и снова вычисляет тот же пароль из мастер-фразы, домена и логина, и восстановления для него нет. Если вы забудете мастер-фразу, пропадут все созданные с ней пароли.',
        'Сверка с утечками через Have I Been Pwned остаётся единственной частью, которая вообще выходит в сеть, и она выключена. Если вы её включите, устройство покинут только первые пять символов контрольной суммы, но никогда сам пароль.'
      ],
      hi: [
        'Prismatical कुछ भी याद नहीं रखता। यह एक जनरेटर है, पासवर्ड मैनेजर नहीं। जो आप यहाँ बनाते हैं, उसे कहीं सुरक्षित रखना आपका अपना काम है।',
        'अपने-आप खाली होने वाला क्लिपबोर्ड आधा ही काम है: Windows कॉपी की गई चीज़ को अपने अलग इतिहास (Win+V) में भी रखता है। उसे कोई वेबसाइट खाली नहीं कर सकती।',
        'इतिहास बंद है और कुछ भी सहेजे जाने से पहले उसे दो बार साफ़ तौर पर चालू करना पड़ता है। QR कोड असुरक्षित है: जो उसे देख ले, वह पासवर्ड जान गया।',
        'डिटर्मिनिस्टिक मोड एक मूल वाक्य, डोमेन और लॉगिन से हर बार वही पासवर्ड दोबारा बना देता है, और इसके लिए कोई रिकवरी नहीं है। मूल वाक्य भूले, तो उससे बने सारे पासवर्ड गए।',
        'Have I Been Pwned से लीक की जाँच ही अकेला हिस्सा है जो इंटरनेट तक जाता है, और वह बंद है। अगर आप उसे चालू करते हैं, तो डिवाइस से केवल एक चेकसम के पहले पाँच वर्ण बाहर जाते हैं, पासवर्ड कभी नहीं।'
      ],
      zh: [
        'Prismatical 什么都不记住。它是生成器，不是密码管理器。你在这里生成的东西，得自己找个安全的地方存起来。',
        '自动清空的剪贴板只完成了一半的活：Windows 还会把复制过的内容额外记在它自己的历史里（Win+V）。那个历史，网页是清不掉的。',
        '历史记录是关着的，必须明确地开启两次，才会真的开始保存任何东西。二维码是不设防的：谁看见它，谁就知道了密码。',
        '确定性模式每次都从记忆句、域名和登录名重新算出同一个密码，因此它没有任何找回手段。忘了记忆句，用它生成的所有密码就都没了。',
        '与 Have I Been Pwned 的泄露比对是唯一会联网的部分，而且它是关着的。如果你把它打开，离开设备的只有一段校验值的前五个字符，密码本身永远不会。'
      ],
      ja: [
        'Prismatical は何も覚えません。パスワード管理ソフトではなく生成ツールです。ここで作ったものは、自分でどこか安全なところに置く必要があります。',
        'クリップボードが自動で空になっても、それで安心とはいきません: Windows はコピーしたものを独自の履歴（Win+V）にも残します。ウェブページからそれを空にすることはできません。',
        '履歴の機能は切ってあり、何かが保存される前に2回はっきりと有効にする必要があります。QR コードは保護されていません: 見た人にはパスワードが分かります。',
        '決定論的モードは、合言葉・ドメイン・ログイン名から同じパスワードを何度でも計算し直します。その代わり復旧の手立てはありません。合言葉を忘れると、それで作ったパスワードはすべて失われます。',
        'Have I Been Pwned との漏えいチェックだけが、そもそもネットに出る唯一の部分で、これは切ってあります。有効にした場合でも、端末を出るのはチェックサムの最初の5文字だけで、パスワードそのものは決して出ません。'
      ],
      ko: [
        'Prismatical은 아무것도 기억하지 않습니다. 생성기이지 비밀번호 관리자가 아니므로, 여기서 만든 것은 직접 어딘가에 안전하게 보관해야 합니다.',
        '클립보드가 저절로 비워지는 것은 절반의 대책일 뿐입니다: Windows는 복사한 내용을 자기 기록(Win+V)에 따로 남깁니다. 그 기록은 웹사이트가 비울 수 없습니다.',
        '기록 기능은 꺼져 있으며, 무엇이든 저장되기 전에 두 번 분명하게 켜야 합니다. QR 코드는 보호되지 않습니다: 그것을 보는 사람은 비밀번호를 압니다.',
        '결정론적 방식은 암기 문구와 도메인과 로그인으로 같은 비밀번호를 몇 번이든 다시 계산해 냅니다. 그 대신 복구 수단이 없습니다. 암기 문구를 잊으면 그것으로 만든 비밀번호가 모두 사라집니다.',
        'Have I Been Pwned 유출 대조는 인터넷으로 나가는 유일한 부분이며, 꺼져 있습니다. 켜더라도 기기를 떠나는 것은 체크섬의 앞 다섯 글자뿐이고, 비밀번호는 결코 나가지 않습니다.'
      ]
    },
    docs: {
      de: 'https://github.com/Dennismit2n/prismatical/blob/main/README.md',
      en: 'https://github.com/Dennismit2n/prismatical/blob/main/README.md',
      es: 'https://github.com/Dennismit2n/prismatical/blob/main/README.md',
      fr: 'https://github.com/Dennismit2n/prismatical/blob/main/README.md',
      it: 'https://github.com/Dennismit2n/prismatical/blob/main/README.md',
      nl: 'https://github.com/Dennismit2n/prismatical/blob/main/README.md',
      pl: 'https://github.com/Dennismit2n/prismatical/blob/main/README.md',
      pt: 'https://github.com/Dennismit2n/prismatical/blob/main/README.md',
      tr: 'https://github.com/Dennismit2n/prismatical/blob/main/README.md',
      ru: 'https://github.com/Dennismit2n/prismatical/blob/main/README.md',
      hi: 'https://github.com/Dennismit2n/prismatical/blob/main/README.md',
      zh: 'https://github.com/Dennismit2n/prismatical/blob/main/README.md',
      ja: 'https://github.com/Dennismit2n/prismatical/blob/main/README.md',
      ko: 'https://github.com/Dennismit2n/prismatical/blob/main/README.md'
    }
  },

  spectroton: {
    purpose: {
      de: 'Für eine Website oder App brauchst du selten nur eine Farbe, sondern eine ganze Treppe davon: hell für Flächen, mittig für Knöpfe, dunkel für Schrift. Spectroton rechnet diese elf Stufen aus einer einzigen Basisfarbe (gleichmäßig fürs Auge, nicht nur in den Zahlen) und schreibt zu jeder Stufe dazu, ob Text darauf noch lesbar ist.',
      en: 'For a website or an app you rarely need one color, you need a whole staircase of it: light for surfaces, mid for buttons, dark for type. Spectroton computes those eleven shades from a single base color (evenly spaced for the eye, not just in the numbers) and notes for every shade whether text on it is still readable.',
      es: 'Para una web o una aplicación rara vez necesitas un solo color: lo que hace falta es toda una escalera de él, con tonos claros para las superficies, medios para los botones y oscuros para el texto. Spectroton calcula esos once tonos a partir de un único color base (uniformes para el ojo, no solo en los números) y anota en cada tono si el texto encima sigue siendo legible.',
      fr: 'Pour un site web ou une application, vous avez rarement besoin d’une seule couleur, mais de toute une gamme de nuances de cette couleur : clair pour les surfaces, moyen pour les boutons, sombre pour le texte. Spectroton calcule ces onze nuances à partir d’une unique couleur de base (régulières pour l’œil, pas seulement dans les chiffres) et indique pour chaque nuance si un texte y reste lisible.',
      it: 'Per un sito web o un’app raramente ti serve un colore solo: te ne serve un’intera scala, chiara per le superfici, media per i pulsanti, scura per il testo. Spectroton calcola queste undici tonalità da un unico colore di base (uniformi per l’occhio, non solo nei numeri) e accanto a ogni tonalità annota se il testo sopra è ancora leggibile.',
      nl: 'Voor een website of app heb je zelden maar één kleur nodig, maar een hele trap ervan: licht voor vlakken, middentinten voor knoppen, donker voor tekst. Spectroton berekent die elf tinten uit één enkele basiskleur (gelijkmatig voor het oog, niet alleen in de getallen) en schrijft bij elke tint of tekst erop nog leesbaar is.',
      pl: 'Do strony internetowej albo aplikacji rzadko potrzebujesz tylko jednego koloru, raczej całych schodów z niego: jasny na powierzchnie, środkowy na przyciski, ciemny na tekst. Spectroton wylicza te jedenaście stopni z jednego jedynego koloru bazowego (równomiernie dla oka, nie tylko w liczbach) i przy każdym stopniu dopisuje, czy tekst na nim jest jeszcze czytelny.',
      pt: 'Para um site ou um app, você raramente precisa de uma cor só, e sim de uma escada inteira dela: clara para superfícies, média para botões, escura para texto. O Spectroton calcula esses onze tons a partir de uma única cor base (uniformes para o olho, não só nos números) e escreve ao lado de cada tom se o texto em cima dele ainda dá para ler.',
      tr: 'Bir web sitesi ya da uygulama için nadiren tek bir renk gerekir, asıl gereken onun bütün bir merdivenidir: yüzeyler için açık, düğmeler için orta, yazı için koyu. Spectroton bu on bir tonu tek bir temel renkten hesaplar (yalnızca sayıca değil, göz için de eşit aralıklarla) ve her tonun yanına, üzerindeki metnin hâlâ okunabilir olup olmadığını yazar.',
      ru: 'Для сайта или приложения редко нужен один цвет, нужна целая лестница оттенков: светлые для фонов, средние для кнопок, тёмные для текста. Spectroton рассчитывает эти одиннадцать ступеней из одного-единственного базового цвета (равномерно для глаза, а не только в числах) и для каждой ступени указывает, читается ли ещё текст на ней.',
      hi: 'किसी वेबसाइट या ऐप के लिए आपको शायद ही कभी सिर्फ़ एक रंग चाहिए होता है, बल्कि उसकी पूरी सीढ़ी: सतहों के लिए हल्का, बटनों के लिए बीच का, लिखाई के लिए गहरा। Spectroton इन ग्यारह सीढ़ियों को एक ही आधार रंग से निकालता है (आँख के लिए बराबर दूरी पर, न कि केवल आँकड़ों में) और हर सीढ़ी के साथ यह भी लिख देता है कि उस पर रखा पाठ अब भी पढ़ा जा सकता है या नहीं।',
      zh: '做一个网站或应用时，你很少只需要一种颜色，而是需要一整道阶梯：浅色用于大面积、中间色用于按钮、深色用于文字。Spectroton 从单独一个基准色算出这十一级（对眼睛来说是均匀的，而不只是数字上均匀），并在每一级旁注明，放在上面的文字是不是还读得清。',
      ja: 'ウェブサイトやアプリに必要なのは、たいてい色ひとつではなく、その階段まるごとです: 面には明るい色、ボタンには中間、文字には暗い色。Spectroton はこの11段階をひとつの基本色から計算し（数字の上だけでなく、見た目にも均等になるように）、各段階について、その上の文字がまだ読めるかどうかを書き添えます。',
      ko: '웹사이트나 앱에는 색 하나가 아니라 색의 계단 전체가 필요할 때가 많습니다: 면에는 밝은 색, 버튼에는 중간 색, 글자에는 어두운 색. Spectroton은 그 열한 단계를 기준 색 하나에서 계산하고(숫자상으로만이 아니라 눈으로 보기에 고르게), 각 단계마다 그 위의 글자가 아직 읽을 만한지 함께 적어 줍니다.'
    },
    shots: [
      {
        file: 'spectroton-uebersicht-en.webp', w: 1600, h: 1092,
        alt: {
          de: 'Spectroton: die Basisfarbe als Farbfeld und HEX-Wert mit ihrer OKLCH-Angabe, darunter sieben Akzentfarben mit den vier Harmonie-Knöpfen und die Suche nach Farbnamen.',
          en: 'Spectroton: the base color as a swatch and hex value with its OKLCH reading, below it seven accent colors with the four harmony buttons, and the search for color names.',
          es: 'Spectroton: el color base como muestra y como valor HEX, con su equivalente en OKLCH, y debajo siete colores de acento con los cuatro botones de armonía y la búsqueda por nombre de color.',
          fr: 'Spectroton : la couleur de base en échantillon et en valeur HEX, avec son équivalent OKLCH, et en dessous sept couleurs d’accent avec les quatre boutons d’harmonie, et la recherche par nom de couleur.',
          it: 'Spectroton: il colore base come campione e come valore HEX, con il suo equivalente OKLCH, e sotto sette colori d’accento con i quattro pulsanti di armonia e la ricerca per nome del colore.',
          nl: 'Spectroton: de basiskleur als kleurvlak en HEX-waarde met de bijbehorende OKLCH-waarden, daaronder zeven accentkleuren met de vier harmonieknoppen en het zoeken op kleurnaam.',
          pl: 'Spectroton: kolor bazowy jako próbka i wartość HEX wraz z zapisem OKLCH, pod nim siedem kolorów akcentowych z czterema przyciskami harmonii oraz wyszukiwanie nazw kolorów.',
          pt: 'Spectroton: a cor base como amostra e valor HEX, com a respectiva notação OKLCH, e embaixo sete cores de destaque com os quatro botões de harmonia e a busca por nomes de cores.',
          tr: 'Spectroton: renk örneği, HEX değeri ve OKLCH değeriyle ana renk, altında da dört harmoni düğmesiyle yedi vurgu rengi ve renk adına göre arama.',
          ru: 'Spectroton: базовый цвет в виде образца и значения HEX вместе с записью в OKLCH, ниже семь акцентных цветов с четырьмя кнопками гармонии и поиск по названиям цветов.',
          hi: 'Spectroton: आधार रंग एक रंग-नमूने और HEX मान के रूप में, साथ में उसका OKLCH मान, और उसके नीचे चार सामंजस्य बटनों के साथ सात एक्सेंट रंग और रंगों के नाम की खोज।',
          zh: 'Spectroton：基色显示为色块和 HEX 值，并附有它的 OKLCH 数值，下面是七个强调色和四个色彩和谐按钮，再往下是按颜色名称搜索。',
          ja: 'Spectroton: 色見本と HEX 値で示したベースカラーとその OKLCH 値、その下に7つのアクセントカラーと配色の調和を選ぶ4つのボタン、そして色の名前での検索。',
          ko: 'Spectroton: 색 견본과 HEX 값으로 나타낸 기본 색과 그 OKLCH 값, 그 아래에 강조 색 일곱 개와 배색 조화 버튼 네 개, 그리고 색 이름 검색.'
        }
      },
      {
        file: 'spectroton-rampe-en.webp', w: 1588, h: 1439,
        alt: {
          de: 'Die elf Stufen einer gelben Akzentfarbe von 50 bis 950, jede mit HEX-Wert, Kontrast gegen Weiß und gegen Schwarz und einem Schloss zum Sperren. An den meisten Stufen zeigt ein kleines Schild, dass die Buntheit für den Farbraum zurückgenommen wurde.',
          en: 'The eleven steps of a yellow accent color from 50 to 950, each with its hex value, contrast against white and against black, and a lock. On most steps a small tag shows that the chroma had to be reduced to fit the gamut.',
          es: 'Los once pasos de un color de acento amarillo, de 50 a 950, cada uno con su valor HEX, el contraste con el blanco y con el negro y un candado. En la mayoría de los pasos, una pequeña etiqueta indica que hubo que reducir la saturación para que cupiera en el espacio de color.',
          fr: 'Les onze paliers d’une couleur d’accent jaune, de 50 à 950, chacun avec sa valeur HEX, le contraste avec le blanc et avec le noir, et un cadenas. Sur la plupart des paliers, une petite étiquette signale que la saturation a dû être réduite pour tenir dans l’espace colorimétrique.',
          it: 'Gli undici gradini di un colore d’accento giallo, da 50 a 950, ciascuno con il valore HEX, il contrasto con il bianco e con il nero e un lucchetto. Sulla maggior parte dei gradini una piccola etichetta indica che la saturazione è stata ridotta per rientrare nello spazio colore.',
          nl: 'De elf stappen van een gele accentkleur van 50 tot 950, elk met HEX-waarde, contrast met wit en met zwart en een slotje. Bij de meeste stappen geeft een klein label aan dat de verzadiging moest worden verlaagd om binnen de kleurruimte te passen.',
          pl: 'Jedenaście stopni żółtego koloru akcentowego od 50 do 950, każdy z wartością HEX, kontrastem względem bieli i czerni oraz kłódką. Przy większości stopni mała etykieta pokazuje, że nasycenie trzeba było zmniejszyć, aby kolor zmieścił się w przestrzeni barw.',
          pt: 'Os onze níveis de uma cor de destaque amarela, de 50 a 950, cada um com o valor HEX, o contraste com o branco e com o preto e um cadeado. Na maioria dos níveis, uma pequena etiqueta indica que a intensidade da cor teve que ser reduzida para caber no espaço de cor.',
          tr: 'Sarı bir vurgu renginin 50’den 950’ye on bir adımı, her birinde HEX değeri, beyaza ve siyaha karşı kontrast ve bir kilit. Adımların çoğunda küçük bir etiket, renk yoğunluğunun renk gamına sığması için azaltıldığını gösterir.',
          ru: 'Одиннадцать ступеней жёлтого акцентного цвета от 50 до 950, у каждой значение HEX, контраст с белым и с чёрным и замок. На большинстве ступеней маленькая метка показывает, что насыщенность пришлось снизить, чтобы цвет уместился в цветовой охват.',
          hi: 'एक पीले एक्सेंट रंग की 50 से 950 तक ग्यारह सीढ़ियाँ, हर एक पर HEX मान, सफ़ेद और काले के मुक़ाबले कंट्रास्ट और एक ताला। ज़्यादातर सीढ़ियों पर एक छोटा लेबल बताता है कि गैमट में समाने के लिए संतृप्ति घटानी पड़ी।',
          zh: '一个黄色强调色从 50 到 950 的十一级，每一级都有 HEX 值、对白色和对黑色的对比度，以及一把锁。大多数级别上有个小标签，表示彩度为了落进色域而被调低了。',
          ja: '黄色のアクセントカラーの 50 から 950 までの11段階で、各段に HEX 値、白と黒それぞれに対するコントラスト、鍵が付いています。ほとんどの段には、色域に収めるために鮮やかさを抑えたことを示す小さなラベルがあります。',
          ko: '노란 강조 색의 50부터 950까지 열한 단계로, 단계마다 HEX 값, 흰색과 검정 각각에 대한 대비, 자물쇠가 있습니다. 대부분의 단계에는 색역에 맞추느라 채도를 낮췄음을 알리는 작은 표시가 붙어 있습니다.'
        }
      },
      {
        file: 'spectroton-feinjustage-en.webp', w: 1600, h: 1264,
        alt: {
          de: 'Die Feinjustage mit vier Reglern: hellste Stufe, dunkelste Stufe, Buntheit und Farbdrift über die Rampe.',
          en: 'Fine-tuning with four sliders: lightest step, darkest step, chroma and hue drift across the ramp.',
          es: 'El ajuste fino con cuatro deslizadores: paso más claro, paso más oscuro, saturación y deriva del tono a lo largo de la rampa.',
          fr: 'Le réglage fin avec quatre curseurs : palier le plus clair, palier le plus sombre, saturation et dérive de teinte sur la rampe.',
          it: 'La regolazione fine con quattro cursori: gradino più chiaro, gradino più scuro, saturazione e deriva di tonalità lungo la scala.',
          nl: 'De fijnafstelling met vier schuifregelaars: lichtste stap, donkerste stap, verzadiging en kleurdrift over de schaal.',
          pl: 'Dostrajanie z czterema suwakami: najjaśniejszy stopień, najciemniejszy stopień, nasycenie i dryf barwy w skali.',
          pt: 'O ajuste fino com quatro controles deslizantes: nível mais claro, nível mais escuro, intensidade da cor e deriva da cor ao longo da rampa.',
          tr: 'Dört kaydırıcılı ince ayar: en açık adım, en koyu adım, renk yoğunluğu ve rampa boyunca renk kayması.',
          ru: 'Тонкая настройка с четырьмя ползунками: самая светлая ступень, самая тёмная ступень, насыщенность и сдвиг оттенка по шкале.',
          hi: 'चार स्लाइडरों वाला बारीक समायोजन: सबसे उजली सीढ़ी, सबसे गहरी सीढ़ी, संतृप्ति और पूरी शृंखला में रंगत का बदलाव।',
          zh: '微调，共四个滑块：最亮的一级、最暗的一级、彩度，以及色相沿色阶的漂移。',
          ja: '4つのスライダーによる微調整: いちばん明るい段、いちばん暗い段、鮮やかさ、ランプ全体の色相のずれ。',
          ko: '슬라이더 네 개로 하는 미세 조정: 가장 밝은 단계, 가장 어두운 단계, 채도, 단계에 따른 색상 이동.'
        }
      },
      {
        file: 'spectroton-export-en.webp', w: 1600, h: 1231,
        alt: {
          de: 'Der Export: Name und Dateiname, die vier Formate CSS, Tailwind, Tokens und HEX, eine Vorschau der fertigen Liste und darunter Speichern, Kopieren, Teilen und Link kopieren.',
          en: 'Export: name and file name, the four formats CSS, Tailwind, Tokens and HEX, a preview of the finished list, and below it save, copy, share and copy link.',
          es: 'La exportación: nombre y archivo, los cuatro formatos CSS, Tailwind, Tokens y HEX, una vista previa de la lista final y, debajo, guardar el archivo, copiar, compartir y copiar el enlace.',
          fr: 'L’export : nom et nom de fichier, les quatre formats CSS, Tailwind, Tokens et HEX, un aperçu de la liste finale et, en dessous, enregistrer le fichier, copier, partager et copier le lien.',
          it: 'L’esportazione: nome e nome del file, i quattro formati CSS, Tailwind, Tokens e HEX, un’anteprima dell’elenco finale e, sotto, i pulsanti per salvare il file, copiare, condividere e copiare il link.',
          nl: 'De export: naam en bestandsnaam, de vier formaten CSS, Tailwind, Tokens en HEX, een voorvertoning van de kant-en-klare lijst en daaronder opslaan, kopiëren, delen en link kopiëren.',
          pl: 'Eksport: nazwa i nazwa pliku, cztery formaty CSS, Tailwind, Tokens i HEX, podgląd gotowej listy, a pod nim zapisywanie, kopiowanie, udostępnianie i kopiowanie linku.',
          pt: 'A exportação: nome e nome do arquivo, os quatro formatos CSS, Tailwind, Tokens e HEX, uma prévia da lista pronta e, embaixo, salvar, copiar, compartilhar e copiar o link.',
          tr: 'Dışa aktarma: ad ve dosya adı, CSS, Tailwind, Tokens ve HEX olmak üzere dört biçim, hazır listenin önizlemesi, altında da kaydetme, kopyalama, paylaşma ve bağlantı kopyalama düğmeleri.',
          ru: 'Экспорт: имя и имя файла, четыре формата CSS, Tailwind, Tokens и HEX, предпросмотр готового списка, а под ним кнопки: сохранить файл, копировать, поделиться и копировать ссылку.',
          hi: 'निर्यात: नाम और फ़ाइल का नाम, चार फ़ॉर्मैट CSS, Tailwind, Tokens और HEX, तैयार सूची का पूर्वावलोकन, और उसके नीचे फ़ाइल सहेजने, कॉपी करने, साझा करने और लिंक कॉपी करने के बटन।',
          zh: '导出：名称和文件名，CSS、Tailwind、Tokens 和 HEX 四种格式，最终列表的预览，下面是保存文件、复制、分享和复制链接。',
          ja: '書き出し: 名前とファイル名、CSS・Tailwind・Tokens・HEX の4つの形式、できあがった一覧のプレビュー、その下にファイルの保存、コピー、共有、リンクのコピー。',
          ko: '내보내기: 이름과 파일 이름, CSS, Tailwind, Tokens, HEX 네 가지 형식, 완성된 목록 미리 보기, 그 아래에 파일 저장, 복사, 공유, 링크 복사.'
        }
      }
    ],
    steps: {
      de: [
        'Bei „Basisfarbe“ eine Farbe setzen: HEX-Wert eintippen, den Farbwähler benutzen oder unter „Farbname“ nach einem Namen suchen und aus den Treffern wählen. Die elf Stufen erscheinen sofort.',
        'Unter „Feinjustage“ nachschärfen und bei Bedarf „Akzentfarben“ dazunehmen. Die schlägt Spectroton nach Harmonie-Regeln vor und gibt jeder eine eigene Rampe. Über das Schloss an einer Stufe frierst du deren Wert ein, sodass er Reglern und einem Wechsel der Basisfarbe standhält.',
        'Unter „Export“ das Format wählen (CSS, Tailwind, Tokens oder HEX) und kopieren oder als Datei speichern. Wer die Palette behalten will, legt sie unter „Bibliothek“ mit Namen ab. Wer sie weitergeben will, kopiert bei „Teilen“ den Link, der die ganze Palette in sich trägt.'
      ],
      en: [
        'Set a color under “Base color”: type a HEX value, use the color picker, or search for a name under “Color name” and pick from the hits. The eleven shades appear at once.',
        'Refine under “Fine-tuning” and add “Accent colors” if you want. Spectroton suggests them by harmony rules and gives each its own ramp. The padlock on a shade freezes its value, so it survives the sliders and a change of base color.',
        'Pick a format under “Export” (CSS, Tailwind, Tokens or HEX), then copy it or save it as a file. To keep a palette, store it by name under “Library”. To pass it on, copy the link under “Share”, which carries the whole palette inside it.'
      ],
      es: [
        'En «Color base» fija un color: escribe un valor HEX, usa el selector de color o busca un nombre en «Nombre del color» y elige entre los resultados. Los once tonos aparecen enseguida.',
        'Afina en «Ajuste fino» y, si hace falta, añade «Colores de acento»: Spectroton los propone según reglas de armonía y le da a cada uno su propia rampa. Con el candado de un tono congelas su valor, de modo que aguanta los controles y también un cambio del color base.',
        'En «Exportar» elige el formato (CSS, Tailwind, Tokens o HEX) y cópialo o guárdalo como archivo. Quien quiera conservar la paleta la guarda con nombre en «Biblioteca». Quien quiera pasarla, copia en «Compartir» el enlace que lleva dentro la paleta entera.'
      ],
      fr: [
        'Sous « Couleur de base », poser une couleur : taper une valeur HEX, utiliser le sélecteur de couleur, ou chercher un nom sous « Nom de couleur » et choisir parmi les résultats. Les onze nuances apparaissent aussitôt.',
        'Affiner sous « Réglage fin » et ajouter au besoin des « Couleurs d’accent ». Spectroton les propose selon des règles d’harmonie et donne à chacune sa propre gamme. Le cadenas sur une nuance en fige la valeur, de sorte qu’elle résiste aux curseurs et à un changement de couleur de base.',
        'Sous « Export », choisir le format (CSS, Tailwind, Tokens ou HEX) puis copier ou enregistrer comme fichier. Pour garder la palette, la ranger sous un nom dans « Bibliothèque ». Pour la transmettre, copier sous « Partager » le lien qui porte en lui la palette entière.'
      ],
      it: [
        'Sotto «Colore base» imposta un colore: digita un valore HEX, usa il selettore di colore oppure cerca un nome sotto «Nome del colore» e scegli fra i risultati. Le undici tonalità compaiono subito.',
        'Sotto «Regolazione fine» affina e, se serve, aggiungi i «Colori d’accento»: Spectroton li propone secondo regole di armonia e dà a ciascuno una rampa propria. Con il lucchetto su una tonalità ne congeli il valore, così resiste ai cursori e a un cambio del colore di base.',
        'Sotto «Esportazione» scegli il formato (CSS, Tailwind, Tokens o HEX) e copialo o salvalo come file. Chi vuole tenere la palette la salva con un nome sotto «Libreria». Chi vuole passarla ad altri copia il link sotto «Condividi», che porta dentro di sé l’intera palette.'
      ],
      nl: [
        'Zet bij “Basiskleur” een kleur: typ een HEX-waarde in, gebruik de kleurkiezer of zoek onder “Kleurnaam” naar een naam en kies uit de treffers. De elf tinten verschijnen meteen.',
        'Schaaf onder “Fijnafstelling” bij en neem zo nodig “Accentkleuren” erbij. Die stelt Spectroton volgens harmonieregels voor en geeft elke accentkleur een eigen reeks. Met het slotje bij een tint bevries je de waarde ervan, zodat die bestand is tegen de schuifregelaars en tegen een wisseling van de basiskleur.',
        'Kies onder “Export” het formaat (CSS, Tailwind, Tokens of HEX) en kopieer het of sla het als bestand op. Wie het palet wil bewaren, legt het met een naam weg onder “Bibliotheek”. Wie het wil doorgeven, kopieert bij “Delen” de link, die het hele palet in zich draagt.'
      ],
      pl: [
        'Przy „Kolor bazowy” ustawić kolor: wpisać wartość HEX, użyć próbnika kolorów albo poszukać nazwy pod „Nazwa koloru” i wybrać z trafień. Jedenaście stopni pojawia się natychmiast.',
        'Pod „Dostrajanie” doszlifować i w razie potrzeby dobrać „Kolory akcentowe”. Te Spectroton proponuje według reguł harmonii i daje każdemu własną rampę. Kłódką przy stopniu zamrażasz jego wartość, tak że nie zmieniają jej ani suwaki, ani zmiana koloru bazowego.',
        'Pod „Eksport” wybrać format (CSS, Tailwind, Tokens albo HEX) i skopiować albo zapisać jako plik. Kto chce zachować paletę, zapisuje ją pod nazwą w „Biblioteka”. Kto chce ją przekazać dalej, kopiuje przy „Udostępnij” link, który niesie w sobie całą paletę.'
      ],
      pt: [
        'Em «Cor base», definir uma cor: digitar um valor HEX, usar o seletor de cores ou buscar um nome em «Nome da cor» e escolher entre os resultados. Os onze tons aparecem na hora.',
        'Refinar em «Ajuste fino» e, se precisar, acrescentar «Cores de destaque». O Spectroton sugere essas cores por regras de harmonia e dá a cada uma a sua própria rampa. Com o cadeado de um tom você congela o valor dele, de forma que ele resiste aos controles e a uma troca da cor base.',
        'Em «Exportar», escolher o formato (CSS, Tailwind, Tokens ou HEX) e copiar ou salvar como arquivo. Quem quiser ficar com a paleta salva com um nome em «Biblioteca». Quem quiser passar a paleta para outras pessoas copia em «Compartilhar» o link, que leva a paleta inteira dentro dele.'
      ],
      tr: [
        '“Ana renk” altında bir renk belirleyin: HEX değerini yazın, renk seçiciyi kullanın ya da “Renk adı” altında bir ad arayıp sonuçlardan seçin. On bir ton hemen belirir.',
        '“İnce ayar” altında keskinleştirin ve isterseniz “Vurgu renkleri” ekleyin. Bunları Spectroton harmoni kurallarına göre önerir ve her birine kendi rampasını verir. Bir tonun yanındaki kilitle o tonun değerini dondurursunuz, böylece sürgülere ve temel rengin değişmesine dayanır.',
        '“Dışa aktarma” altında biçimi seçin (CSS, Tailwind, Tokens veya HEX), sonra kopyalayın ya da dosya olarak kaydedin. Paleti saklamak isteyen onu “Kitaplık” altında adlandırarak koyar. Devretmek isteyen “Paylaş” altında, paletin tamamını içinde taşıyan bağlantıyı kopyalar.'
      ],
      ru: [
        'В поле «Базовый цвет» задайте цвет: впишите значение HEX, воспользуйтесь палитрой или поищите название в разделе «Название цвета» и выберите из найденных вариантов. Одиннадцать ступеней появляются сразу.',
        'В разделе «Тонкая настройка» подправьте результат и при необходимости добавьте «Акцентные цвета». Их Spectroton предлагает по правилам гармонии и каждому даёт собственную шкалу оттенков. Замком у ступени вы замораживаете её значение, так что оно не меняется ни от ползунков, ни при смене базового цвета.',
        'В разделе «Экспорт» выберите формат (CSS, Tailwind, Tokens или HEX) и скопируйте его или сохраните в файл. Кто хочет оставить палитру себе, сохраняет её под именем в разделе «Библиотека». Кто хочет её передать, копирует в разделе «Поделиться» ссылку, которая несёт в себе всю палитру.'
      ],
      hi: [
        '“आधार रंग” के पास एक रंग तय करें: HEX मान टाइप करें, रंग चुनने वाला औज़ार इस्तेमाल करें, या “रंग का नाम” के नीचे कोई नाम खोजें और नतीजों में से चुनें। ग्यारह सीढ़ियाँ तुरंत दिख जाती हैं।',
        '“बारीक समायोजन” के नीचे और पैना करें और ज़रूरत हो तो “एक्सेंट रंग” जोड़ लें। इन्हें Spectroton सामंजस्य नियमों के अनुसार सुझाता है और हर एक को उसकी अपनी रैंप देता है। किसी सीढ़ी पर लगे ताले से आप उसका मान जमा देते हैं, ताकि वह स्लाइडरों और आधार रंग बदलने, दोनों के आगे टिका रहे।',
        '“निर्यात” के नीचे फ़ॉर्मैट चुनें (CSS, Tailwind, टोकन या HEX) और उसे कॉपी करें या फ़ाइल के रूप में सहेजें। जो पैलेट रखना चाहे, वह उसे “संग्रह” के नीचे नाम देकर रख देता है। जो उसे आगे देना चाहे, वह “साझा करें” के पास वह लिंक कॉपी करता है जो पूरी पैलेट अपने भीतर लिए रहता है।'
      ],
      zh: [
        '在“基色”处设定一个颜色：输入 HEX 值、使用取色器，或者在“颜色名称”下搜一个名字并从结果里挑一个。十一级色阶会立刻出现。',
        '在“微调”下再修一修，需要的话加上“强调色”。它们由 Spectroton 按和谐规则给出建议，并且每一个都有自己的色阶。通过某一级上的锁把它的数值冻住，这样它就扛得住滑块和基准色的更换。',
        '在“导出”下选择格式（CSS、Tailwind、Tokens 或 HEX），然后复制，或者保存为文件。想留着这套调色板，就在“库”下命名存起来。想传给别人，就在“分享”处复制那条链接，整套调色板都装在它里面。'
      ],
      ja: [
        '「ベースカラー」で色を決めます: HEX 値を打ち込むか、カラーピッカーを使うか、「色の名前」で名前を検索して候補から選びます。11段階はすぐに現れます。',
        '「微調整」で詰め、必要なら「アクセントカラー」を加えます。これは Spectroton が調和の規則にしたがって提案し、それぞれに専用のランプを与えます。段階に付いた錠前でその値を凍らせると、スライダーを動かしても基本色を変えても保たれます。',
        '「書き出し」で形式（CSS、Tailwind、Tokens、HEX）を選び、コピーするか、ファイルとして保存します。パレットを取っておきたいなら「ライブラリ」に名前を付けて置きます。人に渡したいなら「共有」でリンクをコピーします。そのリンクがパレットまるごとを抱えています。'
      ],
      ko: [
        '“기본 색”에서 색을 정합니다: HEX 값을 입력하거나, 색 선택기를 쓰거나, “색 이름”에서 이름으로 검색해 결과 중에서 고릅니다. 열한 단계가 곧바로 나타납니다.',
        '“미세 조정”에서 다듬고, 필요하면 “강조 색”을 더합니다. Spectroton이 조화 규칙에 따라 제안하고 각각에 고유한 램프를 줍니다. 어떤 단계의 자물쇠를 누르면 그 값이 고정되어, 슬라이더를 움직이거나 기준 색을 바꿔도 그대로 버팁니다.',
        '“내보내기”에서 형식(CSS, Tailwind, Tokens, HEX)을 고르고 복사하거나 파일로 저장합니다. 팔레트를 간직하려면 “보관함”에 이름을 붙여 넣어 두고, 남에게 건네려면 “공유”에서 팔레트 전체를 담고 있는 링크를 복사합니다.'
      ]
    },
    pitfalls: {
      de: [
        'Die Oberfläche spricht vierzehn Sprachen, teils maschinell übersetzt. Korrekturen nehme ich gern an.',
        'Die Farbnamen kommen von api.color.pizza, einem fremden Dienst. Schon beim Öffnen fragt Spectroton dort nach dem Namen der aktuellen Farbe, dabei geht dieser Farbwert an den Dienst. Ohne Netz bleibt nur dieses eine Feld leer, alles andere rechnet weiter auf deinem Gerät.',
        'Nach dem ersten Besuch läuft Spectroton auch ohne Internet, nur die Farbnamen-Suche nicht.',
        'Nicht jede Farbe lässt sich auf jedem Bildschirm zeigen. Statt hart abzuschneiden, weicht Spectroton auf den nächstmöglichen Ton aus und weist darauf hin, wenn eine Stufe Display-P3 braucht und auf einem sRGB-Schirm anders ankommt.',
        'Der Kontrastwert ist eine Rechnung, kein Freibrief: WCAG 2.2 und APCA bewerten dieselbe Paarung unterschiedlich, besonders bei hellem Text auf dunklem Grund. Wo es darauf ankommt, beide Maße ansehen und am Ende am echten Bildschirm prüfen.'
      ],
      en: [
        'The interface speaks fourteen languages, some of it machine-translated. I’m happy to take corrections.',
        'The color names come from api.color.pizza, someone else’s service. Spectroton asks it for the name of the current color as soon as the page opens, and that color value goes to the service. Without a connection only this one field stays empty, and everything else keeps computing on your device.',
        'After the first visit Spectroton also runs without an internet connection, except for the color-name search.',
        'Not every color can be shown on every screen. Instead of clipping hard, Spectroton falls back to the nearest possible tone and points out when a shade needs Display-P3 and will land differently on an sRGB screen.',
        'A contrast value is a calculation, not a permit: WCAG 2.2 and APCA judge the same pairing differently, especially for light text on a dark ground. Where it matters, look at both measures and check on a real screen in the end.'
      ],
      es: [
        'La interfaz habla catorce idiomas, en parte traducidos automáticamente. Acepto correcciones con gusto.',
        'Los nombres de color vienen de api.color.pizza, un servicio ajeno. Nada más abrir la página, Spectroton le pregunta el nombre del color actual, y con ello ese valor de color llega al servicio. Sin red solo se queda vacío ese único campo, todo lo demás sigue calculándose en tu dispositivo.',
        'Después de la primera visita, Spectroton funciona también sin internet, salvo la búsqueda de nombres de color.',
        'No todos los colores se pueden mostrar en todas las pantallas. En lugar de recortar bruscamente, Spectroton recurre al tono más cercano posible y avisa cuando un tono necesita Display-P3 y se ve distinto en una pantalla sRGB.',
        'El valor de contraste es un cálculo, no un salvoconducto: WCAG 2.2 y APCA juzgan la misma combinación de forma distinta, sobre todo con texto claro sobre fondo oscuro. Donde importe, mira las dos medidas y comprueba al final en una pantalla de verdad.'
      ],
      fr: [
        'L’interface parle quatorze langues, en partie traduites par machine. J’accepte volontiers les corrections.',
        'Les noms de couleurs viennent d’api.color.pizza, un service tiers. Dès l’ouverture, Spectroton lui demande le nom de la couleur actuelle, et cette valeur de couleur est ainsi transmise au service. Sans réseau, seul ce champ-là reste vide, tout le reste continue de se calculer sur votre appareil.',
        'Après la première visite, Spectroton fonctionne aussi sans Internet, sauf la recherche de noms de couleurs.',
        'Toutes les couleurs ne peuvent pas être montrées sur tous les écrans. Plutôt que de couper net, Spectroton se rabat sur le ton le plus proche possible et signale quand une nuance a besoin de Display-P3 et s’affichera différemment sur un écran sRGB.',
        'La valeur de contraste est un calcul, pas un blanc-seing : WCAG 2.2 et APCA évaluent différemment la même paire, surtout pour du texte clair sur fond sombre. Là où cela compte, regardez les deux mesures et vérifiez à la fin sur un vrai écran.'
      ],
      it: [
        'L’interfaccia parla quattordici lingue, in parte tradotte automaticamente. Accetto volentieri correzioni.',
        'I nomi dei colori arrivano da api.color.pizza, un servizio altrui. Già all’apertura Spectroton gli chiede il nome del colore corrente: così questo valore di colore va al servizio. Senza rete resta vuoto solo questo unico campo, tutto il resto continua a calcolare sul tuo dispositivo.',
        'Dopo la prima visita Spectroton funziona anche senza internet, eccetto la ricerca dei nomi dei colori.',
        'Non tutti i colori si possono mostrare su qualsiasi schermo. Invece di tagliare di netto, Spectroton ripiega sul tono più vicino possibile e segnala quando una tonalità ha bisogno di Display-P3 e su uno schermo sRGB appare diversa.',
        'Il valore di contrasto è un calcolo, non un lasciapassare: WCAG 2.2 e APCA valutano la stessa coppia in modo diverso, soprattutto con testo chiaro su fondo scuro. Dove la cosa conta, guarda entrambe le misure e alla fine verifica su uno schermo reale.'
      ],
      nl: [
        'De interface spreekt veertien talen, deels machinaal vertaald. Correcties neem ik graag aan.',
        'De kleurnamen komen van api.color.pizza, een dienst van iemand anders. Al bij het openen vraagt Spectroton daar naar de naam van de huidige kleur, en daarbij gaat die kleurwaarde naar die dienst. Zonder verbinding blijft alleen dit ene veld leeg, al het andere blijft op je eigen apparaat rekenen.',
        'Na het eerste bezoek draait Spectroton ook zonder internet, alleen het zoeken van kleurnamen niet.',
        'Niet elke kleur is op elk scherm te tonen. In plaats van hard af te kappen wijkt Spectroton uit naar de dichtstbijzijnde mogelijke tint en geeft aan wanneer een tint Display-P3 nodig heeft en op een sRGB-scherm anders overkomt.',
        'De contrastwaarde is een berekening, geen vrijbrief: WCAG 2.2 en APCA beoordelen hetzelfde paar verschillend, vooral bij lichte tekst op een donkere ondergrond. Waar het erop aankomt, bekijk je beide maten en controleer je het uiteindelijk op een echt scherm.'
      ],
      pl: [
        'Interfejs mówi czternastoma językami, po części w tłumaczeniu maszynowym. Chętnie przyjmę poprawki.',
        'Nazwy kolorów pochodzą z api.color.pizza, zewnętrznej usługi. Już przy otwarciu Spectroton pyta ją o nazwę bieżącego koloru, i przy tym ta wartość koloru trafia do tej usługi. Bez sieci puste zostaje tylko to jedno pole, cała reszta liczy dalej na twoim urządzeniu.',
        'Po pierwszej wizycie Spectroton działa też bez internetu, z wyjątkiem wyszukiwania nazw kolorów.',
        'Nie każdy kolor da się pokazać na każdym ekranie. Zamiast twardo obcinać, Spectroton przechodzi na najbliższy możliwy odcień i zwraca uwagę, gdy stopień potrzebuje Display-P3 i na ekranie sRGB wypadnie inaczej.',
        'Wartość kontrastu to rachunek, nie glejt: WCAG 2.2 i APCA oceniają tę samą parę różnie, zwłaszcza przy jasnym tekście na ciemnym tle. Tam, gdzie to ważne, popatrzeć na obie miary i na koniec sprawdzić na prawdziwym ekranie.'
      ],
      pt: [
        'A interface fala quatorze idiomas, em parte com tradução automática. Aceito correções com prazer.',
        'Os nomes das cores vêm da api.color.pizza, um serviço de terceiros. Logo ao abrir, o Spectroton pergunta a esse serviço o nome da cor atual, e com isso esse valor de cor vai para o serviço. Sem internet, só este campo fica vazio, e todo o resto continua sendo calculado no seu dispositivo.',
        'Depois da primeira visita, o Spectroton funciona também sem internet, só a busca por nomes de cores não.',
        'Nem toda cor pode ser mostrada em todas as telas. Em vez de cortar de forma bruta, o Spectroton recua para o tom mais próximo possível e avisa quando um tom precisa de Display-P3 e vai aparecer diferente numa tela sRGB.',
        'O valor de contraste é uma conta, não um salvo-conduto: a WCAG 2.2 e a APCA avaliam o mesmo par de forma diferente, principalmente com texto claro sobre fundo escuro. Onde isso importar, olhe as duas medidas e confira no fim numa tela de verdade.'
      ],
      tr: [
        'Arayüz on dört dil konuşur, bir bölümü makine çevirisidir. Düzeltmeleri memnuniyetle alırım.',
        'Renk adları, başka birinin hizmeti olan api.color.pizza’dan gelir. Spectroton daha sayfa açılır açılmaz oraya geçerli rengin adını sorar ve bu sırada bu renk değeri hizmete gider. Ağ bağlantısı yokken yalnızca bu tek alan boş kalır, geri kalan her şey cihazınızda hesaplanmayı sürdürür.',
        'İlk ziyaretten sonra Spectroton internet olmadan da çalışır, yalnızca renk adı araması çalışmaz.',
        'Her renk her ekranda gösterilemez. Spectroton sert biçimde kırpmak yerine en yakın olası tona kayar ve bir tonun Display-P3 gerektirdiğini, bir sRGB ekranda farklı görüneceğini belirtir.',
        'Kontrast değeri bir hesaptır, izin belgesi değil: WCAG 2.2 ile APCA aynı eşleşmeyi farklı değerlendirir, özellikle koyu zemin üzerindeki açık metinde. Önemli olduğu yerde iki ölçüye de bakın ve sonunda gerçek ekranda kontrol edin.'
      ],
      ru: [
        'Интерфейс говорит на четырнадцати языках, часть переводов машинная. Исправления приму с радостью.',
        'Названия цветов приходят с api.color.pizza, стороннего сервиса. Уже при открытии Spectroton спрашивает там название текущего цвета, и при этом значение цвета уходит к сервису. Без сети пустым остаётся только это одно поле, всё остальное продолжает считаться на вашем устройстве.',
        'После первого посещения Spectroton работает и без интернета, кроме поиска названий цветов.',
        'Не всякий цвет можно показать на любом экране. Вместо резкого отсечения Spectroton переходит к ближайшему возможному оттенку и указывает, когда ступени нужен Display-P3 и на sRGB-экране она выглядит иначе.',
        'Значение контраста не индульгенция, а расчёт: WCAG 2.2 и APCA оценивают одну и ту же пару по-разному, особенно при светлом тексте на тёмном фоне. Где это важно, смотрите оба показателя и в конце проверяйте на настоящем экране.'
      ],
      hi: [
        'इंटरफ़ेस चौदह भाषाओं में उपलब्ध है, इनमें से कुछ मशीनी अनुवाद हैं। सुधार मैं खुशी से लेता हूँ।',
        'रंगों के नाम api.color.pizza से आते हैं, जो किसी और की सेवा है। पेज खुलते ही Spectroton वहाँ मौजूदा रंग का नाम पूछ लेता है, और इसमें यह रंग मान उस सेवा तक जाता है। इंटरनेट के बिना केवल यही एक फ़ील्ड खाली रहता है, बाक़ी सबकी गणना आपके डिवाइस पर ही होती रहती है।',
        'पहली बार आने के बाद Spectroton बिना इंटरनेट के भी चलता है, बस रंगों के नाम की खोज नहीं चलती।',
        'हर रंग हर स्क्रीन पर दिखाया नहीं जा सकता। कठोरता से काट देने के बजाय Spectroton निकटतम संभव शेड पर चला जाता है और बता देता है कि कब किसी सीढ़ी को Display-P3 चाहिए और वह sRGB स्क्रीन पर अलग दिखेगी।',
        'कंट्रास्ट मान एक गणना है, छूट का परवाना नहीं: WCAG 2.2 और APCA एक ही जोड़ी को अलग-अलग आँकते हैं, ख़ासकर गहरी पृष्ठभूमि पर हल्के पाठ के मामले में। जहाँ यह मायने रखता हो, वहाँ दोनों पैमाने देखें और अंत में असली स्क्रीन पर जाँचें।'
      ],
      zh: [
        '界面支持十四种语言，其中一部分是机器翻译的。我很乐意接受指正。',
        '颜色名称来自 api.color.pizza，一个别人的服务。页面一打开，Spectroton 就会向它询问当前颜色的名字，这个颜色值因此会发给该服务。没有网络时只有这一个字段是空的，其余一切照旧在你的设备上计算。',
        '第一次访问之后，Spectroton 没有互联网也能运行，只有颜色名称搜索不行。',
        '不是每种颜色都能在每块屏幕上显示出来。Spectroton 不会硬生生截断，而是退到最接近的色调，并在某一级需要 Display-P3、在 sRGB 屏幕上会呈现得不一样时给出提示。',
        '对比度数值是一次计算，不是通行证：WCAG 2.2 和 APCA 对同一组搭配的评判并不相同，尤其是深色背景上的浅色文字。要紧的地方就两个标准都看一眼，最后再到真实屏幕上确认。'
      ],
      ja: [
        '画面は十四の言語で表示されます。一部は機械翻訳です。修正はいつでも歓迎します。',
        '色名は api.color.pizza という他社のサービスから来ています。ページを開いた時点で、Spectroton は現在の色の名前をそこに尋ねます。そのとき、この色の値がサービスに渡ります。ネットにつながっていないと、この欄だけが空のままになります。それ以外はすべて端末の中で計算され続けます。',
        '最初の訪問のあとは、Spectroton はインターネットなしでも動きます。色名の検索だけは別です。',
        'どの色もどの画面で出せるわけではありません。Spectroton は乱暴に切り捨てるのではなく、出せるいちばん近い色に寄せ、ある段階が Display-P3 を必要としていて sRGB の画面では違って見えることを知らせます。',
        'コントラスト値は計算であって、お墨付きではありません: WCAG 2.2 と APCA は同じ組み合わせを違うふうに評価します。とくに暗い背景に明るい文字の場合はそうです。大事なところでは両方の尺度を見て、最後は実際の画面で確かめてください。'
      ],
      ko: [
        '화면은 열네 개 언어로 나옵니다. 그 가운데 일부는 기계 번역입니다. 수정 제안은 기꺼이 받습니다.',
        '색 이름은 외부 서비스인 api.color.pizza에서 옵니다. Spectroton은 페이지를 열자마자 현재 색의 이름을 그곳에 묻고, 그때 이 색 값이 그 서비스로 갑니다. 네트워크가 없으면 이 칸 하나만 비어 있고, 나머지는 모두 기기에서 계속 계산됩니다.',
        '첫 방문 뒤에는 Spectroton도 인터넷 없이 돌아갑니다. 색 이름 검색만 예외입니다.',
        '모든 색을 모든 화면에서 보여 줄 수 있는 것은 아닙니다. Spectroton은 딱 잘라 버리는 대신 가장 가까운 색조로 비켜 가고, 어떤 단계가 Display-P3를 필요로 해서 sRGB 화면에서는 다르게 보인다는 점을 알려 줍니다.',
        '대비 값은 계산일 뿐 보증서가 아닙니다: WCAG 2.2와 APCA는 같은 조합을 다르게 평가하며, 특히 어두운 바탕의 밝은 글자에서 그렇습니다. 중요한 자리라면 두 척도를 모두 살펴보고, 마지막에는 실제 화면에서 확인하세요.'
      ]
    },
    docs: {
      de: 'https://github.com/Dennismit2n/spectroton/blob/main/README.md',
      en: 'https://github.com/Dennismit2n/spectroton/blob/main/README.md',
      es: 'https://github.com/Dennismit2n/spectroton/blob/main/README.md',
      fr: 'https://github.com/Dennismit2n/spectroton/blob/main/README.md',
      it: 'https://github.com/Dennismit2n/spectroton/blob/main/README.md',
      nl: 'https://github.com/Dennismit2n/spectroton/blob/main/README.md',
      pl: 'https://github.com/Dennismit2n/spectroton/blob/main/README.md',
      pt: 'https://github.com/Dennismit2n/spectroton/blob/main/README.md',
      tr: 'https://github.com/Dennismit2n/spectroton/blob/main/README.md',
      ru: 'https://github.com/Dennismit2n/spectroton/blob/main/README.md',
      hi: 'https://github.com/Dennismit2n/spectroton/blob/main/README.md',
      zh: 'https://github.com/Dennismit2n/spectroton/blob/main/README.md',
      ja: 'https://github.com/Dennismit2n/spectroton/blob/main/README.md',
      ko: 'https://github.com/Dennismit2n/spectroton/blob/main/README.md'
    }
  },

  collective: {
    purpose: {
      de: 'Wer schuldet wem was nach Urlaub, Ferienhaus, Festival oder Restaurantabend? Die Abrechnung steckt komprimiert im Link, die anderen brauchen weder Konto noch App, um sie zu sehen.',
      en: 'Who owes whom what after a vacation, a rented house, a festival or a dinner out? The ledger is compressed into the link itself, and nobody else needs an account or an app to open it.',
      es: '¿Quién le debe qué a quién después de un viaje, una casa rural, un festival o una cena en un restaurante? La cuenta va comprimida dentro del enlace, y los demás no necesitan registrarse ni instalar una aplicación para verla.',
      fr: 'Qui doit quoi à qui après des vacances, une location de vacances, un festival ou une soirée au restaurant ? Le décompte tient, compressé, dans le lien, et les autres n’ont besoin ni de compte ni d’application pour le voir.',
      it: 'Chi deve cosa a chi dopo una vacanza, una casa in affitto, un festival o una serata al ristorante? Il conteggio è compresso nel link, e gli altri non hanno bisogno né di un account né di un’app per vederlo.',
      nl: 'Wie is wie wat schuldig na een vakantie, een vakantiehuis, een festival of een avond uit eten? De afrekening zit gecomprimeerd in de link, en de anderen hebben geen account en geen app nodig om hem te bekijken.',
      pl: 'Kto komu ile jest winien po urlopie, domku wakacyjnym, festiwalu albo wieczorze w restauracji? Rozliczenie tkwi skompresowane w linku, a pozostali nie potrzebują ani konta, ani aplikacji, żeby je zobaczyć.',
      pt: 'Quem deve o quê a quem depois das férias, da casa alugada, do festival ou do jantar fora? A conta vai comprimida dentro do link, e os outros não precisam nem de conta nem de aplicativo para ver.',
      tr: 'Tatilden, kiralık evden, festivalden ya da restoran akşamından sonra kim kime ne borçlu? Hesaplaşma sıkıştırılmış hâlde bağlantının içinde durur ve diğerlerinin onu görmek için ne bir hesaba ne de bir uygulamaya ihtiyacı vardır.',
      ru: 'Кто кому сколько должен после отпуска, аренды загородного дома, фестиваля или ужина в ресторане? Расчёт лежит в сжатом виде в самой ссылке, и остальным не нужны ни аккаунт, ни приложение, чтобы его увидеть.',
      hi: 'छुट्टी, किराए के घर, फ़ेस्टिवल या रेस्तराँ की शाम के बाद किसे किसको क्या देना है? पूरा हिसाब संपीड़ित रूप में लिंक में ही रहता है, और बाक़ी लोगों को उसे देखने के लिए न खाता चाहिए, न ऐप।',
      zh: '旅行、度假屋、音乐节或者一顿餐厅晚饭之后，谁欠谁多少？整份账目压缩在链接里，别人既不需要账号也不需要应用就能看到它。',
      ja: '旅行、貸別荘、フェス、外食の夜のあとで、誰が誰にいくら払うのか？ 精算の中身は圧縮されてリンクの中に入っていて、ほかの人はそれを見るのに、アカウントもアプリも必要ありません。',
      ko: '여행, 별장, 축제, 저녁 식사가 끝난 뒤 누가 누구에게 얼마를 빚졌는지 정리합니다. 정산 내용은 압축되어 링크 안에 들어 있고, 다른 사람들은 그것을 보려고 계정도 앱도 필요하지 않습니다.'
    },
    shots: [
      {
        file: 'collective-en.webp', w: 1577, h: 1438,
        alt: {
          de: 'Collective-Calc mit einer eingetragenen Ausgabe: oben die Personen der Runde, darunter die Liste der Ausgaben, unten die Eingabezeile, die „1234,50“ als 1.234,50 € liest.',
          en: 'Collective-Calc with one expense entered: the people in the group at the top, the list of expenses below, and at the bottom the input line, which reads “1234,50” as €1,234.50.',
          es: 'Collective-Calc con un gasto anotado: arriba, las personas del grupo, debajo, la lista de gastos, y abajo del todo la línea de entrada, que interpreta «1234,50» como 1234,50 €.',
          fr: 'Collective-Calc avec une dépense saisie : en haut, les personnes du groupe, en dessous, la liste des dépenses, et tout en bas la ligne de saisie, qui interprète « 1234,50 » comme 1 234,50 €.',
          it: 'Collective-Calc con una spesa inserita: in alto le persone del gruppo, sotto l’elenco delle spese e in fondo la riga di inserimento, che interpreta «1234,50» come 1234,50 €.',
          nl: 'Collective-Calc met één ingevoerde uitgave: bovenaan de mensen in de groep, daaronder de lijst met uitgaven en onderaan de invoerregel, die “1234,50” leest als € 1.234,50.',
          pl: 'Collective-Calc z jednym wpisanym wydatkiem: na górze osoby z grupy, pod nimi lista wydatków, a na dole wiersz do wpisywania kwot, który odczytuje „1234,50” jako 1234,50 €.',
          pt: 'O Collective-Calc com uma despesa registrada: no topo, as pessoas do grupo, depois, a lista de despesas, e embaixo a linha para registrar despesas, que lê «1234,50» como 1234,50 €.',
          tr: 'Bir harcama girilmiş Collective-Calc: üstte gruptaki kişiler, altında harcama listesi, en altta da “1234,50” yazısını €1.234,50 olarak okuyan giriş satırı.',
          ru: 'Collective-Calc с одним внесённым расходом: вверху участники, ниже список расходов, а в самом низу строка ввода, которая понимает «1234,50» как 1 234,50 €.',
          hi: 'एक दर्ज खर्च के साथ Collective-Calc: ऊपर समूह के लोग, उसके नीचे खर्चों की सूची, और सबसे नीचे इनपुट पंक्ति, जो “1234,50” को €1,234.50 के रूप में पढ़ती है।',
          zh: '已录入一笔支出的 Collective-Calc：上方是参加的成员，下面是支出列表，最底部是输入栏，它把“1234,50”识别为 €1,234.50。',
          ja: '支出を1件入力した Collective-Calc: 上に参加者、その下に支出の一覧、いちばん下には「1234,50」を €1,234.50 と読み取った入力欄。',
          ko: '지출 한 건을 입력한 Collective-Calc: 위에는 함께하는 사람들, 그 아래에는 지출 목록, 맨 아래에는 “1234,50”을 €1,234.50으로 읽는 입력 줄.'
        }
      }
    ],
    steps: {
      de: [
        'Namen anlegen und Ausgaben eintragen: Betrag, Zweck, wer bezahlt hat und wie geteilt wird (zu gleichen Teilen, nach Anteilen, in Prozent oder mit genauen Beträgen).',
        'Das Ergebnis zeigt die Salden und die vorgeschlagenen Überweisungen. Schon Bezahltes trägst du als Rückzahlung nach. Das verändert die Salden, zählt aber nicht in die Gesamtausgaben.',
        '„Ergebnis teilen“ verschickt die Übersicht zum Ansehen, „Abrechnung übergeben“ den ganzen Anlass zum Weiterrechnen.'
      ],
      en: [
        'Add the names and enter expenses: amount, purpose, who paid, and how it splits (evenly, by shares, by percentage or with exact amounts).',
        'The result shows the balances and the suggested transfers. Anything already paid you add as a repayment. It changes the balances but does not count toward total spending.',
        '“Share result” sends the overview to look at, “hand over ledger” sends the whole event so someone else can carry on.'
      ],
      es: [
        'Crea los nombres y anota los gastos: importe, concepto, quién ha pagado y cómo se reparte (a partes iguales, por participaciones, en porcentaje o con importes exactos).',
        'El resultado muestra los saldos y las transferencias propuestas. Lo ya pagado lo añades después como devolución. Cambia los saldos, pero no cuenta en el gasto total.',
        '«Compartir resultado» envía el resumen para mirarlo, «Entregar la cuenta» envía el evento entero para seguir calculando.'
      ],
      fr: [
        'Créer les noms et saisir les dépenses : montant, objet, qui a payé et comment on partage (à parts égales, par quotes-parts, en pourcentage ou avec des montants exacts).',
        'Le résultat montre les soldes et les virements proposés. Ce qui a déjà été payé, vous l’ajoutez après coup comme remboursement. Cela change les soldes, mais ne compte pas dans les dépenses totales.',
        '« Partager le résultat » envoie l’aperçu à consulter, « Transmettre le décompte » envoie l’événement entier pour continuer à compter.'
      ],
      it: [
        'Crea i nomi e inserisci le spese: importo, motivo, chi ha pagato e come si divide (in parti uguali, per quote, in percentuale o con importi esatti).',
        'Il risultato mostra i saldi e i bonifici proposti. Quello che è già stato pagato lo aggiungi come rimborso. Cambia i saldi, ma non conta nella spesa totale.',
        '«Condividi il risultato» manda il riepilogo da guardare, «Consegna il conteggio» manda l’intero evento per continuare a calcolare.'
      ],
      nl: [
        'Maak namen aan en voer uitgaven in: bedrag, doel, wie betaald heeft en hoe er gedeeld wordt (in gelijke delen, naar aandelen, in procenten of met exacte bedragen).',
        'Het resultaat laat de saldi en de voorgestelde overboekingen zien. Wat al betaald is, voeg je achteraf toe als terugbetaling. Het verandert de saldi, maar telt niet mee in de totale uitgaven.',
        '“Resultaat delen” verstuurt het overzicht om te bekijken, “Afrekening overdragen” de hele gebeurtenis om verder te rekenen.'
      ],
      pl: [
        'Dodać imiona i wpisać wydatki: kwota, cel, kto zapłacił i jak się dzieli (po równo, według udziałów, w procentach albo dokładnymi kwotami).',
        'Wynik pokazuje salda i proponowane przelewy. To, co już zapłacono, dopisujesz jako spłatę. Zmienia ona salda, ale nie liczy się do sumy wydatków.',
        '„Udostępnij wynik” wysyła zestawienie do obejrzenia, „Przekaż rozliczenie” wysyła całe wydarzenie do dalszego liczenia.'
      ],
      pt: [
        'Criar os nomes e registrar as despesas: valor, motivo, quem pagou e como se divide (em partes iguais, por cotas, em porcentagem ou com valores exatos).',
        'O resultado mostra os saldos e as transferências sugeridas. O que já foi pago você registra depois como reembolso. Isso altera os saldos, mas não conta para as despesas totais.',
        '«Compartilhar o resultado» envia o resumo para ser visto, «Entregar as contas» envia o evento inteiro para alguém continuar calculando.'
      ],
      tr: [
        'Adları ekleyin ve harcamaları girin: tutar, amaç, kimin ödediği ve nasıl paylaşılacağı (eşit olarak, paylara göre, yüzdeyle ya da tam tutarlarla).',
        'Sonuç, bakiyeleri ve önerilen havaleleri gösterir. Önceden ödenmiş olanı geri ödeme olarak eklersiniz. Bu, bakiyeleri değiştirir ama toplam harcamaya sayılmaz.',
        '“Sonucu paylaş”, genel görünümü görülmek üzere gönderir, “Hesabı devret” ise üzerine hesaplamaya devam edilsin diye bütün etkinliği gönderir.'
      ],
      ru: [
        'Заведите имена и внесите расходы: сумму, назначение, кто платил и как делится (поровну, по долям, в процентах или точными суммами).',
        'Результат показывает сальдо и предлагаемые переводы. Уже оплаченное вы вносите как возврат. Оно меняет сальдо, но не засчитывается в общие расходы.',
        '«Поделиться итогом» отправляет обзор для просмотра, а «Передать расчёт» отправляет всё событие целиком, чтобы считать дальше.'
      ],
      hi: [
        'नाम जोड़ें और खर्च दर्ज करें: रकम, मक़सद, किसने चुकाया, और बँटवारा कैसे होगा (बराबर हिस्सों में, हिस्सों के अनुसार, प्रतिशत में या सटीक रकम के साथ)।',
        'नतीजा शेष रकमें और सुझाए गए ट्रांसफ़र दिखाता है। जो पहले ही चुकाया जा चुका है, उसे आप वापसी भुगतान के रूप में बाद में दर्ज करते हैं। वह शेष रकमों को बदलता है, पर कुल खर्च में नहीं गिना जाता।',
        '“नतीजा साझा करें” अवलोकन को देखने के लिए भेजता है, “हिसाब सौंपें” पूरे आयोजन को आगे हिसाब करते रहने के लिए।'
      ],
      zh: [
        '先录入参与者的名字，再逐笔记下开销：金额、用途、谁付的钱，以及怎么分（平均分、按份额、按百分比，或者用精确金额）。',
        '结果会显示各人的余额和建议的转账。已经付过的钱，你补录成一笔还款。它会改变余额，但不计入总开销。',
        '“分享结果”发出去的是供查看的总览，“移交账目”发出去的则是整个活动，好让别人接着算。'
      ],
      ja: [
        '名前を登録して支出を入力します: 金額、用途、誰が払ったか、どう分けるか（全員で等分、取り分、パーセント、または金額を個別に）。',
        '結果には残高と、提案された送金が出ます。すでに払ったものは返済としてあとから書き加えます。残高は変わりますが、支出の合計には数えられません。',
        '「結果を共有」は見てもらうための概要を送り、「精算をまるごと渡す」は続けて計算してもらうためにイベント全体を送ります。'
      ],
      ko: [
        '참가자 이름을 등록하고 지출을 적습니다: 금액, 용도, 누가 냈는지, 그리고 어떻게 나눌지(균등하게, 비율로, 퍼센트로, 또는 정확한 금액으로).',
        '결과에는 잔액과 제안된 송금이 나옵니다. 이미 지불한 것은 되갚기로 적어 넣습니다. 그러면 잔액은 바뀌지만 총지출에는 들어가지 않습니다.',
        '“결과 공유”는 보기용 개요를 보내고, “정산 전체 넘기기”는 이어서 계산할 수 있도록 행사 전체를 보냅니다.'
      ]
    },
    pitfalls: {
      de: [
        'Der Link ist komprimiert, aber nicht verschlüsselt. Wer ihn hat, sieht alles, und der Messenger, über den du ihn schickst, transportiert ihn mit.',
        'Die Anlässe liegen im Speicher deines Browsers, nicht in einer Wolke. Da Safari diesen Speicher nach etwa einer Woche ohne Besuch aufräumt, bittet die App ab der fünften Ausgabe um eine Sicherung.',
        'Währungen ohne Untereinheit (Yen, Won, Forint) kann das Werkzeug nicht rechnen, obwohl es die Oberfläche auf Japanisch und Koreanisch gibt.',
        'Ältere Browser (Safari vor 16.4, Firefox vor 113) können die Teilen-Links weder erzeugen noch öffnen.'
      ],
      en: [
        'The link is compressed but not encrypted. Anyone holding it sees everything, and the messenger you send it through carries it along.',
        'Your events live in your browser’s storage, not in a cloud. Safari clears that storage after roughly a week without a visit, which is why the app asks for a backup from the fifth expense onward.',
        'Currencies without a subunit (yen, won, forint) cannot be calculated, even though the interface exists in Japanese and Korean.',
        'Older browsers (Safari before 16.4, Firefox before 113) can neither create nor open the sharing links.'
      ],
      es: [
        'El enlace está comprimido, pero no cifrado. Quien lo tenga lo ve todo, y la aplicación de mensajería por la que lo envías lo transporta consigo.',
        'Los eventos están en el almacenamiento de tu navegador, no en una nube. Como Safari limpia ese almacenamiento al cabo de aproximadamente una semana sin visitas, la aplicación pide una copia de seguridad a partir del quinto gasto.',
        'Las monedas sin subunidad (yen, won, forinto) la herramienta no las sabe calcular, aunque la interfaz exista en japonés y en coreano.',
        'Los navegadores antiguos (Safari anterior a 16.4, Firefox anterior a 113) no pueden ni crear ni abrir los enlaces para compartir.'
      ],
      fr: [
        'Le lien est compressé, mais pas chiffré. Quiconque l’a voit tout, et la messagerie par laquelle vous l’envoyez le transporte aussi.',
        'Les événements se trouvent dans la mémoire de votre navigateur, pas dans le cloud. Comme Safari fait le ménage dans cette mémoire après environ une semaine sans visite, l’application demande une sauvegarde à partir de la cinquième dépense.',
        'Les monnaies sans subdivision (yen, won, forint) ne peuvent pas être calculées par l’outil, bien que l’interface existe en japonais et en coréen.',
        'Les navigateurs plus anciens (Safari avant 16.4, Firefox avant 113) ne peuvent ni créer ni ouvrir les liens de partage.'
      ],
      it: [
        'Il link è compresso, ma non cifrato. Chi ce l’ha vede tutto, e il messenger con cui lo invii se lo porta dietro.',
        'Gli eventi si trovano nella memoria del tuo browser, non nel cloud. Siccome Safari ripulisce questa memoria dopo circa una settimana senza visite, dalla quinta spesa in poi l’app chiede una copia di sicurezza.',
        'Le valute senza sottounità (yen, won, fiorino ungherese) lo strumento non le sa calcolare, anche se l’interfaccia esiste in giapponese e in coreano.',
        'I browser più vecchi (Safari prima della 16.4, Firefox prima della 113) non riescono né a creare né ad aprire i link di condivisione.'
      ],
      nl: [
        'De link is gecomprimeerd, maar niet versleuteld. Wie hem heeft, ziet alles, en de messenger waarmee je hem verstuurt, vervoert hem mee.',
        'De gebeurtenissen staan in de opslag van je browser, niet in een wolk. Omdat Safari die opslag na ongeveer een week zonder bezoek opruimt, vraagt de app vanaf de vijfde uitgave om een reservekopie.',
        'Valuta zonder onderverdeling (yen, won, forint) kan de tool niet verwerken, hoewel de interface er in het Japans en het Koreaans is.',
        'Oudere browsers (Safari voor 16.4, Firefox voor 113) kunnen de deellinks niet maken en niet openen.'
      ],
      pl: [
        'Link jest skompresowany, ale nie zaszyfrowany. Kto go ma, widzi wszystko, a komunikator, przez który go wysyłasz, przenosi go razem z treścią.',
        'Wydarzenia są w pamięci twojej przeglądarki, nie w chmurze. Ponieważ Safari czyści tę pamięć po mniej więcej tygodniu bez wizyty, od piątego wydatku aplikacja prosi o kopię zapasową.',
        'Walut bez jednostki podrzędnej (jena, wona, forinta) narzędzie nie potrafi policzyć, mimo że interfejs istnieje po japońsku i koreańsku.',
        'Starsze przeglądarki (Safari przed 16.4, Firefox przed 113) nie potrafią linków do udostępniania ani utworzyć, ani otworzyć.'
      ],
      pt: [
        'O link é comprimido, mas não criptografado. Quem tiver o link vê tudo, e o aplicativo de mensagens pelo qual você envia também leva o link junto.',
        'Os eventos ficam no armazenamento do seu navegador, não numa nuvem. Como o Safari limpa esse armazenamento depois de mais ou menos uma semana sem visitas, a partir da quinta despesa o aplicativo pede uma cópia de segurança.',
        'Moedas sem subunidade (iene, won, forint) a ferramenta não consegue calcular, apesar de a interface existir em japonês e coreano.',
        'Navegadores mais antigos (Safari anterior ao 16.4, Firefox anterior ao 113) não conseguem nem criar nem abrir os links de compartilhamento.'
      ],
      tr: [
        'Bağlantı sıkıştırılmıştır ama şifrelenmiş değildir. Elinde tutan her şeyi görür ve onu gönderdiğiniz mesajlaşma uygulaması da onu taşır.',
        'Etkinlikler bir bulutta değil, tarayıcınızın yerel deposunda durur. Safari bu depoyu yaklaşık bir hafta ziyaret edilmezse temizlediği için uygulama beşinci harcamadan itibaren bir yedek ister.',
        'Alt birimi olmayan para birimlerini (yen, won, forint) bu araç hesaplayamaz, arayüzü Japonca ve Korece olsa bile.',
        'Eski tarayıcılar (16.4’ten önceki Safari, 113’ten önceki Firefox) paylaşım bağlantılarını ne oluşturabilir ne de açabilir.'
      ],
      ru: [
        'Ссылка сжата, но не зашифрована. У кого она есть, тот видит всё, и мессенджер, через который вы её отправляете, переносит её вместе с содержимым.',
        'Ваши события хранятся в памяти браузера, а не в облаке. Safari очищает это хранилище примерно через неделю без посещений, поэтому начиная с пятого расхода приложение просит сделать резервную копию.',
        'Валюты без разменной единицы (иена, вона, форинт) инструмент считать не умеет, хотя интерфейс есть на японском и корейском.',
        'Старые браузеры (Safari до 16.4, Firefox до 113) не могут ни создавать ссылки для передачи, ни открывать их.'
      ],
      hi: [
        'लिंक संपीड़ित है, पर एन्क्रिप्टेड नहीं। जिसके पास वह है, वह सब कुछ देख लेता है, और जिस मैसेंजर से आप उसे भेजते हैं, वह उसे साथ ढोता है।',
        'आयोजन आपके ब्राउज़र की मेमोरी में रहते हैं, किसी क्लाउड में नहीं। बिना किसी विज़िट के लगभग एक हफ़्ते बाद Safari इस मेमोरी को साफ़ कर देता है, इसीलिए ऐप पाँचवें खर्च से आगे बैकअप के लिए कहती है।',
        'जिन मुद्राओं में उप-इकाई नहीं होती (येन, वॉन, फ़ोरिंट), उनका हिसाब यह औज़ार नहीं कर सकता, हालाँकि इसका इंटरफ़ेस जापानी और कोरियाई में भी है।',
        'पुराने ब्राउज़र (16.4 से पहले का Safari, 113 से पहले का Firefox) साझा करने वाले लिंक न बना सकते हैं, न खोल सकते हैं।'
      ],
      zh: [
        '链接是压缩过的，但没有加密。谁拿到它，谁就能看到全部，而且你用来发送它的那个聊天软件也一并经手。',
        '这些活动存在你浏览器的存储里，不在云端。Safari 大约一周没有访问就会清理这块存储，所以从第五笔开销起，应用会请你做一次备份。',
        '没有辅币单位的货币（日元、韩元、福林）这个工具算不了，尽管界面本身有日语和韩语。',
        '较旧的浏览器（Safari 16.4 之前、Firefox 113 之前）既生成不了也打不开这些分享链接。'
      ],
      ja: [
        'リンクは圧縮されていますが、暗号化はされていません。持っている人には全部見えます。そして送るのに使うメッセンジャーも、それを一緒に運びます。',
        'イベントはブラウザーの保存領域にあり、クラウドにはありません。Safari は訪問がないと1週間ほどでこの保存領域を片付けます。だからアプリは5件目の支出からバックアップを勧めます。',
        '補助単位のない通貨（円、ウォン、フォリント）はこの道具では計算できません。画面は日本語と韓国語でも用意されているのですが。',
        '古いブラウザー（Safari 16.4 より前、Firefox 113 より前）では、共有リンクを作ることも開くこともできません。'
      ],
      ko: [
        '링크는 압축되어 있지만 암호화되어 있지는 않습니다. 링크를 가진 사람은 전부를 보게 되고, 그것을 보내는 메신저도 함께 나릅니다.',
        '행사 기록은 클라우드가 아니라 브라우저의 저장소에 있습니다. Safari는 방문 없이 일주일쯤 지나면 이 저장소를 정리합니다. 그래서 앱은 다섯 번째 지출부터 백업을 부탁합니다.',
        '이 도구는 보조 단위가 없는 통화(엔, 원, 포린트)를 계산하지 못합니다. 화면이 일본어와 한국어로 제공되는데도 그렇습니다.',
        '오래된 브라우저(16.4 이전의 Safari, 113 이전의 Firefox)는 공유 링크를 만들지도 열지도 못합니다.'
      ]
    },
    docs: {
      // Collective-Calc has no README.de.md; its single README is German.
      de: 'https://github.com/Dennismit2n/collective-calc/blob/main/README.md',
      en: 'https://github.com/Dennismit2n/collective-calc/blob/main/README.md',
      es: 'https://github.com/Dennismit2n/collective-calc/blob/main/README.md',
      fr: 'https://github.com/Dennismit2n/collective-calc/blob/main/README.md',
      it: 'https://github.com/Dennismit2n/collective-calc/blob/main/README.md',
      nl: 'https://github.com/Dennismit2n/collective-calc/blob/main/README.md',
      pl: 'https://github.com/Dennismit2n/collective-calc/blob/main/README.md',
      pt: 'https://github.com/Dennismit2n/collective-calc/blob/main/README.md',
      tr: 'https://github.com/Dennismit2n/collective-calc/blob/main/README.md',
      ru: 'https://github.com/Dennismit2n/collective-calc/blob/main/README.md',
      hi: 'https://github.com/Dennismit2n/collective-calc/blob/main/README.md',
      zh: 'https://github.com/Dennismit2n/collective-calc/blob/main/README.md',
      ja: 'https://github.com/Dennismit2n/collective-calc/blob/main/README.md',
      ko: 'https://github.com/Dennismit2n/collective-calc/blob/main/README.md'
    }
  },

  bigday: {
    purpose: {
      de: 'Ein Countdown auf Urlaub, Geburtstag oder Hochzeitstag, der als Link verschickt wird. Titel und Datum stehen im Link selbst, es gibt keine Datenbank, in der sie liegen könnten.',
      en: 'A countdown to a vacation, a birthday or an anniversary that travels as a link. Title and date live inside the link itself. There is no database they could sit in.',
      es: 'Una cuenta atrás para unas vacaciones, un cumpleaños o un aniversario, que se envía como enlace. El título y la fecha están en el propio enlace: no hay ninguna base de datos en la que pudieran estar.',
      fr: 'Un compte à rebours jusqu’aux vacances, à un anniversaire ou à une date de mariage, qui s’envoie sous forme de lien. Le titre et la date sont dans le lien lui-même, il n’y a pas de base de données où ils pourraient se trouver.',
      it: 'Un conto alla rovescia verso una vacanza, un compleanno o un anniversario, da inviare come link. Titolo e data sono nel link stesso: non c’è nessun database in cui potrebbero trovarsi.',
      nl: 'Een aftelklok naar een vakantie, verjaardag of trouwdag, die als link wordt verstuurd. Titel en datum staan in de link zelf, er is geen database waarin ze zouden kunnen staan.',
      pl: 'Odliczanie do urlopu, urodzin albo rocznicy ślubu, które wysyła się jako link. Tytuł i data są zapisane w samym linku, nie ma bazy danych, w której mogłyby się znajdować.',
      pt: 'Uma contagem regressiva para as férias, um aniversário ou um aniversário de casamento, que se envia como link. O título e a data ficam dentro do próprio link, e não existe nenhum banco de dados onde eles pudessem ficar.',
      tr: 'Tatile, doğum gününe ya da evlilik yıl dönümüne, bağlantı olarak gönderilen bir geri sayım. Başlık ve tarih bağlantının kendisinde durur, onları tutabilecek bir veritabanı yoktur.',
      ru: 'Обратный отсчёт до отпуска, дня рождения или годовщины свадьбы, который отправляется ссылкой. Название и дата записаны в самой ссылке, базы данных, в которой они могли бы лежать, нет.',
      hi: 'छुट्टी, जन्मदिन या सालगिरह तक की उलटी गिनती, जो लिंक के रूप में भेजी जाती है। शीर्षक और तारीख़ लिंक में ही रहते हैं, कोई डेटाबेस है ही नहीं जिसमें वे पड़े हो सकें।',
      zh: '一个指向假期、生日或纪念日的倒计时，以链接的形式发出去。标题和日期就写在链接本身里，没有哪个数据库可以装着它们。',
      ja: '休暇、誕生日、記念日までのカウントダウンを、リンクとして送ります。タイトルと日付はリンクそのものの中にあり、それらが置かれうるデータベースは存在しません。',
      ko: '휴가, 생일, 기념일까지의 카운트다운을 링크로 보냅니다. 제목과 날짜는 링크 자체에 들어 있고, 그것들이 놓일 데이터베이스가 아예 없습니다.'
    },
    shots: [
      {
        file: 'bigday-en.webp', w: 1147, h: 1435,
        alt: {
          de: 'bigday in der Stimmung Neon: oben der laufende Zähler in Jahren, Tagen, Stunden, Minuten und Sekunden, darunter das Formular mit Titel, Datum, Uhrzeit, den neun Stimmungen und dem Link zum Teilen.',
          en: 'bigday in the Neon mood: the live counter in years, days, hours, minutes and seconds at the top, below it the form with title, date, time, the nine moods and the link to share.',
          es: 'bigday con el ambiente Neón: arriba, el contador en marcha en años, días, horas, minutos y segundos, y debajo el formulario con título, fecha, hora, los nueve ambientes y el enlace para compartir.',
          fr: 'bigday dans l’ambiance Néon : en haut, le compteur en direct, en ans, jours, heures, minutes et secondes, et en dessous le formulaire avec titre, date, heure, les neuf ambiances et le lien à partager.',
          it: 'bigday nell’atmosfera Neon: in alto il contatore in tempo reale in anni, giorni, ore, minuti e secondi, e sotto il modulo con titolo, data, ora, le nove atmosfere e il link da condividere.',
          nl: 'bigday in de sfeer Neon: bovenaan de lopende teller in jaren, dagen, uren, minuten en seconden, daaronder het formulier met titel, datum, tijd, de negen sferen en de link om te delen.',
          pl: 'bigday w nastroju Neon: na górze licznik na żywo w latach, dniach, godzinach, minutach i sekundach, pod nim formularz z tytułem, datą, godziną, dziewięcioma nastrojami i linkiem do udostępnienia.',
          pt: 'O bigday no clima Neon: em cima, o contador em tempo real em anos, dias, horas, minutos e segundos, e embaixo o formulário com título, data, hora, os nove climas e o link para compartilhar.',
          tr: 'Neon tarzında bigday: üstte yıl, gün, saat, dakika ve saniye cinsinden canlı sayaç, altında da başlık, tarih, saat, dokuz tarz ve paylaşma bağlantısıyla form.',
          ru: 'bigday в настроении «Неон»: вверху живой счётчик в годах, днях, часах, минутах и секундах, ниже форма с названием, датой, временем, девятью настроениями и ссылкой, чтобы поделиться.',
          hi: 'नियॉन अंदाज़ में bigday: ऊपर सालों, दिनों, घंटों, मिनटों और सेकंडों में चलता काउंटर, उसके नीचे शीर्षक, तारीख़, समय, नौ अंदाज़ों और साझा करने के लिंक वाला फ़ॉर्म।',
          zh: '氛围为霓虹的 bigday：上方是按年、天、小时、分钟和秒实时跳动的计数器，下面是表单，含标题、日期、时间、九种氛围和分享链接。',
          ja: '雰囲気をネオンにした bigday: 上には年・日・時間・分・秒で刻々と進むカウンター、その下にタイトル、日付、時刻、9つの雰囲気、シェア用のリンクを備えたフォーム。',
          ko: '네온 분위기의 bigday: 위에는 년, 일, 시간, 분, 초 단위로 실시간 흘러가는 카운터, 그 아래에는 제목, 날짜, 시간, 아홉 가지 분위기, 공유 링크가 있는 입력 양식.'
        }
      }
    ],
    steps: {
      de: [
        'Titel und Datum eintragen, dazu wahlweise eine Uhrzeit und das Häkchen „jährlich wiederholen“.',
        'Eine der neun Stimmungen wählen. Sie bestimmt Farben, Titelschrift und Hintergrund.',
        'Link kopieren, QR-Code zeigen oder über das Teilen-Menü verschicken. Wer ihn öffnet, sieht genau diese Stimmung.'
      ],
      en: [
        'Enter a title and a date, optionally a time and the “repeat every year” checkbox.',
        'Pick one of the nine moods. It sets the colors, the display font and the background.',
        'Copy the link, show the QR code, or send it through the share menu. Whoever opens it sees exactly that mood.'
      ],
      es: [
        'Escribe el título y la fecha y, si quieres, una hora. También puedes marcar la casilla «Repetir cada año».',
        'Elige uno de los nueve ambientes. Determina los colores, la tipografía del título y el fondo.',
        'Copia el enlace, muestra el código QR o envíalo desde el menú de compartir. Quien lo abra verá exactamente ese ambiente.'
      ],
      fr: [
        'Saisir un titre et une date, éventuellement une heure, et cocher « Répéter chaque année » si besoin.',
        'Choisir l’une des neuf ambiances. Elle détermine les couleurs, la police du titre et l’arrière-plan.',
        'Copier le lien, montrer le code QR ou l’envoyer par le menu de partage. Qui l’ouvre voit exactement cette ambiance.'
      ],
      it: [
        'Inserisci titolo e data, se vuoi anche un orario, e spunta la casella «ripeti ogni anno».',
        'Scegli una delle nove atmosfere. È lei a stabilire colori, carattere del titolo e sfondo.',
        'Copia il link, mostra il codice QR oppure invialo tramite il menu di condivisione. Chi lo apre vede esattamente questa atmosfera.'
      ],
      nl: [
        'Vul titel en datum in, daarbij desgewenst een tijdstip en het vinkje “jaarlijks herhalen”.',
        'Kies een van de negen sferen. Die bepaalt kleuren, titelletter en achtergrond.',
        'Kopieer de link, toon de QR-code of verstuur hem via het deelmenu. Wie hem opent, ziet precies deze sfeer.'
      ],
      pl: [
        'Wpisać tytuł i datę, do tego opcjonalnie godzinę i pole wyboru „Powtarzaj co roku”.',
        'Wybrać jeden z dziewięciu nastrojów. Ustala on kolory, pismo tytułowe i tło.',
        'Skopiować link, pokazać kod QR albo wysłać przez menu udostępniania. Kto go otworzy, zobaczy dokładnie ten nastrój.'
      ],
      pt: [
        'Digitar o título e a data e, se quiser, uma hora e a opção «Repetir todo ano».',
        'Escolher um dos nove ambientes. É ele que define as cores, a fonte do título e o fundo.',
        'Copiar o link, mostrar o código QR ou enviar pelo menu de compartilhamento. Quem abrir vê exatamente esse ambiente.'
      ],
      tr: [
        'Başlık ve tarih girin, isterseniz bir saat ve “her yıl yinele” onay kutusu.',
        'Dokuz ruh hâlinden birini seçin. Renkleri, başlık yazı tipini ve arka planı o belirler.',
        'Bağlantıyı kopyalayın, QR kodu gösterin ya da paylaşım menüsünden gönderin. Açan kişi tam olarak bu ruh hâlini görür.'
      ],
      ru: [
        'Впишите название и дату, при желании укажите время и поставьте галочку «Повторять каждый год».',
        'Выберите одно из девяти настроений. Оно задаёт цвета, заголовочный шрифт и фон.',
        'Скопируйте ссылку, покажите QR-код или отправьте через меню «Поделиться». Кто её откроет, увидит ровно это настроение.'
      ],
      hi: [
        'शीर्षक और तारीख़ दर्ज करें, साथ में चाहें तो समय और “हर साल दोहराएँ” का चेकबॉक्स।',
        'नौ मिज़ाजों में से एक चुनें। वही रंग, शीर्षक का फ़ॉन्ट और पृष्ठभूमि तय करता है।',
        'लिंक कॉपी करें, QR कोड दिखाएँ या साझा करने के मेन्यू से भेजें। जो उसे खोलेगा, उसे ठीक यही मिज़ाज दिखेगा।'
      ],
      zh: [
        '填写标题和日期，另外可以选填一个时间，以及“每年重复”的勾选项。',
        '从九种氛围里选一种。它决定颜色、标题字体和背景。',
        '复制链接、显示二维码，或者通过分享菜单发出去。打开它的人看到的正是这种氛围。'
      ],
      ja: [
        'タイトルと日付を入力します。必要に応じて、時刻や「毎年繰り返す」のチェックも設定できます。',
        '9つの雰囲気からひとつ選びます。色、見出しの書体、背景がこれで決まります。',
        'リンクをコピーするか、QR コードを表示するか、共有メニューから送ります。開いた人には、まさにこの雰囲気が見えます。'
      ],
      ko: [
        '제목과 날짜를 적고, 원하면 시각과 “매년 반복” 체크 상자도 함께 지정합니다.',
        '아홉 가지 분위기 가운데 하나를 고릅니다. 분위기가 색, 제목 글꼴, 배경을 정합니다.',
        '링크를 복사하거나, QR 코드를 보여 주거나, 공유 메뉴로 보냅니다. 그것을 여는 사람은 바로 그 분위기를 보게 됩니다.'
      ]
    },
    pitfalls: {
      de: [
        'Der Link ist nicht verschlüsselt: Wer ihn hat, liest den Titel in der Adresszeile. Auch der Messenger, über den du ihn schickst, und dein Browserverlauf sehen ihn.',
        'Hell oder Dunkel ergibt sich aus der gewählten Stimmung. Einen eigenen Umschalter gibt es bei diesem Werkzeug nicht.',
        'Nach dem Zieltag zählt die Seite vorwärts weiter („seit dem großen Tag“). Verschickte Links bleiben also lebendig, statt ins Leere zu laufen.',
        'Der Teilen-Knopf erscheint nur, wo der Browser ihn anbietet, am Rechner also oft nicht. „Link kopieren“ gibt es dort trotzdem.'
      ],
      en: [
        'The link is not encrypted: anyone holding it reads the title in the address bar. So does the messenger you send it through, and your own browser history.',
        'Light or dark comes out of the mood you pick. This tool has no separate switch for it.',
        'After the big day the page counts forward (“since the big day”). Links you sent stay alive instead of running into nothing.',
        'The share button only appears where the browser offers it, so often not on a desktop. “Copy link” is there regardless.'
      ],
      es: [
        'El enlace no está cifrado: quien lo tenga lee el título en la barra de direcciones. También lo ven la aplicación de mensajería por la que lo envías y tu historial de navegación.',
        'Claro u oscuro se deduce del ambiente elegido. Esta herramienta no tiene un interruptor propio para eso.',
        'Pasado el día señalado, la página sigue contando hacia delante: «desde el gran día». Los enlaces enviados siguen vivos en vez de quedarse en nada.',
        'El botón de compartir solo aparece donde el navegador lo ofrece, así que en el ordenador muchas veces no. «Copiar enlace» está ahí de todos modos.'
      ],
      fr: [
        'Le lien n’est pas chiffré : quiconque l’a lit le titre dans la barre d’adresse. La messagerie par laquelle vous l’envoyez et l’historique de votre navigateur le voient aussi.',
        'Clair ou sombre découle de l’ambiance choisie. Cet outil ne possède pas son propre sélecteur.',
        'Après le jour visé, la page se met à compter dans l’autre sens (« depuis le grand jour »). Les liens envoyés restent donc vivants au lieu de tourner dans le vide.',
        'Le bouton de partage n’apparaît que là où le navigateur le propose, donc souvent pas sur ordinateur. « Copier le lien » y est malgré tout.'
      ],
      it: [
        'Il link non è cifrato: chi ce l’ha legge il titolo nella barra degli indirizzi. Lo vedono anche il messenger con cui lo invii e la cronologia del tuo browser.',
        'Chiaro o scuro deriva dall’atmosfera scelta. Questo strumento non ha un interruttore dedicato.',
        'Dopo la data stabilita la pagina continua a contare in avanti: «dal grande giorno». I link già inviati restano quindi vivi, invece di finire nel vuoto.',
        'Il pulsante di condivisione compare solo dove il browser lo offre, quindi sul computer spesso no. «Copia link» però lì c’è lo stesso.'
      ],
      nl: [
        'De link is niet versleuteld: wie hem heeft, leest de titel in de adresbalk. Ook de messenger waarmee je hem verstuurt en je browsergeschiedenis zien hem.',
        'Licht of donker volgt uit de gekozen sfeer. Een eigen schakelaar heeft deze tool niet.',
        'Na de doeldag telt de pagina vooruit verder (“sinds de grote dag”). Verstuurde links blijven dus leven in plaats van in het niets te lopen.',
        'De deelknop verschijnt alleen waar de browser hem aanbiedt, op de computer dus vaak niet. “Link kopiëren” is er daar hoe dan ook.'
      ],
      pl: [
        'Link nie jest zaszyfrowany: kto go ma, czyta tytuł w pasku adresu. Widzi go też komunikator, przez który go wysyłasz, i twoja historia przeglądarki.',
        'Jasny albo ciemny wynika z wybranego nastroju. Własnego przełącznika to narzędzie nie ma.',
        'Po dniu docelowym strona liczy dalej do przodu („od wielkiego dnia”). Wysłane linki zostają więc żywe, zamiast trafiać w pustkę.',
        'Przycisk udostępniania pojawia się tylko tam, gdzie przeglądarka go oferuje, czyli na komputerze często go nie ma. „Kopiuj link” jest tam mimo to dostępny.'
      ],
      pt: [
        'O link não é criptografado: quem tiver o link lê o título na barra de endereço. O aplicativo de mensagens pelo qual você envia e o histórico do seu navegador também veem o título.',
        'Claro ou escuro depende do ambiente escolhido. Esta ferramenta não tem um botão próprio para isso.',
        'Depois do dia marcado, a página continua contando para a frente («desde o grande dia»). Os links enviados continuam vivos, em vez de darem em nada.',
        'O botão de compartilhar só aparece onde o navegador oferece, então no computador muitas vezes não. «Copiar o link» existe lá do mesmo jeito.'
      ],
      tr: [
        'Bağlantı şifrelenmiş değildir: Elinde tutan, başlığı adres çubuğunda okur. Onu gönderdiğiniz mesajlaşma uygulaması ve kendi tarayıcı geçmişiniz de görür.',
        'Açık ya da koyu, seçtiğiniz ruh hâlinden çıkar. Bu araçta bunun için ayrı bir düğme yoktur.',
        'Hedef günün ardından sayfa ileriye doğru saymayı sürdürür (“büyük günden bu yana”). Gönderilmiş bağlantılar böylece boşa düşmek yerine canlı kalır.',
        'Paylaş düğmesi yalnızca tarayıcının onu sunduğu yerlerde görünür, yani bilgisayarda çoğu zaman görünmez. “Bağlantıyı kopyala” orada yine de vardır.'
      ],
      ru: [
        'Ссылка не зашифрована: у кого она есть, тот читает название в адресной строке. Видят его и мессенджер, через который вы её отправляете, и история вашего браузера.',
        'Светлое или тёмное оформление зависит от выбранного настроения. Отдельного переключателя у этого инструмента нет.',
        'После целевого дня страница продолжает считать вперёд («с того самого дня»). Отправленные ссылки, таким образом, остаются живыми, а не уходят в пустоту.',
        'Кнопка «Поделиться» появляется только там, где браузер её предлагает, то есть на компьютере её часто нет. «Скопировать ссылку» там есть в любом случае.'
      ],
      hi: [
        'लिंक एन्क्रिप्टेड नहीं है: जिसके पास वह है, वह पता-पट्टी में शीर्षक पढ़ लेता है। जिस मैसेंजर से आप उसे भेजते हैं और आपका अपना ब्राउज़र इतिहास भी उसे देखते हैं।',
        'हल्की या गहरी थीम चुने हुए मिज़ाज से तय होती है। इस औज़ार में उसके लिए अलग स्विच नहीं है।',
        'लक्ष्य दिन के बाद पेज आगे की ओर गिनता रहता है (“बड़े दिन के बाद से”)। भेजे हुए लिंक इसलिए ज़िंदा रहते हैं, ख़ाली में नहीं चले जाते।',
        'साझा करने का बटन केवल वहीं दिखता है जहाँ ब्राउज़र उसे देता है, इसलिए कंप्यूटर पर अक्सर नहीं दिखता। “लिंक कॉपी करें” वहाँ फिर भी मौजूद रहता है।'
      ],
      zh: [
        '链接没有加密：谁拿到它，谁就能在地址栏里读到标题。你用来发送它的聊天软件，还有你自己的浏览器历史，也都看得到。',
        '浅色还是深色，取决于你选的氛围。这个工具没有单独的切换开关。',
        '过了目标日之后，页面会继续往前数（“自那个大日子以来”）。所以发出去的链接不会落空，而是继续活着。',
        '分享按钮只在浏览器提供它的地方出现，所以在电脑上常常没有。“复制链接”在那里照样有。'
      ],
      ja: [
        'リンクは暗号化されていません: 持っている人はアドレス欄でタイトルを読めます。送るのに使うメッセンジャーも、自分のブラウザーの履歴も、それを見ています。',
        'ライトかダークかは選んだ雰囲気から決まります。この道具には専用の切り替えはありません。',
        '目標の日を過ぎても、ページはそのまま経過日数を数え続けます（「あの日から」）。送ったリンクは空振りにならず、生き続けます。',
        '共有ボタンはブラウザーが用意している場所にだけ現れます。パソコンでは出ないことが多いです。「リンクをコピー」はそこでも使えます。'
      ],
      ko: [
        '링크는 암호화되어 있지 않습니다: 링크를 가진 사람은 주소 표시줄에서 제목을 읽습니다. 그것을 보내는 메신저와 내 브라우저 기록도 마찬가지로 봅니다.',
        '라이트냐 다크냐는 고른 분위기에서 정해집니다. 이 도구에는 따로 전환 스위치가 없습니다.',
        '목표일이 지나면 페이지는 계속 앞으로 셉니다(“그날로부터”). 그래서 보낸 링크는 허공으로 흘러가지 않고 살아 있습니다.',
        '공유 버튼은 브라우저가 제공하는 곳에서만 나타납니다. 그래서 컴퓨터에서는 없는 경우가 많습니다. “링크 복사”는 그런 곳에서도 있습니다.'
      ]
    },
    docs: {
      de: 'https://github.com/Dennismit2n/bigday/blob/main/README.de.md',
      en: 'https://github.com/Dennismit2n/bigday/blob/main/README.md',
      es: 'https://github.com/Dennismit2n/bigday/blob/main/README.md',
      fr: 'https://github.com/Dennismit2n/bigday/blob/main/README.md',
      it: 'https://github.com/Dennismit2n/bigday/blob/main/README.md',
      nl: 'https://github.com/Dennismit2n/bigday/blob/main/README.md',
      pl: 'https://github.com/Dennismit2n/bigday/blob/main/README.md',
      pt: 'https://github.com/Dennismit2n/bigday/blob/main/README.md',
      tr: 'https://github.com/Dennismit2n/bigday/blob/main/README.md',
      ru: 'https://github.com/Dennismit2n/bigday/blob/main/README.md',
      hi: 'https://github.com/Dennismit2n/bigday/blob/main/README.md',
      zh: 'https://github.com/Dennismit2n/bigday/blob/main/README.md',
      ja: 'https://github.com/Dennismit2n/bigday/blob/main/README.md',
      ko: 'https://github.com/Dennismit2n/bigday/blob/main/README.md'
    }
  },

  rad: {
    purpose: {
      de: 'Wenn sich niemand entscheiden will: Optionen eintippen, Rad drehen, fertig. Die App zieht mit dem Zufallsgenerator des Browsers, bevor sich das Rad überhaupt bewegt. Die Animation zeigt das Ergebnis, sie erzeugt es nicht.',
      en: 'When nobody wants to decide: type in the options, spin the wheel, done. The winner is drawn with the browser’s random generator before the wheel even moves. The animation shows the result, it does not create it.',
      es: 'Cuando nadie quiere decidir: escribe las opciones, gira la ruleta y listo. El sorteo se hace con el generador aleatorio del navegador antes incluso de que la ruleta se mueva: la animación muestra el resultado, no lo genera.',
      fr: 'Quand personne ne veut décider : taper les options, tourner la roue, c’est réglé. Le tirage se fait avec le générateur aléatoire du navigateur avant même que la roue ne bouge. L’animation montre le résultat, elle ne le produit pas.',
      it: 'Quando nessuno vuole decidere: scrivi le opzioni, gira la ruota, fatto. L’estrazione avviene con il generatore casuale del browser prima ancora che la ruota si muova: l’animazione mostra il risultato, non lo produce.',
      nl: 'Als niemand wil beslissen: opties intypen, rad draaien, klaar. Er wordt getrokken met de toevalsgenerator van de browser, voordat het rad zich ook maar beweegt. De animatie laat de uitkomst zien, ze maakt hem niet.',
      pl: 'Kiedy nikt nie chce decydować: wpisać opcje, zakręcić kołem, gotowe. Losowania dokonuje generator losowy przeglądarki, zanim koło w ogóle się poruszy. Animacja pokazuje wynik, nie tworzy go.',
      pt: 'Quando ninguém quer decidir: digitar as opções, girar a roda, pronto. O sorteio é feito com o gerador de números aleatórios do navegador antes mesmo de a roda se mexer. A animação mostra o resultado, ela não cria o resultado.',
      tr: 'Kimse karar vermek istemediğinde: Seçenekleri yazın, çarkı çevirin, bitti. Kazanan, çark daha kıpırdamadan tarayıcının rastgele sayı üreteciyle çekilir. Animasyon sonucu gösterir, onu üretmez.',
      ru: 'Когда никто не хочет решать: впишите варианты, крутите колесо, готово. Победителя определяет генератор случайных чисел браузера ещё до того, как колесо вообще тронется. Анимация показывает результат, а не создаёт его.',
      hi: 'जब कोई फ़ैसला नहीं करना चाहता: विकल्प टाइप करें, पहिया घुमाएँ, बस। विजेता ब्राउज़र के यादृच्छिक जनरेटर से निकाला जाता है, पहिए के हिलने से भी पहले। एनीमेशन नतीजा दिखाता है, बनाता नहीं।',
      zh: '当谁都不想做决定的时候：输入选项，转动转盘，完事。结果是在转盘还没开始动之前就用浏览器的随机数生成器抽出来的。动画只是展示结果，并不产生结果。',
      ja: '誰も決めたがらないときに: 選択肢を入力して、ルーレットを回して、おしまいです。当たりはルーレットが動き出す前にブラウザーの乱数生成器で引かれています。アニメーションは結果を見せるだけで、結果を作ってはいません。',
      ko: '아무도 결정하려 들지 않을 때: 선택지를 입력하고, 룰렛을 돌리면 끝입니다. 당첨은 룰렛이 움직이기도 전에 브라우저의 난수 생성기로 뽑습니다. 애니메이션은 결과를 보여 줄 뿐, 만들어 내지 않습니다.'
    },
    shots: [
      {
        file: 'rad-de.webp', w: 1584, h: 1439,
        alt: {
          de: 'Dreh das Rad mit sechs Optionen in der Farbwelt Neon: links das Rad mit Zeiger und dem Knopf zum Drehen, rechts Frage, Optionen, Schnellstart-Vorlagen und Farbwelten, darunter der Link zum Teilen.',
          en: 'Dreh das Rad with six options in the Neon colors: on the left the wheel with its pointer and the spin button, on the right question, options, quick-start presets and color sets, and below them the share link.',
          es: 'Dreh das Rad con seis opciones y los colores Neón: a la izquierda, la ruleta con su puntero y el botón para girarla, a la derecha, la pregunta, las opciones, las plantillas de inicio rápido y la elección de colores, y debajo el enlace para compartir.',
          fr: 'Dreh das Rad avec six options dans les couleurs Néon : à gauche, la roue avec son pointeur et le bouton pour la faire tourner, à droite, la question, les options, les modèles de démarrage rapide et le choix des couleurs, avec en dessous le lien de partage.',
          it: 'Dreh das Rad con sei opzioni nei colori Neon: a sinistra la ruota con l’indicatore e il pulsante per farla girare, a destra domanda, opzioni, modelli di avvio rapido e scelta dei colori, e sotto il link da condividere.',
          nl: 'Dreh das Rad met zes opties in de Neon-kleuren: links het rad met de wijzer en de knop om het te laten draaien, rechts vraag, opties, snelstart-sjablonen en kleurensets, met daaronder de link om te delen.',
          pl: 'Dreh das Rad z sześcioma opcjami w kolorach Neon: po lewej koło ze wskaźnikiem i przyciskiem do kręcenia, po prawej pytanie, opcje, szablony szybkiego startu i zestawy kolorów, a pod spodem link do udostępnienia.',
          pt: 'Dreh das Rad com seis opções nas cores Neon: à esquerda, a roda com o ponteiro e o botão para girar, à direita, a pergunta, as opções, os modelos de início rápido e os conjuntos de cores, com o link de compartilhamento embaixo.',
          tr: 'Neon renklerinde, altı seçenekli Dreh das Rad: solda ibresi ve çevirme düğmesiyle çark, sağda soru, seçenekler, hızlı başlangıç şablonları ve renkler, altında da paylaşma bağlantısı.',
          ru: 'Dreh das Rad с шестью вариантами в цветах «Неон»: слева колесо с указателем и кнопкой вращения, справа вопрос, варианты, шаблоны быстрого старта и цвета, а под ними ссылка, чтобы поделиться колесом.',
          hi: 'नियॉन रंगों में छह विकल्पों वाला Dreh das Rad: बाईं ओर सूचक और घुमाने के बटन के साथ पहिया, दाईं ओर सवाल, विकल्प, तुरंत शुरू करने के लिए तैयार सेट और रंग, और उनके नीचे साझा करने का लिंक।',
          zh: '有六个选项、配色为霓虹的 Dreh das Rad：左边是带指针的转盘和转动按钮，右边是问题、选项、快速开始预设和配色，下面是分享链接。',
          ja: '配色をネオンにし、選択肢を6つ入れた Dreh das Rad: 左に針の付いたルーレットと回すボタン、右に質問、選択肢、すぐに始められるプリセット、配色の選択、その下に共有用のリンク。',
          ko: '색상을 네온으로 하고 선택지 여섯 개를 넣은 Dreh das Rad: 왼쪽에는 바늘이 달린 룰렛과 돌리기 버튼, 오른쪽에는 질문, 선택지, 빠른 시작 프리셋, 색상 선택, 그 아래에 공유 링크.'
        }
      },
      {
        file: 'rad-dreh.webp', w: 360, h: 360, still: 'rad-dreh-still.webp',
        alt: {
          de: 'Ein Dreh am Rad mit sechs Essens-Optionen, der bei Pizza stehen bleibt: die Lampen am Rand gehen an und Konfetti fällt.',
          en: 'A spin of the wheel with six food options that stops on pizza: the lights around the rim come on and confetti falls.',
          es: 'Un giro de la ruleta con seis opciones de comida: se detiene en la pizza, se encienden las luces del borde y cae confeti.',
          fr: 'La roue tourne avec six options de repas et s’arrête sur la pizza : les lumières du pourtour s’allument et des confettis tombent.',
          it: 'Un giro di ruota con sei opzioni di cibo: si ferma sulla pizza, le luci lungo il bordo si accendono e cadono i coriandoli.',
          nl: 'Het rad met zes etensopties draait en blijft op pizza staan: de lampjes rond de rand gaan aan en er valt confetti.',
          pl: 'Koło z sześcioma opcjami jedzenia kręci się i zatrzymuje na pizzy: na obrzeżu zapalają się światełka i sypie się konfetti.',
          pt: 'A roda com seis opções de comida girando até parar na pizza: as luzes em volta do aro acendem e caem confetes.',
          tr: 'Altı yemek seçenekli çark dönüyor ve pizzada duruyor: kenardaki ışıklar yanıyor, konfeti yağıyor.',
          ru: 'Колесо с шестью вариантами еды крутится и останавливается на пицце: загораются огоньки по ободу и падает конфетти.',
          hi: 'खाने के छह विकल्पों वाला पहिया घूमकर पिज़्ज़ा पर रुकता है: किनारे की बत्तियाँ जल उठती हैं और कंफ़ेटी गिरती है।',
          zh: '写着六种食物的转盘转了一次，停在披萨上：边缘的一圈灯亮了起来，五彩纸屑纷纷飘落。',
          ja: '食べ物の選択肢6つでルーレットを回すと、ピザで止まります: 縁のライトが灯り、紙吹雪が舞い落ちます。',
          ko: '음식 선택지 여섯 개로 룰렛을 돌리자 피자에서 멈춥니다: 가장자리의 전구가 켜지고 색종이 조각이 흩날립니다.'
        }
      }
    ],
    steps: {
      de: [
        'Die Frage eintragen und die Optionen zeilenweise darunter. „Papa kocht x3“ belegt drei Felder statt einem.',
        'Auf „Drehen“ klicken, das Rad mit Maus oder Finger anwerfen, oder die Leertaste drücken.',
        'Den Gewinner vom Rad nehmen und weiterdrehen, so lost man eine ganze Reihenfolge aus. Oder den Link mit Frage und Optionen weitergeben.'
      ],
      en: [
        'Enter the question and the options, one per line. “Dad cooks x3” takes three slots instead of one.',
        'Click “spin”, flick the wheel with mouse or finger, or press the space bar.',
        'Take the winner off the wheel and keep spinning. That is how you draw a whole running order. Or pass on the link with question and options.'
      ],
      es: [
        'Escribe la pregunta y debajo las opciones, una por línea. «Papá cocina x3» ocupa tres casillas en vez de una.',
        'Haz clic en «Girar», lanza la ruleta con el ratón o con el dedo, o pulsa la barra espaciadora.',
        'Quita al ganador de la ruleta y sigue girando: así se sortea todo un orden. O pasa el enlace con la pregunta y las opciones.'
      ],
      fr: [
        'Saisir la question et, en dessous, les options ligne par ligne. « Papa cuisine x3 » occupe trois cases au lieu d’une.',
        'Cliquer sur « Tourner », lancer la roue à la souris ou au doigt, ou appuyer sur la barre d’espace.',
        'Retirer le gagnant de la roue et continuer à tourner, c’est ainsi qu’on tire au sort tout un ordre de passage. Ou transmettre le lien avec la question et les options.'
      ],
      it: [
        'Scrivi la domanda e sotto le opzioni, una per riga. «Papà cucina x3» occupa tre caselle invece di una.',
        'Fai clic su «Gira», lancia la ruota con il mouse o con il dito, oppure premi la barra spaziatrice.',
        'Togli il vincitore dalla ruota e continua a girare: così si sorteggia un ordine intero. Oppure passa ad altri il link con domanda e opzioni.'
      ],
      nl: [
        'Vul de vraag in en zet de opties er regel voor regel onder. “Papa kookt x3” bezet drie vakken in plaats van één.',
        'Klik op “Draaien”, zwengel het rad met muis of vinger aan, of druk op de spatiebalk.',
        'Haal de winnaar van het rad en draai verder, zo lot je een hele volgorde uit. Of geef de link met vraag en opties door.'
      ],
      pl: [
        'Wpisać pytanie, a pod nim opcje, po jednej w wierszu. „Tata gotuje x3” zajmuje trzy pola zamiast jednego.',
        'Kliknąć „Zakręć”, wprawić koło w ruch myszą albo palcem, albo nacisnąć spację.',
        'Zdjąć zwycięzcę z koła i kręcić dalej, tak losuje się całą kolejność. Albo przekazać dalej link z pytaniem i opcjami.'
      ],
      pt: [
        'Digitar a pergunta e, embaixo, as opções, uma por linha. «O pai cozinha x3» ocupa três fatias em vez de uma.',
        'Clicar em «Girar», jogar a roda com o mouse ou com o dedo, ou apertar a barra de espaço.',
        'Tirar o vencedor da roda e continuar girando, é assim que se sorteia uma ordem inteira. Ou passar para outras pessoas o link com a pergunta e as opções.'
      ],
      tr: [
        'Soruyu yazın, seçenekleri de altına satır satır. “Babam yemek yapıyor x3” bir dilim yerine üç dilim kaplar.',
        '“Çevir” düğmesine tıklayın, çarkı fareyle ya da parmakla fırlatın veya boşluk tuşuna basın.',
        'Kazananı çarktan alıp çevirmeyi sürdürün, bütün bir sıralama böyle kurayla belirlenir. Ya da soruyu ve seçenekleri taşıyan bağlantıyı iletin.'
      ],
      ru: [
        'Впишите вопрос, а под ним варианты, по одному в строке. «Папа готовит x3» займёт три сектора вместо одного.',
        'Нажмите «Крутить», раскрутите колесо мышью или пальцем или воспользуйтесь клавишей пробела.',
        'Снимите победителя с колеса и крутите дальше, так разыгрывают целую очерёдность. Или передайте ссылку с вопросом и вариантами.'
      ],
      hi: [
        'सवाल दर्ज करें और उसके नीचे विकल्प, हर पंक्ति में एक। “पापा खाना बनाएँगे x3” पहिए के एक के बजाय तीन हिस्से घेरता है।',
        '“घुमाएँ” पर क्लिक करें, पहिए को माउस या उँगली से धकेलें, या स्पेस बार दबाएँ।',
        'विजेता को पहिए से हटाएँ और आगे घुमाते रहें, इस तरह पूरा क्रम निकाला जाता है। या सवाल और विकल्पों वाला लिंक आगे दे दें।'
      ],
      zh: [
        '填上问题，下面一行一个地写选项。“爸爸做饭 x3”会占三个扇区，而不是一个。',
        '点击“转动”，用鼠标或手指甩一下转盘，或者按空格键。',
        '把赢家从转盘上拿掉再接着转，这样就能抽出一整个顺序。或者把带着问题和选项的链接传出去。'
      ],
      ja: [
        '質問を入力し、その下に選択肢を1行ずつ書きます。「パパが料理 x3」と書くと、1マスではなく3マス分になります。',
        '「回す」をクリックするか、マウスや指でルーレットを弾くか、スペースキーを押します。',
        '当たった選択肢をルーレットから外して回し続けます。こうすると順番をまるごとくじで決められます。あるいは、質問と選択肢の入ったリンクを渡すこともできます。'
      ],
      ko: [
        '질문을 적고 그 아래에 선택지를 한 줄에 하나씩 적습니다. “아빠가 요리 x3”은 한 칸이 아니라 세 칸을 차지합니다.',
        '“돌리기”를 누르거나, 마우스나 손가락으로 룰렛을 튕기거나, 스페이스바를 누릅니다.',
        '당첨된 것을 룰렛에서 빼고 계속 돌립니다. 그렇게 순서 전체를 뽑습니다. 아니면 질문과 선택지가 담긴 링크를 건네줍니다.'
      ]
    },
    pitfalls: {
      de: [
        'Höchstens 100 Felder, und die Frage darf 90 Zeichen lang sein. Darüber weist die App darauf hin und lässt den Rest weg.',
        'Vollbild gibt es nur dort, wo der Browser es beherrscht, auf dem iPhone zum Beispiel nicht. Der Knopf wird dann gar nicht erst angezeigt.',
        'Die Liste „Letzte Drehs“ steht nur im Arbeitsspeicher und ist nach dem Schließen weg. Frage, Optionen und Farbwelt dagegen bleiben im Browser gespeichert.',
        'Bei sehr langen Optionslisten passt der Link nicht mehr in einen QR-Code. Die Meldung dazu ist derzeit irreführend, sie spricht vom Kopieren statt von der Länge.'
      ],
      en: [
        'At most 100 slots, and the question may be 90 characters long. Beyond that the app tells you and drops the rest.',
        'Full screen only exists where the browser supports it, not on an iPhone, for instance. The button is then hidden entirely.',
        'The “recent spins” list lives in memory only and is gone once you close the page. Question, options and color scheme, on the other hand, stay stored in your browser.',
        'With very long option lists the link no longer fits into a QR code. The message you get is currently misleading: it talks about copying rather than about length.'
      ],
      es: [
        'Como mucho 100 casillas, y la pregunta puede tener 90 caracteres. Por encima de eso, la aplicación avisa y deja fuera el resto.',
        'La pantalla completa solo existe donde el navegador la admite, en el iPhone, por ejemplo, no. Entonces el botón ni siquiera se muestra.',
        'La lista «Últimos giros» está solo en la memoria y desaparece al cerrar. La pregunta, las opciones y la gama de colores, en cambio, se quedan guardadas en el navegador.',
        'Con listas de opciones muy largas, el enlace ya no cabe en un código QR. El mensaje que sale es de momento engañoso: habla de copiar en lugar de la longitud.'
      ],
      fr: [
        '100 cases au maximum, et la question peut faire 90 caractères. Au-delà, l’application le signale et laisse tomber le reste.',
        'Le plein écran n’existe que là où le navigateur le prend en charge, pas sur l’iPhone, par exemple. Le bouton n’est alors même pas affiché.',
        'La liste « Derniers tours » n’est qu’en mémoire vive et disparaît une fois la page fermée. La question, les options et le jeu de couleurs, en revanche, restent enregistrés dans le navigateur.',
        'Avec des listes d’options très longues, le lien n’entre plus dans un code QR. Le message correspondant est actuellement trompeur : il parle de copie plutôt que de longueur.'
      ],
      it: [
        'Al massimo 100 caselle, e la domanda può essere lunga 90 caratteri. Oltre, l’app lo segnala e tralascia il resto.',
        'Lo schermo intero c’è solo là dove il browser lo sa fare, su iPhone per esempio no. Il pulsante allora non viene proprio mostrato.',
        'L’elenco «Ultimi giri» si trova solo nella memoria volatile e va perso alla chiusura. Domanda, opzioni e mondo di colori restano invece salvati nel browser.',
        'Con elenchi di opzioni molto lunghi il link non entra più in un codice QR. Al momento il messaggio relativo è fuorviante: parla di copia invece che di lunghezza.'
      ],
      nl: [
        'Hoogstens 100 vakken, en de vraag mag 90 tekens lang zijn. Daarboven waarschuwt de app en laat de rest weg.',
        'Volledig scherm is er alleen waar de browser het aankan, op de iPhone bijvoorbeeld niet. De knop wordt dan helemaal niet getoond.',
        'De lijst “Laatste draaibeurten” staat alleen in het werkgeheugen en is na het sluiten weg. Vraag, opties en kleurenschema blijven daarentegen in de browser bewaard.',
        'Bij heel lange optielijsten past de link niet meer in een QR-code. De melding daarover is op dit moment misleidend: die spreekt over kopiëren in plaats van over de lengte.'
      ],
      pl: [
        'Najwyżej 100 pól, a pytanie może mieć 90 znaków. Powyżej aplikacja zwraca na to uwagę i resztę pomija.',
        'Pełny ekran istnieje tylko tam, gdzie przeglądarka go obsługuje, na iPhonie na przykład nie. Przycisk nie jest wtedy w ogóle pokazywany.',
        'Lista „Ostatnie losowania” jest tylko w pamięci roboczej i po zamknięciu przepada. Pytanie, opcje i kolorystyka zostają natomiast zapisane w przeglądarce.',
        'Przy bardzo długich listach opcji link nie mieści się już w kodzie QR. Komunikat o tym jest obecnie mylący: mówi o kopiowaniu zamiast o długości.'
      ],
      pt: [
        'No máximo 100 fatias, e a pergunta pode ter 90 caracteres. Acima disso, o aplicativo avisa e deixa o resto de fora.',
        'Tela cheia só existe onde o navegador suporta, no iPhone, por exemplo, não. Nesse caso o botão nem aparece.',
        'A lista «Últimos giros» fica só na memória e some quando você fecha a página. Já a pergunta, as opções e as cores ficam salvas no navegador.',
        'Com listas de opções muito longas, o link não cabe mais num código QR. A mensagem que aparece engana no momento: ela fala de copiar em vez de falar do comprimento.'
      ],
      tr: [
        'En fazla 100 dilim, soru ise 90 karakter olabilir. Bunun üzerinde uygulama uyarır ve fazlasını almaz.',
        'Tam ekran yalnızca tarayıcının desteklediği yerlerde vardır, örneğin iPhone’da yoktur. Düğme o zaman hiç gösterilmez.',
        '“Son dönüşler” listesi yalnızca çalışma belleğindedir ve sayfayı kapattığınızda gider. Soru, seçenekler ve renk dünyası ise tarayıcıda kayıtlı kalır.',
        'Çok uzun seçenek listelerinde bağlantı artık bir QR koduna sığmaz. Bununla ilgili ileti şu an yanıltıcıdır: Uzunluktan değil, kopyalamaktan söz eder.'
      ],
      ru: [
        'Не больше 100 вариантов, а вопрос может быть длиной до 90 символов. Всё, что сверх этого, приложение отбрасывает, предупредив об этом.',
        'Полный экран есть только там, где браузер это умеет, на iPhone, например, его нет. Кнопка тогда даже не показывается.',
        'Список «Последние вращения» хранится только в оперативной памяти и после закрытия пропадает. А вопрос, варианты и цветовая гамма остаются сохранёнными в браузере.',
        'При очень длинных списках вариантов ссылка больше не помещается в QR-код. Сообщение об этом сейчас сбивает с толку: оно говорит о копировании, а не о длине.'
      ],
      hi: [
        'ज़्यादा से ज़्यादा 100 हिस्से, और सवाल 90 वर्ण तक लंबा हो सकता है। इससे ऊपर ऐप बता देती है और बाक़ी छोड़ देती है।',
        'पूरी स्क्रीन केवल वहीं मिलती है जहाँ ब्राउज़र उसका समर्थन करता है, जैसे iPhone पर नहीं। तब बटन दिखाया ही नहीं जाता।',
        '“पिछले घुमाव” की सूची केवल मेमोरी (रैम) में रहती है और पेज बंद करते ही चली जाती है। सवाल, विकल्प और रंग-संसार इसके उलट ब्राउज़र में सहेजे रहते हैं।',
        'बहुत लंबी विकल्प-सूचियों पर लिंक QR कोड में नहीं समाता। इसका संदेश फ़िलहाल भ्रामक है: वह लंबाई के बजाय कॉपी करने की बात करता है।'
      ],
      zh: [
        '最多 100 个扇区，问题最长 90 个字符。超出的部分应用会提示你，并把多余的舍掉。',
        '全屏只在浏览器支持它的地方才有，比如 iPhone 上就没有。那时按钮根本不会显示出来。',
        '“最近几次转动”这个列表只待在内存里，页面一关就没了。而问题、选项和配色则会保存在浏览器中。',
        '选项列表非常长时，链接就塞不进二维码了。目前配套的那条提示有误导性：它说的是复制，而不是长度。'
      ],
      ja: [
        'マスは最大100個、質問は90文字までです。それを超えるとアプリが知らせて、残りは落とします。',
        '全画面表示はブラウザーが対応している場所にだけあり、たとえば iPhone にはありません。その場合はボタン自体がそもそも表示されません。',
        '「最近のスピン」の一覧はメモリの中だけにあり、閉じると消えます。一方、質問・選択肢・配色はブラウザーに保存されたまま残ります。',
        '選択肢の一覧がとても長いと、リンクが QR コードに収まらなくなります。そのときのメッセージは今のところ誤解を招くもので、長さのことではなく、コピーのことを言っています。'
      ],
      ko: [
        '칸은 최대 100개이고 질문은 90자까지입니다. 그것을 넘으면 앱이 알려 주고 나머지는 버립니다.',
        '전체 화면은 브라우저가 지원하는 곳에만 있습니다. 예를 들어 iPhone에는 없으며, 그럴 때는 버튼이 아예 표시되지 않습니다.',
        '“최근 스핀” 목록은 메모리에만 있고 창을 닫으면 사라집니다. 반면 질문, 선택지, 색 구성은 브라우저에 저장된 채 남습니다.',
        '선택지 목록이 아주 길면 링크가 더 이상 QR 코드에 들어가지 않습니다. 이때 나오는 메시지는 지금으로서는 오해를 부릅니다. 길이가 아니라 복사 이야기를 하기 때문입니다.'
      ]
    },
    docs: {
      de: 'https://github.com/Dennismit2n/dreh-das-rad/blob/main/README.de.md',
      en: 'https://github.com/Dennismit2n/dreh-das-rad/blob/main/README.md',
      es: 'https://github.com/Dennismit2n/dreh-das-rad/blob/main/README.md',
      fr: 'https://github.com/Dennismit2n/dreh-das-rad/blob/main/README.md',
      it: 'https://github.com/Dennismit2n/dreh-das-rad/blob/main/README.md',
      nl: 'https://github.com/Dennismit2n/dreh-das-rad/blob/main/README.md',
      pl: 'https://github.com/Dennismit2n/dreh-das-rad/blob/main/README.md',
      pt: 'https://github.com/Dennismit2n/dreh-das-rad/blob/main/README.md',
      tr: 'https://github.com/Dennismit2n/dreh-das-rad/blob/main/README.md',
      ru: 'https://github.com/Dennismit2n/dreh-das-rad/blob/main/README.md',
      hi: 'https://github.com/Dennismit2n/dreh-das-rad/blob/main/README.md',
      zh: 'https://github.com/Dennismit2n/dreh-das-rad/blob/main/README.md',
      ja: 'https://github.com/Dennismit2n/dreh-das-rad/blob/main/README.md',
      ko: 'https://github.com/Dennismit2n/dreh-das-rad/blob/main/README.md'
    }
  },

  zaehlwerk: {
    purpose: {
      de: 'Claude Code legt für jede Sitzung ein Protokoll auf der Festplatte an. Zählwerk liest diese Dateien und rechnet aus, wohin der Verbrauch geht: welcher Tag, welches Modell, welches Projekt, welche Uhrzeit. Das alles passiert im Browser, die Protokolle werden nirgendwohin geschickt.',
      en: 'Claude Code writes a log for every session onto your disk. Zählwerk reads those files and works out where your usage goes: which day, which model, which project, which hour. All computation happens in the browser, and the logs are never sent anywhere.',
      es: 'Claude Code crea en el disco duro un registro para cada sesión. Zählwerk lee esos archivos y calcula a dónde va el consumo: qué día, qué modelo, qué proyecto, qué hora. El cálculo ocurre en el navegador: los registros no se envían a ninguna parte.',
      fr: 'Claude Code dépose sur le disque dur un journal pour chaque session. Zählwerk lit ces fichiers et calcule où passe la consommation : quel jour, quel modèle, quel projet, quelle heure. Tout cela se passe dans le navigateur, les journaux ne sont envoyés nulle part.',
      it: 'Claude Code crea un registro per ogni sessione sul disco. Zählwerk legge questi file e calcola dove va il consumo: quale giorno, quale modello, quale progetto, quale ora. Il calcolo avviene nel browser: i registri non vengono mandati da nessuna parte.',
      nl: 'Claude Code legt voor elke sessie een logbestand op de harde schijf aan. Zählwerk leest die bestanden en rekent uit waar het verbruik naartoe gaat: welke dag, welk model, welk project, welk uur. Dat gebeurt allemaal in de browser, de logbestanden worden nergens naartoe gestuurd.',
      pl: 'Claude Code zapisuje na dysku twardym log każdej sesji. Zählwerk czyta te pliki i wylicza, dokąd idzie zużycie: który dzień, który model, który projekt, która godzina. Wszystko to dzieje się w przeglądarce, logi nie są nigdzie wysyłane.',
      pt: 'O Claude Code cria no disco um registro para cada sessão. O Zählwerk lê esses arquivos e calcula para onde vai o consumo: que dia, que modelo, que projeto, que hora. Tudo isso acontece no navegador, e os registros não são enviados para lugar nenhum.',
      tr: 'Claude Code her oturum için sabit diske bir kayıt dosyası yazar. Zählwerk bu dosyaları okur ve tüketimin nereye gittiğini hesaplar: hangi gün, hangi model, hangi proje, hangi saat. Bunların hepsi tarayıcıda olur, kayıtlar hiçbir yere gönderilmez.',
      ru: 'Claude Code заводит для каждой сессии журнал на жёстком диске. Zählwerk читает эти файлы и рассчитывает, куда уходит расход: какой день, какая модель, какой проект, какой час. Всё это происходит в браузере, журналы никуда не отправляются.',
      hi: 'Claude Code हर सत्र के लिए हार्ड डिस्क पर एक लॉग लिखता है। Zählwerk इन फ़ाइलों को पढ़कर हिसाब लगाता है कि खपत कहाँ जाती है: कौन-सा दिन, कौन-सा मॉडल, कौन-सा प्रोजेक्ट, कौन-सा समय। यह सब ब्राउज़र में होता है, लॉग कहीं नहीं भेजे जाते।',
      zh: 'Claude Code 会为每一次会话在硬盘上写下一份日志。Zählwerk 读取这些文件，算出用量都花在哪里：哪一天、哪个模型、哪个项目、哪个钟点。这一切都在浏览器里进行，日志不会被送到任何地方。',
      ja: 'Claude Code はセッションごとにログをハードディスクに置きます。Zählwerk はそのファイルを読んで、使用量がどこに行っているかを計算します: どの日、どのモデル、どのプロジェクト、どの時刻か。これはすべてブラウザーの中で行われ、ログはどこにも送られません。',
      ko: 'Claude Code는 세션마다 하드디스크에 기록을 남깁니다. Zählwerk은 그 파일들을 읽어 사용량이 어디로 가는지 계산합니다: 어느 날, 어느 모델, 어느 프로젝트, 몇 시. 이 모든 일은 브라우저 안에서 이루어지고, 기록은 어디로도 보내지지 않습니다.'
    },
    shots: [
      {
        file: 'zaehlwerk-de.webp', w: 1430, h: 1506,
        alt: {
          de: 'Zählwerk vor dem ersten Einlesen: die Fläche, auf die man den Ordner zieht oder über die man ihn auswählt, darunter, wo dieser Ordner unter Windows und unter macOS oder Linux liegt, und der Hinweis auf den Zählwerk Ticker.',
          en: 'Zählwerk before the first import: the area you drag the folder onto or click to pick it, below it where that folder lives on Windows and on macOS or Linux, and the pointer to Zählwerk Ticker.',
          es: 'Zählwerk antes de la primera lectura: la zona a la que arrastras la carpeta o en la que haces clic para elegirla, debajo, dónde está esa carpeta en Windows y en macOS o Linux, y la referencia a Zählwerk Ticker.',
          fr: 'Zählwerk avant la première lecture : la zone sur laquelle vous déposez le dossier ou cliquez pour le choisir, en dessous, l’emplacement de ce dossier sous Windows et sous macOS ou Linux, et le renvoi vers Zählwerk Ticker.',
          it: 'Zählwerk prima di leggere i registri: l’area su cui trascini la cartella o fai clic per sceglierla, sotto, dove si trova quella cartella su Windows e su macOS o Linux, e il rimando a Zählwerk Ticker.',
          nl: 'Zählwerk vóór het eerste inlezen: het vlak waar je de map naartoe sleept of waarop je klikt om hem te kiezen, daaronder waar die map staat onder Windows en onder macOS of Linux, en de verwijzing naar de Zählwerk Ticker.',
          pl: 'Zählwerk przed pierwszym wczytaniem: pole, na które przeciągasz folder albo klikasz, żeby go wybrać, pod nim informacja, gdzie ten folder znajduje się w Windows oraz w macOS lub Linuksie, i odnośnik do programu Zählwerk Ticker.',
          pt: 'O Zählwerk antes da primeira leitura: a área para onde se arrasta a pasta ou onde se clica para escolher, embaixo, onde fica essa pasta no Windows e no macOS ou Linux, e a referência ao Zählwerk Ticker.',
          tr: 'Zählwerk, kayıtlar ilk kez okunmadan önce: klasörü sürükleyip bırakacağınız ya da tıklayıp seçeceğiniz alan, altında bu klasörün Windows’ta ve macOS ya da Linux’ta nerede olduğu, bir de Zählwerk Ticker’a yönlendirme.',
          ru: 'Zählwerk до первого чтения журналов: поле, на которое перетаскивают папку или нажимают, чтобы её выбрать, ниже указано, где эта папка находится в Windows и в macOS или Linux, и указание на Zählwerk Ticker.',
          hi: 'पहली बार लॉग पढ़ने से पहले Zählwerk: वह जगह जहाँ फ़ोल्डर खींचकर छोड़ें या क्लिक करके चुनें, नीचे यह कि Windows पर और macOS या Linux पर वह फ़ोल्डर कहाँ है, और Zählwerk Ticker की ओर इशारा।',
          zh: '首次读取之前的 Zählwerk：把文件夹拖进来或点击选择的区域，下面是这个文件夹在 Windows 以及 macOS 或 Linux 上的位置，还有关于 Zählwerk Ticker 的提示。',
          ja: '最初の読み込み前の Zählwerk: フォルダーをドロップするかクリックして選ぶ枠、その下に Windows と macOS または Linux でのフォルダーの場所、そして Zählwerk Ticker への案内。',
          ko: '처음 불러오기 전의 Zählwerk: 폴더를 끌어다 놓거나 클릭해서 고르는 영역, 그 아래에 Windows와 macOS 또는 Linux에서 그 폴더가 있는 곳, 그리고 Zählwerk Ticker 안내.'
        }
      },
      {
        file: 'zaehlwerk-ticker-de.webp', w: 355, h: 333,
        alt: {
          de: 'Der Zählwerk Ticker, die schwebende Anzeige für Windows: der laufende Fünf-Stunden-Block mit der Zeit bis zu seinem Ende, die Tagessumme mit der Zahl der Antworten und der Verbrauch je Modell.',
          en: 'Zählwerk Ticker, the floating readout for Windows: the current five-hour block with the time until it ends, today’s total with the number of replies, and usage per model.',
          es: 'Zählwerk Ticker, el indicador flotante para Windows: el bloque de cinco horas en curso con el tiempo que falta para que termine, el total del día con el número de respuestas y el consumo por modelo.',
          fr: 'Zählwerk Ticker, l’affichage flottant pour Windows : le bloc de cinq heures en cours avec le temps restant avant sa fin, le total du jour avec le nombre de réponses, et la consommation par modèle.',
          it: 'Zählwerk Ticker, il riquadro flottante per Windows: il blocco di cinque ore in corso con il tempo che manca alla fine, il totale del giorno con il numero di risposte e il consumo per modello.',
          nl: 'De Zählwerk Ticker, de zwevende uitlezing voor Windows: het lopende blok van vijf uur met de tijd tot het afloopt, het dagtotaal met het aantal antwoorden en het verbruik per model.',
          pl: 'Zählwerk Ticker, pływające okienko dla Windows: bieżący blok pięciogodzinny z czasem do jego końca, dzienna suma z liczbą odpowiedzi i zużycie według modelu.',
          pt: 'O Zählwerk Ticker, o mostrador flutuante para Windows: o bloco de cinco horas em andamento com o tempo até terminar, o total do dia com o número de respostas e o consumo por modelo.',
          tr: 'Zählwerk Ticker, Windows için yüzen gösterge: o anki beş saatlik blok ve bitmesine kalan süre, yanıt sayısıyla günlük toplam ve model başına tüketim.',
          ru: 'Zählwerk Ticker, плавающее окошко для Windows: текущий пятичасовой блок со временем до его конца, итог за сегодня с числом ответов и расход по моделям.',
          hi: 'Zählwerk Ticker, Windows के लिए तैरता हुआ पैनल: चालू पाँच घंटे का ब्लॉक और उसके ख़त्म होने तक बचा समय, उत्तरों की संख्या के साथ आज का जोड़, और हर मॉडल की खपत।',
          zh: 'Zählwerk Ticker，Windows 上的悬浮小窗：当前的五小时区块及其结束前的剩余时间，当日合计和回复次数，以及各模型的用量。',
          ja: 'Zählwerk Ticker、Windows 用の浮動表示: 進行中の5時間ブロックと終わるまでの残り時間、今日の合計と応答の数、そしてモデルごとの使用量。',
          ko: 'Zählwerk Ticker, Windows용 떠 있는 표시창: 진행 중인 다섯 시간 블록과 끝날 때까지 남은 시간, 오늘 합계와 응답 수, 그리고 모델별 사용량.'
        }
      }
    ],
    steps: {
      de: [
        'Auf die Fläche klicken und den Ordner auswählen: unter Windows %USERPROFILE%\\.claude\\projects, sonst ~/.claude/projects. Er ist versteckt, also den Pfad einfach oben in die Adresszeile des Auswahlfensters eintippen.',
        'Kurz warten. Der Balken zeigt, wie viele Dateien schon gelesen sind. Bei einigen hundert Megabyte dauert das ein paar Sekunden.',
        'Oben stehen die vier Kennzahlen, darunter die Aufschlüsselungen. Jeder Bereich hat ein Fragezeichen, das erklärt, wie er zu lesen ist.'
      ],
      en: [
        'Click the panel and pick the folder: on Windows %USERPROFILE%\\.claude\\projects, otherwise ~/.claude/projects. It is hidden, so just type the path into the address bar of the file dialog.',
        'Wait a moment. The bar shows how many files have been read. With a few hundred megabytes this takes a couple of seconds.',
        'The four headline figures sit at the top, the breakdowns below. Every section has a question mark explaining how to read it.'
      ],
      es: [
        'Haz clic en la zona indicada y elige la carpeta: en Windows %USERPROFILE%\\.claude\\projects, en los demás sistemas ~/.claude/projects. Está oculta: escribe simplemente la ruta arriba, en la barra de direcciones de la ventana de selección.',
        'Espera un momento. La barra muestra cuántos archivos se han leído ya. Con unos cientos de megabytes eso tarda unos segundos.',
        'Arriba están las cuatro cifras clave y debajo los desgloses. Cada apartado tiene un signo de interrogación que explica cómo hay que leerlo.'
      ],
      fr: [
        'Cliquer sur la zone et choisir le dossier : sous Windows %USERPROFILE%\\.claude\\projects, sinon ~/.claude/projects. Il est caché, donc taper simplement le chemin en haut, dans la barre d’adresse de la fenêtre de sélection.',
        'Patienter un instant. La barre indique combien de fichiers sont déjà lus. Avec quelques centaines de mégaoctets, cela prend quelques secondes.',
        'En haut figurent les quatre indicateurs, en dessous les ventilations. Chaque section a un point d’interrogation qui explique comment la lire.'
      ],
      it: [
        'Fai clic sull’area e scegli la cartella: su Windows %USERPROFILE%\\.claude\\projects, altrimenti ~/.claude/projects. È nascosta: digita semplicemente il percorso in alto, nella barra degli indirizzi della finestra di scelta.',
        'Aspetta un momento. La barra mostra quanti file sono già stati letti. Con qualche centinaio di megabyte ci vogliono un paio di secondi.',
        'In alto ci sono i quattro valori principali, sotto le suddivisioni. Ogni sezione ha un punto interrogativo che spiega come si legge.'
      ],
      nl: [
        'Klik op het vlak en kies de map: onder Windows %USERPROFILE%\\.claude\\projects, anders ~/.claude/projects. Hij is verborgen, dus typ het pad gewoon bovenin de adresbalk van het keuzevenster.',
        'Wacht even. De balk laat zien hoeveel bestanden al gelezen zijn. Bij een paar honderd megabyte duurt dat een paar seconden.',
        'Bovenaan staan de vier kengetallen, daaronder de uitsplitsingen. Elk onderdeel heeft een vraagteken dat uitlegt hoe je het moet lezen.'
      ],
      pl: [
        'Kliknąć w pole i wybrać folder: pod Windows %USERPROFILE%\\.claude\\projects, inaczej ~/.claude/projects. Jest ukryty, więc po prostu wpisać ścieżkę na górze, w pasku adresu okna wyboru.',
        'Chwilę poczekać. Pasek pokazuje, ile plików jest już przeczytanych. Przy kilkuset megabajtach trwa to parę sekund.',
        'Na górze są cztery kluczowe liczby, pod nimi szczegółowe zestawienia. Każdy obszar ma znak zapytania, który wyjaśnia, jak go czytać.'
      ],
      pt: [
        'Clicar na área e escolher a pasta: no Windows %USERPROFILE%\\.claude\\projects, senão ~/.claude/projects. Ela fica oculta, então é só digitar o caminho em cima, na barra de endereço da janela de seleção.',
        'Esperar um pouco. A barra mostra quantos arquivos já foram lidos. Com algumas centenas de megabytes isso leva alguns segundos.',
        'Em cima ficam os quatro indicadores, embaixo os detalhes por categoria. Cada área tem um ponto de interrogação que explica como ler.'
      ],
      tr: [
        'Alana tıklayın ve klasörü seçin: Windows’ta %USERPROFILE%\\.claude\\projects, diğer sistemlerde ~/.claude/projects. Klasör gizlidir, bu yüzden yolu seçim penceresinin üstündeki adres satırına yazmanız yeterlidir.',
        'Kısa bir süre bekleyin. Çubuk kaç dosyanın okunduğunu gösterir. Birkaç yüz megabaytta bu birkaç saniye sürer.',
        'Yukarıda dört ana gösterge, altında dökümler durur. Her bölümde, o bölümün nasıl okunacağını açıklayan bir soru işareti var.'
      ],
      ru: [
        'Нажмите на поле и выберите папку: в Windows %USERPROFILE%\\.claude\\projects, иначе ~/.claude/projects. Она скрытая, поэтому просто впишите путь наверху в адресную строку окна выбора.',
        'Немного подождите. Полоса показывает, сколько файлов уже прочитано. При нескольких сотнях мегабайт это занимает пару секунд.',
        'Наверху стоят четыре ключевых показателя, под ними разбивки. У каждого раздела есть вопросительный знак, который объясняет, как его читать.'
      ],
      hi: [
        'इस जगह पर क्लिक करें और फ़ोल्डर चुनें: Windows पर %USERPROFILE%\\.claude\\projects, वरना ~/.claude/projects। वह छिपा हुआ है, इसलिए चयन विंडो की ऊपर वाली पता-पट्टी में बस यह पथ टाइप कर दें।',
        'थोड़ा रुकें। पट्टी दिखाती है कि कितनी फ़ाइलें पढ़ी जा चुकी हैं। कुछ सौ मेगाबाइट पर इसमें कुछ सेकंड लगते हैं।',
        'ऊपर चार मुख्य आँकड़े हैं, उनके नीचे ब्योरे। हर हिस्से पर एक प्रश्नचिह्न है, जो बताता है कि उसे कैसे पढ़ा जाए।'
      ],
      zh: [
        '点击那块区域并选择文件夹：在 Windows 上是 %USERPROFILE%\\.claude\\projects，其他系统是 ~/.claude/projects。它是隐藏的，直接把路径打进选择窗口上方的地址栏就行。',
        '稍等一会儿。进度条会显示已经读了多少文件。有几百兆字节时，这要花上几秒钟。',
        '上面是四个关键数字，下面是各项细分。每个区块都有一个问号，解释它该怎么读。'
      ],
      ja: [
        '枠をクリックしてフォルダーを選びます: Windows では %USERPROFILE%\\.claude\\projects、それ以外では ~/.claude/projects です。隠しフォルダーなので、選択ウィンドウの上のアドレス欄にパスをそのまま打ち込んでください。',
        '少し待ちます。バーが、すでに読み込まれたファイルの数を示します。数百メガバイトあると数秒かかります。',
        '上に4つの主要な数値が、その下に内訳が並びます。どのセクションにも、読み方を説明する疑問符が付いています。'
      ],
      ko: [
        '영역을 눌러 폴더를 고릅니다: Windows에서는 %USERPROFILE%\\.claude\\projects, 그 밖에는 ~/.claude/projects. 숨김 폴더이므로, 선택 창 위쪽 주소 표시줄에 경로를 그대로 입력하면 됩니다.',
        '잠시 기다립니다. 막대가 파일을 몇 개나 읽었는지 보여 줍니다. 수백 메가바이트라면 몇 초쯤 걸립니다.',
        '위에는 네 가지 핵심 수치가, 그 아래에는 세부 분류가 있습니다. 각 영역에는 어떻게 읽어야 하는지 설명해 주는 물음표가 있습니다.'
      ]
    },
    pitfalls: {
      de: [
        'Es gibt KEINE Prozentanzeige und keinen Hinweis auf dein verbleibendes Kontingent. Wie viel dir noch zusteht, steht in diesen Dateien schlicht nicht drin. Zählwerk kann nur zählen, was verbraucht wurde.',
        'Es gibt KEINE Kostenangabe. In den Protokollen stehen keine Preise, und im Abonnement kostet Claude Code ohnehin nichts zusätzlich. Ein Eurobetrag wäre erfunden.',
        'Zählwerk zählt nur Claude Code. Was du auf claude.ai im Browser tust, taucht hier nicht auf, da es dafür auf der Festplatte keine Protokolle gibt.',
        'In den Protokollen steht jedes Wort jedes Gesprächs. Zählwerk liest davon nur die Abrechnungszeilen und zeigt nie Gesprächsinhalte an. Wer das nachprüfen will, öffnet die Entwicklerwerkzeuge: Außer der Seite selbst und dem Besucherzähler geht keine Anfrage hinaus.',
        'Das Dateiformat ist von Anthropic nicht dokumentiert. Ändert es sich, zeigt Zählwerk zu wenig an oder gar nichts mehr. Dann hilft nur eine neue Fassung.',
        'Die Ordnerauswahl braucht einen Browser, der ganze Ordner entgegennimmt. Chrome, Edge und Firefox können das, auf dem iPhone klappt es nicht.'
      ],
      en: [
        'There is NO percentage display and no indication of your remaining allowance. How much you have left simply is not in these files. Zählwerk can only count what has been used.',
        'There is NO cost figure. The logs contain no prices, and on a subscription Claude Code costs nothing extra anyway. Any euro amount would be invented.',
        'Only Claude Code is counted. What you do on claude.ai in the browser does not appear here, because there are no logs for it on your disk.',
        'The logs contain every word of every conversation. Zählwerk reads only the accounting lines from them and never displays conversation content. To verify that, open the developer tools: apart from the page itself and the visitor counter, no request goes out.',
        'The file format is not documented by Anthropic. If it changes, Zählwerk will show too little or nothing at all. Only a new version helps then.',
        'Picking a folder needs a browser that accepts whole directories. Chrome, Edge and Firefox do, but on an iPhone it does not work.'
      ],
      es: [
        'NO hay indicación de porcentaje ni ninguna referencia a tu cupo restante. Cuánto te queda sencillamente no está en estos archivos: Zählwerk solo puede contar lo que se ha consumido.',
        'NO hay indicación de costes. En los registros no hay precios y, con la suscripción, Claude Code no cuesta nada adicional de todos modos. Un importe en euros sería inventado.',
        'Se cuenta exclusivamente Claude Code. Lo que haces en claude.ai en el navegador no aparece aquí: para eso no hay registros en el disco duro.',
        'En los registros está cada palabra de cada conversación. Zählwerk lee de ellos únicamente las líneas de facturación y nunca muestra contenidos de conversación. Quien quiera comprobarlo abre las herramientas de desarrollo: aparte de la propia página y del contador de visitas no sale ninguna petición.',
        'El formato de archivo no está documentado por Anthropic. Si cambia, Zählwerk mostrará demasiado poco o ya nada. Entonces la única solución es una versión nueva.',
        'La selección de carpeta necesita un navegador que acepte carpetas enteras. Chrome, Edge y Firefox pueden hacerlo, en el iPhone no funciona.'
      ],
      fr: [
        'Il n’y a AUCUN affichage en pourcentage et aucune indication sur votre quota restant. Ce qui vous reste encore ne figure tout simplement pas dans ces fichiers. Zählwerk ne peut compter que ce qui a été consommé.',
        'Il n’y a AUCUNE indication de coût. Les journaux ne contiennent pas de prix, et avec un abonnement, Claude Code ne coûte de toute façon rien de plus. Un montant en euros serait inventé.',
        'Seul Claude Code est compté. Ce que vous faites sur claude.ai dans le navigateur n’apparaît pas ici, car il n’existe pas de journaux pour cela sur le disque dur.',
        'Dans les journaux figure chaque mot de chaque conversation. Zählwerk n’en lit que les lignes de décompte et n’affiche jamais de contenu de conversation. Pour le vérifier, il suffit d’ouvrir les outils de développement : hormis la page elle-même et le compteur de visites, aucune requête ne sort.',
        'Le format de fichier n’est pas documenté par Anthropic. S’il change, Zählwerk affichera trop peu, voire plus rien du tout. Seule une nouvelle version aide alors.',
        'La sélection de dossier exige un navigateur qui accepte des dossiers entiers. Chrome, Edge et Firefox le peuvent, sur l’iPhone cela ne marche pas.'
      ],
      it: [
        'NON c’è nessuna indicazione in percentuale e nessun accenno al tuo contingente rimanente. In questi file semplicemente non c’è scritto quanto ti spetta ancora: Zählwerk può contare solo quello che è stato consumato.',
        'NON c’è nessuna indicazione di costo. Nei registri non ci sono prezzi, e con l’abbonamento Claude Code non costa comunque niente in più. Un importo in euro sarebbe inventato.',
        'Viene contato esclusivamente Claude Code. Quello che fai su claude.ai nel browser qui non compare: sul disco non ci sono registri per questo.',
        'Nei registri c’è ogni parola di ogni conversazione. Zählwerk ne legge solo le righe di conteggio e non mostra mai contenuti delle conversazioni. Chi lo vuole verificare apre gli strumenti per sviluppatori: a parte la pagina stessa e il contatore delle visite non esce nessuna richiesta.',
        'Il formato dei file non è documentato da Anthropic. Se cambia, Zählwerk mostra troppo poco o non mostra più niente. In quel caso serve solo una nuova versione.',
        'La scelta della cartella richiede un browser che accetti cartelle intere: Chrome, Edge e Firefox ci riescono, su iPhone non funziona.'
      ],
      nl: [
        'Er is GEEN percentageweergave en geen aanwijzing over je resterende tegoed. Hoeveel je nog tegoed hebt, staat simpelweg niet in deze bestanden. Zählwerk kan alleen tellen wat verbruikt is.',
        'Er is GEEN kostenopgave. In de logbestanden staan geen prijzen, en binnen het abonnement kost Claude Code sowieso niets extra. Een bedrag in euro zou verzonnen zijn.',
        'Er wordt uitsluitend Claude Code geteld. Wat je op claude.ai in de browser doet, duikt hier niet op, omdat er daarvoor geen logbestanden op de harde schijf staan.',
        'In de logbestanden staat elk woord van elk gesprek. Zählwerk leest daarvan alleen de afrekenregels en toont nooit gespreksinhoud. Wie dat wil nagaan, opent de ontwikkelaarstools: behalve de pagina zelf en de bezoekersteller gaat er geen enkel verzoek naar buiten.',
        'Het bestandsformaat is door Anthropic niet gedocumenteerd. Verandert het, dan laat Zählwerk te weinig zien of helemaal niets meer. Dan helpt alleen een nieuwe versie.',
        'De mapkeuze heeft een browser nodig die hele mappen aanneemt. Chrome, Edge en Firefox kunnen dat, op de iPhone lukt het niet.'
      ],
      pl: [
        'NIE MA wskazania procentowego ani informacji o twoim pozostałym limicie. Ile ci jeszcze przysługuje, po prostu nie ma w tych plikach. Zählwerk potrafi policzyć tylko to, co zostało zużyte.',
        'NIE MA informacji o kosztach. W logach nie ma cen, a w abonamencie Claude Code i tak nie kosztuje nic dodatkowo. Kwota w euro byłaby zmyślona.',
        'Liczony jest wyłącznie Claude Code. To, co robisz na claude.ai w przeglądarce, tu się nie pojawia, bo na dysku twardym nie ma na to żadnych logów.',
        'W logach jest każde słowo każdej rozmowy. Zählwerk czyta z nich tylko wiersze rozliczeniowe i nigdy nie pokazuje treści rozmów. Kto chce to sprawdzić, otwiera narzędzia dla programistów: poza samą stroną i licznikiem odwiedzin nie wychodzi żadne zapytanie.',
        'Format pliku nie jest udokumentowany przez Anthropic. Jeśli się zmieni, Zählwerk pokaże za mało albo już nic. Pomoże wtedy tylko nowa wersja.',
        'Wybór folderu wymaga przeglądarki, która przyjmuje całe foldery. Chrome, Edge i Firefox to potrafią, na iPhonie się nie uda.'
      ],
      pt: [
        'NÃO há indicação de porcentagem nem aviso sobre a cota que resta para você. O quanto você ainda tem simplesmente não está nesses arquivos. O Zählwerk só pode contar o que foi consumido.',
        'NÃO há indicação de custos. Nos registros não há preços e, de qualquer forma, na assinatura o Claude Code não tem custo adicional. Um valor em euros seria inventado.',
        'Só o Claude Code é contado. O que você faz no claude.ai, no navegador, não aparece aqui, porque para isso não há registros no disco.',
        'Nos registros está cada palavra de cada conversa. O Zählwerk lê só as linhas de contabilização e nunca mostra conteúdos de conversas. Quem quiser conferir abre as ferramentas de desenvolvedor: além da própria página e do contador de visitas, não sai nenhuma requisição.',
        'O formato dos arquivos não é documentado pela Anthropic. Se ele mudar, o Zählwerk mostra menos do que deveria ou não mostra mais nada. Aí só uma versão nova resolve.',
        'A seleção da pasta precisa de um navegador que aceite pastas inteiras. O Chrome, o Edge e o Firefox conseguem, no iPhone não funciona.'
      ],
      tr: [
        'Yüzde göstergesi YOKTUR ve kalan kotanıza dair bir bilgi de yoktur. Size ne kadar hak kaldığı bu dosyalarda düpedüz yazmaz. Zählwerk yalnızca tüketilmiş olanı sayabilir.',
        'Maliyet bilgisi YOKTUR. Kayıtlarda fiyat bulunmaz ve aboneliğinizde Claude Code zaten ek bir ücret getirmez. Bir avro tutarı uydurma olurdu.',
        'Yalnızca Claude Code sayılır. Tarayıcıda claude.ai üzerinde yaptıklarınız burada görünmez, çünkü bunun için sabit diskte kayıt yoktur.',
        'Kayıtlarda her konuşmanın her kelimesi durur. Zählwerk bunlardan yalnızca hesaplama satırlarını okur ve konuşma içeriğini asla göstermez. Bunu sınamak isteyen geliştirici araçlarını açar: Sayfanın kendisi ve ziyaretçi sayacı dışında dışarı hiçbir istek çıkmaz.',
        'Dosya biçimi Anthropic tarafından belgelenmiş değildir. Değişirse Zählwerk çok az şey gösterir ya da hiçbir şey göstermez. O zaman ancak yeni bir sürüm yardımcı olur.',
        'Klasör seçimi, bütün bir klasörü kabul eden bir tarayıcı ister. Chrome, Edge ve Firefox bunu yapabilir, iPhone’da olmaz.'
      ],
      ru: [
        'Индикатора процентов здесь НЕТ, как и сведений об остатке вашей квоты. Сколько вам ещё положено, в этих файлах попросту не написано. Zählwerk может считать только то, что уже израсходовано.',
        'Стоимость здесь НЕ показывается. В журналах нет цен, а по подписке Claude Code и так не стоит ничего сверх. Сумма в евро была бы выдумана.',
        'Считается исключительно Claude Code. То, что вы делаете на claude.ai в браузере, здесь не появляется, потому что журналов для этого на диске нет.',
        'В журналах записано каждое слово каждого разговора. Zählwerk читает из них только строки учёта и никогда не показывает содержание разговоров. Кто хочет это проверить, открывает инструменты разработчика: кроме самой страницы и счётчика посещений наружу не уходит ни один запрос.',
        'Формат файлов не документирован Anthropic. Если он изменится, Zählwerk будет показывать слишком мало или вообще ничего. Тогда поможет только новая версия.',
        'Для выбора папки нужен браузер, который принимает папки целиком. Chrome, Edge и Firefox это умеют, на iPhone не получается.'
      ],
      hi: [
        'प्रतिशत का कोई प्रदर्शन बिलकुल नहीं है और आपके बचे हुए कोटे का कोई संकेत भी नहीं। आपको कितना और मिलना है, यह इन फ़ाइलों में लिखा ही नहीं होता। Zählwerk केवल वही गिन सकता है जो खर्च हो चुका है।',
        'लागत का कोई आँकड़ा बिलकुल नहीं है। लॉग में क़ीमतें नहीं होतीं, और सदस्यता में Claude Code वैसे भी अतिरिक्त कुछ नहीं लेता। कोई भी रकम गढ़ी हुई होती।',
        'गिना केवल Claude Code जाता है। आप ब्राउज़र में claude.ai पर जो करते हैं, वह यहाँ नहीं दिखता, क्योंकि उसके लिए हार्ड डिस्क पर कोई लॉग होता ही नहीं।',
        'लॉग में हर बातचीत का हर शब्द लिखा होता है। Zählwerk उनमें से केवल हिसाब की पंक्तियाँ पढ़ता है और बातचीत की सामग्री कभी नहीं दिखाता। जो इसे परखना चाहे, वह डेवलपर टूल खोल ले: पेज खुद और विज़िट गणना के अलावा कोई अनुरोध बाहर नहीं जाता।',
        'फ़ाइल का प्रारूप Anthropic ने दस्तावेज़ में नहीं लिखा है। वह बदला, तो Zählwerk कम दिखाएगा या कुछ भी नहीं। तब केवल एक नया संस्करण ही काम आएगा।',
        'फ़ोल्डर चुनने के लिए ऐसा ब्राउज़र चाहिए जो पूरे फ़ोल्डर स्वीकार करे। Chrome, Edge और Firefox यह कर सकते हैं, iPhone पर यह नहीं चलता।'
      ],
      zh: [
        '这里根本没有百分比显示，也没有任何关于你剩余额度的提示。你还剩多少，这些文件里压根就没写。Zählwerk 只能数已经用掉的东西。',
        '这里根本没有费用数字。日志里没有价格，而且在订阅里 Claude Code 本来也不额外收费。写出一个欧元金额那就是编的。',
        '只统计 Claude Code。你在浏览器里用 claude.ai 做的事不会出现在这里，因为硬盘上没有相应的日志。',
        '日志里写着每一次对话的每一个字。Zählwerk 只从中读取计费行，从不显示对话内容。想验证这一点的人可以打开开发者工具：除了页面本身和访客计数器之外，不会有任何请求发出去。',
        '这个文件格式没有被 Anthropic 写进文档。一旦它变了，Zählwerk 显示的就会太少，或者干脆什么都不显示了。那时只有新版本才管用。',
        '选择文件夹需要一个能接收整个文件夹的浏览器。Chrome、Edge 和 Firefox 可以，在 iPhone 上行不通。'
      ],
      ja: [
        'パーセント表示は一切ありませんし、残りの利用枠の手がかりもありません。あとどれだけ使えるかは、これらのファイルには単に書かれていないのです。Zählwerk は使われた分を数えることしかできません。',
        '金額の表示も一切ありません。ログには価格が入っていませんし、そもそもサブスクリプションでは Claude Code に追加の費用はかかりません。金額を出せば、それは作り話になります。',
        '数えられるのは Claude Code だけです。ブラウザーで claude.ai を使った分はここには出てきません。それについてはハードディスクにログがないからです。',
        'ログにはすべての会話のすべての言葉が入っています。Zählwerk がそこから読むのは集計用の行だけで、会話の中身を表示することは決してありません。確かめたい方は開発者ツールを開いてください: ページ自体と訪問者カウンターのほかには、外に出るリクエストはありません。',
        'ファイル形式は Anthropic が文書化しているものではありません。形式が変われば、Zählwerk の表示は足りなくなるか、何も出なくなります。そのときは新しい版を待つしかありません。',
        'フォルダーの選択には、フォルダーまるごとを受け取れるブラウザーが必要です。Chrome、Edge、Firefox は対応しています。iPhone ではうまくいきません。'
      ],
      ko: [
        '퍼센트 표시는 전혀 없고, 남은 할당량에 대한 안내도 없습니다. 얼마나 더 쓸 수 있는지는 이 파일들에 애초에 적혀 있지 않습니다. Zählwerk은 이미 쓴 것만 셀 수 있습니다.',
        '비용 표시도 전혀 없습니다. 기록에는 가격이 들어 있지 않고, 구독에서는 어차피 Claude Code에 추가 요금이 붙지 않습니다. 금액을 적는다면 그것은 지어낸 숫자일 것입니다.',
        '세는 것은 오직 Claude Code뿐입니다. 브라우저에서 claude.ai로 하는 일은 여기에 나타나지 않습니다. 그에 해당하는 기록이 하드디스크에 없기 때문입니다.',
        '기록에는 모든 대화의 모든 낱말이 들어 있습니다. Zählwerk은 그중에서 정산 줄만 읽고 대화 내용은 결코 표시하지 않습니다. 확인하고 싶다면 개발자 도구를 열어 보면 됩니다: 페이지 자체와 방문자 집계를 빼면 밖으로 나가는 요청은 없습니다.',
        '파일 형식은 Anthropic이 문서로 공개하지 않았습니다. 형식이 바뀌면 Zählwerk은 너무 적게 보여 주거나 아무것도 보여 주지 못합니다. 그때는 새 버전만이 도움이 됩니다.',
        '폴더 선택에는 폴더 전체를 받아들이는 브라우저가 필요합니다. Chrome, Edge, Firefox는 되고, iPhone에서는 되지 않습니다.'
      ]
    },
    docs: {
      de: 'https://github.com/Dennismit2n/zaehlwerk/blob/main/README.de.md',
      en: 'https://github.com/Dennismit2n/zaehlwerk/blob/main/README.md',
      es: 'https://github.com/Dennismit2n/zaehlwerk/blob/main/README.md',
      fr: 'https://github.com/Dennismit2n/zaehlwerk/blob/main/README.md',
      it: 'https://github.com/Dennismit2n/zaehlwerk/blob/main/README.md',
      nl: 'https://github.com/Dennismit2n/zaehlwerk/blob/main/README.md',
      pl: 'https://github.com/Dennismit2n/zaehlwerk/blob/main/README.md',
      pt: 'https://github.com/Dennismit2n/zaehlwerk/blob/main/README.md',
      tr: 'https://github.com/Dennismit2n/zaehlwerk/blob/main/README.md',
      ru: 'https://github.com/Dennismit2n/zaehlwerk/blob/main/README.md',
      hi: 'https://github.com/Dennismit2n/zaehlwerk/blob/main/README.md',
      zh: 'https://github.com/Dennismit2n/zaehlwerk/blob/main/README.md',
      ja: 'https://github.com/Dennismit2n/zaehlwerk/blob/main/README.md',
      ko: 'https://github.com/Dennismit2n/zaehlwerk/blob/main/README.md'
    }
  },

  ticker: {
    purpose: {
      de: 'Für alle, die ihre eigene Webseite mit GoatCounter zählen lassen: Der Besucher-Ticker stellt die Zahlen des eigenen Kontos als kleines, immer sichtbares Fenster auf den Windows-Schreibtisch. Er zeigt wahlweise Seitenbesuche oder Klicks auf Kacheln im gewählten Zeitraum, als Summe und als Balken je Werkzeug, dazu Länder oder Verweise. Selbst zählt der Ticker nichts, er zeigt nur an, was GoatCounter schon weiß.',
      en: 'For everyone whose own website counts with GoatCounter: the Besucher-Ticker puts the numbers of your account on the Windows desktop as a small, always visible window. It shows either page visits or clicks on tiles for the chosen period, as a total and as bars per tool, plus countries or referrers. The ticker does not count anything itself. It only displays what GoatCounter already knows.',
      es: 'Para todos los que miden su propia web con GoatCounter: el Besucher-Ticker pone las cifras de tu propia cuenta en el escritorio de Windows como una ventana pequeña y siempre visible. Muestra, según prefieras, las visitas a páginas o los clics en tarjetas en el periodo elegido, como total y en forma de barras por herramienta, además de países o referencias. El ticker no cuenta nada por sí mismo, solo muestra lo que GoatCounter ya sabe.',
      fr: 'Pour qui fait compter son propre site web par GoatCounter : le Besucher-Ticker affiche les chiffres du compte sur le bureau Windows sous forme de petite fenêtre toujours visible. Il montre au choix les visites de pages ou les clics sur les vignettes pour la période sélectionnée, sous forme de total et de barres par outil, plus les pays ou les référents. Le ticker ne compte rien lui-même, il montre seulement ce que GoatCounter sait déjà.',
      it: 'Per tutti quelli che fanno contare il proprio sito con GoatCounter: il Besucher-Ticker mette i numeri del proprio account sul desktop di Windows come una piccola finestra sempre visibile. Mostra a scelta le visite alle pagine o i clic sulle schede nel periodo selezionato, come totale e come barre per strumento, più paesi o referrer. Il ticker non conta niente da sé, mostra solo quello che GoatCounter sa già.',
      nl: 'Voor iedereen die de eigen website door GoatCounter laat tellen: de Besucher-Ticker zet de cijfers van je eigen account als klein, altijd zichtbaar venster op het Windows-bureaublad. Hij toont naar keuze paginabezoeken of klikken op tegels in de gekozen periode, als totaal en als balken per tool, plus landen of verwijzers. De ticker telt zelf niets, hij laat alleen zien wat GoatCounter al weet.',
      pl: 'Dla wszystkich, którzy zliczają ruch na własnej stronie w usłudze GoatCounter: Besucher-Ticker stawia liczby z własnego konta na pulpicie Windows jako małe, zawsze widoczne okno. Pokazuje do wyboru odwiedziny stron albo kliknięcia kafelków w wybranym okresie, jako sumę i jako słupki dla każdego narzędzia, do tego kraje albo źródła wejść. Ticker sam niczego nie liczy, pokazuje tylko to, co GoatCounter już wie.',
      pt: 'Para quem deixa o GoatCounter contar o próprio site: o Besucher-Ticker coloca os números da sua conta na área de trabalho do Windows como uma janelinha sempre visível. Ele mostra, à sua escolha, visitas às páginas ou cliques nos cartões no período escolhido, como total e em barras por ferramenta, e ainda países ou referências. O ticker não conta nada por conta própria, ele só mostra o que o GoatCounter já sabe.',
      tr: 'Kendi web sitesini GoatCounter ile saydıran herkes için: Besucher-Ticker, kendi hesabınızın sayılarını küçük, her zaman görünen bir pencere olarak Windows masaüstüne koyar. Seçilen dönem için tercihe göre ya sayfa ziyaretlerini ya da kartlara yapılan tıklamaları, toplam olarak ve araç başına çubuklar halinde, ayrıca ülkeleri veya yönlendirenleri gösterir. Ticker kendisi hiçbir şey saymaz, yalnızca GoatCounter’ın zaten bildiğini gösterir.',
      ru: 'Для всех, кто считает посещения своего сайта через GoatCounter: Besucher-Ticker показывает цифры вашего аккаунта на рабочем столе Windows в небольшом, всегда видимом окне. Там видны, на ваш выбор, посещения страниц или клики по плиткам за выбранный период, общей суммой и столбиками по инструментам, плюс страны или источники переходов. Сам тикер ничего не считает, он только показывает то, что GoatCounter уже знает.',
      hi: 'उन सबके लिए जो अपनी वेबसाइट GoatCounter से गिनवाते हैं: Besucher-Ticker आपके अपने खाते के आँकड़ों को एक छोटी, हमेशा दिखने वाली विंडो के रूप में Windows डेस्कटॉप पर रख देता है। उसमें आपकी पसंद के अनुसार चुनी हुई अवधि के पेज विज़िट या कार्डों पर क्लिक दिखते हैं, कुल योग के रूप में और प्रति टूल बार के रूप में, और साथ में देश या रेफ़रर। टिकर खुद कुछ नहीं गिनता, वह बस वही दिखाता है जो GoatCounter पहले से जानता है।',
      zh: '给所有让 GoatCounter 统计自己网站的人：Besucher-Ticker 用一个小小的、始终可见的窗口，把你自己账号里的数字摆在 Windows 桌面上。它显示所选时间段内的页面访问或卡片点击（二者任选其一），既有总数，也有按工具的柱条，另外还有国家或来源。这个 Ticker 自己什么都不统计，它只显示 GoatCounter 已经知道的东西。',
      ja: '自分のウェブサイトを GoatCounter で数えてもらっている方へ: Besucher-Ticker は、自分のアカウントの数字を、小さくて常に見えるウィンドウとして Windows のデスクトップに置きます。選んだ期間のページ訪問かカードのクリックのどちらかを、合計とツールごとのバーで示し、さらに国または参照元も表示します。Ticker 自体は何も数えません。GoatCounter がすでに知っていることを表示するだけです。',
      ko: '자기 웹사이트를 GoatCounter로 집계하게 하는 분들을 위한 도구입니다. Besucher-Ticker는 자기 계정의 숫자를 Windows 바탕화면 위에 작고 늘 보이는 창으로 올려놓습니다. 선택한 기간의 페이지 방문 또는 타일 클릭 중 원하는 쪽을 합계와 도구별 막대로 보여 주고, 여기에 국가 또는 유입 경로도 보여 줍니다. 티커 자체는 아무것도 세지 않습니다. GoatCounter가 이미 아는 것을 보여 줄 뿐입니다.'
    },
    shots: [
      {
        file: 'ticker-de.webp',
        w: 300,
        h: 576,
        alt: {
          de: 'Der Besucher-Ticker mit Beispielzahlen: oben 41 Kachel-Klicks heute und 1.890 insgesamt, darunter ein Balken je Kachel von Collective-Calc bis WiFi QR Card und ganz unten die Verweise, also woher die Besucher kamen.',
          en: 'The Besucher-Ticker with sample numbers: at the top 41 tile clicks today and 1,890 in total, below that one bar per tile from Collective-Calc to WiFi QR Card, and at the bottom the referrers, meaning where the visitors came from. The picture shows the German interface.',
          es: 'El Besucher-Ticker con cifras de ejemplo: arriba 41 clics en tarjetas hoy y 1.890 en total, debajo una barra por tarjeta, desde Collective-Calc hasta WiFi QR Card, y abajo del todo las referencias, es decir, de dónde llegaron los visitantes. La imagen muestra la interfaz en alemán.',
          fr: 'Le Besucher-Ticker avec des chiffres d’exemple : en haut 41 clics sur les vignettes aujourd’hui et 1 890 au total, en dessous une barre par vignette, de Collective-Calc à WiFi QR Card, et tout en bas les référents, c’est-à-dire d’où venaient les visiteurs. L’image montre l’interface en allemand.',
          it: 'Il Besucher-Ticker con numeri di esempio: in alto 41 clic sulle schede oggi e 1.890 in totale, sotto una barra per ogni scheda, da Collective-Calc a WiFi QR Card, e in fondo i referrer, cioè da dove sono arrivati i visitatori. L’immagine mostra l’interfaccia in tedesco.',
          nl: 'De Besucher-Ticker met voorbeeldgetallen: bovenaan 41 tegelklikken vandaag en 1.890 in totaal, daaronder één balk per tegel, van Collective-Calc tot WiFi QR Card, en helemaal onderaan de verwijzers, dus waar de bezoekers vandaan kwamen. De afbeelding toont de Duitse interface.',
          pl: 'Besucher-Ticker z przykładowymi liczbami: u góry 41 kliknięć kafelków dzisiaj i 1 890 łącznie, pod spodem jeden pasek na każdy kafelek, od Collective-Calc do WiFi QR Card, a na samym dole odsyłacze, czyli skąd przyszli odwiedzający. Obraz pokazuje interfejs po niemiecku.',
          pt: 'O Besucher-Ticker com números de exemplo: no alto 41 cliques nos cartões hoje e 1.890 no total, abaixo uma barra por cartão, de Collective-Calc até WiFi QR Card, e lá embaixo as origens, ou seja, de onde vieram os visitantes. A imagem mostra a interface em alemão.',
          tr: 'Örnek sayılarla Besucher-Ticker: üstte bugün 41 kart tıklaması ve toplam 1.890, altında Collective-Calc’tan WiFi QR Card’a kadar her kart için bir çubuk, en altta da yönlendirenler, yani ziyaretçilerin nereden geldiği. Görselde Almanca arayüz görünüyor.',
          ru: 'Besucher-Ticker с примерными цифрами: вверху 41 клик по плиткам за сегодня и 1 890 всего, ниже по одной полосе на каждую плитку, от Collective-Calc до WiFi QR Card, а в самом низу источники переходов, то есть откуда пришли посетители. На картинке интерфейс на немецком.',
          hi: 'उदाहरण वाले आँकड़ों के साथ Besucher-Ticker: ऊपर आज के 41 कार्ड क्लिक और कुल 1,890, उसके नीचे हर कार्ड के लिए एक बार, Collective-Calc से WiFi QR Card तक, और सबसे नीचे रेफ़रर, यानी विज़िटर कहाँ से आए। तस्वीर में जर्मन इंटरफ़ेस दिख रहा है।',
          zh: '带示例数字的 Besucher-Ticker：上方是今天 41 次卡片点击、总计 1,890 次，下面每张卡片一条横条，从 Collective-Calc 到 WiFi QR Card，最下面是来源，也就是访客从哪里来。图中是德语界面。',
          ja: 'サンプルの数字を入れた Besucher-Ticker。上に今日のカードのクリック数41と累計1,890、その下に Collective-Calc から WiFi QR Card までカードごとのバー、いちばん下に参照元（訪問者がどこから来たか）。画像はドイツ語の画面です。',
          ko: '예시 숫자를 넣은 Besucher-Ticker. 위에는 오늘 타일 클릭 41과 누적 1,890, 그 아래에는 Collective-Calc부터 WiFi QR Card까지 타일마다 막대 하나, 맨 아래에는 유입 경로, 곧 방문자가 어디서 왔는지가 나옵니다. 그림 속 화면은 독일어입니다.'
        }
      }
    ],
    steps: {
      de: [
        'Die ZIP-Datei aus den Releases laden, entpacken und die Exe doppelklicken. Windows meldet „Unbekannter Herausgeber“, weil die Datei nicht signiert ist. Über „Weitere Informationen“ geht es weiter.',
        'Beim ersten Start die Adresse der eigenen GoatCounter-Seite eintippen und ein API-Token einfügen. Das Token legst du auf deiner GoatCounter-Seite an: Benutzername oben rechts → API → „Add new token“. Das Häkchen „Read statistics“ genügt.',
        'Das Overlay mit der Maus dorthin ziehen, wo es nicht stört. Rechtsklick aufs Symbol im Infobereich der Taskleiste: Zeitraum, Zusatzblock, Zählweise, Einstellungen, Nächstes Theme, Sprache.'
      ],
      en: [
        'Download the ZIP from the releases, unpack it and double-click the exe. Windows will say “unknown publisher” because the file is not signed. Continue via “more info”.',
        'On first start, type in the address of your own GoatCounter site and paste an API token. You create the token on your GoatCounter site: username in the top right → API → “Add new token”. Checking “Read statistics” is enough.',
        'Drag the overlay wherever it does not get in the way. Right-click the tray icon for Time range, Extra block, Counting, Settings, Next theme and Language.'
      ],
      es: [
        'Descarga el archivo ZIP desde las versiones, descomprímelo y haz doble clic en el exe. Windows avisa de «Editor desconocido» porque el archivo no está firmado. Se continúa con «Más información».',
        'En el primer arranque, escribe la dirección de tu propia página de GoatCounter y pega un token de la API. El token lo creas en tu página de GoatCounter: nombre de usuario arriba a la derecha → API → «Add new token». Basta con la casilla «Read statistics».',
        'Arrastra la ventana flotante con el ratón a donde no moleste. Clic derecho en el icono del área de notificación de la barra de tareas: Periodo, Bloque extra, Recuento, Ajustes, Siguiente tema, Idioma.'
      ],
      fr: [
        'Télécharger le fichier ZIP depuis les releases, le décompresser et double-cliquer sur l’exécutable. Windows signale « Éditeur inconnu », parce que le fichier n’est pas signé. On continue via « Informations complémentaires ».',
        'Au premier démarrage, taper l’adresse de votre propre page GoatCounter et coller un jeton d’API. Le jeton, vous le créez sur votre page GoatCounter : nom d’utilisateur en haut à droite → API → « Add new token ». La case « Read statistics » suffit.',
        'Faire glisser la fenêtre flottante à la souris là où elle ne gêne pas. Clic droit sur l’icône dans la zone de notification de la barre des tâches : Période, Bloc supplémentaire, Comptage, Réglages, Thème suivant, Langue.'
      ],
      it: [
        'Scarica il file ZIP dalle release, decomprimilo e fai doppio clic sull’eseguibile. Windows segnala «Editore sconosciuto» perché il file non è firmato: prosegui con «Ulteriori informazioni».',
        'Al primo avvio digita l’indirizzo della tua pagina GoatCounter e incolla un token API. Il token lo crei sulla tua pagina GoatCounter: nome utente in alto a destra → API → «Add new token». Basta la spunta «Read statistics».',
        'Trascina l’overlay con il mouse dove non dà fastidio. Clic destro sull’icona nell’area di notifica della barra delle applicazioni: Periodo, Blocco extra, Conteggio, Impostazioni, Tema successivo, Lingua.'
      ],
      nl: [
        'Download het ZIP-bestand van de releases, pak het uit en dubbelklik op de exe. Windows meldt ‘Onbekende uitgever’, omdat het bestand niet ondertekend is. Via ‘Meer informatie’ ga je verder.',
        'Typ bij de eerste start het adres van je eigen GoatCounter-pagina in en plak een API-token. Het token maak je aan op je GoatCounter-pagina: gebruikersnaam rechtsboven → API → ‘Add new token’. Het vinkje ‘Read statistics’ is genoeg.',
        'Sleep de overlay met de muis naar een plek waar hij niet stoort. Rechtsklik op het pictogram in het systeemvak van de taakbalk: Periode, Extra blok, Telwijze, Instellingen, Volgend thema, Taal.'
      ],
      pl: [
        'Pobrać plik ZIP ze strony wydań, rozpakować i kliknąć dwukrotnie plik exe. Windows zgłosi „Nieznany wydawca”, bo plik nie jest podpisany. Dalej prowadzi „Więcej informacji”.',
        'Przy pierwszym uruchomieniu wpisać adres własnej strony w GoatCounter i wkleić token API. Token zakładasz na swojej stronie w GoatCounter: nazwa użytkownika w prawym górnym rogu → API → „Add new token”. Wystarczy zaznaczenie „Read statistics”.',
        'Przeciągnąć nakładkę myszą tam, gdzie nie przeszkadza. Prawy przycisk myszy na ikonie w obszarze powiadomień paska zadań: Okres, Dodatkowy blok, Liczenie, Ustawienia, Następny motyw, Język.'
      ],
      pt: [
        'Baixar o arquivo ZIP da página de versões, descompactar e dar um clique duplo no executável. O Windows avisa «Editor desconhecido», porque o arquivo não está assinado. Para continuar, use «Mais informações».',
        'Na primeira execução, digitar o endereço da sua própria página do GoatCounter e colar um token da API. O token você cria na sua página do GoatCounter: nome de usuário em cima à direita → API → «Add new token». Basta marcar «Read statistics».',
        'Arrastar o overlay com o mouse para onde não atrapalhe. Clicar com o botão direito no ícone da área de notificação da barra de tarefas: Período, Bloco extra, Contagem, Configurações, Próximo tema, Idioma.'
      ],
      tr: [
        'ZIP dosyasını sürümler sayfasından indirin, açın ve exe dosyasına çift tıklayın. Dosya imzalı olmadığı için Windows “Bilinmeyen yayımcı” uyarısı verir. “Daha fazla bilgi” üzerinden devam edilir.',
        'İlk başlatmada kendi GoatCounter sayfanızın adresini yazın ve bir API belirteci yapıştırın. Belirteci kendi GoatCounter sayfanızda oluşturursunuz: sağ üstteki kullanıcı adı → API → “Add new token”. “Read statistics” kutusunu işaretlemek yeterlidir.',
        'Katmanı fareyle rahatsız etmeyeceği bir yere sürükleyin. Görev çubuğunun bildirim alanındaki simgeye sağ tıklayın: Zaman aralığı, Ek blok, Sayım, Ayarlar, Sonraki tema, Dil.'
      ],
      ru: [
        'Скачайте ZIP-файл со страницы выпусков, распакуйте и дважды щёлкните по exe. Windows сообщит «Неизвестный издатель», потому что файл не подписан. Продолжить можно через «Подробнее».',
        'При первом запуске впишите адрес своей страницы GoatCounter и вставьте токен API. Токен вы создаёте на своей странице GoatCounter: имя пользователя вверху справа → API → «Add new token». Галочки «Read statistics» достаточно.',
        'Перетащите оверлей мышью туда, где он не мешает. Правый щелчок по значку в области уведомлений панели задач: Период, Дополнительный блок, Подсчёт, Настройки, Следующая тема, Язык.'
      ],
      hi: [
        'रिलीज़ से ZIP फ़ाइल डाउनलोड करें, खोलें और exe पर दो बार क्लिक करें। Windows “अज्ञात प्रकाशक” की चेतावनी देता है, क्योंकि फ़ाइल पर हस्ताक्षर नहीं हैं। “अधिक जानकारी” से आगे बढ़ा जा सकता है।',
        'पहली बार शुरू करते समय अपनी GoatCounter साइट का पता टाइप करें और एक API टोकन चिपकाएँ। टोकन आप अपनी GoatCounter साइट पर बनाते हैं: ऊपर दाईं ओर उपयोक्ता नाम → API → “Add new token”। “Read statistics” का चेकबॉक्स काफ़ी है।',
        'ओवरले को माउस से वहाँ खींच ले जाएँ जहाँ वह परेशान न करे। टास्कबार के सूचना क्षेत्र में उसके चिह्न पर दायाँ क्लिक: समय अवधि, अतिरिक्त ब्लॉक, गिनती, सेटिंग्स, अगली थीम, भाषा।'
      ],
      zh: [
        '从发布页下载 ZIP 文件，解压后双击那个 exe。Windows 会提示“未知发布者”，因为这个文件没有签名。通过“更多信息”继续。',
        '首次启动时输入你自己 GoatCounter 站点的地址，并粘贴一个 API 令牌。令牌是在你的 GoatCounter 站点上创建的：右上角的用户名 → API → “Add new token”。勾上“Read statistics”就够了。',
        '用鼠标把这个悬浮窗拖到不碍事的地方。右键点击任务栏通知区域里的图标：时间范围、附加区块、计数方式、设置、下一个主题、语言。'
      ],
      ja: [
        'リリースページから ZIP ファイルをダウンロードして展開し、exe をダブルクリックします。ファイルに署名がないため、Windows は「不明な発行元」と表示します。「詳細情報」から先に進めます。',
        '初回起動時に、自分の GoatCounter サイトのアドレスを打ち込み、API トークンを貼り付けます。トークンは自分の GoatCounter のページで作ります: 右上のユーザー名 → API → 「Add new token」。「Read statistics」のチェックだけで足ります。',
        'オーバーレイをマウスで、邪魔にならない場所へドラッグします。タスクバーの通知領域のアイコンを右クリックすると、期間、追加ブロック、集計方法、設定、次のテーマ、言語が出てきます。'
      ],
      ko: [
        '릴리스에서 ZIP 파일을 내려받아 압축을 풀고 exe를 두 번 누릅니다. 파일에 서명이 없어서 Windows가 ‘알 수 없는 게시자’라고 알립니다. ‘추가 정보’를 거쳐 계속 진행하면 됩니다.',
        '처음 실행할 때 자기 GoatCounter 사이트의 주소를 입력하고 API 토큰을 붙여 넣습니다. 토큰은 자기 GoatCounter 페이지에서 만듭니다: 오른쪽 위의 사용자 이름 → API → ‘Add new token’. ‘Read statistics’ 체크 하나면 충분합니다.',
        '오버레이를 마우스로 끌어서 방해되지 않는 자리에 둡니다. 작업 표시줄 알림 영역의 아이콘을 오른쪽 클릭하면 기간, 추가 블록, 집계 방식, 설정, 다음 테마, 언어가 나옵니다.'
      ]
    },
    pitfalls: {
      de: [
        'Ohne eigenes GoatCounter-Konto zeigt der Ticker nichts an. Er ist ein Anzeigegerät für die eigenen Zahlen, kein Zählwerkzeug für fremde Seiten.',
        'Die große Zahl ist die Summe aller Seiten oder aller Kacheln. Die Balken zeigen nur die größten Werkzeuge, passen alle hinein, ergeben sie zusammen genau diese Zahl. GoatCounter zählt dabei Besucher: Klickt jemand bei einem Besuch mehrmals auf dasselbe, zählt das einmal.',
        'Das Token liegt in der config.json neben dem Programm, mit pywin32 verschlüsselt und an Benutzerkonto und Rechner gebunden. Exe und config.json müssen also im selben Ordner bleiben.',
        'Nur Windows. Die Oberfläche spricht 14 Sprachen und richtet sich nach Windows, umstellen kannst du das im Menü unter „Sprache“. Einen Update-Prüfer gibt es nicht, neue Fassungen holst du dir selbst auf der Releases-Seite.'
      ],
      en: [
        'Without your own GoatCounter account the ticker shows nothing. It is a display for your own numbers, not a counting tool for other people’s sites.',
        'The big number is the total of all pages or of all tiles. The bars show only the biggest tools; if they all fit, together they add up to exactly that number. GoatCounter counts visitors here: if someone clicks the same thing several times during one visit, it counts once.',
        'The token lives in config.json next to the program, encrypted with pywin32 and bound to your user account and machine. So the exe and config.json have to stay in the same folder.',
        'Windows only. The interface speaks 14 languages and follows Windows, and you can switch it under “Language” in the menu. There is no update checker, so you fetch new versions from the releases page yourself.'
      ],
      es: [
        'Sin una cuenta propia de GoatCounter el ticker no muestra nada: es un visor de tus propias cifras, no una herramienta de recuento para páginas ajenas.',
        'La cifra grande es la suma de todas las páginas o de todas las tarjetas. Las barras muestran solo las herramientas con las cifras más altas; si caben todas, juntas dan exactamente esa cifra. Aquí GoatCounter cuenta visitantes: si alguien hace clic varias veces en lo mismo durante una visita, se cuenta una sola vez.',
        'El token está en el config.json que hay junto al programa, cifrado con pywin32 y ligado a la cuenta de usuario y al ordenador. Por eso el exe y config.json tienen que quedarse en la misma carpeta.',
        'Solo Windows. La interfaz habla 14 idiomas y sigue a Windows, puedes cambiarlo en el menú, en «Idioma». No hay comprobador de actualizaciones, así que las versiones nuevas las buscas tú en la página de versiones.'
      ],
      fr: [
        'Sans compte GoatCounter à soi, le ticker n’affiche rien. C’est un appareil d’affichage pour ses propres chiffres, pas un outil de comptage pour les sites des autres.',
        'Le grand nombre est la somme de toutes les pages ou de toutes les vignettes. Les barres ne montrent que les outils aux chiffres les plus élevés ; s’ils y tiennent tous, leur somme donne exactement ce nombre. GoatCounter compte ici des visiteurs : si quelqu’un clique plusieurs fois sur la même chose pendant une visite, cela n’est compté qu’une fois.',
        'Le jeton se trouve dans le fichier config.json, à côté du programme, chiffré avec pywin32 et lié au compte utilisateur et à la machine. L’exécutable et config.json doivent donc rester dans le même dossier.',
        'Windows uniquement. L’interface parle 14 langues et suit Windows, vous pouvez en changer dans le menu, sous « Langue ». Il n’y a pas de vérificateur de mises à jour, les nouvelles versions, vous allez donc les chercher vous-même sur la page des releases.'
      ],
      it: [
        'Senza un proprio account GoatCounter il ticker non mostra niente: è un visualizzatore dei propri numeri, non uno strumento di conteggio per siti altrui.',
        'Il numero grande è la somma di tutte le pagine o di tutte le schede. Le barre mostrano solo gli strumenti con i numeri più alti; se ci stanno tutti, insieme danno esattamente quel numero. GoatCounter qui conta i visitatori: se qualcuno clicca più volte sulla stessa cosa durante una visita, viene contato una volta sola.',
        'Il token si trova nel file config.json accanto al programma, cifrato con pywin32 e legato all’account utente e al computer. Per questo l’eseguibile e config.json devono restare nella stessa cartella.',
        'Solo Windows. L’interfaccia parla 14 lingue e segue Windows, puoi cambiarla dal menu, alla voce «Lingua». Non c’è un controllo degli aggiornamenti: le versioni nuove te le prendi da solo sulla pagina delle release.'
      ],
      nl: [
        'Zonder een eigen GoatCounter-account laat de ticker niets zien. Hij is een weergaveapparaat voor je eigen cijfers, geen telinstrument voor de pagina’s van anderen.',
        'Het grote getal is het totaal van alle pagina’s of van alle tegels. De balken tonen alleen de grootste tools; passen ze er allemaal in, dan leveren ze samen precies dat getal op. GoatCounter telt daarbij bezoekers: klikt iemand tijdens één bezoek meerdere keren op hetzelfde, dan telt dat één keer.',
        'Het token staat in de config.json naast het programma, met pywin32 versleuteld en gebonden aan gebruikersaccount en computer. De exe en config.json moeten daarom in dezelfde map blijven.',
        'Alleen Windows. De interface spreekt 14 talen en volgt Windows, omzetten doe je in het menu onder ‘Taal’. Een updatecontrole is er niet, nieuwe versies haal je dus zelf op de releases-pagina.'
      ],
      pl: [
        'Bez własnego konta w GoatCounter ticker nic nie pokazuje. Jest urządzeniem wyświetlającym własne liczby, nie narzędziem do liczenia cudzych stron.',
        'Duża liczba to suma wszystkich stron albo wszystkich kafelków. Słupki pokazują tylko największe narzędzia; jeśli zmieszczą się wszystkie, razem dają dokładnie tę liczbę. GoatCounter liczy przy tym odwiedzających: jeśli ktoś podczas jednej wizyty kliknie kilka razy w to samo, zostanie to policzone jeden raz.',
        'Token leży w pliku config.json obok programu, zaszyfrowany za pomocą pywin32 i związany z kontem użytkownika i komputerem. Exe i config.json muszą więc zostać w tym samym folderze.',
        'Tylko Windows. Interfejs mówi w 14 językach i dopasowuje się do Windows, zmienisz to w menu pod „Język”. Sprawdzania aktualizacji nie ma, więc nowe wersje pobierasz samodzielnie ze strony wydań.'
      ],
      pt: [
        'Sem conta própria no GoatCounter, o ticker não mostra nada. Ele é um mostrador para os seus próprios números, não uma ferramenta de contagem para sites dos outros.',
        'O número grande é a soma de todas as páginas ou de todos os cartões. As barras mostram só as maiores ferramentas; se couberem todas, juntas dão exatamente esse número. O GoatCounter conta visitantes: se alguém clica várias vezes na mesma coisa durante uma visita, isso conta uma vez só.',
        'O token fica no config.json ao lado do programa, criptografado com o pywin32 e preso à conta de usuário e ao computador. Por isso, o executável e o config.json precisam ficar na mesma pasta.',
        'Só Windows. A interface fala 14 idiomas e segue o Windows, e você troca isso no menu, em «Idioma». Não há verificador de atualizações, então você busca as versões novas por conta própria na página de versões.'
      ],
      tr: [
        'Kendi GoatCounter hesabınız olmadan Ticker hiçbir şey göstermez. O, kendi sayılarınız için bir gösterge aygıtıdır, başkalarının sayfaları için bir sayma aracı değil.',
        'Büyük sayı, tüm sayfaların ya da tüm kartların toplamıdır. Çubuklar yalnızca en büyük araçları gösterir; hepsi sığıyorsa, toplamları tam olarak bu sayıyı verir. GoatCounter burada ziyaretçileri sayar: Biri bir ziyaret sırasında aynı şeye birkaç kez tıklarsa, bu bir kez sayılır.',
        'Belirteç, programın yanındaki config.json dosyasında durur, pywin32 ile şifrelenmiş ve kullanıcı hesabına ve bilgisayara bağlı olarak. Bu yüzden exe ile config.json aynı klasörde kalmalıdır.',
        'Yalnızca Windows. Arayüz 14 dil konuşur ve Windows’u izler, menüdeki “Dil” bölümünden değiştirebilirsiniz. Güncelleme denetleyicisi yoktur, yeni sürümleri sürümler sayfasından kendiniz alırsınız.'
      ],
      ru: [
        'Без собственного аккаунта GoatCounter тикер ничего не показывает. Он показывает ваши собственные цифры, а не считает чужие сайты.',
        'Большое число показывает сумму по всем страницам или по всем плиткам. Столбики показывают только инструменты с наибольшими значениями; если все помещаются, в сумме они дают ровно это число. GoatCounter при этом считает посетителей: если кто-то за одно посещение несколько раз кликает по одному и тому же, это засчитывается один раз.',
        'Токен лежит в config.json рядом с программой, зашифрованный средствами pywin32 и привязанный к учётной записи и компьютеру. Поэтому exe и config.json должны оставаться в одной папке.',
        'Только Windows. Интерфейс говорит на 14 языках и следует языку Windows, сменить его можно в меню, в пункте «Язык». Проверки обновлений нет, новые версии вы забираете сами со страницы выпусков.'
      ],
      hi: [
        'अपने GoatCounter खाते के बिना टिकर कुछ नहीं दिखाता। वह आपके अपने आँकड़ों के लिए एक प्रदर्शक है, दूसरों की साइटों के लिए गिनने का औज़ार नहीं।',
        'बड़ी संख्या सभी पेजों या सभी कार्डों का जोड़ है। बार सिर्फ़ सबसे ज़्यादा संख्या वाले टूल दिखाते हैं; अगर सब समा जाएँ, तो उनका जोड़ ठीक यही संख्या होता है। GoatCounter यहाँ विज़िटर गिनता है: अगर कोई एक ही विज़िट में एक ही चीज़ पर कई बार क्लिक करे, तो वह एक बार गिना जाता है।',
        'टोकन प्रोग्राम के बग़ल में config.json में रहता है, pywin32 से एन्क्रिप्ट किया हुआ और आपके उपयोक्ता खाते और कंप्यूटर से बँधा हुआ। इसीलिए exe और config.json को एक ही फ़ोल्डर में रहना चाहिए।',
        'केवल Windows। इंटरफ़ेस 14 भाषाएँ बोलता है और Windows की भाषा अपनाता है, मेन्यू में “भाषा” से आप इसे बदल सकते हैं। अपडेट जाँचने वाला कोई हिस्सा नहीं है, इसलिए नए संस्करण आपको खुद रिलीज़ पेज से लेने होते हैं।'
      ],
      zh: [
        '没有自己的 GoatCounter 账号，这个 Ticker 什么都显示不了。它是显示你自己数字的仪表，不是统计别人网站的工具。',
        '大数字是所有页面或所有卡片的总和。柱条只显示数值最大的几个工具；如果所有工具都放得下，它们加起来正好等于这个数字。GoatCounter 在这里统计的是访客：如果有人在一次访问中多次点击同一个东西，只算一次。',
        '令牌放在程序旁边的 config.json 里，用 pywin32 加密，并绑定到用户账号和这台电脑。所以 exe 和 config.json 必须留在同一个文件夹里。',
        '仅限 Windows。界面支持 14 种语言，默认跟随 Windows，可以在菜单的“语言”里切换。没有更新检查器，新版本要你自己去发布页取。'
      ],
      ja: [
        '自分の GoatCounter アカウントがないと、Ticker は何も表示しません。自分の数字のための表示装置であって、他人のサイトを数える道具ではありません。',
        '大きな数字は、すべてのページまたはすべてのカードの合計です。バーは数値の大きいツールだけを表示します。すべてのツールが収まる場合は、合わせるとちょうどこの数字になります。ここで GoatCounter が数えているのは訪問者です: 1回の訪問で同じものを何度クリックしても、1回として数えます。',
        'トークンはプログラムの隣の config.json にあり、pywin32 で暗号化され、ユーザーアカウントとパソコンに結び付けられています。そのため exe と config.json は同じフォルダーに置いたままにする必要があります。',
        'Windows のみです。画面は14言語に対応し、Windows の言語に合わせます。メニューの「言語」で切り替えられます。更新チェッカーはないので、新しい版はリリースページから自分で取ってきてください。'
      ],
      ko: [
        '자기 GoatCounter 계정이 없으면 티커는 아무것도 보여 주지 않습니다. 이것은 자기 숫자를 보는 표시 장치이지, 남의 사이트를 세는 도구가 아닙니다.',
        '큰 숫자는 모든 페이지 또는 모든 타일의 합계입니다. 막대는 수치가 가장 큰 도구들만 보여 주며, 도구가 모두 다 들어가면 합쳐서 정확히 이 숫자가 됩니다. 이때 GoatCounter는 방문자를 셉니다: 누군가 한 번 방문하는 동안 같은 것을 여러 번 클릭해도 한 번으로 칩니다.',
        '토큰은 프로그램 옆의 config.json에 들어 있고, pywin32로 암호화되어 사용자 계정과 컴퓨터에 묶여 있습니다. 그래서 exe와 config.json은 같은 폴더에 남아 있어야 합니다.',
        'Windows 전용입니다. 화면은 14개 언어를 지원하고 Windows 언어를 따르며, 메뉴의 ‘언어’에서 바꿀 수 있습니다. 업데이트 검사기는 없으니 새 버전은 릴리스 페이지에서 직접 가져와야 합니다.'
      ]
    },
    docs: {
      de: 'https://github.com/Dennismit2n/besucher-ticker/blob/main/README.de.md',
      en: 'https://github.com/Dennismit2n/besucher-ticker/blob/main/README.md',
      es: 'https://github.com/Dennismit2n/besucher-ticker/blob/main/README.md',
      fr: 'https://github.com/Dennismit2n/besucher-ticker/blob/main/README.md',
      it: 'https://github.com/Dennismit2n/besucher-ticker/blob/main/README.md',
      nl: 'https://github.com/Dennismit2n/besucher-ticker/blob/main/README.md',
      pl: 'https://github.com/Dennismit2n/besucher-ticker/blob/main/README.md',
      pt: 'https://github.com/Dennismit2n/besucher-ticker/blob/main/README.md',
      tr: 'https://github.com/Dennismit2n/besucher-ticker/blob/main/README.md',
      ru: 'https://github.com/Dennismit2n/besucher-ticker/blob/main/README.md',
      hi: 'https://github.com/Dennismit2n/besucher-ticker/blob/main/README.md',
      zh: 'https://github.com/Dennismit2n/besucher-ticker/blob/main/README.md',
      ja: 'https://github.com/Dennismit2n/besucher-ticker/blob/main/README.md',
      ko: 'https://github.com/Dennismit2n/besucher-ticker/blob/main/README.md'
    }
  },

  fontart: {
    purpose: {
      de: 'Deine eigene Handschrift als richtige Schriftart: Du malst die Buchstaben mit Maus, Stift oder Finger, fontART rechnet sie in eine .ttf-Datei um, und die installierst du in Windows und schreibst damit in Word, LibreOffice oder Canva. Die kostenlose Testversion gibt es zweimal, als Seite, die im Browser läuft (auch am Handy), und als Programm für Windows.',
      en: 'Your own handwriting as a real typeface: you draw the letters with a mouse, a pen or your finger, fontART turns them into a .ttf file, and you install that in Windows to write with it in Word, LibreOffice or Canva. The free trial comes twice over: as a page that runs in your browser, phones included, and as a program for Windows.',
      es: 'Tu propia letra como una fuente de verdad: dibujas las letras con el ratón, un lápiz o el dedo, fontART las convierte en un archivo .ttf, y ese archivo lo instalas en Windows y escribes con él en Word, LibreOffice o Canva. La versión de prueba gratuita existe en dos formas: como página que funciona en el navegador, también en el móvil, y como programa para Windows.',
      fr: 'Votre propre écriture comme véritable police : vous dessinez les lettres à la souris, au stylet ou au doigt, fontART les convertit en un fichier .ttf, et celui-ci, vous l’installez dans Windows pour vous en servir dans Word, LibreOffice ou Canva. La version d’essai gratuite existe en deux versions, comme page qui tourne dans le navigateur (sur téléphone aussi) et comme programme pour Windows.',
      it: 'La tua scrittura a mano come vero carattere tipografico: tu disegni le lettere con il mouse, un pennino o il dito, fontART le converte in un file .ttf, che poi installi in Windows per scrivere in Word, LibreOffice o Canva. La versione di prova gratuita esiste in due forme: come pagina che gira nel browser, anche sul telefono, e come programma per Windows.',
      nl: 'Je eigen handschrift als echt lettertype: jij tekent de letters met muis, stylus of vinger, fontART rekent ze om naar een .ttf-bestand, en dat installeer je in Windows om ermee te schrijven in Word, LibreOffice of Canva. De gratis proefversie is er twee keer, als pagina die in de browser draait (ook op de telefoon) en als programma voor Windows.',
      pl: 'Twoje własne pismo odręczne jako prawdziwy krój pisma: malujesz litery myszą, rysikiem albo palcem, fontART zamienia je w plik .ttf, a ten instalujesz w Windows i piszesz nim w Wordzie, LibreOffice albo Canvie. Darmowa wersja próbna występuje w dwóch postaciach, jako strona, która działa w przeglądarce (także na telefonie), i jako program dla Windows.',
      pt: 'A sua própria letra como uma fonte de verdade: você desenha as letras com o mouse, com uma caneta ou com o dedo, o fontART transforma tudo num arquivo .ttf, e aí você instala esse arquivo no Windows e escreve com ele no Word, no LibreOffice ou no Canva. A versão de teste gratuita existe em duas versões, como página que roda no navegador (também no celular) e como programa para Windows.',
      tr: 'Kendi el yazınız gerçek bir yazı tipi olarak: Harfleri fareyle, kalemle ya da parmakla çizersiniz, fontART bunları bir .ttf dosyasına dönüştürür, siz de onu Windows’a kurup Word, LibreOffice ya da Canva’da onunla yazarsınız. Ücretsiz deneme sürümü iki biçimde var, tarayıcıda çalışan bir sayfa olarak (telefonda da) ve Windows için bir program olarak.',
      ru: 'Ваш собственный почерк как настоящий шрифт: вы рисуете буквы мышью, стилусом или пальцем, fontART превращает их в файл .ttf, а его вы устанавливаете в Windows и пишете им в Word, LibreOffice или Canva. Бесплатная пробная версия существует в двух видах: как страница, которая работает в браузере (в том числе на телефоне), и как программа для Windows.',
      hi: 'आपकी अपनी लिखावट एक असली फ़ॉन्ट के रूप में: आप अक्षरों को माउस, स्टाइलस या उँगली से बनाते हैं, fontART उन्हें .ttf फ़ाइल में बदल देता है, और उसे आप Windows में इंस्टॉल करके Word, LibreOffice या Canva में उससे लिखते हैं। मुफ़्त परीक्षण संस्करण दो रूपों में है, एक पेज के रूप में जो ब्राउज़र में चलता है (फ़ोन पर भी) और Windows के लिए एक प्रोग्राम के रूप में।',
      zh: '把你自己的手写体变成一套真正的字体：你用鼠标、触控笔或手指画出字母，fontART 把它们算成一个 .ttf 文件，你把它装进 Windows，然后就能用它在 Word、LibreOffice 或 Canva 里写字。免费的试用版有两份：一个在浏览器里运行的页面（手机上也行），以及一个 Windows 程序。',
      ja: '自分の手書きを本物のフォントに: マウス、ペン、指で文字を描くと、fontART がそれを .ttf ファイルに計算し直します。それを Windows にインストールすれば、Word、LibreOffice、Canva でその字が書けます。無料の体験版は2通りあります: ブラウザーで動くページ（スマートフォンでも）と、Windows 用のプログラムです。',
      ko: '내 손글씨를 진짜 글꼴로: 마우스, 펜, 손가락으로 글자를 그리면 fontART가 그것을 .ttf 파일로 계산해 내고, 그 파일을 Windows에 설치해 Word, LibreOffice, Canva에서 그 글씨로 씁니다. 무료 체험판은 두 가지로 있습니다: 브라우저에서 돌아가는 페이지(휴대폰에서도)와 Windows용 프로그램입니다.'
    },
    shots: [
      {
        files: {
          de: ['fontart-de.webp', 1600, 1088],
          en: ['fontart-en.webp', 1600, 1088]
        },
        alt: {
          de: 'fontART in der Browserfassung: links die Liste der Zeichen, in der Mitte das Zeichenblatt mit einem von Hand gezeichneten „a“, darunter die Vorschau, die das Testwort „hallo“ schon in der eigenen Schrift zeigt.',
          en: 'fontART in the browser version: on the left the list of characters, in the middle the drawing sheet with a hand-drawn “a”, and below it the preview, which already shows the test word “hello” in your own font.',
          es: 'fontART en la versión para navegador: a la izquierda la lista de caracteres, en el centro la hoja de dibujo con una «a» hecha a mano y debajo la vista previa, que ya muestra la palabra de prueba «hello» con la letra propia. La interfaz de la imagen está en inglés.',
          fr: 'fontART dans sa version navigateur : à gauche la liste des caractères, au milieu la feuille de dessin avec un « a » tracé à la main, et en dessous l’aperçu, qui montre déjà le mot test « hello » dans votre propre écriture. L’interface de l’image est en anglais.',
          it: 'fontART nella versione per browser: a sinistra l’elenco dei caratteri, al centro il foglio da disegno con una «a» tracciata a mano e sotto l’anteprima, che mostra già la parola di prova «hello» nella propria scrittura. L’interfaccia nell’immagine è in inglese.',
          nl: 'fontART in de browserversie: links de lijst met tekens, in het midden het tekenblad met een met de hand getekende ‘a’, en daaronder de voorvertoning, die het testwoord ‘hello’ al in je eigen letter laat zien. De interface op de afbeelding is Engels.',
          pl: 'fontART w wersji przeglądarkowej: po lewej lista znaków, pośrodku arkusz do rysowania z ręcznie narysowanym „a”, a pod nim podgląd, który już pokazuje słowo testowe „hello” własnym pismem. Interfejs na obrazku jest po angielsku.',
          pt: 'fontART na versão para navegador: à esquerda a lista de caracteres, no meio a folha de desenho com um «a» feito à mão e abaixo a prévia, que já mostra a palavra de teste «hello» na sua própria letra. A interface na imagem está em inglês.',
          tr: 'Tarayıcı sürümünde fontART: solda karakter listesi, ortada elle çizilmiş bir “a” bulunan çizim sayfası, altında da test kelimesi “hello”yu kendi yazınızla gösteren önizleme. Görseldeki arayüz İngilizcedir.',
          ru: 'fontART в браузерной версии: слева список символов, посередине лист для рисования с нарисованной от руки «a», а под ним предпросмотр, где тестовое слово «hello» уже показано вашим собственным почерком. Интерфейс на картинке английский.',
          hi: 'ब्राउज़र वाले संस्करण में fontART: बाईं ओर अक्षरों की सूची, बीच में हाथ से बनाया गया “a” वाला ड्रॉइंग शीट, और उसके नीचे प्रीव्यू, जो टेस्ट शब्द “hello” को पहले से आपकी अपनी लिखावट में दिखाता है। तस्वीर में इंटरफ़ेस अंग्रेज़ी में है।',
          zh: '浏览器版的 fontART：左边是字符列表，中间是画着手写“a”的绘图纸，下面是预览，已经用你自己的字体显示测试词“hello”。图中的界面是英文。',
          ja: 'ブラウザー版の fontART。左に文字の一覧、中央に手書きの「a」が描かれた描画シート、その下に、テスト用の単語「hello」をもう自分の文字で表示しているプレビュー。画像の画面は英語です。',
          ko: '브라우저 버전의 fontART. 왼쪽에는 글자 목록, 가운데에는 손으로 그린 ‘a’가 있는 그리기 판, 그 아래에는 테스트 단어 ‘hello’를 벌써 내 글씨체로 보여 주는 미리 보기가 있습니다. 그림 속 화면은 영어입니다.'
        }
      }
    ],
    full: {
      de: [
        'Die Testversion lässt dich alles ausprobieren: malen, Konstruktionslinien, Geist-Glyph zum Vergleichen, Kerning-Vorschläge, Tipptest, Speichern und Laden deiner Arbeit. Kein Werkzeug ist beschnitten, zu ist allein der Ausgang. Der Export gibt die Kleinbuchstaben a bis z aus, immer unter dem Namen „fontART DEMO“, und die übrigen Ausgabewege (.woff, Musterblatt, Komplett-Paket, Fett und Kursiv, Übungsblatt, Video-Mitschnitt) sind in dieser Fassung gar nicht erst eingebaut.',
        'Welche der beiden Fassungen? Im Browser bist du mit einem Klick am Malen, mit Finger oder Stift (am Berührbildschirm kommt das der Handschrift näher als jede Maus), und dort läuft keine Uhr. Das Windows-Programm liegt näher an der Vollversion und läuft 60 Minuten je Start, dafür installierst du die fertige Schrift gleich und probierst sie in Word aus. Am Handy geht das nicht: Eine Schriftdatei lässt sich unter Android und iOS nicht als Systemschrift einrichten. Das Handy ist also das bessere Malgerät und der Rechner das Installgerät, die .ttf schickst du dir einfach selbst.',
        'Die Vollversion zeichnet alle 333 Zeichen statt 26 (Groß- und Kleinbuchstaben, Zahlen, Umlaute, ß, Satzzeichen, dazu Griechisch, Kyrillisch und die japanischen Silbenschriften), sie trägt den Namen, den du eintippst, und sie kennt die Ausgänge, die hier fehlen. Sie ist in Arbeit. Wann sie fertig ist und auf welchem Weg sie zu haben sein wird, steht noch nicht fest. Sobald es feststeht, steht es hier.',
        'Bleibt die Frage, warum ausgerechnet dieses eine Werkzeug Geld kosten soll, wo unten in der Fußzeile „Quelloffen auf GitHub“ steht. Die anderen tun jeweils eine Sache und waren an ein paar Abenden fertig. fontART baut echte TrueType-Dateien (Konturen, Seitenabstände, Kerning, Namenstabellen) und ist damit um ein Vielfaches größer als alles andere in dieser Werkstatt. Programme, die das können, kosten alle Geld. Die Werkstatt bleibt kostenlos, nur dieses eine Werkzeug soll die Zeit tragen, die in ihr steckt.',
        'Was die Testversion ausdrücklich nicht tut: nach deiner E-Mail-Adresse fragen. Kein Konto, keine Anmeldung, keine Wartefrist, kein Newsletter. Du lädst sie herunter, malst und schaust selbst, ob dir das Ergebnis gefällt.'
      ],
      en: [
        'The trial lets you try everything: drawing, construction lines, the ghost glyph for comparison, kerning suggestions, the typing test, saving and loading your work. No tool is cut down, only the exit is closed. The export produces the lowercase letters a to z, always under the name “fontART DEMO”, and the other ways out (.woff, specimen sheet, complete package, bold and italic, practice sheet, video capture) are simply not built into this version.',
        'Which of the two? In the browser you are drawing one click later, with a finger or a pen (on a touchscreen that is closer to handwriting than any mouse), and no clock runs there. The Windows program sits closer to the full version and runs 60 minutes per start. In exchange you install the finished font right away and try it in Word. On a phone that last part cannot happen: a font file cannot be set up as a system font on Android or iOS. The phone is the better drawing device and the computer the better installing one, so you simply send the .ttf to yourself.',
        'The full version draws all 333 characters instead of 26 (upper and lower case, digits, umlauts, ß, punctuation, plus Greek, Cyrillic and the Japanese syllabaries), it carries the name you type in, and it has the exits that are missing here. It is being worked on. When it will be finished, and how it will be available, is not settled yet. As soon as it is, it will say so here.',
        'That leaves the question why this one tool of all things should cost money, when the footer below says “open source on GitHub”. The others each do one thing and were finished in a few evenings. fontART builds real TrueType files (outlines, sidebearings, kerning, name tables), which makes it many times larger than anything else in this workshop. The programs that can do this all cost money. The workshop stays free, and only this one tool is meant to carry the time that went into it.',
        'What the trial explicitly does not do: ask for your email address. No account, no sign-up, no waiting period, no newsletter. You download it, draw, and see for yourself whether you like the result.'
      ],
      es: [
        'La versión de prueba te deja probarlo todo: dibujar, líneas de construcción, el glifo fantasma para comparar, sugerencias de kerning, prueba de escritura, guardar y cargar tu trabajo. Ninguna herramienta está recortada, lo único cerrado es la salida. La exportación entrega las minúsculas de la a a la z, siempre bajo el nombre «fontART DEMO», y las demás vías de salida (.woff, muestrario, paquete completo, negrita y cursiva, hoja de ejercicios, grabación de vídeo) ni siquiera están incorporadas en esta versión.',
        '¿Cuál de las dos versiones? En el navegador estás dibujando con un solo clic, con el dedo o con un lápiz (en una pantalla táctil eso se acerca más a la escritura a mano que cualquier ratón), y allí no corre ningún reloj. El programa de Windows está más cerca de la versión completa y funciona 60 minutos por arranque. A cambio, instalas la fuente terminada al momento y la pruebas en Word. En el móvil eso no se puede: un archivo de fuente no se puede instalar como fuente del sistema ni en Android ni en iOS. El móvil es el mejor dispositivo para dibujar y el ordenador el dispositivo para instalar, así que simplemente te envías el .ttf.',
        'La versión completa dibuja los 333 caracteres en lugar de 26 (mayúsculas y minúsculas, cifras, diéresis, ß, signos de puntuación, además de griego, cirílico y los silabarios japoneses), lleva el nombre que tú escribas y conoce las salidas que aquí faltan. Está en preparación. Cuándo estará lista y por qué vía se podrá conseguir todavía no está decidido. En cuanto se sepa, se dirá aquí.',
        'Queda la pregunta de por qué precisamente esta herramienta tiene que costar dinero, cuando abajo, en el pie de página, dice «Código abierto en GitHub». Las demás hacen una sola cosa cada una y estuvieron listas en un par de tardes. fontART construye archivos TrueType de verdad (contornos, espaciados laterales, kerning, tablas de nombres) y por eso es muchas veces mayor que todo lo demás de este taller. Todos los programas que saben hacer eso cuestan dinero. El taller sigue siendo gratuito, y solo esta herramienta debe sostener el tiempo que hay dentro de él.',
        'Lo que la versión de prueba expresamente no hace: preguntar por tu dirección de correo. Sin cuenta, sin registro, sin periodo de espera, sin boletín. La descargas, dibujas y compruebas tú si te gusta el resultado.'
      ],
      fr: [
        'La version d’essai vous laisse tout essayer : dessiner, lignes de construction, glyphe fantôme pour comparer, propositions de crénage, test de frappe, enregistrement et chargement de votre travail. Aucun outil n’est amputé, seule la sortie est fermée. L’export produit les minuscules de a à z, toujours sous le nom « fontART DEMO », et les autres voies de sortie (.woff, planche de spécimen, paquet complet, gras et italique, feuille d’exercice, capture vidéo) ne sont tout simplement pas intégrées dans cette version.',
        'Laquelle des deux versions ? Dans le navigateur, un clic et vous dessinez, au doigt ou au stylet (sur un écran tactile, cela se rapproche plus de l’écriture manuscrite que n’importe quelle souris), et là, aucun chronomètre ne tourne. Le programme Windows est plus proche de la version complète et tourne 60 minutes par démarrage. En échange, vous installez tout de suite la police terminée et l’essayez dans Word. Sur téléphone, cela n’est pas possible : un fichier de police ne peut pas être installé comme police système sous Android et iOS. Le téléphone est donc le meilleur appareil pour dessiner et l’ordinateur celui pour installer, le .ttf, vous vous l’envoyez simplement à vous-même.',
        'La version complète dessine les 333 caractères au lieu de 26 (majuscules et minuscules, chiffres, trémas, ß, signes de ponctuation, plus le grec, le cyrillique et les syllabaires japonais), elle porte le nom que vous tapez, et elle connaît les sorties qui manquent ici. Elle est en préparation. Quand elle sera prête et par quelle voie elle sera disponible n’est pas encore fixé. Dès que ce sera le cas, ce sera écrit ici.',
        'Reste la question de savoir pourquoi cet outil-là précisément devrait coûter de l’argent, alors qu’en bas de page on lit « Open source sur GitHub ». Les autres font chacun une seule chose et ont été bouclés en quelques soirées. fontART construit de vrais fichiers TrueType (contours, approches latérales, crénage, tables de noms) et il est ainsi plusieurs fois plus gros que tout le reste de cet atelier. Les programmes qui savent faire cela coûtent tous de l’argent. L’atelier reste gratuit, et seul cet outil-là doit porter le temps qui y a été investi.',
        'Ce que la version d’essai ne fait expressément pas : demander votre adresse e-mail. Pas de compte, pas d’inscription, pas de délai d’attente, pas de lettre d’information. Vous la téléchargez, vous dessinez et vous voyez par vous-même si le résultat vous plaît.'
      ],
      it: [
        'La versione di prova ti lascia provare tutto: disegnare, linee di costruzione, glifo fantasma per confrontare, proposte di crenatura, prova di digitazione, salvataggio e caricamento del tuo lavoro. Nessuno strumento è ridotto, chiusa è solo l’uscita. L’esportazione dà le lettere minuscole dalla a alla z, sempre sotto il nome «fontART DEMO», e le altre vie d’uscita (.woff, foglio campione, pacchetto completo, grassetto e corsivo, foglio di esercizi, registrazione video) in questa versione non sono state realizzate affatto.',
        'Quale delle due versioni? Nel browser disegni dopo un solo clic, con il dito o con un pennino (su uno schermo tattile questo è più vicino alla scrittura a mano di qualsiasi mouse), e lì non c’è nessun timer. Il programma per Windows è più vicino alla versione completa e gira 60 minuti a ogni avvio. In cambio installi subito il carattere finito e lo provi in Word. Sul telefono questo non è possibile: un file di carattere non si può impostare come carattere di sistema su Android e iOS. Il telefono è il dispositivo migliore per disegnare e il computer quello per installare, così il .ttf te lo mandi semplicemente.',
        'La versione completa disegna tutti i 333 caratteri invece di 26 (maiuscole e minuscole, cifre, dieresi, ß, segni di punteggiatura, più greco, cirillico e i sillabari giapponesi), porta il nome che digiti tu e conosce le vie d’uscita che qui mancano. È in lavorazione. Quando sarà pronta e per quale via sarà disponibile non è ancora stabilito. Appena sarà stabilito, sarà scritto qui.',
        'Resta la domanda del perché proprio questo strumento debba costare, mentre in basso, nel piè di pagina, c’è scritto «Open source su GitHub». Gli altri fanno ciascuno una cosa sola ed erano finiti in poche serate. fontART costruisce veri file TrueType (contorni, distanze laterali, crenatura, tabelle dei nomi) ed è quindi molte volte più grande di tutto il resto in questa officina. I programmi che lo sanno fare costano tutti quanti. L’officina resta gratuita, e solo questo strumento deve ripagare il tempo che ci è voluto.',
        'Quello che la versione di prova espressamente non fa: chiedere il tuo indirizzo e-mail. Nessun account, nessuna registrazione, nessun tempo di attesa, nessuna newsletter. La scarichi, disegni e vedi da te se il risultato ti piace.'
      ],
      nl: [
        'De proefversie laat je alles uitproberen: tekenen, constructielijnen, de spookglyph om mee te vergelijken, kerningvoorstellen, typetest, je werk opslaan en laden. Geen enkel gereedschap is besnoeid, dicht is alleen de uitgang. De export levert de kleine letters a tot en met z op, altijd onder de naam ‘fontART DEMO’, en de overige uitvoerwegen (.woff, proefblad, compleet pakket, vet en cursief, oefenblad, video-opname) zitten in deze versie helemaal niet ingebouwd.',
        'Welke van de twee versies? In de browser ben je met één klik aan het tekenen, met vinger of stylus (op een aanraakscherm komt dat dichter bij handschrift dan welke muis dan ook), en daar loopt geen klok. Het Windows-programma ligt dichter bij de volledige versie en draait 60 minuten per start. Daar staat tegenover dat je het voltooide lettertype meteen installeert en het uitprobeert in Word. Op de telefoon gaat dat niet: een lettertypebestand kun je onder Android en iOS niet als systeemlettertype instellen. De telefoon is dus het betere tekenapparaat en de computer het installeerapparaat, de .ttf stuur je gewoon aan jezelf.',
        'De volledige versie tekent alle 333 tekens in plaats van 26 (hoofdletters en kleine letters, cijfers, umlauten, ß, leestekens, daarbij Grieks, Cyrillisch en de Japanse lettergreepschriften). Hij draagt de naam die je intypt, en hij kent de uitgangen die hier ontbreken. Hij is in de maak. Wanneer hij klaar is en hoe hij verkrijgbaar zal zijn, staat nog niet vast. Zodra het vaststaat, staat het hier.',
        'Blijft de vraag waarom uitgerekend deze ene tool geld moet kosten, terwijl onderaan in de voettekst ‘Open source op GitHub’ staat. De andere doen elk één ding en waren in een paar avonden klaar. fontART bouwt echte TrueType-bestanden (contouren, zijafstanden, kerning, naamtabellen) en is daarmee vele malen groter dan al het andere in deze werkplaats. Programma’s die dat kunnen, kosten stuk voor stuk geld. De werkplaats blijft gratis, alleen deze ene tool moet de tijd dragen die erin zit.',
        'Wat de proefversie uitdrukkelijk niet doet: naar je e-mailadres vragen. Geen account, geen aanmelding, geen wachttijd, geen nieuwsbrief. Je downloadt hem, tekent en ziet zelf of het resultaat je bevalt.'
      ],
      pl: [
        'Wersja próbna pozwala wypróbować wszystko: malowanie, linie konstrukcyjne, glif-ducha do porównywania, propozycje kerningu, test pisania, zapisywanie i wczytywanie swojej pracy. Żadne narzędzie nie jest okrojone, zamknięte jest jedynie wyjście. Eksport daje małe litery od a do z, zawsze pod nazwą „fontART DEMO”, a pozostałe sposoby eksportu (.woff, arkusz wzorcowy, pakiet kompletny, pogrubienie i kursywa, arkusz ćwiczeniowy, zapis wideo) w tej wersji w ogóle nie są wbudowane.',
        'Która z obu wersji? W przeglądarce zaczynasz malować po jednym kliknięciu, palcem albo rysikiem (na ekranie dotykowym jest to bliżej pisma odręcznego niż jakakolwiek mysz), i nie tyka tam żaden zegar. Program dla Windows jest bliższy pełnej wersji i działa 60 minut na każde uruchomienie. Za to gotowy krój instalujesz od razu i próbujesz go w Wordzie. Na telefonie to nie przejdzie: pliku z krojem pisma nie da się pod Android ani iOS ustawić jako czcionki systemowej. Telefon jest więc lepszym urządzeniem do malowania, a komputer urządzeniem do instalowania, i plik .ttf po prostu wysyłasz sobie na komputer.',
        'Pełna wersja rysuje wszystkie 333 znaki zamiast 26 (wielkie i małe litery, cyfry, umlauty, ß, znaki interpunkcyjne, do tego grekę, cyrylicę i japońskie sylabariusze), nosi nazwę, którą wpiszesz, i ma te sposoby eksportu, których tutaj brakuje. Jest w przygotowaniu. Kiedy będzie gotowa i w jaki sposób będzie dostępna, jeszcze nie jest ustalone. Gdy tylko będzie ustalone, będzie tu napisane.',
        'Pozostaje pytanie, dlaczego akurat to jedno narzędzie ma kosztować pieniądze, skoro na dole w stopce widnieje „Otwarty kod na GitHubie”. Każde z pozostałych robi jedną rzecz i było gotowe w parę wieczorów. fontART buduje prawdziwe pliki TrueType (kontury, odstępy boczne, kerning, tablice nazw) i jest przez to wielokrotnie większy niż wszystko inne w tym warsztacie. Wszystkie programy, które to potrafią, są płatne. Warsztat pozostaje darmowy, a tylko to jedno narzędzie ma udźwignąć czas, który w tym warsztacie tkwi.',
        'Czego wersja próbna wyraźnie nie robi: nie pyta o twój adres e-mail. Bez konta, bez rejestracji, bez okresu oczekiwania, bez newslettera. Pobierasz ją, malujesz i sprawdzasz na własne oczy, czy wynik ci się podoba.'
      ],
      pt: [
        'A versão de teste deixa você experimentar tudo: desenhar, linhas de construção, glifo-fantasma para comparar, sugestões de kerning, teste de digitação, salvar e abrir o seu trabalho. Nenhuma ferramenta está limitada, fechada está só a saída. A exportação entrega as minúsculas de a a z, sempre com o nome «fontART DEMO», e os outros caminhos de saída (.woff, folha de amostra, pacote completo, negrito e itálico, folha de exercícios, gravação em vídeo) nem estão incluídos nesta versão.',
        'Qual das duas versões? No navegador você está desenhando com um clique, com o dedo ou com uma caneta (numa tela sensível ao toque isso fica mais perto da escrita à mão do que qualquer mouse), e ali não corre relógio nenhum. O programa para Windows está mais perto da versão completa e roda 60 minutos por execução. Em troca, você instala a fonte pronta na hora e testa no Word. No celular isso não dá: um arquivo de fonte não pode ser instalado como fonte do sistema no Android nem no iOS. O celular é o melhor aparelho para desenhar e o computador o aparelho para instalar, então é só enviar o .ttf para o computador.',
        'A versão completa desenha todos os 333 caracteres em vez de 26 (maiúsculas e minúsculas, algarismos, tremas, ß, sinais de pontuação, além de grego, cirílico e os silabários japoneses), leva o nome que você digitar e conhece as saídas que faltam aqui. Ela está em preparação. Quando vai ficar pronta e por qual caminho vai estar disponível ainda não está decidido. Assim que estiver, vai estar escrito aqui.',
        'Fica a pergunta de por que logo esta ferramenta deve custar dinheiro, quando lá embaixo, no rodapé, está escrito «Código aberto no GitHub». As outras fazem uma coisa só cada uma e ficaram prontas em algumas noites. O fontART constrói arquivos TrueType de verdade (contornos, espaçamentos laterais, kerning, tabelas de nomes) e por isso é muitas vezes maior do que todo o resto nesta oficina. Os programas que sabem fazer isso custam todos dinheiro. A oficina continua gratuita, e só esta ferramenta deve compensar o tempo que está investido nela.',
        'O que a versão de teste expressamente não faz: pedir o seu endereço de e-mail. Sem conta, sem cadastro, sem período de espera, sem newsletter. Você baixa, desenha e vê com os próprios olhos se gosta do resultado.'
      ],
      tr: [
        'Deneme sürümü her şeyi denemenize izin verir: çizmek, yapı çizgileri, karşılaştırmak için hayalet glif, kerning önerileri, yazma testi, çalışmanızı kaydetmek ve geri yüklemek. Hiçbir araç kısılmamıştır, kapalı olan yalnızca çıkıştır. Dışa aktarma a’dan z’ye kadar küçük harfleri verir, her zaman “fontART DEMO” adı altında. Kalan çıkış yolları (.woff, örnek sayfası, tam paket, kalın ve italik, alıştırma sayfası, video kaydı) bu sürüme hiç eklenmemiştir.',
        'Peki hangi sürüm? Tarayıcıda tek tıkla çizmeye başlarsınız, parmakla ya da kalemle (dokunmatik ekranda bu, el yazısına her fareden daha yakındır), ve orada saat işlemez. Windows programı tam sürüme daha yakındır ve her başlatmada 60 dakika çalışır. Buna karşılık bitmiş yazı tipini hemen kurarsınız ve Word’de denersiniz. Telefonda bu olmaz: Bir yazı tipi dosyası Android ve iOS’ta sistem yazı tipi olarak kurulamaz. Telefon yani daha iyi çizim aygıtı, bilgisayar ise kurulum aygıtıdır, .ttf dosyasını kendinize gönderirsiniz, o kadar.',
        'Tam sürüm 26 yerine 333 karakterin hepsini çizer (büyük ve küçük harfler, rakamlar, umlautlu harfler, ß, noktalama işaretleri, ayrıca Yunanca, Kiril ve Japon hece yazıları), yazdığınız adı taşır ve burada eksik olan çıkışları bilir. Üzerinde çalışılıyor. Ne zaman biteceği ve hangi yoldan edinilebileceği henüz belli değil. Belli olduğu anda burada yazacak.',
        'Geriye şu soru kalıyor: Aşağıda, alt bilgide “GitHub’da açık kaynak” yazarken neden tam da bu tek araç para istesin? Diğerleri birer iş yapıyor ve birkaç akşamda bitmişti. fontART gerçek TrueType dosyaları üretir (konturlar, yan boşluklar, kerning, ad tabloları) ve bu yüzden bu atölyedeki her şeyden kat kat büyüktür. Bunu yapabilen programların hepsi para eder. Atölye ücretsiz kalıyor, yalnızca bu tek araç içine giren zamanı taşısın diye var.',
        'Deneme sürümünün açıkça yapmadığı şey: E-posta adresinizi sormak. Hesap yok, kayıt yok, bekleme süresi yok, bülten yok. İndirirsiniz, çizersiniz ve sonucu beğenip beğenmediğinizi kendiniz görürsünüz.'
      ],
      ru: [
        'Пробная версия даёт попробовать всё: рисование, вспомогательные линии, глиф-призрак для сравнения, предложения по кернингу, тест набора, сохранение и загрузку своей работы. Ни один инструмент не урезан, закрыт только выход. Экспорт выдаёт строчные буквы от a до z, всегда под именем «fontART DEMO», а остальные пути вывода (.woff, лист-образец, полный пакет, жирное и курсивное начертание, лист для упражнений, запись видео) в этой версии просто не встроены.',
        'Какая из двух версий? В браузере вы начинаете рисовать в один клик, пальцем или стилусом (на сенсорном экране это ближе к почерку, чем любая мышь), и там время не ограничено. Программа для Windows ближе к полной версии и работает по 60 минут за запуск. Зато готовый шрифт вы сразу устанавливаете и пробуете в Word. На телефоне так не выйдет: файл шрифта нельзя установить как системный шрифт ни в Android, ни в iOS. Телефон лучше подходит для рисования, а компьютер для установки, так что файл .ttf вы просто отправляете себе.',
        'Полная версия рисует все 333 символа вместо 26 (прописные и строчные буквы, цифры, умлауты, ß, знаки препинания, плюс греческий алфавит, кириллицу и японские слоговые азбуки), она носит имя, которое вы впишете, и знает те пути вывода, которых здесь нет. Она в работе. Когда она будет готова и каким путём её можно будет получить, пока не решено. Как только решится, здесь об этом будет написано.',
        'Остаётся вопрос, почему именно этот один инструмент должен стоить денег, когда внизу страницы написано «Открытый код на GitHub». Каждый из остальных делает одно дело и был готов за несколько вечеров. fontART строит настоящие файлы TrueType (контуры, боковые отступы, кернинг, таблицы имён) и потому во много раз больше всего остального в этой мастерской. Программы, которые это умеют, все до одной стоят денег. Мастерская остаётся бесплатной, и только этот инструмент должен окупать время, которое в неё вложено.',
        'Чего пробная версия намеренно не делает: не спрашивает ваш адрес электронной почты. Ни аккаунта, ни регистрации, ни срока ожидания, ни рассылки. Вы скачиваете её, рисуете и сами смотрите, нравится ли результат.'
      ],
      hi: [
        'परीक्षण संस्करण आपको सब कुछ आज़माने देता है: बनाना, रचना-रेखाएँ, तुलना के लिए भूत-ग्लिफ़, कर्निंग के सुझाव, टाइपिंग जाँच, अपने काम को सहेजना और लोड करना। कोई औज़ार कटा-छँटा नहीं है, बंद सिर्फ़ निकास का रास्ता है। निर्यात a से z तक के छोटे अक्षर देता है, हमेशा “fontART DEMO” नाम के नीचे, और बाक़ी निकास के रास्ते (.woff, नमूना-पत्रक, पूरा पैकेज, मोटा और तिरछा, अभ्यास-पत्रक, वीडियो रिकॉर्डिंग) इस संस्करण में बनाए ही नहीं गए हैं।',
        'दोनों में से कौन-सा? ब्राउज़र में आप एक क्लिक में बनाना शुरू कर देते हैं, उँगली या स्टाइलस से (टचस्क्रीन पर यह किसी भी माउस से लिखावट के ज़्यादा क़रीब है), और वहाँ कोई घड़ी नहीं चलती। Windows प्रोग्राम पूर्ण संस्करण के ज़्यादा क़रीब है और हर बार शुरू करने पर 60 मिनट चलता है। बदले में आप तैयार फ़ॉन्ट को तुरंत इंस्टॉल करके Word में आज़मा लेते हैं। फ़ोन पर यह नहीं होता: Android और iOS में किसी फ़ॉन्ट फ़ाइल को सिस्टम फ़ॉन्ट के रूप में नहीं लगाया जा सकता। फ़ोन बनाने का बेहतर उपकरण है और कंप्यूटर इंस्टॉल करने का, इसलिए .ttf आप बस खुद को भेज देते हैं।',
        'पूर्ण संस्करण 26 के बजाय पूरे 333 वर्ण बनाता है (बड़े और छोटे अक्षर, अंक, उमलाउट, ß, विराम चिह्न, साथ में यूनानी, सिरिलिक और जापानी काना लिपियाँ), उसका नाम वही होता है जो आप टाइप करते हैं, और उसमें वे निकास भी हैं जो यहाँ नहीं हैं। वह तैयार हो रहा है। वह कब पूरा होगा और किस रास्ते मिलेगा, यह अभी तय नहीं है। जैसे ही तय होगा, यहीं लिखा मिलेगा।',
        'बचता है यह सवाल कि आख़िर यही एक औज़ार पैसे क्यों ले, जबकि नीचे फ़ुटर में “GitHub पर ओपन सोर्स” लिखा है। बाक़ी औज़ार एक-एक काम करते हैं और कुछ शामों में बनकर तैयार हो गए थे। fontART असली TrueType फ़ाइलें बनाता है (कंटूर, अक्षरों के बीच की जगहें, कर्निंग, नाम-तालिकाएँ) और इससे वह इस वर्कशॉप की हर दूसरी चीज़ से कई गुना बड़ा हो जाता है। जो प्रोग्राम यह कर सकते हैं, वे सब पैसे लेते हैं। वर्कशॉप मुफ़्त बनी रहेगी, बस यह एक औज़ार उस समय का बोझ उठाए जो उसमें लगा है।',
        'परीक्षण संस्करण साफ़ तौर पर जो नहीं करता: आपका ईमेल पता माँगना। कोई खाता नहीं, कोई साइन-अप नहीं, कोई इंतज़ार की अवधि नहीं, कोई न्यूज़लेटर नहीं। आप इसे डाउनलोड करते हैं, बनाते हैं और खुद देखते हैं कि नतीजा आपको पसंद आता है या नहीं।'
      ],
      zh: [
        '试用版让你把一切都试一遍：绘制、辅助线、用来比对的幽灵字形、字距建议、打字测试、保存和载入你的工作。没有哪个工具被削减，关上的只有出口。导出给出的是 a 到 z 的小写字母，名称永远是“fontART DEMO”，而其余那些输出方式（.woff、样本页、完整包、粗体和斜体、练习页、视频录制）在这个版本里根本就没做进去。',
        '两份里选哪一份？在浏览器里，你点一下就开始画了，用手指或触控笔（在触摸屏上，这比任何鼠标都更接近手写），而且那里没有计时。Windows 程序更接近完整版，每次启动可用 60 分钟。换来的是你能立刻把做好的字体装上，并在 Word 里试试它。在手机上这一步做不了：字体文件在 Android 和 iOS 上没法设为系统字体。所以手机是更好的绘制设备，电脑是安装设备，那个 .ttf 你发给自己就行。',
        '完整版画的是全部 333 个字符，而不是 26 个（大写和小写字母、数字、变音字母、ß、标点，另加希腊字母、西里尔字母和日语假名），它带着你自己输入的名称，也有这里缺的那些出口。它正在制作中。什么时候做完、以什么方式能拿到，都还没定。一旦定下来，这里就会写出来。',
        '那就还剩一个问题：既然下面页脚写着“GitHub 开源项目”，为什么偏偏这一个工具要收钱。其他那些各自只做一件事，几个晚上就做完了。fontART 生成的是真正的 TrueType 文件（轮廓、边距、字距、名称表），因此它比这间工坊里其他任何东西都要大上好几倍。能做到这件事的程序，无一例外都要钱。工坊会一直免费，只有这一个工具要来撑起投进这间工坊里的那些时间。',
        '试用版明确不做的事：向你要电子邮箱地址。没有账号、没有注册、没有等待期、没有邮件订阅。你下载它，画起来，然后自己看看结果合不合你意。'
      ],
      ja: [
        '体験版ではすべてを試せます: 描画、補助線、比べるためのゴーストグリフ、カーニングの提案、タイピングテスト、作業の保存と読み込み。削られている道具はひとつもなく、閉じているのは出口だけです。書き出しは小文字の a から z までを、いつも「fontART DEMO」という名前で出します。そのほかの出口（.woff、見本シート、一式パッケージ、太字と斜体、練習シート、動画の記録）は、この版にはそもそも組み込まれていません。',
        'どちらの版を選ぶか。ブラウザーなら1クリックで描き始められて、指やペンが使えます（タッチ画面はどんなマウスよりも手書きに近いです）。そしてそこには時間制限がありません。Windows 版のプログラムは製品版により近く、1回の起動につき60分動きます。その代わり、できあがったフォントをすぐインストールして Word で試せます。スマートフォンではそれができません: フォントファイルは Android でも iOS でもシステムフォントとして設定できないからです。つまりスマートフォンは描くのに向いた機械、パソコンはインストールする機械で、.ttf は自分宛てに送ればすみます。',
        '製品版では26文字ではなく333文字すべてを描きます（大文字と小文字、数字、ウムラウト、ß、句読点、さらにギリシャ文字、キリル文字、そして日本語の仮名）。名前は自分で打ち込んだものが入り、ここにない出口も備えています。現在制作中です。いつ完成するのか、どういう形で手に入るようになるのかは、まだ決まっていません。決まり次第、ここに書きます。',
        '残るのは、下のフッターに「GitHubでオープンソース公開中」と書いてあるのに、なぜよりによってこの道具だけがお金を取るのか、という問いです。ほかの道具はそれぞれひとつのことをするもので、数晩で仕上がりました。fontART は本物の TrueType ファイル（アウトライン、サイドベアリング、カーニング、ネームテーブル）を作るので、この工房のほかの何よりも何倍も大きいのです。これができるプログラムは、どれもお金がかかります。工房は無料のままで、この道具ひとつだけが、そこに注がれた時間を支えることになっています。',
        '体験版がはっきりとやらないこと: メールアドレスを尋ねることです。アカウントなし、登録なし、待ち時間なし、ニュースレターなし。ダウンロードして、描いて、結果が気に入るかどうかを自分で見るだけです。'
      ],
      ko: [
        '체험판에서는 전부 해 볼 수 있습니다: 그리기, 보조선, 비교용 고스트 글리프, 커닝 제안, 타이핑 시험, 작업 저장과 불러오기. 잘려 나간 도구는 하나도 없고, 닫혀 있는 것은 출구뿐입니다. 내보내기는 소문자 a부터 z까지를 언제나 ‘fontART DEMO’라는 이름으로 내놓으며, 나머지 출구(.woff, 견본지, 완성 꾸러미, 굵게와 기울임, 연습지, 화면 녹화)는 이 판에는 아예 들어 있지 않습니다.',
        '둘 중 어느 판을 쓸까요? 브라우저에서는 한 번 누르면 바로 그리기 시작이고, 손가락이나 펜으로 그립니다(터치 화면에서는 어떤 마우스보다 손글씨에 가깝습니다). 그리고 거기에는 시계가 돌지 않습니다. Windows 프로그램은 정식판에 더 가깝고 실행할 때마다 60분 동안 돌아갑니다. 대신 완성된 글꼴을 곧바로 설치해 Word에서 시험해 볼 수 있습니다. 휴대폰에서는 그것이 되지 않습니다: 글꼴 파일은 Android와 iOS에서 시스템 글꼴로 설치할 수 없습니다. 그러니 휴대폰은 더 나은 그리기 도구이고 컴퓨터는 설치 도구이며, .ttf 파일은 자기 자신에게 보내면 그만입니다.',
        '정식판은 26자가 아니라 333자를 모두 그립니다(대문자와 소문자, 숫자, 움라우트, ß, 문장 부호, 여기에 그리스 문자, 키릴 문자, 일본어 음절 문자까지). 직접 입력한 이름을 달고, 여기에 없는 출구들을 갖추고 있습니다. 지금 작업 중입니다. 언제 완성될지, 어떤 경로로 구할 수 있을지는 아직 정해지지 않았습니다. 정해지는 대로 여기에 적습니다.',
        '아래 바닥글에는 ‘GitHub 오픈 소스’라고 적혀 있는데 왜 하필 이 도구 하나만 돈을 받아야 하느냐는 물음이 남습니다. 다른 도구들은 각각 한 가지 일을 하고 며칠 저녁이면 끝났습니다. fontART는 진짜 TrueType 파일(윤곽선, 좌우 여백, 커닝, 이름 테이블)을 만들고, 그래서 이 작업실의 다른 무엇보다 몇 배는 큽니다. 이 일을 할 수 있는 프로그램은 하나같이 돈을 받습니다. 작업실은 계속 무료로 남고, 이 도구 하나만이 거기에 들어간 시간을 떠받쳐야 합니다.',
        '체험판이 분명히 하지 않는 일: 이메일 주소를 묻지 않습니다. 계정도, 가입도, 대기 기간도, 뉴스레터도 없습니다. 내려받아 그려 보고, 결과가 마음에 드는지 직접 보면 됩니다.'
      ]
    },
    steps: {
      de: [
        'Die Seite öffnen oder für Windows die .exe aus den Releases laden und starten. Dort meldet Windows „Unbekannter Herausgeber“, weil die Datei nicht signiert ist. Über „Weitere Informationen“ und „Trotzdem ausführen“ geht es weiter. Installiert wird in keinem der beiden Fälle etwas.',
        'Ein Zeichen aus der Leiste wählen und die schwarze Fläche des Buchstabens malen, nicht die Linie. Fang mit n und o an, die beiden legen den Rhythmus deiner Schrift fest. Zittert die Hand, hilft der Regler „Stabilisator“.',
        'Über „⬇ Schrift exportieren…“ die .ttf erzeugen. In Windows Rechtsklick auf die Datei, „Für alle Benutzer installieren“. Danach steht deine Schrift in Word unter „fontART DEMO“.'
      ],
      en: [
        'Open the page, or for Windows download the .exe from the releases page and start it. There Windows will say “unknown publisher” because the file is not signed. Continue via “more info” and “run anyway”. Either way, nothing gets installed.',
        'Pick a character from the bar and paint the black shape of the letter, not the line. Start with n and o, since those two set the rhythm of your typeface. If your hand shakes, the “Stabilizer” slider helps.',
        'Use “⬇ Export font…” to produce the .ttf. In Windows right-click the file and choose “install for all users”. After that your typeface shows up in Word as “fontART DEMO”.'
      ],
      es: [
        'Abre la página o, para Windows, descarga el .exe desde las versiones y ejecútalo. Allí Windows avisa de «Editor desconocido» porque el archivo no está firmado. Se continúa con «Más información» y «Ejecutar de todas formas». En ninguno de los dos casos se instala nada.',
        'Elige un carácter de la barra y pinta la superficie negra de la letra, no la línea. Empieza con la n y la o: esas dos fijan el ritmo de tu letra. Si te tiembla la mano, ayuda el control «Estabilizador».',
        'Con «⬇ Exportar la fuente…» generas el .ttf. En Windows, clic derecho en el archivo, «Instalar para todos los usuarios». Después tu letra aparece en Word como «fontART DEMO».'
      ],
      fr: [
        'Ouvrir la page ou, pour Windows, télécharger le .exe depuis les releases et le lancer. Là, Windows signale « Éditeur inconnu », parce que le fichier n’est pas signé. On continue via « Informations complémentaires » et « Exécuter quand même ». Dans les deux cas, rien n’est installé.',
        'Choisir un caractère dans la barre et peindre la surface noire de la lettre, pas le trait. Commencez par le n et le o, ces deux-là fixent le rythme de votre écriture. Si la main tremble, le curseur « Stabilisateur » aide.',
        'Avec « ⬇ Exporter la police… », produire le .ttf. Dans Windows, clic droit sur le fichier, « Installer pour tous les utilisateurs ». Ensuite votre police figure dans Word sous « fontART DEMO ».'
      ],
      it: [
        'Apri la pagina oppure, per Windows, scarica il file .exe dalle release e avvialo. Lì Windows segnala «Editore sconosciuto» perché il file non è firmato. Prosegui con «Ulteriori informazioni» ed «Esegui comunque». In nessuno dei due casi viene installato qualcosa.',
        'Scegli un carattere dalla barra e disegna la superficie nera della lettera, non la linea. Comincia con n e o: sono quelle due a fissare il ritmo della tua scrittura. Se la mano trema, ti aiuta il cursore «Stabilizzatore».',
        'Con «⬇ Esporta il font…» genera il .ttf. In Windows fai clic destro sul file e scegli «Installa per tutti gli utenti»: dopodiché il tuo carattere compare in Word sotto «fontART DEMO».'
      ],
      nl: [
        'Open de pagina of download voor Windows de .exe van de releases-pagina en start hem. Daar meldt Windows ‘Onbekende uitgever’, omdat het bestand niet ondertekend is. Via ‘Meer informatie’ en ‘Toch uitvoeren’ ga je verder. In beide gevallen wordt er niets geïnstalleerd.',
        'Kies een teken uit de balk en teken het zwarte vlak van de letter, niet de lijn. Begin met n en o, die twee leggen het ritme van je lettertype vast. Trilt je hand, dan helpt de schuifregelaar ‘Stabilisator’.',
        'Maak via ‘⬇ Lettertype exporteren…’ de .ttf. Klik in Windows met rechts op het bestand, ‘Voor alle gebruikers installeren’. Daarna staat je lettertype in Word onder ‘fontART DEMO’.'
      ],
      pl: [
        'Otworzyć stronę albo dla Windows pobrać plik .exe ze strony wydań i uruchomić go. Tam Windows zgłosi „Nieznany wydawca”, bo plik nie jest podpisany. Dalej prowadzą „Więcej informacji” i „Uruchom mimo to”. W żadnym z tych dwóch przypadków nic się nie instaluje.',
        'Wybrać znak z paska i malować czarną powierzchnię litery, nie linię. Zacznij od n i o, te dwie ustalają rytm twojego pisma. Gdy drży ręka, pomaga suwak „Stabilizator”.',
        'Przez „⬇ Eksportuj czcionkę…” utworzyć plik .ttf. W Windows prawy przycisk myszy na pliku, „Zainstaluj dla wszystkich użytkowników”. Potem twoje pismo pojawi się w Wordzie pod „fontART DEMO”.'
      ],
      pt: [
        'Abrir a página ou, para Windows, baixar o .exe da página de versões e iniciar. Aí o Windows avisa «Editor desconhecido», porque o arquivo não está assinado. Para continuar, use «Mais informações» e «Executar assim mesmo». Em nenhum dos dois casos algo é instalado.',
        'Escolher um caractere na barra e pintar a mancha preta da letra, não a linha. Comece pelo n e pelo o, são esses dois que definem o ritmo da sua letra. Se a mão tremer, o controle «Estabilizador» ajuda.',
        'Com «⬇ Exportar fonte…», criar o .ttf. No Windows, clicar com o botão direito no arquivo e escolher «Instalar para todos os usuários». Depois disso a sua letra aparece no Word com o nome «fontART DEMO».'
      ],
      tr: [
        'Sayfayı açın ya da Windows için .exe dosyasını sürümler sayfasından indirip başlatın. Orada Windows, dosya imzalı olmadığı için “Bilinmeyen yayımcı” uyarısı verir. “Daha fazla bilgi” ve “Yine de çalıştır” üzerinden devam edilir. İki durumda da hiçbir şey kurulmaz.',
        'Çubuktan bir karakter seçin ve harfin çizgisini değil, siyah yüzeyini boyayın. n ve o ile başlayın, yazınızın ritmini bu ikisi belirler. Eliniz titriyorsa “Sabitleyici” sürgüsü yardımcı olur.',
        '“⬇ Yazı tipini dışa aktar…” ile .ttf dosyasını üretin. Windows’ta dosyaya sağ tıklayıp “Tüm kullanıcılar için yükle” seçeneğini kullanın. Ardından yazınız Word’de “fontART DEMO” adıyla görünür.'
      ],
      ru: [
        'Откройте страницу или для Windows скачайте .exe со страницы выпусков и запустите. Там Windows сообщит «Неизвестный издатель», потому что файл не подписан. Продолжить можно через «Подробнее» и «Выполнить в любом случае». Ни в том, ни в другом случае ничего не устанавливается.',
        'Выберите символ на панели и нарисуйте сплошную чёрную форму буквы, а не линию. Начните с n и o, эти две задают ритм вашего шрифта. Если дрожит рука, поможет ползунок «Стабилизатор».',
        'Через «⬇ Экспорт шрифта…» создайте .ttf. В Windows правый щелчок по файлу, «Установить для всех пользователей». После этого ваш шрифт появится в Word под именем «fontART DEMO».'
      ],
      hi: [
        'पेज खोलें या Windows के लिए रिलीज़ पेज से .exe डाउनलोड करके शुरू करें। वहाँ Windows “अज्ञात प्रकाशक” की चेतावनी देता है, क्योंकि फ़ाइल पर हस्ताक्षर नहीं हैं। “अधिक जानकारी” और “फिर भी चलाएँ” से आगे बढ़ा जा सकता है। दोनों में से किसी भी हाल में कुछ इंस्टॉल नहीं होता।',
        'पट्टी से एक वर्ण चुनें और अक्षर की काली सतह बनाएँ, रेखा नहीं। n और o से शुरू करें, यही दोनों आपकी लिखावट की लय तय करते हैं। हाथ काँपता हो, तो “स्थिरता” स्लाइडर मदद करता है।',
        '“⬇ फ़ॉन्ट एक्सपोर्ट करें…” से .ttf बनाएँ। Windows में फ़ाइल पर दायाँ क्लिक करके “सभी उपयोगकर्ताओं के लिए इंस्टॉल करें” चुनें। उसके बाद आपकी लिखावट Word में “fontART DEMO” के नाम से दिखती है।'
      ],
      zh: [
        '打开这个页面，或者对 Windows 来说，从发布页下载 .exe 并启动它。那时 Windows 会提示“未知发布者”，因为这个文件没有签名。通过“更多信息”和“仍要运行”继续。两种情况下都不会安装任何东西。',
        '从字符条里选一个字符，画出字母的黑色形状，而不是那条线。先从 n 和 o 开始，这两个定下了你这套字的节奏。手抖的话，“防抖”滑块能帮上忙。',
        '通过“⬇ 导出字体…”生成 .ttf。在 Windows 里右键点击这个文件，选“为所有用户安装”。之后你的字体就会在 Word 里以“fontART DEMO”出现。'
      ],
      ja: [
        'ページを開くか、Windows 版なら、リリースページから .exe をダウンロードして起動します。そこでは、ファイルに署名がないため Windows が「不明な発行元」と表示します。「詳細情報」と「実行」から先に進めます。どちらの場合もインストールは行われません。',
        '並んだ文字からひとつ選び、線ではなく文字の黒い面を描きます。まず n と o から始めてください。この2つがあなたの書体のリズムを決めます。手が震えるなら「手ぶれ補正」のスライダーが助けになります。',
        '「⬇ フォントを書き出す…」で .ttf を作ります。Windows ではファイルを右クリックして「すべてのユーザーに対してインストール」を選びます。そのあと、あなたの書体が Word に「fontART DEMO」として並びます。'
      ],
      ko: [
        '페이지를 열거나, Windows용으로 릴리스에서 .exe를 내려받아 실행합니다. 그때 파일에 서명이 없어서 Windows가 ‘알 수 없는 게시자’라고 알립니다. ‘추가 정보’와 ‘실행’을 거쳐 계속 진행하면 됩니다. 어느 쪽이든 설치되는 것은 없습니다.',
        '막대에서 글자를 하나 고르고 글자의 검은 면을 칠합니다. 선이 아니라 면입니다. n과 o부터 시작합니다. 그 둘이 글씨의 리듬을 정합니다. 손이 떨린다면 ‘손떨림 보정’ 슬라이더가 도와줍니다.',
        '‘⬇ 글꼴 내보내기…’로 .ttf를 만듭니다. Windows에서 파일을 오른쪽 클릭하고 ‘모든 사용자용으로 설치’를 고릅니다. 그다음부터 Word에 내 글꼴이 ‘fontART DEMO’로 나타납니다.'
      ]
    },
    pitfalls: {
      de: [
        'Die 60 Minuten gelten nur für das Windows-Programm. Sie laufen ab dem Start und lassen sich nicht anhalten, auch ein kleingeklapptes Fenster zählt weiter. Ist die Zeit um, kannst du nicht mehr malen und nicht mehr exportieren, speichern geht aber weiterhin. Danach fontART neu starten, die gespeicherte Datei laden und weitermachen. Im Browser läuft keine Uhr.',
        'Am iPhone bitte Safari benutzen. In den eingebauten Browsern von Instagram, Facebook oder WhatsApp scheitert das Herunterladen der fertigen Schrift, sie kommt schlicht nicht an. Wer einen solchen Link öffnet, tippt auf „In Safari öffnen“ und fängt dort an.',
        'Der Export gibt nur a bis z aus. Großbuchstaben, Zahlen, Umlaute, ß und Satzzeichen kannst du malen, sie landen aber nicht in der Schriftdatei. Wörter mit ihnen erscheinen später in der Ersatzschrift des Programms.',
        'Der Schriftname ist fest „fontART DEMO“. Was du ins Namensfeld tippst, wird beim Export übergangen. Zwei Demo-Schriften nebeneinander zu installieren, klappt also nicht: Windows sieht zweimal denselben Namen.',
        'Deine Arbeit liegt allein in der Datei, die du selbst über „💾 Speichern“ anlegst. Die Testversion merkt sich beim Schließen nichts von allein, vor Ablauf der Uhr also unbedingt speichern.',
        'Das Programm gibt es nur für Windows 10/11 in 64 Bit, für Mac und Linux nimmst du die Seite im Browser. Beide sprechen 14 Sprachen, das Programm startet in der Sprache von Windows, die Seite in der deines Browsers. Umstellen kannst du oben in der Kopfzeile, am Handy wischst du sie dafür zur Seite. Einen Update-Prüfer hat weder die eine noch die andere Fassung: neue Fassungen der .exe holst du dir selbst von der Releases-Seite, die Seite ist beim nächsten Aufruf von allein aktuell.'
      ],
      en: [
        'The 60 minutes apply to the Windows program only. They run from the start and cannot be paused, and a minimized window keeps counting too. Once the time is up you can no longer draw or export, but saving still works. After that, restart fontART, load your saved file and carry on. In the browser no clock runs.',
        'On an iPhone, please use Safari. Inside the built-in browsers of Instagram, Facebook or WhatsApp, downloading the finished font fails. It simply never arrives. If you opened such a link, tap “open in Safari” and start there.',
        'The export only produces a to z. You can draw capitals, digits, umlauts, ß and punctuation, but they do not end up in the font file. Words containing them will later appear in the program’s fallback typeface.',
        'The font name is fixed at “fontART DEMO”. Whatever you type into the name field is ignored on export. So installing two demo fonts side by side does not work: Windows sees the same name twice.',
        'Your work lives only in the file you create yourself via “💾 Save”. The trial remembers nothing on its own when it closes, so do save before the clock runs out.',
        'The program is Windows 10/11, 64-bit only. On a Mac or on Linux you use the page in your browser. Both speak 14 languages: the program starts in the language of Windows, the page in the language of your browser. You can switch at the top in the header, and on a phone you swipe the header sideways to get there. Neither version has an update checker: you fetch new builds of the .exe from the releases page yourself, while the page is simply current the next time you open it.'
      ],
      es: [
        'Los 60 minutos valen solo para el programa de Windows. Corren desde el arranque y no se pueden parar, una ventana minimizada también sigue contando. Cuando se acaba el tiempo ya no puedes dibujar ni exportar, pero guardar sí sigue funcionando. Después, reinicia fontART, carga el archivo guardado y sigue. En el navegador no corre ningún reloj.',
        'En el iPhone, usa Safari, por favor. En los navegadores integrados de Instagram, Facebook o WhatsApp falla la descarga de la fuente terminada: sencillamente no llega. Quien abra un enlace así, que toque «Abrir en Safari» y empiece allí.',
        'La exportación solo entrega las letras de la a a la z. Las mayúsculas, las cifras, las diéresis, la ß y los signos de puntuación los puedes dibujar, pero no acaban en el archivo de fuente. Las palabras que los lleven aparecerán después en la tipografía de reemplazo del programa.',
        'El nombre de la fuente es fijo, «fontART DEMO». Lo que escribas en el campo del nombre se pasa por alto al exportar. Por eso no funciona instalar dos fuentes de demostración a la vez: Windows ve dos veces el mismo nombre.',
        'Tu trabajo está únicamente en el archivo que tú creas con «💾 Guardar». La versión de prueba no recuerda nada por sí sola al cerrarse, así que guarda sin falta antes de que se acabe el tiempo.',
        'El programa existe solo para Windows 10/11 de 64 bits. Para Mac y Linux usas la página en el navegador. Las dos versiones hablan 14 idiomas: el programa arranca en el idioma de Windows y la página en el de tu navegador. Lo cambias arriba, en la cabecera, y en el móvil la deslizas hacia un lado para llegar. Ninguna de las dos versiones tiene comprobador de actualizaciones: las versiones nuevas del .exe las buscas tú en la página de versiones, y la página está al día por sí sola la próxima vez que la abras.'
      ],
      fr: [
        'Les 60 minutes ne valent que pour le programme Windows. Elles courent à partir du démarrage et ne peuvent pas être mises en pause, même une fenêtre réduite continue de compter. Une fois le temps écoulé, vous ne pouvez plus dessiner ni exporter, mais enregistrer reste possible. Ensuite, redémarrer fontART, charger le fichier enregistré et continuer. Dans le navigateur, aucun chronomètre ne tourne.',
        'Sur iPhone, utilisez Safari. Dans les navigateurs intégrés d’Instagram, de Facebook ou de WhatsApp, le téléchargement de la police terminée échoue. Elle n’arrive tout simplement pas. Si vous avez ouvert un tel lien, touchez « Ouvrir dans Safari » et commencez là.',
        'L’export ne produit que les lettres de a à z. Vous pouvez dessiner les majuscules, les chiffres, les trémas, le ß et les signes de ponctuation, mais ils n’atterrissent pas dans le fichier de police. Les mots qui en contiennent apparaîtront plus tard dans la police de remplacement du programme.',
        'Le nom de la police est fixé à « fontART DEMO ». Ce que vous tapez dans le champ du nom est ignoré à l’export. Installer deux polices de démonstration côte à côte ne marche donc pas : Windows voit deux fois le même nom.',
        'Votre travail se trouve uniquement dans le fichier que vous créez vous-même via « 💾 Enregistrer ». La version d’essai ne retient rien d’elle-même à la fermeture, enregistrez donc impérativement avant la fin du chronomètre.',
        'Le programme n’existe que pour Windows 10/11 en 64 bits. Pour Mac et Linux, vous prenez la page dans le navigateur. Les deux versions parlent 14 langues : le programme démarre dans la langue de Windows, la page dans celle de votre navigateur. Vous changez la langue en haut, dans l’en-tête, et sur téléphone vous faites glisser l’en-tête sur le côté pour y arriver. Ni l’une ni l’autre version n’a de vérificateur de mises à jour : les nouvelles versions du .exe, vous allez les chercher vous-même sur la page des releases, tandis que la page est à jour d’elle-même à la prochaine visite.'
      ],
      it: [
        'I 60 minuti valgono solo per il programma per Windows. Corrono dall’avvio e non si possono mettere in pausa, anche una finestra ridotta a icona continua a contare. Finito il tempo, non puoi più disegnare né esportare, ma salvare funziona ancora. Poi riavvia fontART, carica il file salvato e continua. Nel browser non c’è nessun timer.',
        'Su iPhone usa Safari. Nei browser incorporati di Instagram, Facebook o WhatsApp lo scaricamento del carattere finito fallisce: semplicemente non arriva. Chi apre un link del genere tocca «Apri in Safari» e comincia lì.',
        'L’esportazione dà solo le lettere dalla a alla z. Maiuscole, cifre, dieresi, ß e segni di punteggiatura li puoi disegnare, ma non finiscono nel file del carattere. Le parole che li contengono compariranno poi nel carattere sostitutivo del programma.',
        'Il nome del carattere è fisso, «fontART DEMO». Quello che digiti nel campo del nome viene ignorato all’esportazione. Installare due caratteri demo contemporaneamente perciò non funziona: Windows vede due volte lo stesso nome.',
        'Il tuo lavoro si trova soltanto nel file che crei tu con «💾 Salva». La versione di prova non ricorda nulla da sola alla chiusura, quindi salva assolutamente prima che scada il tempo.',
        'Il programma esiste solo per Windows 10/11 a 64 bit: per Mac e Linux prendi la pagina nel browser. Entrambe le versioni parlano 14 lingue: il programma si avvia nella lingua di Windows, la pagina in quella del tuo browser. Cambi lingua in alto, nell’intestazione, e sul telefono per arrivarci fai scorrere l’intestazione di lato. Nessuna delle due versioni ha un controllo degli aggiornamenti: le versioni nuove del file .exe te le prendi da solo dalla pagina delle release, mentre la pagina si aggiorna da sola alla visita successiva.'
      ],
      nl: [
        'De 60 minuten gelden alleen voor het Windows-programma. Ze lopen vanaf de start en zijn niet te pauzeren, ook een geminimaliseerd venster telt door. Is de tijd om, dan kun je niet meer tekenen en niet meer exporteren, maar opslaan gaat nog wel. Daarna fontART opnieuw starten, het opgeslagen bestand laden en verdergaan. In de browser loopt geen klok.',
        'Gebruik op de iPhone alsjeblieft Safari. In de ingebouwde browsers van Instagram, Facebook of WhatsApp mislukt het downloaden van het voltooide lettertype. Het komt eenvoudigweg niet aan. Wie zo’n link opent, tikt op ‘In Safari openen’ en begint daar.',
        'De export levert alleen de letters a tot en met z op. Hoofdletters, cijfers, umlauten, ß en leestekens kun je wel tekenen, maar ze belanden niet in het lettertypebestand. Woorden daarmee verschijnen later in het vervangende lettertype van het programma.',
        'De lettertypenaam ligt vast op ‘fontART DEMO’. Wat je in het naamveld typt, wordt bij de export genegeerd. Twee demo-lettertypen naast elkaar installeren lukt daarom niet: Windows ziet twee keer dezelfde naam.',
        'Je werk zit alleen in het bestand dat je zelf via ‘💾 Opslaan’ aanmaakt. De proefversie onthoudt bij het sluiten uit zichzelf niets, sla dus beslist op voordat de klok afloopt.',
        'Het programma is er alleen voor Windows 10/11 in 64 bit. Voor Mac en Linux neem je de pagina in de browser. Beide versies spreken 14 talen: het programma start in de taal van Windows, de pagina in die van je browser. Wisselen doe je bovenaan in de kopregel, op de telefoon veeg je die daarvoor opzij. Een updatecontrole heeft geen van beide versies: nieuwe versies van de .exe haal je zelf van de releases-pagina, de pagina is bij de volgende keer openen vanzelf actueel.'
      ],
      pl: [
        'Limit 60 minut dotyczy tylko programu dla Windows. Czas biegnie od uruchomienia i nie da się go zatrzymać, zegar tyka dalej także przy zminimalizowanym oknie. Gdy czas minie, nie możesz już malować ani eksportować, ale zapisywanie działa nadal. Potem uruchomić fontART na nowo, wczytać zapisany plik i pracować dalej. W przeglądarce nie tyka żaden zegar.',
        'Na iPhonie używaj Safari. We wbudowanych przeglądarkach Instagrama, Facebooka albo WhatsAppa pobranie gotowego kroju nie udaje się. Plik po prostu nie dochodzi. Kto otworzy taki link, stuka w „Otwórz w Safari” i zaczyna tam.',
        'Eksport tworzy wyłącznie litery od a do z. Wielkie litery, cyfry, umlauty, ß i znaki interpunkcyjne możesz malować, ale nie trafiają one do pliku z krojem. Słowa z nimi pojawią się później w zastępczym kroju programu.',
        'Nazwa kroju jest na stałe „fontART DEMO”. To, co wpiszesz w pole nazwy, zostaje przy eksporcie pominięte. Zainstalowanie dwóch krojów demo obok siebie dlatego się nie uda: Windows widzi dwa razy tę samą nazwę.',
        'Twoja praca jest wyłącznie w pliku, który tworzysz przez „💾 Zapisz”. Wersja próbna przy zamykaniu nie zapamiętuje sama z siebie niczego, więc koniecznie zapisz, zanim skończy się czas.',
        'Program jest tylko dla Windows 10/11 w wersji 64-bitowej. Na Maca i Linuksa bierzesz stronę w przeglądarce. Obie wersje mówią 14 językami: program uruchamia się w języku Windows, strona w języku twojej przeglądarki. Język zmieniasz na pasku u góry, a na telefonie przesuwasz w tym celu pasek palcem w bok. Sprawdzania aktualizacji nie ma ani jedna, ani druga wersja: nowe wersje pliku .exe pobierasz samodzielnie ze strony wydań, a strona przy następnym wywołaniu jest aktualna sama z siebie.'
      ],
      pt: [
        'Os 60 minutos valem só para o programa para Windows. Eles correm a partir da inicialização e não podem ser pausados, até uma janela minimizada continua contando. Quando o tempo acaba, você não pode mais desenhar nem exportar, mas salvar continua funcionando. Depois disso, reiniciar o fontART, abrir o arquivo salvo e continuar. No navegador não corre relógio nenhum.',
        'No iPhone, use o Safari, por favor. Nos navegadores embutidos do Instagram, do Facebook ou do WhatsApp, o download da fonte pronta falha. Ela simplesmente não chega. Quem abrir um link desses toca em «Abrir no Safari» e começa por lá.',
        'A exportação entrega só as letras de a a z. Maiúsculas, algarismos, tremas, ß e sinais de pontuação você pode desenhar, mas eles não vão para o arquivo da fonte. As palavras com esses caracteres aparecem depois na fonte substituta do programa.',
        'O nome da fonte é fixo, «fontART DEMO». O que você digitar no campo do nome é ignorado na exportação. Por isso não dá para instalar duas fontes de demonstração lado a lado: o Windows vê duas vezes o mesmo nome.',
        'O seu trabalho fica só no arquivo que você cria com «💾 Salvar». A versão de teste não guarda nada sozinha ao fechar, então salve sem falta antes que o relógio acabe.',
        'O programa só existe para Windows 10/11 em 64 bits. Para Mac e Linux, use a página no navegador. As duas versões falam 14 idiomas: o programa abre no idioma do Windows, e a página no idioma do seu navegador. Você troca lá em cima, no cabeçalho, e no celular é só deslizar o cabeçalho para o lado para chegar lá. Nenhuma das duas versões tem verificador de atualizações: as versões novas do .exe você busca por conta própria na página de versões, e a página já está atualizada sozinha na próxima vez que você abrir.'
      ],
      tr: [
        '60 dakika yalnızca Windows programı için geçerlidir. Başlangıçtan itibaren işler ve durdurulamaz, küçültülmüş bir pencere de saymayı sürdürür. Süre dolduğunda artık çizemez ve dışa aktaramazsınız, ama kaydetmek yine çalışır. Sonrasında fontART’ı yeniden başlatın, kaydettiğiniz dosyayı yükleyin ve devam edin. Tarayıcıda saat işlemez.',
        'iPhone’da lütfen Safari kullanın. Instagram, Facebook veya WhatsApp’ın yerleşik tarayıcılarında bitmiş yazı tipinin indirilmesi başarısız olur. Dosya düpedüz ulaşmaz. Böyle bir bağlantı açan kişi “Safari’de aç” seçeneğine dokunup oradan başlar.',
        'Dışa aktarma yalnızca a’dan z’ye kadar harfleri verir. Büyük harfleri, rakamları, umlautlu harfleri (ä, ö, ü), ß’yi ve noktalama işaretlerini çizebilirsiniz, ama bunlar yazı tipi dosyasına girmez. Onları içeren kelimeler sonradan programın yedek yazı tipiyle görünür.',
        'Yazı tipi adı sabittir: “fontART DEMO”. Ad alanına yazdığınız, dışa aktarmada göz ardı edilir. Bu yüzden iki demo yazı tipini yan yana kurmak işe yaramaz: Windows aynı adı iki kez görür.',
        'Çalışmanız yalnızca, “💾 Kaydet” ile kendiniz oluşturduğunuz dosyada durur. Deneme sürümü kapanırken kendiliğinden hiçbir şey hatırlamaz, yani saat dolmadan mutlaka kaydedin.',
        'Program yalnızca 64 bit Windows 10/11 için vardır. Mac ve Linux’ta tarayıcıdaki sayfayı kullanırsınız. İki sürüm de 14 dil konuşur: program Windows’un dilinde, sayfa ise tarayıcınızın dilinde açılır. Dili üstteki başlık çubuğundan değiştirirsiniz, telefonda bunun için çubuğu yana kaydırırsınız. Güncelleme denetleyicisi iki sürümde de yoktur: .exe dosyasının yeni sürümlerini sürümler sayfasından kendiniz alırsınız, sayfa ise bir sonraki açılışta kendiliğinden günceldir.'
      ],
      ru: [
        '60 минут относятся только к программе для Windows. Они идут с момента запуска и не останавливаются, свёрнутое окно тоже продолжает считать. Когда время выйдет, рисовать и экспортировать будет нельзя, но сохранять по-прежнему можно. После этого перезапустите fontART, загрузите сохранённый файл и продолжайте. В браузере время не ограничено.',
        'На iPhone пользуйтесь, пожалуйста, Safari. Во встроенных браузерах Instagram, Facebook или WhatsApp скачивание готового шрифта не срабатывает. Файл просто не доходит. Если ссылка открылась в таком браузере, нажмите «Открыть в Safari» и начните там.',
        'Экспорт выдаёт только буквы от a до z. Прописные буквы, цифры, умлауты, ß и знаки препинания рисовать можно, но в файл шрифта они не попадают. Слова с ними позже появятся в запасном шрифте программы.',
        'Имя шрифта жёстко задано: «fontART DEMO». То, что вы впишете в поле имени, при экспорте не учитывается. Поэтому установить два демо-шрифта рядом не получится: Windows видит одно и то же имя дважды.',
        'Ваша работа лежит только в том файле, который вы сами создаёте через «💾 Сохранить». Пробная версия при закрытии сама ничего не запоминает, так что до истечения времени обязательно сохраняйте.',
        'Программа есть только для 64-разрядных Windows 10/11. Для Mac и Linux берите страницу в браузере. Обе версии говорят на 14 языках: программа запускается на языке Windows, страница на языке вашего браузера. Язык меняется на верхней панели, а на телефоне её для этого нужно сдвинуть в сторону. Проверки обновлений нет ни у той, ни у другой версии: новые версии .exe вы забираете сами со страницы выпусков, а страница обновляется сама при следующем открытии.'
      ],
      hi: [
        '60 मिनट केवल Windows प्रोग्राम पर लागू होते हैं। वे शुरू होते ही चलने लगते हैं और रोके नहीं जा सकते, मिनिमाइज़ की हुई विंडो भी गिनती जाती है। समय पूरा होने पर आप न बना सकते हैं, न निर्यात कर सकते हैं, पर सहेजना आगे भी चलता रहता है। उसके बाद fontART दोबारा शुरू करें, सहेजी हुई फ़ाइल लोड करें और आगे बढ़ें। ब्राउज़र में कोई घड़ी नहीं चलती।',
        'iPhone पर कृपया Safari इस्तेमाल करें। Instagram, Facebook या WhatsApp के भीतर बने ब्राउज़रों में तैयार फ़ॉन्ट का डाउनलोड विफल हो जाता है। वह आता ही नहीं। जो ऐसा लिंक खोले, वह “Safari में खोलें” पर टैप करके वहीं से शुरू करे।',
        'निर्यात केवल a से z तक के अक्षर देता है। बड़े अक्षर, अंक, उमलाउट, ß और विराम चिह्न आप बना तो सकते हैं, पर वे फ़ॉन्ट फ़ाइल में नहीं पहुँचते। उनसे बने शब्द बाद में प्रोग्राम के विकल्प फ़ॉन्ट में दिखते हैं।',
        'फ़ॉन्ट का नाम पक्का “fontART DEMO” ही रहता है। नाम वाले खाने में आप जो टाइप करते हैं, उसे निर्यात के समय अनदेखा कर दिया जाता है। इसलिए दो डेमो फ़ॉन्ट साथ-साथ इंस्टॉल करना नहीं चलता: Windows को दो बार वही नाम दिखता है।',
        'आपका काम केवल उसी फ़ाइल में रहता है जो आप खुद “💾 सहेजें” से बनाते हैं। परीक्षण संस्करण बंद होते समय अपने-आप कुछ याद नहीं रखता, इसलिए घड़ी पूरी होने से पहले सहेजना ज़रूरी है।',
        'प्रोग्राम केवल Windows 10/11, 64 बिट के लिए है। Mac और Linux के लिए आप ब्राउज़र वाला पेज लें। दोनों संस्करण 14 भाषाएँ बोलते हैं: प्रोग्राम Windows की भाषा में खुलता है, पेज आपके ब्राउज़र की भाषा में। भाषा आप ऊपर की पट्टी में बदलते हैं, फ़ोन पर इसके लिए पट्टी को उँगली से बगल में खिसकाइए। अपडेट जाँचने वाला हिस्सा न एक संस्करण में है, न दूसरे में: .exe के नए संस्करण आपको खुद रिलीज़ पेज से लेने होते हैं, जबकि पेज अगली बार खोलने पर अपने-आप ताज़ा रहता है।'
      ],
      zh: [
        '那 60 分钟只对 Windows 程序有效。它从启动开始走，而且没法暂停，窗口最小化了也照样在数。时间到了之后，你就不能再画、也不能再导出了，但保存仍然可以。之后把 fontART 重新启动，载入保存好的文件接着做。在浏览器里没有计时。',
        '在 iPhone 上请使用 Safari。在 Instagram、Facebook 或 WhatsApp 的内置浏览器里，下载做好的字体会失败，它根本就到不了。要是你从这样的链接打开的，就点“在 Safari 中打开”，从那里开始。',
        '导出只给出 a 到 z 的字母。大写字母、数字、变音字母、ß 和标点你都可以画，但它们不会进到字体文件里。包含它们的词以后会用程序的后备字体显示出来。',
        '字体名称固定为“fontART DEMO”。你在名称栏里输入的内容，在导出时会被忽略。因此并排装两份 DEMO 字体是行不通的：Windows 会看到两次同一个名字。',
        '你的工作只存在于你自己通过“💾 保存”建立的那个文件里。试用版关闭时不会自动记住任何东西，所以一定要在计时走完之前保存。',
        '这个程序只有 64 位的 Windows 10/11 版。Mac 和 Linux 上你就用浏览器里的那个页面。程序和页面都支持 14 种语言：程序以 Windows 的语言启动，页面以你浏览器的语言打开。语言在顶栏里切换，手机上要先把顶栏往旁边滑一下。两份都没有更新检查器：新版本的 .exe 要你自己去发布页取，而页面在下次打开时自己就是最新的。'
      ],
      ja: [
        '60分という制限は Windows 版のプログラムにだけあります。起動時から進み、止めることはできません。最小化したウィンドウも数え続けます。時間切れになると、描くことも書き出すこともできなくなりますが、保存は引き続きできます。そのあとは fontART を起動し直し、保存したファイルを読み込んで続けてください。ブラウザー版に時間制限はありません。',
        'iPhone では Safari をお使いください。Instagram、Facebook、WhatsApp の内蔵ブラウザーでは、できあがったフォントのダウンロードに失敗します。単に届きません。そういうリンクを開いてしまった場合は、「Safari で開く」をタップして、そこから始めてください。',
        '書き出されるのは a から z までの文字だけです。大文字、数字、ウムラウト、ß、句読点も描けますが、フォントファイルには入りません。それらを含む単語は、あとでプログラムの代替書体で表示されます。',
        'フォント名は「fontART DEMO」に固定されています。名前の欄に打ち込んだものは、書き出しのときに無視されます。そのため、デモのフォントを2つ並べてインストールすることはできません: Windows には同じ名前が2回見えるからです。',
        'あなたの作業は、自分で「💾 保存」から作ったファイルの中にだけあります。体験版は閉じるときに何ひとつ勝手には覚えないので、時間切れになる前に必ず保存してください。',
        'プログラムは Windows 10/11 の64ビット版だけです。Mac や Linux ではブラウザーのページを使ってください。どちらの版も14言語に対応しています。プログラムは Windows の言語で、ページはブラウザーの言語で起動します。言語は上部のヘッダーで切り替えられます。スマートフォンではヘッダーを横にスワイプしてください。更新チェッカーはどちらの版にもありません: .exe の新しい版はリリースページから自分で取ってきてください。ページのほうは、次に開けばひとりでに最新になっています。'
      ],
      ko: [
        '60분은 Windows 프로그램에만 해당합니다. 시작할 때부터 흐르고 멈출 수 없으며, 창을 작게 내려 두어도 계속 셉니다. 시간이 다 되면 더는 그리거나 내보낼 수 없고, 저장은 여전히 할 수 있습니다. 그다음에는 fontART를 다시 시작해 저장한 파일을 불러와 이어 가면 됩니다. 브라우저에서는 시계가 돌지 않습니다.',
        'iPhone에서는 Safari를 써 주세요. Instagram, Facebook, WhatsApp의 내장 브라우저에서는 완성된 글꼴 내려받기가 실패합니다. 파일이 아예 도착하지 않습니다. 그런 링크를 열었다면 ‘Safari에서 열기’를 누르고 거기서 시작합니다.',
        '내보내기는 오직 a부터 z까지의 글자만 내놓습니다. 대문자, 숫자, 움라우트, ß, 문장 부호는 그릴 수는 있지만 글꼴 파일에 담기지 않습니다. 그것이 들어간 낱말은 나중에 프로그램의 대체 글꼴로 나타납니다.',
        '글꼴 이름은 ‘fontART DEMO’로 고정되어 있습니다. 이름 칸에 무엇을 입력하든 내보낼 때 무시됩니다. 그래서 데모 글꼴 두 개를 나란히 설치하는 것은 되지 않습니다: Windows에는 같은 이름이 두 번 보이기 때문입니다.',
        '작업물은 오직 ‘💾 저장’으로 직접 만든 파일에만 들어 있습니다. 체험판은 닫힐 때 스스로 아무것도 기억하지 않으니, 시계가 다 되기 전에 꼭 저장하세요.',
        '프로그램은 Windows 10/11 64비트용으로만 있습니다. Mac과 Linux에서는 브라우저의 페이지를 쓰면 됩니다. 두 판 모두 14개 언어를 지원합니다. 프로그램은 Windows 언어로, 페이지는 브라우저 언어로 시작합니다. 언어는 상단 바에서 바꾸고, 휴대폰에서는 상단 바를 옆으로 밀어서 찾으면 됩니다. 업데이트 검사기는 어느 쪽에도 없습니다: .exe의 새 판은 릴리스 페이지에서 직접 가져와야 하고, 페이지는 다음에 열 때 저절로 최신 상태입니다.'
      ]
    },
    docs: {
      de: 'https://github.com/Dennismit2n/fontART-demo/blob/main/README.de.md',
      en: 'https://github.com/Dennismit2n/fontART-demo/blob/main/README.md',
      es: 'https://github.com/Dennismit2n/fontART-demo/blob/main/README.md',
      fr: 'https://github.com/Dennismit2n/fontART-demo/blob/main/README.md',
      it: 'https://github.com/Dennismit2n/fontART-demo/blob/main/README.md',
      nl: 'https://github.com/Dennismit2n/fontART-demo/blob/main/README.md',
      pl: 'https://github.com/Dennismit2n/fontART-demo/blob/main/README.md',
      pt: 'https://github.com/Dennismit2n/fontART-demo/blob/main/README.md',
      tr: 'https://github.com/Dennismit2n/fontART-demo/blob/main/README.md',
      ru: 'https://github.com/Dennismit2n/fontART-demo/blob/main/README.md',
      hi: 'https://github.com/Dennismit2n/fontART-demo/blob/main/README.md',
      zh: 'https://github.com/Dennismit2n/fontART-demo/blob/main/README.md',
      ja: 'https://github.com/Dennismit2n/fontART-demo/blob/main/README.md',
      ko: 'https://github.com/Dennismit2n/fontART-demo/blob/main/README.md'
    }
  },

  masterprompt: {
    purpose: {
      de: 'Ein Chat verliert irgendwann den Faden: Das Kontextfenster läuft voll, oder man macht am nächsten Tag in einer neuen Sitzung weiter und die Hälfte der Entscheidungen ist weg. create-masterprompt setzt davor an. Es ist kein Programm, sondern ein Skill für KI-Chats: Er führt durch ein Größen-Gate und sechs Phasen (Recherche, Briefing, Entscheidungs-Interview, Plan, Bauen, Übergabe) und schreibt dabei drei Dateien. Das Briefing hält die dauerhaften Fakten des Vorhabens fest, das Entscheidungslog hält fest, was warum entschieden wurde, und die Übergabedatei sagt der nächsten Sitzung, wo es weitergeht.',
      en: 'A chat loses the thread sooner or later: the context window fills up, or you continue the next day in a new session and half the decisions are gone. create-masterprompt starts before that happens. It is not a program but a skill for AI chats: it walks you through a size gate and six phases (research, briefing, decision interview, plan, build, handoff) and writes three files along the way. The briefing holds the durable facts of the project, the decision log records what was decided and why, and the handoff tells the next session where to pick up.',
      es: 'Un chat acaba perdiendo el hilo en algún momento: la ventana de contexto se llena, o al día siguiente sigues en una sesión nueva y la mitad de las decisiones han desaparecido. create-masterprompt empieza antes de eso. No es un programa, sino un skill para chats de IA: te lleva por un control de tamaño y seis fases (investigación, briefing, entrevista de decisiones, plan, construcción, entrega) y va escribiendo tres archivos. El briefing recoge los hechos duraderos del proyecto, el registro de decisiones recoge qué se decidió y por qué, y el archivo de entrega le dice a la siguiente sesión por dónde se sigue.',
      fr: 'Une conversation finit par perdre le fil : la fenêtre de contexte se remplit, ou bien on reprend le lendemain dans une nouvelle session et la moitié des décisions a disparu. create-masterprompt intervient en amont. Ce n’est pas un programme, mais un skill pour les conversations avec une IA : il vous fait passer par un filtre de taille et six phases (recherche, briefing, entretien de décision, plan, construction, passation) et écrit au passage trois fichiers. Le briefing retient les faits durables du projet, le journal des décisions retient ce qui a été décidé et pourquoi, et le fichier de passation indique à la session suivante par où reprendre.',
      it: 'Una chat prima o poi perde il filo: la finestra di contesto si riempie, oppure il giorno dopo continui in una sessione nuova e metà delle decisioni è sparita. create-masterprompt interviene prima. Non è un programma, ma uno skill per le chat con l’IA: ti guida attraverso un controllo di dimensione e sei fasi (ricerca, briefing, intervista sulle decisioni, piano, costruzione, consegna) e nel farlo scrive tre file. Il briefing fissa i fatti duraturi del progetto, il registro delle decisioni annota che cosa è stato deciso e perché, e il file di consegna dice alla sessione successiva da dove si riparte.',
      nl: 'Een chat verliest op een gegeven moment de draad: het contextvenster loopt vol, of je gaat de volgende dag in een nieuwe sessie verder en de helft van de beslissingen is weg. create-masterprompt begint daarvóór. Het is geen programma, maar een skill voor AI-chats: hij leidt je door een omvangstoets en zes fasen (onderzoek, briefing, beslissingsinterview, plan, bouwen, overdracht) en schrijft daarbij drie bestanden. De briefing houdt de blijvende feiten van het project vast, het beslissingslogboek houdt vast wat waarom besloten is, en het overdrachtsbestand vertelt de volgende sessie waar het verdergaat.',
      pl: 'Czat w pewnym momencie gubi wątek: okno kontekstu się zapełnia albo następnego dnia pracuje się dalej w nowej sesji i połowy decyzji nie ma. create-masterprompt wkracza, zanim do tego dojdzie. To nie jest program, lecz skill do czatów z AI: prowadzi przez bramkę rozmiaru i sześć faz (research, briefing, wywiad decyzyjny, plan, budowanie, przekazanie) i zapisuje przy tym trzy pliki. Briefing zawiera trwałe fakty przedsięwzięcia, dziennik decyzji zapisuje, co i dlaczego zostało zdecydowane, a plik przekazania mówi następnej sesji, od czego ma zacząć.',
      pt: 'Um chat acaba perdendo o fio da meada: a janela de contexto enche, ou você continua no dia seguinte numa sessão nova e metade das decisões sumiu. O create-masterprompt começa antes disso. Não é um programa, mas um skill para chats de IA: ele conduz por uma triagem de tamanho e por seis fases (pesquisa, briefing, entrevista de decisões, plano, construção, entrega) e escreve três arquivos pelo caminho. O briefing fixa os fatos duradouros do projeto, o registro de decisões fixa o que foi decidido e por quê, e o arquivo de entrega diz à sessão seguinte por onde continuar.',
      tr: 'Bir sohbet er ya da geç ipin ucunu kaçırır: Bağlam penceresi dolar ya da ertesi gün yeni bir oturumda devam edersiniz ve kararların yarısı gitmiştir. create-masterprompt bundan önce devreye girer. O bir program değil, yapay zekâ sohbetleri için bir Skill’dir: Sizi bir büyüklük kapısından ve altı aşamadan geçirir (araştırma, brifing, karar görüşmesi, plan, yapım, devir teslim) ve bu sırada üç dosya yazar. Brifing, projenin kalıcı olgularını tutar, karar günlüğü neyin neden kararlaştırıldığını kayda geçirir, devir dosyası ise bir sonraki oturuma nereden devam edileceğini söyler.',
      ru: 'Чат рано или поздно теряет нить: контекстное окно заполняется, или вы продолжаете на следующий день в новой сессии, и половина решений пропала. create-masterprompt вступает в дело раньше. Это не программа, а Skill для ИИ-чатов: он проводит через проверку размера и шесть этапов (исследование, бриф, интервью по решениям, план, сборка, передача) и попутно создаёт три файла. Бриф фиксирует долговременные факты о замысле, журнал решений фиксирует, что и почему было решено, а файл передачи говорит следующей сессии, где продолжать.',
      hi: 'कोई भी चैट कभी न कभी सूत्र खो देती है: कॉन्टेक्स्ट विंडो भर जाती है, या आप अगले दिन एक नए सत्र में आगे बढ़ते हैं और आधे फ़ैसले ग़ायब हो चुके होते हैं। create-masterprompt इससे पहले ही काम शुरू कर देता है। यह कोई प्रोग्राम नहीं, बल्कि AI चैट के लिए एक Skill है: वह एक आकार-जाँच और छह चरणों (शोध, ब्रीफ़िंग, निर्णय-साक्षात्कार, योजना, निर्माण, सौंपना) से गुज़ारता है और साथ-साथ तीन फ़ाइलें लिखता है। ब्रीफ़िंग प्रोजेक्ट के टिकाऊ तथ्य सँभालती है, निर्णय-लॉग रखता है कि क्या क्यों तय हुआ, और सौंपने वाली फ़ाइल अगले सत्र को बताती है कि आगे कहाँ से चलना है।',
      zh: '聊天聊到后来早晚会失去头绪：上下文窗口被填满，或者你第二天在一个新会话里接着做，而一半的决定已经没了。create-masterprompt 在这之前就介入。它不是一个程序，而是给 AI 聊天用的一个 Skill：它带你走过一道规模闸门和六个阶段（调研、简报、决策访谈、计划、构建、交接），并在这个过程中写出三个文件。简报记下这个项目里长期有效的事实，决策日志记下做了哪些决定、为什么这么定，交接文件则告诉下一个会话该从哪儿继续。',
      ja: 'チャットはいつか筋を見失います: コンテキストウィンドウがいっぱいになるか、翌日に新しいセッションで続けようとして、決めたことの半分が消えているか。create-masterprompt はその手前から始めます。これはプログラムではなく、AI チャットのための Skill です: 規模のゲートと6つの段階（調査、ブリーフィング、決定のためのインタビュー、計画、制作、引き継ぎ）を案内しながら、3つのファイルを書きます。ブリーフィングは計画の変わらない事実をとどめ、決定ログは何がなぜ決まったかを記録し、引き継ぎファイルは次のセッションにどこから続ければよいかを伝えます。',
      ko: '채팅은 언젠가 맥락을 놓칩니다: 컨텍스트 창이 가득 차거나, 다음 날 새 세션에서 이어 가려는데 결정의 절반이 사라져 있습니다. create-masterprompt는 그 앞에서 손을 씁니다. 프로그램이 아니라 AI 채팅용 Skill입니다: 규모 게이트와 여섯 단계(조사, 브리핑, 결정 인터뷰, 계획, 제작, 인수인계)를 거치도록 이끌면서 세 개의 파일을 씁니다. 브리핑은 프로젝트의 변하지 않는 사실을 붙들고, 결정 기록은 무엇을 왜 결정했는지 남기며, 인수인계 파일은 다음 세션에 어디서부터 이어 가면 되는지 알려 줍니다.'
    },
    shots: [
      {
        files: {
          de: ['masterprompt-de.webp', 1650, 1817],
          en: ['masterprompt-en.webp', 1650, 1778],
          es: ['masterprompt-es.webp', 1650, 1844],
          fr: ['masterprompt-fr.webp', 1650, 1778],
          it: ['masterprompt-it.webp', 1650, 1811],
          nl: ['masterprompt-nl.webp', 1650, 1746],
          pl: ['masterprompt-pl.webp', 1650, 1820],
          pt: ['masterprompt-pt.webp', 1650, 1850],
          tr: ['masterprompt-tr.webp', 1650, 1749],
          ru: ['masterprompt-ru.webp', 1650, 1815],
          hi: ['masterprompt-hi.webp', 1650, 1671],
          zh: ['masterprompt-zh.webp', 1650, 1671],
          ja: ['masterprompt-ja.webp', 1650, 1785],
          ko: ['masterprompt-ko.webp', 1650, 1718]
        },
        alt: {
          de: 'Übersicht auf einer Seite: was ein Masterprompt ist, die drei Dateien BRIEFING.md, DECISIONS.md und HANDOFF_vNN.md, der Ablauf vom Größen-Gate über sechs Phasen bis zur Übergabe und die Einrichtung in Claude Code und claude.ai.',
          en: 'One-page overview: what a master prompt is, the three files BRIEFING.md, DECISIONS.md and HANDOFF_vNN.md, the process from the size gate through six phases to the handoff, and setup in Claude Code and claude.ai.',
          es: 'Vista general en una página: qué es un prompt maestro, los tres archivos BRIEFING.md, DECISIONS.md y HANDOFF_vNN.md, el proceso desde el filtro de tamaño, a lo largo de seis fases, hasta el handoff, y la instalación en Claude Code y claude.ai.',
          fr: 'Aperçu sur une page : ce qu’est un masterprompt, les trois fichiers BRIEFING.md, DECISIONS.md et HANDOFF_vNN.md, le déroulement, du tri par taille à la passation en passant par six phases, et l’installation dans Claude Code et sur claude.ai.',
          it: 'Panoramica in una pagina: che cos’è un master prompt, i tre file BRIEFING.md, DECISIONS.md e HANDOFF_vNN.md, il percorso dal gate di dimensione attraverso sei fasi fino all’handoff e l’installazione in Claude Code e su claude.ai.',
          nl: 'Overzicht op één pagina: wat een masterprompt is, de drie bestanden BRIEFING.md, DECISIONS.md en HANDOFF_vNN.md, het verloop van de omvangscheck via zes fasen tot de handoff, en het installeren in Claude Code en claude.ai.',
          pl: 'Przegląd na jednej stronie: czym jest masterprompt, trzy pliki BRIEFING.md, DECISIONS.md i HANDOFF_vNN.md, przebieg od bramki rozmiaru przez sześć faz aż po handoff oraz instalacja w Claude Code i claude.ai.',
          pt: 'Visão geral numa página: o que é um master prompt, os três arquivos BRIEFING.md, DECISIONS.md e HANDOFF_vNN.md, o processo desde a triagem de tamanho, passando por seis fases, até o handoff, e a instalação no Claude Code e no claude.ai.',
          tr: 'Tek sayfalık genel bakış: masterprompt’un ne olduğu, üç dosya BRIEFING.md, DECISIONS.md ve HANDOFF_vNN.md, boyut kapısından altı aşama boyunca devir teslime kadar akış ve Claude Code ile claude.ai’de kurulum.',
          ru: 'Обзор на одной странице: что такое мастер-промпт, три файла BRIEFING.md, DECISIONS.md и HANDOFF_vNN.md, путь от гейта по размеру через шесть фаз до передачи и установка в Claude Code и claude.ai.',
          hi: 'एक पेज का अवलोकन: मास्टर प्रॉम्प्ट क्या है, तीन फ़ाइलें BRIEFING.md, DECISIONS.md और HANDOFF_vNN.md, साइज़-गेट से छह चरणों के रास्ते हैंडऑफ़ तक का क्रम, और Claude Code तथा claude.ai में इंस्टॉल करने का तरीक़ा।',
          zh: '单页概览：Masterprompt 是什么，BRIEFING.md、DECISIONS.md 和 HANDOFF_vNN.md 三个文件，从规模分级经过六个阶段直到交接的运行流程，以及在 Claude Code 和 claude.ai 中的安装。',
          ja: '1ページの概要: マスタープロンプトとは何か、BRIEFING.md・DECISIONS.md・HANDOFF_vNN.md の3つのファイル、サイズゲートから6つのフェーズを経てハンドオフに至る進め方、そして Claude Code と claude.ai でのインストール。',
          ko: '한 장짜리 개요: 마스터 프롬프트란 무엇인지, BRIEFING.md, DECISIONS.md, HANDOFF_vNN.md 세 파일, 크기 게이트에서 여섯 단계를 거쳐 핸드오프까지 이어지는 진행 방식, 그리고 Claude Code와 claude.ai에서의 설치.'
        }
      }
    ],
    steps: {
      de: [
        'Das Repo herunterladen und den Ordner create-masterprompt in den Skill-Ordner des Clients legen: unter Windows %USERPROFILE%\\.claude\\skills, sonst ~/.claude/skills. Der Ordnername muss genau so bleiben.',
        'Einen frischen Chat öffnen und das Vorhaben beschreiben. Der Skill meldet sich von selbst, sobald es nach einem Projekt über mehrere Sitzungen klingt. Sonst genügt die Bitte um einen Masterprompt.',
        'Die drei Dateien am Ende aufheben. Beim nächsten Mal bekommt die frische Sitzung Briefing und Übergabedatei zu lesen und macht dort weiter, wo die letzte aufgehört hat.'
      ],
      en: [
        'Download the repository and put the create-masterprompt folder into the skills folder of your client: on Windows %USERPROFILE%\\.claude\\skills, otherwise ~/.claude/skills. The folder name has to stay exactly that.',
        'Open a fresh chat and describe what you are planning. The skill speaks up by itself as soon as it sounds like a project spanning several sessions. Otherwise just ask for a master prompt.',
        'Keep the three files. Next time, hand the fresh session the briefing and the handoff, and it carries on where the last one stopped.'
      ],
      es: [
        'Descarga el repositorio y pon la carpeta create-masterprompt en la carpeta de skills de tu cliente: en Windows %USERPROFILE%\\.claude\\skills, en los demás sistemas ~/.claude/skills. El nombre de la carpeta tiene que quedarse exactamente así.',
        'Abre un chat nuevo y describe tu proyecto. El skill se presenta por sí mismo en cuanto lo que describes suena a un proyecto de varias sesiones. Si no, basta con pedir un masterprompt.',
        'Guarda los tres archivos del final. La próxima vez, la sesión nueva recibe el briefing y el archivo de entrega para leerlos y sigue donde lo dejó la anterior.'
      ],
      fr: [
        'Télécharger le dépôt et placer le dossier create-masterprompt dans le dossier des skills du client : sous Windows %USERPROFILE%\\.claude\\skills, sinon ~/.claude/skills. Le nom du dossier doit rester exactement celui-là.',
        'Ouvrir une conversation toute fraîche et décrire le projet. Le skill se manifeste de lui-même dès que cela ressemble à un projet s’étendant sur plusieurs sessions. Sinon, il suffit de demander un masterprompt.',
        'Conserver les trois fichiers à la fin. La prochaine fois, la session toute fraîche reçoit le briefing et le fichier de passation à lire et continue là où la précédente s’est arrêtée.'
      ],
      it: [
        'Scarica il repository e metti la cartella create-masterprompt nella cartella degli skill del tuo client: su Windows %USERPROFILE%\\.claude\\skills, altrimenti ~/.claude/skills. Il nome della cartella deve restare esattamente così.',
        'Apri una chat nuova e descrivi il tuo progetto. Lo skill si fa vivo da sé appena la cosa suona come un progetto su più sessioni. Altrimenti basta chiedere un masterprompt.',
        'Alla fine conserva i tre file. La volta dopo dai da leggere alla nuova sessione il briefing e il file di consegna, e continua da dove si era fermata l’ultima.'
      ],
      nl: [
        'Download de repository en leg de map create-masterprompt in de skill-map van je client: onder Windows %USERPROFILE%\\.claude\\skills, anders ~/.claude/skills. De mapnaam moet precies zo blijven.',
        'Open een nieuwe chat en beschrijf het project. De skill meldt zich uit zichzelf zodra het klinkt als een project over meerdere sessies. Anders volstaat de vraag om een masterprompt.',
        'Bewaar de drie bestanden aan het eind. De volgende keer krijgt de nieuwe sessie de briefing en het overdrachtsbestand te lezen en gaat verder waar de vorige is opgehouden.'
      ],
      pl: [
        'Pobrać repozytorium i umieścić folder create-masterprompt w folderze skills twojego klienta: pod Windows %USERPROFILE%\\.claude\\skills, inaczej ~/.claude/skills. Nazwa folderu musi pozostać dokładnie taka.',
        'Otworzyć nowy czat i opisać przedsięwzięcie. Skill odzywa się sam z siebie, gdy tylko brzmi to jak projekt na kilka sesji. Poza tym wystarczy prośba o masterprompt.',
        'Trzy pliki na końcu zachować. Następnym razem nowa sesja dostaje do przeczytania briefing i plik przekazania, po czym pracuje dalej tam, gdzie poprzednia skończyła.'
      ],
      pt: [
        'Baixar o repositório e colocar a pasta create-masterprompt na pasta de skills do cliente: no Windows %USERPROFILE%\\.claude\\skills, senão ~/.claude/skills. O nome da pasta precisa ficar exatamente assim.',
        'Abrir um chat novo e descrever o que você pretende fazer. O skill se manifesta sozinho assim que aquilo soar como um projeto de várias sessões. Senão, basta pedir um masterprompt.',
        'No fim, guardar os três arquivos. Na próxima vez, a sessão nova recebe o briefing e o arquivo de entrega para ler e continua de onde a anterior parou.'
      ],
      tr: [
        'Depoyu indirin ve create-masterprompt klasörünü istemcinizin skill klasörüne koyun: Windows’ta %USERPROFILE%\\.claude\\skills, diğer sistemlerde ~/.claude/skills. Klasör adı tam olarak böyle kalmalıdır.',
        'Yeni bir sohbet açın ve tasarladığınız işi anlatın. Skill, birden çok oturuma yayılan bir proje gibi göründüğü anda kendiliğinden söz alır. Yoksa bir masterprompt istemeniz yeterlidir.',
        'Sondaki üç dosyayı saklayın. Bir dahaki sefere yeni oturum brifingi ve devir dosyasını okur ve bir öncekinin bıraktığı yerden devam eder.'
      ],
      ru: [
        'Скачайте репозиторий и положите папку create-masterprompt в папку skills вашего клиента: в Windows %USERPROFILE%\\.claude\\skills, иначе ~/.claude/skills. Имя папки должно остаться в точности таким.',
        'Откройте новый чат и опишите свой замысел. Skill отзывается сам, как только это звучит как проект на несколько сессий. Иначе достаточно попросить мастер-промпт.',
        'Сохраните три файла в конце. В следующий раз новая сессия получает на прочтение бриф и файл передачи и продолжает там, где остановилась прошлая.'
      ],
      hi: [
        'रिपॉज़िटरी डाउनलोड करें और create-masterprompt फ़ोल्डर को अपने क्लाइंट के Skill फ़ोल्डर में रखें: Windows पर %USERPROFILE%\\.claude\\skills, वरना ~/.claude/skills। फ़ोल्डर का नाम बिलकुल यही रहना चाहिए।',
        'एक नई चैट खोलें और अपने इरादे का वर्णन करें। जैसे ही बात कई सत्रों तक चलने वाले प्रोजेक्ट जैसी लगती है, Skill खुद बोल पड़ता है। वरना मास्टरप्रॉम्प्ट माँग लेना ही काफ़ी है।',
        'अंत में बनी तीनों फ़ाइलें सँभालकर रखें। अगली बार नया सत्र ब्रीफ़िंग और सौंपने वाली फ़ाइल पढ़ता है और वहीं से आगे बढ़ता है जहाँ पिछला रुका था।'
      ],
      zh: [
        '把这个仓库下载下来，并把 create-masterprompt 文件夹放进你客户端的 skill 文件夹：在 Windows 上是 %USERPROFILE%\\.claude\\skills，其他系统是 ~/.claude/skills。文件夹的名字必须一模一样地保持不变。',
        '打开一个新的聊天，描述你的打算。只要听起来像是一个跨多个会话的项目，这个 Skill 就会自己站出来。否则，请它做一个 Masterprompt 就够了。',
        '把最后那三个文件留好。下一次，让新会话读一遍简报和交接文件，它就会从上一次停下的地方接着做。'
      ],
      ja: [
        'リポジトリをダウンロードして、create-masterprompt フォルダーをクライアントの Skill フォルダーに置きます: Windows では %USERPROFILE%\\.claude\\skills、それ以外では ~/.claude/skills です。フォルダー名はそのままでなければなりません。',
        '新しいチャットを開いて、やろうとしていることを説明します。複数のセッションにまたがるプロジェクトらしいと判断すると、Skill のほうから声をかけてきます。そうでなければ、マスタープロンプトが欲しいと頼むだけで足ります。',
        '最後にできる3つのファイルを取っておきます。次のときは、新しいセッションにブリーフィングと引き継ぎファイルを読ませれば、前回が終わったところから続けてくれます。'
      ],
      ko: [
        '저장소를 내려받아 create-masterprompt 폴더를 클라이언트의 Skill 폴더에 넣습니다: Windows에서는 %USERPROFILE%\\.claude\\skills, 그 밖에는 ~/.claude/skills. 폴더 이름은 정확히 그대로여야 합니다.',
        '새 채팅을 열고 무엇을 하려는지 설명합니다. 여러 세션에 걸친 프로젝트처럼 들리면 Skill이 스스로 나섭니다. 그렇지 않다면 마스터프롬프트를 만들어 달라고 부탁하면 됩니다.',
        '끝에 남는 세 개의 파일을 보관합니다. 다음번에는 새 세션에 브리핑과 인수인계 파일을 읽히면, 지난 세션이 멈춘 자리에서 이어 갑니다.'
      ]
    },
    pitfalls: {
      de: [
        'Es ist kein Programm und keine Webseite. Ohne einen Client, der den SKILL.md-Standard versteht (Claude Code, claude.ai und andere), passiert gar nichts.',
        'Der Ordnername muss create-masterprompt heißen und mit dem Feld name im Frontmatter übereinstimmen. Stimmen sie nicht überein, lädt der Skill stillschweigend nicht.',
        'Für claude.ai die Datei create-masterprompt.zip von der Releases-Seite hochladen. Das Archiv muss den Ordner create-masterprompt als Wurzel haben, nicht die losen Dateien, sonst lädt der Skill nicht.',
        'Vorlagen und Referenzdateien sind auf Englisch. Die Anleitung selbst gibt es zusätzlich in dreizehn weiteren Sprachen, von SKILL.de.md bis SKILL.ko.md, dazu je Sprache eine Übersicht auf einer Seite. Gelesen wird vom Programm aber immer die englische SKILL.md, bei Widerspruch gilt sie.',
        'Der Skill nimmt einem die Entscheidungen nicht ab, er stellt Fragen. Bei einer Kleinigkeit bremst das mehr, als es hilft. Dafür steht das Größen-Gate ganz vorne, das genau diesen Fall abfangen soll.'
      ],
      en: [
        'It is neither a program nor a website. Without a client that understands the SKILL.md standard (Claude Code, claude.ai and others), nothing happens at all.',
        'The folder has to be called create-masterprompt and match the name field in the frontmatter. If they differ, the skill silently fails to load.',
        'For claude.ai, upload create-masterprompt.zip from the releases page. The archive must have the create-masterprompt folder as its root, not the loose files. Otherwise the skill will not load.',
        'Templates and reference files are in English. The instructions themselves also come in thirteen other languages, from SKILL.de.md to SKILL.ko.md, plus a one-page overview per language. The program always reads the English SKILL.md, which wins in case of conflict.',
        'The skill does not make the decisions for you, it asks questions. On something small that slows you down more than it helps, and that is the case the size gate at the very front is there to catch.'
      ],
      es: [
        'No es un programa ni una página web. Sin un cliente que entienda el estándar SKILL.md (Claude Code, claude.ai y otros) no pasa absolutamente nada.',
        'La carpeta tiene que llamarse create-masterprompt y coincidir con el campo name del frontmatter. Si no coinciden, el skill no se carga y no dice nada.',
        'Para claude.ai, sube el archivo create-masterprompt.zip desde la página de versiones. El archivo comprimido tiene que tener la carpeta create-masterprompt como raíz, no los archivos sueltos. Si no, el skill no se carga.',
        'Las plantillas y los archivos de referencia están en inglés. La guía en sí existe además en otros trece idiomas, de SKILL.de.md a SKILL.ko.md, junto con un resumen de una página por idioma. Pero el programa lee siempre el SKILL.md inglés: en caso de contradicción, prevalece ese.',
        'El skill no decide por ti, hace preguntas. Si el encargo es una nimiedad, eso frena más de lo que ayuda. Para eso está el control de tamaño justo al principio, que debe atajar exactamente ese caso.'
      ],
      fr: [
        'Ce n’est ni un programme ni un site web. Sans un client qui comprend le standard SKILL.md (Claude Code, claude.ai et d’autres), il ne se passe rien du tout.',
        'Le dossier doit s’appeler create-masterprompt et correspondre au champ name dans le frontmatter. S’ils ne correspondent pas, le skill ne se charge pas, et ce sans le moindre message.',
        'Pour claude.ai, récupérer create-masterprompt.zip sur la page des releases et le téléverser. L’archive doit avoir le dossier create-masterprompt pour racine, et non les fichiers en vrac. Sinon le skill ne se charge pas.',
        'Les gabarits et les fichiers de référence sont en anglais. Le guide lui-même existe en plus dans treize autres langues, de SKILL.de.md à SKILL.ko.md, avec un aperçu sur une page par langue. Mais le programme lit toujours le SKILL.md anglais, et en cas de contradiction, c’est lui qui fait foi.',
        'Le skill ne prend pas les décisions à votre place, il pose des questions. Pour une broutille, cela freine plus que cela n’aide. C’est justement pour ce cas que le filtre de taille se trouve tout au début.'
      ],
      it: [
        'Non è un programma e non è un sito web. Senza un client che capisca lo standard SKILL.md (Claude Code, claude.ai e altri) non succede proprio niente.',
        'La cartella deve chiamarsi create-masterprompt e coincidere con il campo name nel frontmatter. Se non coincidono, lo skill non si carica e non lo dice.',
        'Per claude.ai carica il file create-masterprompt.zip dalla pagina delle release. L’archivio deve avere come radice la cartella create-masterprompt, non i singoli file, altrimenti lo skill non si carica.',
        'Modelli e file di riferimento sono in inglese. Le istruzioni stesse ci sono anche in altre tredici lingue, da SKILL.de.md a SKILL.ko.md, insieme a una panoramica di una pagina per ogni lingua. Il programma però legge sempre la SKILL.md inglese: in caso di contraddizione vale quella.',
        'Lo skill non decide al posto tuo, fa domande. Su una piccolezza questo frena più di quanto aiuti: per questo all’inizio c’è il controllo di dimensione, che deve intercettare proprio questo caso.'
      ],
      nl: [
        'Het is geen programma en geen website. Zonder een client die de SKILL.md-standaard begrijpt (Claude Code, claude.ai en andere) gebeurt er helemaal niets.',
        'De map moet create-masterprompt heten en overeenkomen met het veld name in de frontmatter. Komen ze niet overeen, dan laadt de skill stilzwijgend niet.',
        'Voor claude.ai upload je het bestand create-masterprompt.zip van de releases-pagina. Het archief moet de map create-masterprompt als wortel hebben, niet de losse bestanden. Anders laadt de skill niet.',
        'Sjablonen en referentiebestanden zijn in het Engels. De handleiding zelf is er daarnaast in dertien andere talen, van SKILL.de.md tot SKILL.ko.md, plus per taal een overzicht van één pagina. Het programma leest echter altijd de Engelse SKILL.md, en bij tegenspraak geldt die.',
        'De skill neemt je de beslissingen niet uit handen, hij stelt vragen. Bij een kleinigheid remt dat meer dan het helpt. Daarvoor staat de omvangstoets helemaal vooraan, die precies dat geval moet opvangen.'
      ],
      pl: [
        'To nie jest program ani strona internetowa. Bez klienta, który rozumie standard SKILL.md (Claude Code, claude.ai i inne), nie dzieje się w ogóle nic.',
        'Folder musi się nazywać create-masterprompt i zgadzać się z polem name we frontmatterze. Jeśli się nie zgadzają, skill po cichu się nie wczytuje.',
        'Dla claude.ai wgrać plik create-masterprompt.zip ze strony wydań. Archiwum musi mieć folder create-masterprompt jako korzeń, a nie luźne pliki. Inaczej skill się nie wczyta.',
        'Szablony i pliki referencyjne są po angielsku. Sama instrukcja jest dostępna dodatkowo w trzynastu innych językach, od SKILL.de.md do SKILL.ko.md, do tego zestawienie na jednej stronie dla każdego języka. Program czyta jednak zawsze angielski plik SKILL.md, i w razie sprzeczności to on obowiązuje.',
        'Skill nie podejmuje decyzji za ciebie, tylko zadaje pytania. Przy drobiazgu hamuje to bardziej, niż pomaga. Po to na samym początku jest bramka rozmiaru, która ma wyłapać właśnie ten przypadek.'
      ],
      pt: [
        'Não é um programa nem um site. Sem um cliente que entenda o padrão SKILL.md (Claude Code, claude.ai e outros), não acontece nada de nada.',
        'A pasta precisa se chamar create-masterprompt e bater com o campo name no frontmatter. Se não baterem, o skill não carrega e não avisa nada.',
        'Para o claude.ai, enviar o arquivo create-masterprompt.zip da página de versões. O arquivo compactado precisa ter a pasta create-masterprompt como raiz, e não os arquivos soltos. Senão o skill não carrega.',
        'Os modelos e os arquivos de referência estão em inglês. As próprias instruções existem também em outros treze idiomas, de SKILL.de.md a SKILL.ko.md, além de uma visão geral numa página por idioma. O programa, porém, sempre lê o SKILL.md em inglês, e em caso de contradição é ele que vale.',
        'O skill não toma as decisões por você, ele faz perguntas. Numa coisa pequena isso atrapalha mais do que ajuda. É para isso que a triagem de tamanho fica logo no começo, para pegar exatamente esse caso.'
      ],
      tr: [
        'O ne bir programdır ne de bir web sitesi. SKILL.md standardını anlayan bir istemci (Claude Code, claude.ai ve diğerleri) olmadan hiçbir şey olmaz.',
        'Klasörün adı create-masterprompt olmalı ve ön bilgideki name alanıyla örtüşmelidir. Örtüşmezlerse Skill sessizce yüklenmez.',
        'claude.ai için: sürümler sayfasındaki create-masterprompt.zip dosyasını claude.ai’ye yükleyin. Arşivin kökünde dosyalar tek tek değil, create-masterprompt klasörü bulunmalıdır. Yoksa Skill yüklenmez.',
        'Şablonlar ve başvuru dosyaları İngilizcedir. Kılavuzun kendisi ayrıca on üç başka dilde de vardır, SKILL.de.md dosyasından SKILL.ko.md dosyasına kadar, yanında her dil için tek sayfalık bir genel bakış. Ama program her zaman İngilizce SKILL.md dosyasını okur ve çelişki durumunda o geçerlidir.',
        'Skill kararları sizin yerinize vermez, sorular sorar. Küçük bir işte bu, yardım etmekten çok yavaşlatır. Tam da bu durumu yakalamak için en başta büyüklük kapısı durur.'
      ],
      ru: [
        'Это не программа и не веб-страница. Без клиента, который понимает стандарт SKILL.md (Claude Code, claude.ai и другие), не происходит вообще ничего.',
        'Папка должна называться create-masterprompt и совпадать с полем name во фронтматтере. Если они не совпадают, Skill молча не загружается.',
        'Для claude.ai скачайте файл create-masterprompt.zip со страницы выпусков и загрузите его в claude.ai. В архиве корнем должна быть папка create-masterprompt, а не россыпь файлов. Иначе Skill не загрузится.',
        'Шаблоны и справочные файлы на английском. Само руководство есть дополнительно на тринадцати других языках, от SKILL.de.md до SKILL.ko.md, к нему обзор на одной странице для каждого языка. Но программа всегда читает английский SKILL.md, и при противоречии действует он.',
        'Skill не принимает решения за вас, он задаёт вопросы. Для мелкой задачи это скорее мешает, чем помогает. Для этого в самом начале и стоит проверка размера, которая как раз и должна отсекать такие случаи.'
      ],
      hi: [
        'यह न कोई प्रोग्राम है, न कोई वेबसाइट। ऐसे क्लाइंट के बिना जो SKILL.md मानक समझता हो (Claude Code, claude.ai और दूसरे), कुछ भी नहीं होता।',
        'फ़ोल्डर का नाम create-masterprompt होना चाहिए और फ़्रंटमैटर के name फ़ील्ड से मेल खाना चाहिए। दोनों मेल न खाएँ, तो Skill चुपचाप लोड नहीं होता।',
        'claude.ai के लिए रिलीज़ पेज से create-masterprompt.zip फ़ाइल अपलोड करें। उस आर्काइव की जड़ में create-masterprompt फ़ोल्डर होना चाहिए, खुली फ़ाइलें नहीं। वरना Skill लोड नहीं होगा।',
        'टेम्पलेट और संदर्भ फ़ाइलें अंग्रेज़ी में हैं। निर्देश खुद तेरह अन्य भाषाओं में भी मिलते हैं, SKILL.de.md से SKILL.ko.md तक, साथ में हर भाषा के लिए एक पेज का अवलोकन। पर प्रोग्राम हमेशा अंग्रेज़ी वाली SKILL.md ही पढ़ता है, और विरोध होने पर वही मान्य है।',
        'Skill आपके फ़ैसले आपसे नहीं लेता, वह सवाल पूछता है। किसी छोटी-सी बात पर यह मदद से ज़्यादा रोकता है। इसीलिए सबसे आगे वह आकार-जाँच खड़ी है, जो ठीक ऐसे ही मामले पकड़ने के लिए है।'
      ],
      zh: [
        '它不是程序，也不是网站。没有一个理解 SKILL.md 标准的客户端（Claude Code、claude.ai 等等），就什么都不会发生。',
        '文件夹必须叫 create-masterprompt，并且要和 frontmatter 里的 name 字段一致。两者对不上时，这个 Skill 会悄无声息地加载不上。',
        '用 claude.ai 的话，从发布页上传 create-masterprompt.zip 这个文件。压缩包的根必须是 create-masterprompt 文件夹，而不是那些散着的文件。否则 Skill 加载不了。',
        '模板和参考文件是英语的。使用说明本身另外还有十三种其他语言的版本（从 SKILL.de.md 到 SKILL.ko.md），外加每种语言各一页纸的概览。但程序读的始终是英语的 SKILL.md，有出入时以它为准。',
        '这个 Skill 不会替你做决定，它会提问。碰上小事情，这反而帮倒忙。所以最前面才立着那道规模闸门，它正是用来拦住这种情况的。'
      ],
      ja: [
        'プログラムでもウェブサイトでもありません。SKILL.md の規格を理解するクライアント（Claude Code、claude.ai など）がなければ、何も起きません。',
        'フォルダー名は create-masterprompt でなければならず、フロントマターの name の項目と一致している必要があります。食い違っていると、Skill は黙って読み込まれません。',
        'claude.ai の場合は、リリースページから create-masterprompt.zip をアップロードします。ZIP のルートには、ばらのファイルではなく create-masterprompt フォルダーが入っていなければなりません。そうでないと Skill は読み込まれません。',
        'テンプレートと参照用のファイルは英語です。説明そのものはほかに13の言語版（SKILL.de.md から SKILL.ko.md まで）もあり、あわせて言語ごとに1ページの概要も付いています。ただしプログラムが読むのはいつも英語の SKILL.md で、食い違った場合はそちらが有効です。',
        'Skill は決定を代わりにしてはくれません。質問をします。ちょっとしたことでは、助けになるよりも足かせになります。そのための規模のゲートがいちばん前に置かれていて、まさにこの場合を受け止めることになっています。'
      ],
      ko: [
        '프로그램도 웹사이트도 아닙니다. SKILL.md 규격을 이해하는 클라이언트(Claude Code, claude.ai 등)가 없으면 아무 일도 일어나지 않습니다.',
        '폴더 이름은 create-masterprompt여야 하고 프런트매터의 name 항목과 일치해야 합니다. 서로 다르면 Skill은 말없이 로드되지 않습니다.',
        'claude.ai에서는 릴리스 페이지의 create-masterprompt.zip을 올립니다. 압축 파일은 낱개 파일이 아니라 create-masterprompt 폴더를 뿌리로 담고 있어야 합니다. 그렇지 않으면 Skill이 로드되지 않습니다.',
        '템플릿과 참고 파일은 영어입니다. 사용 설명 자체는 다른 열세 개 언어로도 있고(SKILL.de.md부터 SKILL.ko.md까지), 언어마다 한 쪽짜리 개요도 딸려 있습니다. 다만 프로그램이 읽는 것은 언제나 영어 SKILL.md이며, 내용이 어긋나면 그쪽이 기준입니다.',
        'Skill은 결정을 대신해 주지 않고 질문을 던집니다. 사소한 일에서는 도움보다 방해가 되는데, 바로 그 경우를 걸러 내라고 맨 앞에 규모 게이트가 서 있습니다.'
      ]
    },
    docs: {
      de: 'https://github.com/Dennismit2n/create-masterprompt/blob/main/README.md',
      en: 'https://github.com/Dennismit2n/create-masterprompt/blob/main/README.md',
      es: 'https://github.com/Dennismit2n/create-masterprompt/blob/main/README.md',
      fr: 'https://github.com/Dennismit2n/create-masterprompt/blob/main/README.md',
      it: 'https://github.com/Dennismit2n/create-masterprompt/blob/main/README.md',
      nl: 'https://github.com/Dennismit2n/create-masterprompt/blob/main/README.md',
      pl: 'https://github.com/Dennismit2n/create-masterprompt/blob/main/README.md',
      pt: 'https://github.com/Dennismit2n/create-masterprompt/blob/main/README.md',
      tr: 'https://github.com/Dennismit2n/create-masterprompt/blob/main/README.md',
      ru: 'https://github.com/Dennismit2n/create-masterprompt/blob/main/README.md',
      hi: 'https://github.com/Dennismit2n/create-masterprompt/blob/main/README.md',
      zh: 'https://github.com/Dennismit2n/create-masterprompt/blob/main/README.md',
      ja: 'https://github.com/Dennismit2n/create-masterprompt/blob/main/README.md',
      ko: 'https://github.com/Dennismit2n/create-masterprompt/blob/main/README.md'
    }
  },

  fadenkreuz: {
    purpose: {
      de: 'Für Spiele ohne gutes Fadenkreuz: Fadenkreuz legt dein eigenes exakt in die Mitte des Hauptbildschirms, immer im Vordergrund, und Klicks gehen ans Spiel durch. Ein winziges Windows-Programm mit rund 1 MB Arbeitsspeicher. Das Kreuz zeichnest du selbst im Editor, mit Vorlagen, weichem Rand und eigenen Presets.',
      en: 'For games without a good crosshair: Fadenkreuz puts your own in the exact center of the main screen, always in front, with clicks going straight through to the game. A tiny Windows program on about 1 MB of RAM. You draw the crosshair yourself in the editor, with templates, a soft outline and your own presets.',
      es: 'Para juegos sin una buena mira: Fadenkreuz coloca la tuya justo en el centro de la pantalla principal, siempre en primer plano y dejando pasar los clics al juego. Un programa diminuto para Windows que usa alrededor de 1 MB de RAM. La mira la dibujas tú en el editor, con plantillas, un borde suave y tus propios preajustes.',
      fr: 'Pour les jeux sans bon réticule : Fadenkreuz place le vôtre pile au centre de l’écran principal, toujours au premier plan, et les clics passent directement au jeu. Un tout petit programme Windows d’environ 1 Mo de mémoire vive. Le réticule, vous le dessinez vous-même dans l’éditeur, avec des modèles, un contour adouci et vos propres préréglages.',
      it: 'Per i giochi senza un buon mirino: Fadenkreuz mette il tuo esattamente al centro dello schermo principale, sempre in primo piano, e i clic passano dritti al gioco. Un programmino per Windows da circa 1 MB di RAM. Il mirino lo disegni tu nell’editor, con modelli, un bordo morbido e preset tuoi.',
      nl: 'Voor games zonder goed vizier: Fadenkreuz zet je eigen vizier precies in het midden van het hoofdscherm, altijd op de voorgrond, en klikken gaan gewoon door naar de game. Een piepklein Windows-programma van ongeveer 1 MB werkgeheugen. Het vizier teken je zelf in de editor, met sjablonen, een zachte rand en je eigen presets.',
      pl: 'Do gier bez dobrego celownika: Fadenkreuz umieszcza twój własny dokładnie na środku głównego ekranu, zawsze na wierzchu, a kliknięcia przechodzą prosto do gry. Malutki program dla Windows, który zajmuje około 1 MB pamięci RAM. Celownik rysujesz samodzielnie w edytorze, z szablonami, miękką obwódką i własnymi presetami.',
      pt: 'Para jogos sem uma boa mira: o Fadenkreuz coloca a sua exatamente no centro da tela principal, sempre na frente, e os cliques passam direto para o jogo. Um programa minúsculo para Windows com cerca de 1 MB de RAM. A mira é você quem desenha no editor, com modelos, um contorno suave e predefinições próprias.',
      tr: 'İyi bir nişangâhı olmayan oyunlar için: Fadenkreuz, kendi nişangâhınızı ana ekranın tam ortasına koyar, her zaman önde durur ve tıklamalar doğrudan oyuna geçer. Yaklaşık 1 MB RAM kullanan minicik bir Windows programı. Nişangâhı düzenleyicide kendiniz çizersiniz: şablonlar, yumuşak bir kenarlık ve kendi ön ayarlarınızla.',
      ru: 'Для игр без хорошего прицела: Fadenkreuz ставит ваш собственный прицел точно в центр основного экрана, всегда поверх всего, а щелчки проходят прямо в игру. Крошечная программа для Windows, которой хватает примерно 1 МБ оперативной памяти. Прицел вы рисуете сами в редакторе, с шаблонами, мягкой обводкой и собственными пресетами.',
      hi: 'उन गेम के लिए जिनमें अच्छा क्रॉसहेयर नहीं है: Fadenkreuz आपका अपना क्रॉसहेयर मुख्य स्क्रीन के ठीक बीच में रखता है, हमेशा सबसे आगे, और क्लिक सीधे गेम तक पहुँचते हैं। लगभग 1 MB RAM वाला एक छोटा-सा Windows प्रोग्राम। क्रॉसहेयर आप एडिटर में खुद बनाते हैं, टेम्पलेट, नरम किनारे और अपने प्रीसेट के साथ।',
      zh: '适合没有好准星的游戏：Fadenkreuz 把你自己的准星放在主屏幕的正中央，始终在最前面，点击直接穿透到游戏里。这是一个只占约 1 MB 内存的小小 Windows 程序。准星由你在编辑器里亲手绘制，可用模板、柔和描边和自己的预设。',
      ja: 'よい照準がないゲームのために: Fadenkreuz は自分だけの照準をメイン画面のちょうど中央に置きます。常に最前面に表示され、クリックはそのままゲームに届きます。メモリ約 1 MB で動く小さな Windows プログラムで、照準はエディターで自分で描きます。テンプレート、やわらかい縁取り、自分のプリセットも使えます。',
      ko: '좋은 조준선이 없는 게임을 위한 도구입니다. Fadenkreuz는 나만의 조준선을 메인 화면 정중앙에 놓습니다. 늘 맨 앞에 있고, 클릭은 그대로 게임으로 전달됩니다. 메모리를 약 1 MB만 쓰는 작은 Windows 프로그램이며, 조준선은 에디터에서 직접 그립니다. 템플릿, 부드러운 테두리, 나만의 프리셋도 쓸 수 있습니다.'
    },
    shots: [
      {
        files: {
          de: ['fadenkreuz-de.webp', 1360, 1250],
          en: ['fadenkreuz-en.webp', 1360, 1250]
        },
        alt: {
          de: 'Der Fadenkreuz-Editor: links ein kariertes Zeichenfeld mit einem grünen Kreuz samt dünnem schwarzem Rand, rechts Farbe, Umrandung, eigene Fadenkreuze, Vorlagen und eine Vorschau vor einer Spielszene.',
          en: 'The Fadenkreuz editor: on the left a checkered drawing grid with a green cross and a thin black outline, on the right color, outline, your own crosshairs, templates and a preview against a game scene.',
          es: 'El editor de Fadenkreuz: a la izquierda, una cuadrícula de dibujo a cuadros con una cruz verde y un fino borde negro, y a la derecha color, borde, tus propias miras, plantillas y una vista previa sobre una escena de juego.',
          fr: 'L’éditeur de Fadenkreuz : à gauche, une grille de dessin en damier avec une croix verte et un fin contour noir, et à droite la couleur, le contour, vos propres réticules, des modèles et un aperçu sur une scène de jeu.',
          it: 'L’editor di Fadenkreuz: a sinistra una griglia di disegno a scacchi con una croce verde e un sottile bordo nero, a destra colore, bordo, i tuoi mirini, modelli e un’anteprima su una scena di gioco.',
          nl: 'De editor van Fadenkreuz: links een geblokt tekenraster met een groen kruis en een dunne zwarte rand, rechts kleur, rand, je eigen viziers, sjablonen en een voorbeeld tegen een gamescène.',
          pl: 'Edytor Fadenkreuz: po lewej pole do rysowania w kratkę z zielonym krzyżem i cienką czarną obwódką, po prawej kolor, obwódka, własne celowniki, szablony i podgląd na tle sceny z gry.',
          pt: 'O editor do Fadenkreuz: à esquerda, uma grade de desenho quadriculada com uma cruz verde e um contorno preto fino, e à direita cor, contorno, as suas próprias miras, modelos e uma prévia sobre uma cena de jogo.',
          tr: 'Fadenkreuz düzenleyicisi: solda yeşil bir artı ve ince siyah kenarlık bulunan damalı bir çizim ızgarası, sağda renk, kenarlık, kendi nişangâhlarınız, şablonlar ve bir oyun sahnesi önünde önizleme.',
          ru: 'Редактор Fadenkreuz: слева клетчатое поле для рисования с зелёным крестом и тонкой чёрной обводкой, справа цвет, обводка, собственные прицелы, шаблоны и предпросмотр на фоне игровой сцены.',
          hi: 'Fadenkreuz एडिटर: बाईं ओर चौखानेदार ड्रॉइंग ग्रिड, जिसमें पतले काले किनारे वाला हरा क्रॉस है, और दाईं ओर रंग, किनारा, आपके अपने क्रॉसहेयर, टेम्पलेट और एक गेम-दृश्य के सामने प्रीव्यू।',
          zh: 'Fadenkreuz 编辑器：左侧是棋盘格绘图区，上面有一个带细黑描边的绿色十字，右侧是颜色、描边、自己的准星、模板，以及在游戏场景前的预览。',
          ja: 'Fadenkreuz のエディター: 左は市松模様の描画グリッドで、細い黒の縁取りがある緑の十字が描かれています。右には色、縁取り、自分の照準、テンプレート、ゲーム風の背景でのプレビューがあります。',
          ko: 'Fadenkreuz 에디터: 왼쪽에는 가는 검은 테두리가 있는 녹색 십자가 그려진 체크무늬 그리기 격자가 있고, 오른쪽에는 색, 테두리, 나만의 조준선, 템플릿, 게임 장면 위의 미리보기가 있습니다.'
        }
      },
      {
        // Neben dem Editor: die Mitte von vier Bildschirmen in voller Höhe (2×2), damit
        // man sieht, wie klein das Kreuz im Spiel wirklich ist. Das Format 0,85 : 1 füllt
        // bei voller Spaltenbreite genau die Lücke neben dem Editor-Bild (gleiche Höhe 380).
        file: 'fadenkreuz-klein.webp', w: 1234, h: 1456,
        alt: {
          de: 'Die Mitte von vier Bildschirmen in voller Höhe, jeweils mit dem Fadenkreuz in der Mitte, auf grauem, lila, weißem und schwarzem Grund: so klein kann das Kreuz im Spiel wirken.',
          en: 'The middle of four screens at full height, each with the crosshair in the center, on a gray, purple, white and black background: this is how small it can look in a game.',
          es: 'El centro de cuatro pantallas a toda altura, cada una con la mira en el medio, sobre fondo gris, morado, blanco y negro: así de pequeña puede verse en un juego.',
          fr: 'Le centre de quatre écrans sur toute leur hauteur, chacun avec le réticule au milieu, sur fond gris, violet, blanc et noir : voici à quel point il peut paraître petit en jeu.',
          it: 'La parte centrale di quattro schermi a tutta altezza, ciascuno con il mirino al centro, su sfondo grigio, viola, bianco e nero: ecco quanto può sembrare piccolo in gioco.',
          nl: 'Het midden van vier schermen over de volle hoogte, elk met het vizier in het midden, op een grijze, paarse, witte en zwarte achtergrond: zo klein kan het in een game lijken.',
          pl: 'Środek czterech ekranów na całej wysokości, na każdym celownik pośrodku, na szarym, fioletowym, białym i czarnym tle: tak mały może wyglądać w grze.',
          pt: 'O centro de quatro telas em altura total, cada uma com a mira no meio, sobre fundo cinza, roxo, branco e preto: é assim que ela pode parecer pequena num jogo.',
          tr: 'Dört ekranın tam yükseklikteki orta kısmı, her birinin ortasında nişangâh, gri, mor, beyaz ve siyah zemin üzerinde: nişangâh oyunda bu kadar küçük görünebilir.',
          ru: 'Середина четырёх экранов во всю высоту, на каждом прицел по центру, на сером, фиолетовом, белом и чёрном фоне: вот насколько маленьким он может выглядеть в игре.',
          hi: 'चार स्क्रीन का बीच वाला हिस्सा, पूरी ऊँचाई में, हर एक के बीच में क्रॉसहेयर, स्लेटी, बैंगनी, सफ़ेद और काली पृष्ठभूमि पर: गेम में यह इतना छोटा दिख सकता है।',
          zh: '四个屏幕的中间部分（完整高度），每个正中央都有准星，背景分别为灰色、紫色、白色和黑色：准星在游戏里可以这么小。',
          ja: '4つの画面の中央部分（高さはそのまま）。それぞれ真ん中に照準があり、背景はグレー、紫、白、黒です。ゲーム中の照準はこれほど小さく見えることがあります。',
          ko: '네 화면의 가운데 부분을 높이 그대로 담았고, 각각 정중앙에 조준선이 있습니다. 배경은 회색, 보라색, 흰색, 검은색입니다. 게임에서 조준선은 이만큼 작게 보일 수 있습니다.'
        }
      }
    ],
    steps: {
      de: [
        'Das Setup aus den Releases laden und ausführen. Windows meldet „Unbekannter Herausgeber“, weil die Datei nicht signiert ist. Über „Weitere Informationen“ geht es weiter. „Installation nur für dich“ braucht keine Adminrechte, Fadenkreuz und Editor lassen sich getrennt wählen.',
        '„Fadenkreuz“ starten: In der Bildschirmmitte erscheint ein grünes Kreuz. Strg+Alt+F9 blendet es aus und wieder ein, Strg+Alt+F12 beendet es (genau wie ein zweiter Klick auf die Verknüpfung).',
        'Im „Fadenkreuz-Editor“ zeichnen, einmal „Speichern unter …“ wählen und als fadenkreuz.bmp in Dokumente\\Fadenkreuz speichern. Mit „live“ übernimmt das Kreuz jede Änderung nach spätestens einer Sekunde.'
      ],
      en: [
        'Download the setup from the releases and run it. Windows will say “unknown publisher” because the file is not signed. Continue via “more info”. “Install for me only” needs no admin rights, and crosshair and editor can be chosen separately.',
        'Start “Fadenkreuz”: a green cross appears in the middle of the screen. Ctrl+Alt+F9 hides and shows it, Ctrl+Alt+F12 quits it (just like clicking the shortcut a second time).',
        'Draw in the “Fadenkreuz-Editor”, choose “Save as …” once and save as fadenkreuz.bmp in Documents\\Fadenkreuz. With “live” switched on, the crosshair picks up every change within a second.'
      ],
      es: [
        'Descarga el instalador desde las versiones y ejecútalo. Windows avisa de «Editor desconocido» porque el archivo no está firmado. Se continúa con «Más información». «Instalar para mí solamente» no necesita permisos de administrador, y la mira y el editor se pueden elegir por separado.',
        'Inicia «Fadenkreuz»: en el centro de la pantalla aparece una cruz verde. Ctrl+Alt+F9 la oculta y la vuelve a mostrar, Ctrl+Alt+F12 la cierra, igual que un segundo clic en el acceso directo.',
        'Dibuja en el «Fadenkreuz-Editor», elige una vez «Guardar como …» y guarda como fadenkreuz.bmp en Documentos\\Fadenkreuz. Con «live» activado, la mira recoge cada cambio en un segundo como mucho.'
      ],
      fr: [
        'Télécharger l’installateur depuis les releases et le lancer. Windows signale « Éditeur inconnu », parce que le fichier n’est pas signé. On continue via « Informations complémentaires ». « Installer seulement pour moi » ne demande pas de droits d’administrateur, et le réticule et l’éditeur se choisissent séparément.',
        'Lancer « Fadenkreuz » : une croix verte apparaît au centre de l’écran. Ctrl+Alt+F9 la masque et la réaffiche, Ctrl+Alt+F12 la ferme (exactement comme un second clic sur le raccourci).',
        'Dessiner dans le « Fadenkreuz-Editor », choisir une fois « Enregistrer sous … » et enregistrer sous le nom fadenkreuz.bmp dans Documents\\Fadenkreuz. Avec « live » activé, le réticule reprend chaque modification en une seconde au plus.'
      ],
      it: [
        'Scarica il programma di installazione dalle release ed eseguilo. Windows segnala «Editore sconosciuto» perché il file non è firmato: prosegui con «Ulteriori informazioni». «Installa solo per l’utente attuale» non richiede diritti di amministratore, e mirino ed editor si scelgono separatamente.',
        'Avvia «Fadenkreuz»: al centro dello schermo compare una croce verde. Ctrl+Alt+F9 la nasconde e la rimostra, Ctrl+Alt+F12 la chiude (proprio come un secondo clic sul collegamento).',
        'Disegna nel «Fadenkreuz-Editor», scegli una volta «Salva con nome …» e salva come fadenkreuz.bmp in Documenti\\Fadenkreuz. Con «live» attivo, il mirino recepisce ogni modifica entro un secondo.'
      ],
      nl: [
        'Download de installatie van de releases en voer hem uit. Windows meldt ‘Onbekende uitgever’, omdat het bestand niet ondertekend is. Via ‘Meer informatie’ ga je verder. ‘Installeer voor mij alleen’ vraagt geen beheerdersrechten, en vizier en editor kun je los kiezen.',
        'Start ‘Fadenkreuz’: midden op het scherm verschijnt een groen kruis. Ctrl+Alt+F9 verbergt en toont het, Ctrl+Alt+F12 sluit het af (net als een tweede klik op de snelkoppeling).',
        'Teken in de ‘Fadenkreuz-Editor’, kies één keer ‘Opslaan als …’ en sla op als fadenkreuz.bmp in Documenten\\Fadenkreuz. Met ‘live’ aan neemt het vizier elke wijziging binnen een seconde over.'
      ],
      pl: [
        'Pobrać instalator ze strony wydań i go uruchomić. Windows zgłosi „Nieznany wydawca”, bo plik nie jest podpisany. Dalej prowadzi „Więcej informacji”. „Zainstaluj dla bieżącego użytkownika” nie wymaga uprawnień administratora, a celownik i edytor można wybrać osobno.',
        'Uruchomić „Fadenkreuz”: na środku ekranu pojawi się zielony krzyż. Ctrl+Alt+F9 ukrywa go i pokazuje z powrotem, Ctrl+Alt+F12 go zamyka (tak samo jak drugie kliknięcie skrótu).',
        'Narysować celownik w „Fadenkreuz-Editor”, raz wybrać „Zapisz jako …” i zapisać jako fadenkreuz.bmp w folderze Dokumenty\\Fadenkreuz. Z włączonym „live” celownik przejmuje każdą zmianę najpóźniej po sekundzie.'
      ],
      pt: [
        'Baixar o instalador da página de versões e executar. O Windows avisa «Editor desconhecido», porque o arquivo não está assinado. Para continuar, use «Mais informações». «Instalar só pra mim» não precisa de direitos de administrador, e a mira e o editor podem ser escolhidos separadamente.',
        'Iniciar o «Fadenkreuz»: no centro da tela aparece uma cruz verde. Ctrl+Alt+F9 esconde e mostra de novo, Ctrl+Alt+F12 fecha (igual a um segundo clique no atalho).',
        'Desenhar no «Fadenkreuz-Editor», escolher uma vez «Salvar como …» e salvar como fadenkreuz.bmp em Documentos\\Fadenkreuz. Com «live» ligado, a mira assume cada alteração em no máximo um segundo.'
      ],
      tr: [
        'Kurulum dosyasını sürümler sayfasından indirip çalıştırın. Dosya imzalı olmadığı için Windows “Bilinmeyen yayımcı” uyarısı verir. “Daha fazla bilgi” üzerinden devam edilir. “Yalnızca geçerli kullanıcı için kurulsun” yönetici hakları gerektirmez, nişangâh ve düzenleyici ayrı ayrı seçilebilir.',
        'Fadenkreuz’u başlatın: ekranın ortasında yeşil bir artı belirir. Ctrl+Alt+F9 onu gizler ve yeniden gösterir, Ctrl+Alt+F12 kapatır (tıpkı kısayola ikinci kez tıklamak gibi).',
        '“Fadenkreuz-Editor” içinde çizin, bir kez “Farklı kaydet …” seçeneğini seçin ve dosyayı Belgeler\\Fadenkreuz klasörüne fadenkreuz.bmp adıyla kaydedin. “live” açıkken nişangâh her değişikliği en geç bir saniye içinde alır.'
      ],
      ru: [
        'Скачайте установщик со страницы релизов и запустите его. Windows сообщит «Неизвестный издатель», потому что файл не подписан. Продолжите через «Подробнее». Вариант «Установить только для меня» не требует прав администратора, а прицел и редактор можно выбрать по отдельности.',
        'Запустите «Fadenkreuz»: в центре экрана появится зелёный крест. Ctrl+Alt+F9 скрывает и снова показывает его, Ctrl+Alt+F12 закрывает (так же, как повторный щелчок по ярлыку).',
        'Нарисуйте прицел в «Fadenkreuz-Editor», один раз выберите «Сохранить как …» и сохраните файл как fadenkreuz.bmp в папке Документы\\Fadenkreuz. Если включено «live», прицел подхватывает каждое изменение не позже чем через секунду.'
      ],
      hi: [
        'Releases से सेटअप डाउनलोड करके चलाएँ। फ़ाइल साइन की हुई नहीं है, इसलिए Windows “अज्ञात प्रकाशक” बताएगा। “अधिक जानकारी” से आगे बढ़ें। “Install for me only” (सिर्फ़ मेरे लिए इंस्टॉल करें) के लिए एडमिन अधिकार नहीं चाहिए, और क्रॉसहेयर और एडिटर अलग-अलग चुने जा सकते हैं।',
        '“Fadenkreuz” शुरू करें: स्क्रीन के बीच में एक हरा क्रॉस दिखेगा। Ctrl+Alt+F9 उसे छिपाता और फिर दिखाता है, Ctrl+Alt+F12 उसे बंद करता है (ठीक शॉर्टकट पर दूसरी बार क्लिक करने की तरह)।',
        '“Fadenkreuz-Editor” में बनाएँ, एक बार “इस रूप में सहेजें …” चुनें और Documents\\Fadenkreuz में fadenkreuz.bmp नाम से सहेजें। “live” चालू होने पर क्रॉसहेयर हर बदलाव ज़्यादा से ज़्यादा एक सेकंड में अपना लेता है।'
      ],
      zh: [
        '从发布页下载安装程序并运行。因为文件没有签名，Windows 会提示“未知发布者”，点“更多信息”即可继续。选择“仅为我安装”不需要管理员权限，准星和编辑器可以分开选择。',
        '启动“Fadenkreuz”：屏幕中央会出现一个绿色十字。Ctrl+Alt+F9 可隐藏或重新显示，Ctrl+Alt+F12 将其关闭（和再点一次快捷方式效果相同）。',
        '在“Fadenkreuz-Editor”里绘制，点一次“另存为 …”，把文件以 fadenkreuz.bmp 保存到“文档\\Fadenkreuz”。打开“live”后，准星最多一秒就会采用每次改动。'
      ],
      ja: [
        'リリースページからセットアップをダウンロードして実行します。ファイルに署名がないため Windows は「不明な発行元」と表示します。「詳細情報」から先へ進めます。「現在のユーザー用にインストール」なら管理者権限は不要で、照準とエディターは別々に選べます。',
        '「Fadenkreuz」を起動すると、画面の中央に緑の十字が現れます。Ctrl+Alt+F9 で隠したり再表示したりでき、Ctrl+Alt+F12 で終了します（ショートカットをもう一度クリックしても同じです）。',
        '「Fadenkreuz-Editor」で描き、一度だけ「名前を付けて保存 …」を選んで、ドキュメント\\Fadenkreuz に fadenkreuz.bmp として保存します。「live」をオンにすると、照準は変更を遅くとも1秒以内に反映します。'
      ],
      ko: [
        '릴리스 페이지에서 설치 프로그램을 내려받아 실행합니다. 파일에 서명이 없어서 Windows가 ‘알 수 없는 게시자’라고 알립니다. ‘추가 정보’를 눌러 계속하면 됩니다. ‘현재 사용자용으로 설치’는 관리자 권한이 필요 없고, 조준선과 에디터는 따로 고를 수 있습니다.',
        '‘Fadenkreuz’를 실행하면 화면 가운데에 녹색 십자가 나타납니다. Ctrl+Alt+F9로 숨기거나 다시 보이게 하고, Ctrl+Alt+F12로 끕니다(바로 가기를 한 번 더 클릭해도 같습니다).',
        '‘Fadenkreuz-Editor’에서 그린 다음, ‘다른 이름으로 저장 …’을 한 번 골라 문서\\Fadenkreuz에 fadenkreuz.bmp로 저장합니다. ‘live’를 켜 두면 조준선이 바뀐 내용을 늦어도 1초 안에 반영합니다.'
      ]
    },
    pitfalls: {
      de: [
        'Spiele im exklusiven Vollbild übermalen jedes Overlay. Stell das Spiel auf „Randloses Fenster“ oder „Vollbild im Fenster“.',
        'Strg+Alt+F10 im Spiel heißt: Ab jetzt erscheint das Kreuz nur noch, solange dieses Spiel vorne ist. Fehlt es in einem anderen Spiel, steht das nur noch nicht auf der Liste, dort also auch Strg+Alt+F10 drücken. Eine leere Dokumente\\Fadenkreuz\\programme.txt heißt: immer sichtbar.',
        'Über Startmenü, Taskleiste und manchen Overlays liegt das Kreuz nur mit „Installation für alle Benutzer“ und der Aufgabe „Über allem anzeigen“. Dafür legt das Setup ein Zertifikat an, das nur auf diesem PC gilt, und löscht den privaten Schlüssel gleich wieder.',
        'Fadenkreuz fasst das Spiel nicht an, es ist ein eigenes Fenster. Trotzdem mögen einige Wettkampf-Spiele keine Overlays, also vor Ranglisten-Spielen prüfen.',
        'Nur der Hauptbildschirm. Der Editor spricht 14 Sprachen und richtet sich nach dem Browser, umstellen kannst du oben im Editor. Das Setup spricht alle 14. Edge und Chrome speichern direkt in die Datei, Firefox kann sie nur herunterladen.'
      ],
      en: [
        'Games in exclusive fullscreen draw over every overlay. Switch the game to “borderless window” or “windowed fullscreen”.',
        'Ctrl+Alt+F10 inside a game means: from now on the crosshair only appears while that game is in front. If it is missing in another game, that game is just not on the list yet, so press Ctrl+Alt+F10 there too. An empty Documents\\Fadenkreuz\\programme.txt means: always visible.',
        'The crosshair only sits above the Start menu, the taskbar and some overlays with “Install for all users” and the task “Show on top of everything”. For that, the setup creates a certificate that is only valid on this PC and deletes its private key right away.',
        'Fadenkreuz does not touch the game. It is a window of its own. Still, a few competitive games dislike overlays, so check before playing ranked.',
        'Main screen only. The editor speaks 14 languages and follows your browser, and you can switch at the top of the editor. The setup speaks all 14 as well. Edge and Chrome save straight into the file, while Firefox can only download it.'
      ],
      es: [
        'Los juegos en pantalla completa exclusiva tapan cualquier superposición. Pon el juego en «ventana sin bordes» o «pantalla completa en ventana».',
        'Ctrl+Alt+F10 dentro de un juego significa: a partir de ahora la mira solo aparece mientras ese juego esté delante. Si falta en otro juego, es que ese juego aún no está en la lista, así que pulsa también allí Ctrl+Alt+F10. Un Documentos\\Fadenkreuz\\programme.txt vacío significa: siempre visible.',
        'La mira solo queda por encima del menú Inicio, la barra de tareas y algunas superposiciones con «Instalar para todos los usuarios» y la tarea «Mostrar por encima de todo». Para ello, el instalador crea un certificado válido solo en este PC y borra enseguida su clave privada.',
        'Fadenkreuz no toca el juego: es una ventana propia. Aun así, algunos juegos competitivos no se llevan bien con las superposiciones, así que compruébalo antes de jugar partidas clasificatorias.',
        'Solo la pantalla principal. El editor habla 14 idiomas y sigue al navegador, puedes cambiarlo arriba en el editor. El instalador también está en los 14. Edge y Chrome guardan directamente en el archivo, Firefox solo puede descargarlo.'
      ],
      fr: [
        'Les jeux en plein écran exclusif recouvrent toute surcouche. Passez le jeu en « fenêtre sans bordure » ou en « plein écran fenêtré ».',
        'Ctrl+Alt+F10 dans un jeu signifie : désormais, le réticule n’apparaît que tant que ce jeu est au premier plan. S’il manque dans un autre jeu, c’est simplement que celui-ci n’est pas encore sur la liste, appuyez donc aussi sur Ctrl+Alt+F10 là-bas. Un fichier Documents\\Fadenkreuz\\programme.txt vide signifie : toujours visible.',
        'Le réticule ne passe au-dessus du menu Démarrer, de la barre des tâches et de certaines surcouches qu’avec « Installer pour tous les utilisateurs » et la tâche « Afficher au-dessus de tout ». L’installateur crée pour cela un certificat valable uniquement sur ce PC et supprime aussitôt sa clé privée.',
        'Fadenkreuz ne touche pas au jeu : c’est une fenêtre à part. Certains jeux compétitifs n’aiment pourtant pas les surcouches, vérifiez donc avant de jouer en classé.',
        'Écran principal uniquement. L’éditeur parle 14 langues et suit le navigateur, vous pouvez en changer en haut de l’éditeur. L’installateur parle aussi les 14. Edge et Chrome enregistrent directement dans le fichier, alors que Firefox ne peut que le télécharger.'
      ],
      it: [
        'I giochi a schermo intero esclusivo coprono qualsiasi overlay. Imposta il gioco su «finestra senza bordi» o «schermo intero in finestra».',
        'Ctrl+Alt+F10 dentro un gioco significa: da ora il mirino compare solo mentre quel gioco è in primo piano. Se manca in un altro gioco, quel gioco non è ancora nell’elenco, quindi premi Ctrl+Alt+F10 anche lì. Un Documenti\\Fadenkreuz\\programme.txt vuoto significa: sempre visibile.',
        'Il mirino sta sopra il menu Start, la barra delle applicazioni e alcuni overlay solo con «Installa per tutti gli utenti» e l’attività «Mostra sopra a tutto». Per questo il programma di installazione crea un certificato valido solo su questo PC e ne cancella subito la chiave privata.',
        'Fadenkreuz non tocca il gioco: è una finestra a sé. Alcuni giochi competitivi però non amano gli overlay, quindi controlla prima di giocare partite classificate.',
        'Solo lo schermo principale. L’editor parla 14 lingue e segue il browser, puoi cambiarla in alto nell’editor. Anche il programma di installazione le parla tutte e 14. Edge e Chrome salvano direttamente nel file, Firefox può solo scaricarlo.'
      ],
      nl: [
        'Games in exclusief volledig scherm tekenen over elke overlay heen. Zet de game op ‘randloos venster’ of ‘volledig scherm in venster’.',
        'Ctrl+Alt+F10 in een game betekent: vanaf nu verschijnt het vizier alleen zolang die game op de voorgrond staat. Ontbreekt het in een andere game, dan staat die game nog niet op de lijst, dus druk daar ook op Ctrl+Alt+F10. Een lege Documenten\\Fadenkreuz\\programme.txt betekent: altijd zichtbaar.',
        'Het vizier ligt alleen boven het Startmenu, de taakbalk en sommige overlays met ‘Installeer voor alle gebruikers’ en de taak ‘Boven alles tonen’. Daarvoor maakt de installatie een certificaat aan dat alleen op deze pc geldt, en wist de privésleutel meteen weer.',
        'Fadenkreuz raakt de game niet aan, het is een eigen venster. Toch houden sommige competitieve games niet van overlays, dus controleer dat vóór je ranked speelt.',
        'Alleen het hoofdscherm. De editor spreekt 14 talen en volgt je browser, bovenin de editor zet je hem om. De installatie spreekt ze ook alle 14. Edge en Chrome slaan direct op in het bestand, Firefox kan het alleen downloaden.'
      ],
      pl: [
        'Gry w trybie wyłącznego pełnego ekranu zasłaniają każdą nakładkę. Przełącz grę na „okno bez ramki” lub „pełny ekran w oknie”.',
        'Ctrl+Alt+F10 w grze oznacza: od teraz celownik pojawia się tylko wtedy, gdy ta gra jest na pierwszym planie. Jeśli brakuje go w innej grze, tej gry po prostu nie ma jeszcze na liście, więc naciśnij tam też Ctrl+Alt+F10. Pusty plik Dokumenty\\Fadenkreuz\\programme.txt oznacza: zawsze widoczny.',
        'Nad menu Start, paskiem zadań i niektórymi nakładkami celownik leży tylko przy „Zainstaluj dla wszystkich użytkowników” i zadaniu „Pokazuj nad wszystkim”. Instalator tworzy wtedy certyfikat ważny tylko na tym komputerze i od razu usuwa jego klucz prywatny.',
        'Fadenkreuz nie dotyka gry, to osobne okno. Mimo to niektóre gry rywalizacyjne nie lubią nakładek, więc sprawdź to przed grą rankingową.',
        'Tylko główny ekran. Edytor mówi w 14 językach i dopasowuje się do przeglądarki, zmienisz to u góry edytora. Instalator też zna wszystkie 14. Edge i Chrome zapisują prosto do pliku, Firefox może go tylko pobrać.'
      ],
      pt: [
        'Jogos em tela cheia exclusiva cobrem qualquer sobreposição. Coloque o jogo em «janela sem bordas» ou «tela cheia em janela».',
        'Ctrl+Alt+F10 dentro de um jogo significa: a partir daí, a mira só aparece enquanto esse jogo estiver na frente. Se ela faltar em outro jogo, é só porque esse jogo ainda não está na lista, então pressione Ctrl+Alt+F10 lá também. Um Documentos\\Fadenkreuz\\programme.txt vazio significa: sempre visível.',
        'A mira só fica por cima do menu Iniciar, da barra de tarefas e de algumas sobreposições com «Instalar pra todos os usuários» e a tarefa «Mostrar acima de tudo». Para isso, o instalador cria um certificado válido só neste PC e apaga na hora a chave privada dele.',
        'O Fadenkreuz não mexe no jogo, ele é uma janela própria. Mesmo assim, alguns jogos competitivos não gostam de sobreposições, então verifique antes de jogar partidas ranqueadas.',
        'Só a tela principal. O editor fala 14 idiomas e segue o navegador, e você troca no alto do editor. O instalador também fala os 14. O Edge e o Chrome salvam direto no arquivo, o Firefox só consegue baixar.'
      ],
      tr: [
        'Özel tam ekran modundaki oyunlar her katmanın üzerini kapatır. Oyunu “kenarlıksız pencere” ya da “pencereli tam ekran” moduna alın.',
        'Oyun içinde Ctrl+Alt+F10 şu anlama gelir: Artık nişangâh yalnızca o oyun öndeyken görünür. Başka bir oyunda görünmüyorsa, o oyun henüz listede değildir, orada da Ctrl+Alt+F10’a basın. Boş bir Belgeler\\Fadenkreuz\\programme.txt dosyası “her zaman görünür” demektir.',
        'Nişangâh Başlat menüsünün, görev çubuğunun ve bazı katmanların üstünde yalnızca “Tüm kullanıcılar için kurulsun” ve “Her şeyin üstünde göster” görevi seçildiğinde durur. Bunun için kurulum, yalnızca bu bilgisayarda geçerli bir sertifika oluşturur ve özel anahtarını hemen siler.',
        'Fadenkreuz oyuna dokunmaz, kendi başına bir penceredir. Yine de bazı rekabetçi oyunlar katmanları sevmez, bu yüzden dereceli oyunlardan önce kontrol edin.',
        'Yalnızca ana ekran. Düzenleyici 14 dil konuşur ve tarayıcıyı izler, düzenleyicinin üst kısmından değiştirebilirsiniz. Kurulum da 14 dilin hepsini konuşur. Edge ve Chrome doğrudan dosyaya kaydeder, Firefox dosyayı yalnızca indirebilir.'
      ],
      ru: [
        'Игры в эксклюзивном полноэкранном режиме перекрывают любой оверлей. Переключите игру в режим «окно без рамки» или «полноэкранный в окне».',
        'Ctrl+Alt+F10 в игре означает: теперь прицел появляется только тогда, когда эта игра на переднем плане. Если его нет в другой игре, значит, её просто ещё нет в списке, так что нажмите Ctrl+Alt+F10 и там. Пустой файл Документы\\Fadenkreuz\\programme.txt означает: виден всегда.',
        'Над меню «Пуск», панелью задач и некоторыми оверлеями прицел лежит только с вариантом «Установить для всех пользователей» и задачей «Показывать поверх всего». Для этого установщик создаёт сертификат, действующий только на этом ПК, и сразу удаляет его закрытый ключ.',
        'Fadenkreuz не трогает игру, это отдельное окно. И всё же некоторые соревновательные игры не любят оверлеи, поэтому проверьте это перед рейтинговыми матчами.',
        'Только основной экран. Редактор говорит на 14 языках и следует языку браузера, сменить его можно вверху редактора. Установщик тоже знает все 14. Edge и Chrome сохраняют прямо в файл, а Firefox может его только скачать.'
      ],
      hi: [
        'एक्सक्लूसिव फ़ुलस्क्रीन वाले गेम हर ओवरले को ढक देते हैं। गेम को “बॉर्डरलेस विंडो” या “विंडो वाला फ़ुलस्क्रीन” पर रखें।',
        'गेम के अंदर Ctrl+Alt+F10 का मतलब है: अब से क्रॉसहेयर सिर्फ़ तभी दिखेगा, जब वही गेम सबसे आगे हो। अगर किसी दूसरे गेम में वह नहीं दिखता, तो वह गेम अभी सूची में नहीं है, इसलिए वहाँ भी Ctrl+Alt+F10 दबाएँ। खाली Documents\\Fadenkreuz\\programme.txt का मतलब है: हमेशा दिखेगा।',
        'स्टार्ट मेन्यू, टास्कबार और कुछ ओवरले के ऊपर क्रॉसहेयर तभी रहता है, जब आप “Install for all users” और “Show on top of everything” कार्य चुनें। इसके लिए सेटअप एक ऐसा प्रमाणपत्र बनाता है जो सिर्फ़ इसी पीसी पर मान्य है, और उसकी निजी कुंजी तुरंत मिटा देता है।',
        'Fadenkreuz गेम को छूता नहीं, यह एक अलग विंडो है। फिर भी कुछ प्रतियोगी गेम ओवरले पसंद नहीं करते, इसलिए रैंक्ड मैच से पहले जाँच लें।',
        'सिर्फ़ मुख्य स्क्रीन। एडिटर 14 भाषाएँ बोलता है और ब्राउज़र की भाषा अपनाता है, एडिटर में ऊपर से आप इसे बदल सकते हैं। सेटअप भी सभी 14 भाषाओं में है। Edge और Chrome सीधे फ़ाइल में सहेजते हैं, Firefox उसे सिर्फ़ डाउनलोड कर सकता है।'
      ],
      zh: [
        '独占全屏模式下的游戏会盖住所有覆盖层。请把游戏改成“无边框窗口”或“窗口化全屏”。',
        '在游戏里按 Ctrl+Alt+F10 的意思是：从现在起，只有这个游戏在最前面时才显示准星。如果在另一个游戏里看不到它，只是因为那个游戏还不在列表里，在那里也按一下 Ctrl+Alt+F10 就行。“文档\\Fadenkreuz\\programme.txt”为空则表示：始终显示。',
        '只有选择“为所有用户安装”并勾选“显示在所有内容之上”时，准星才会位于开始菜单、任务栏和部分覆盖层之上。为此，安装程序会创建一个只在这台电脑上有效的证书，并立即删除其私钥。',
        'Fadenkreuz 不会碰游戏，它是一个独立的窗口。尽管如此，有些竞技游戏不喜欢覆盖层，打排位赛之前请先确认。',
        '仅支持主屏幕。编辑器支持 14 种语言，默认跟随浏览器，可以在编辑器顶部切换。安装程序同样支持全部 14 种语言。Edge 和 Chrome 能直接保存到文件，Firefox 只能下载。'
      ],
      ja: [
        '排他的フルスクリーンのゲームは、どんなオーバーレイも上から覆い隠します。ゲームを「ボーダーレスウィンドウ」か「ウィンドウ化フルスクリーン」にしてください。',
        'ゲーム内で Ctrl+Alt+F10 を押すと、それ以降はそのゲームが前面にあるときだけ照準が表示されます。別のゲームで照準が出ないのは、そのゲームがまだリストにないだけなので、そこでも Ctrl+Alt+F10 を押してください。ドキュメント\\Fadenkreuz\\programme.txt が空なら、常に表示されます。',
        '照準がスタートメニュー、タスクバー、一部のオーバーレイより上に来るのは、「すべてのユーザー用にインストール」と「すべての上に表示」を選んだときだけです。そのためにセットアップは、この PC でだけ有効な証明書を作り、秘密鍵をすぐに削除します。',
        'Fadenkreuz はゲームに手を触れません。独立したウィンドウです。それでも、オーバーレイを嫌う対戦ゲームもあります。ランクマッチの前に確認してください。',
        'メイン画面のみです。エディターは14言語に対応し、ブラウザーの言語に合わせます。エディターの上部で切り替えられます。セットアップも14言語すべてに対応しています。Edge と Chrome はファイルに直接保存できますが、Firefox はダウンロードしかできません。'
      ],
      ko: [
        '독점 전체 화면 모드의 게임은 모든 오버레이를 덮어 버립니다. 게임을 ‘테두리 없는 창’ 또는 ‘창 모드 전체 화면’으로 바꾸세요.',
        '게임 안에서 Ctrl+Alt+F10을 누르면, 그때부터 조준선은 그 게임이 맨 앞에 있을 때만 나타납니다. 다른 게임에서 보이지 않는다면 그 게임이 아직 목록에 없을 뿐이니, 거기서도 Ctrl+Alt+F10을 누르세요. 문서\\Fadenkreuz\\programme.txt가 비어 있으면 항상 보입니다.',
        '조준선이 시작 메뉴, 작업 표시줄, 일부 오버레이보다 위에 오려면 ‘모든 사용자용으로 설치’와 ‘모든 것 위에 표시’ 작업을 골라야 합니다. 이를 위해 설치 프로그램은 이 PC에서만 유효한 인증서를 만들고, 개인 키는 곧바로 지웁니다.',
        'Fadenkreuz는 게임을 건드리지 않습니다. 별도의 창일 뿐입니다. 그래도 일부 경쟁 게임은 오버레이를 싫어하니 랭크 게임 전에 확인하세요.',
        '메인 화면만 지원합니다. 에디터는 14개 언어를 지원하고 브라우저 언어를 따르며, 에디터 위쪽에서 바꿀 수 있습니다. 설치 프로그램도 14개 언어를 모두 지원합니다. Edge와 Chrome은 파일에 바로 저장하지만, Firefox는 내려받기만 할 수 있습니다.'
      ]
    },
    docs: {
      de: 'https://github.com/Dennismit2n/fadenkreuz/blob/main/README.de.md',
      en: 'https://github.com/Dennismit2n/fadenkreuz/blob/main/README.md',
      es: 'https://github.com/Dennismit2n/fadenkreuz/blob/main/README.md',
      fr: 'https://github.com/Dennismit2n/fadenkreuz/blob/main/README.md',
      it: 'https://github.com/Dennismit2n/fadenkreuz/blob/main/README.md',
      nl: 'https://github.com/Dennismit2n/fadenkreuz/blob/main/README.md',
      pl: 'https://github.com/Dennismit2n/fadenkreuz/blob/main/README.md',
      pt: 'https://github.com/Dennismit2n/fadenkreuz/blob/main/README.md',
      tr: 'https://github.com/Dennismit2n/fadenkreuz/blob/main/README.md',
      ru: 'https://github.com/Dennismit2n/fadenkreuz/blob/main/README.md',
      hi: 'https://github.com/Dennismit2n/fadenkreuz/blob/main/README.md',
      zh: 'https://github.com/Dennismit2n/fadenkreuz/blob/main/README.md',
      ja: 'https://github.com/Dennismit2n/fadenkreuz/blob/main/README.md',
      ko: 'https://github.com/Dennismit2n/fadenkreuz/blob/main/README.md'
    }
  },
  craftionary: {
    purpose: {
      de: 'Jedes Rezept aus Minecraft Java 26.3 so, wie es im Spiel aussieht: in der Werkbank, im Ofen, im Braustand oder wo es sonst entsteht. Dazu, wo du etwas findest (Erz-Höhen, Truhen, Kreaturen, Handel), fertige /give-Befehle und eine Werkstatt für Banner, Schilde und Krüge. Craftionary läuft im Browser auf dem Handy (Android und iOS) und am Desktop und lässt sich mit dem Knopf „Installieren“ als App einrichten.',
      en: 'Every recipe in Minecraft Java 26.3 the way the game shows it: at the crafting table, in the furnace, at the brewing stand or wherever it is made. Plus where to find things (ore heights, chests, mobs, trading), ready /give commands and a workshop for banners, shields and pots. Craftionary runs in the browser on your phone (Android and iOS) and on desktop, and the “Install” button sets it up as an app.',
      es: 'Cada receta de Minecraft Java 26.3 tal como la muestra el juego: en la mesa de trabajo, el horno, el soporte para pociones o donde se fabrique. Además, dónde encontrar cada cosa (alturas de minerales, cofres, criaturas, comercio), comandos /give listos y un taller de estandartes, escudos y vasijas. Craftionary funciona en el navegador del móvil (Android e iOS) y del ordenador, y el botón «Instalar» lo instala como app.',
      fr: 'Chaque recette de Minecraft Java 26.3 telle que le jeu l’affiche : à l’établi, au fourneau, à l’alambic ou là où elle se fabrique. En plus : où trouver les objets (hauteurs des minerais, coffres, créatures, commerce), des commandes /give prêtes et un atelier pour bannières, boucliers et vases. Craftionary fonctionne dans le navigateur du téléphone (Android et iOS) et de l’ordinateur, et le bouton « Installer » l’installe comme application.',
      it: 'Ogni ricetta di Minecraft Java 26.3 come la mostra il gioco: al banco da fabbricazione, nella fornace, nell’alambicco o dove viene creata. In più: dove trovare le cose (altezze dei minerali, bauli, creature, commercio), comandi /give pronti e un laboratorio per stendardi, scudi e vasi. Craftionary funziona nel browser del telefono (Android e iOS) e del computer, e il pulsante «Installa» lo installa come app.',
      nl: 'Elk recept uit Minecraft Java 26.3 zoals het spel het laat zien: aan de werkbank, in de oven, in de brouwstandaard of waar het ook gemaakt wordt. Daarbij: waar je iets vindt (ertshoogtes, kisten, wezens, handel), kant-en-klare /give-commando’s en een werkplaats voor banieren, schilden en potten. Craftionary draait in de browser op je telefoon (Android en iOS) en op de computer, en de knop ‘Installeren’ installeert het als app.',
      pl: 'Każda receptura z Minecraft Java 26.3 tak, jak pokazuje ją gra: przy stole rzemieślniczym, w piecu, w statywie alchemicznym albo tam, gdzie powstaje. Do tego: gdzie co znaleźć (wysokości rud, skrzynie, stworzenia, handel), gotowe komendy /give i pracownia sztandarów, tarcz i garnców. Craftionary działa w przeglądarce na telefonie (Android i iOS) i na komputerze, a przycisk „Zainstaluj” instaluje go jako aplikację.',
      pt: 'Cada receita do Minecraft Java 26.3 do jeito que o jogo mostra: na bancada de trabalho, na fornalha, no suporte de poções ou onde for feita. Além disso: onde encontrar cada coisa (alturas dos minérios, baús, criaturas, comércio), comandos /give prontos e uma oficina de estandartes, escudos e vasos. O Craftionary funciona no navegador do celular (Android e iOS) e do computador, e o botão «Instalar» instala o Craftionary como app.',
      tr: 'Minecraft Java 26.3’teki her tarif, oyunda göründüğü gibi: çalışma masasında, ocakta, iksir tezgâhında ya da nerede yapılıyorsa orada. Ayrıca bir şeyi nerede bulacağınız (maden yükseklikleri, sandıklar, canlılar, ticaret), hazır /give komutları ve sancak, kalkan ve çömlekler için bir atölye. Craftionary telefonda (Android ve iOS) ve bilgisayarda tarayıcıda çalışır, “Yükle” düğmesi de onu uygulama olarak kurar.',
      ru: 'Каждый рецепт Minecraft Java 26.3 в том виде, в каком его показывает игра: на верстаке, в печи, в зельеварке или там, где он создаётся. Кроме того: где что найти (высоты руд, сундуки, мобы, торговля), готовые команды /give и мастерская флагов, щитов и ваз. Craftionary работает в браузере на телефоне (Android и iOS) и на компьютере, а кнопка «Установить» устанавливает его как приложение.',
      hi: 'Minecraft Java 26.3 की हर रेसिपी वैसी ही, जैसी गेम में दिखती है: क्राफ्टिंग तालिका, भट्ठी, ब्रूइंग स्टैंड या जहाँ भी वह बनती है। साथ में: कौन-सी चीज़ कहाँ मिलती है (अयस्कों की ऊँचाई, बक्से, जीव, व्यापार), तैयार /give कमांड और झंडे, ढाल व बर्तनों की कार्यशाला। Craftionary फ़ोन (Android और iOS) और डेस्कटॉप के ब्राउज़र में चलता है, और “इंस्टॉल करें” बटन से ऐप की तरह इंस्टॉल होता है।',
      zh: 'Minecraft Java 26.3 的每个配方，都按游戏里的样子显示：在工作台、熔炉、酿造台或任何制作它的地方。此外还有：东西在哪里找（矿石高度、箱子、生物、交易）、现成的 /give 命令，以及旗帜、盾牌和陶罐的工坊。Craftionary 可在手机（Android 和 iOS）和电脑的浏览器中运行，点“安装”按钮即可安装为应用。',
      ja: 'Minecraft Java 26.3 のすべてのレシピを、ゲームと同じ見た目で表示します。作業台でも、かまどでも、醸造台でも、作られる場所のとおりに。さらに、どこで手に入るか（鉱石の高さ、チェスト、Mob、取引）、すぐ使える /give コマンド、旗・盾・飾り壺の工房もあります。Craftionary はスマートフォン（Android と iOS）とパソコンのブラウザーで動き、「インストール」ボタンでアプリとしてインストールできます。',
      ko: 'Minecraft Java 26.3의 모든 레시피를 게임에 나오는 모습 그대로 보여 줍니다. 제작대든 화로든 양조기든 만드는 곳 그대로요. 그리고 어디서 얻는지(광석 높이, 상자, 몹, 거래), 바로 쓰는 /give 명령어, 현수막·방패·도자기 공방도 있습니다. Craftionary는 휴대폰(Android와 iOS)과 데스크톱 브라우저에서 돌아가고, ‘설치’ 버튼으로 앱처럼 설치할 수 있습니다.'
    },
    shots: [
      {
        files: {
          de: ['craftionary-de.webp', 1446, 848],
          en: ['craftionary-en.webp', 1446, 848]
        },
        alt: {
          de: 'Drei Handy-Ansichten von Craftionary im Dunkelmodus: das Rezept für das Leuchtfeuer im Werkbank-Fenster mit fünf Glas, einem Netherstern und drei Obsidian; die Fundorte von Diamant als Höhenkurve mit der besten Höhe Y −59; die Muster-Werkstatt mit türkiser Grundfarbe und drei Mustern: Creeper, Bord und Farbverlauf.',
          en: 'Three phone screens of Craftionary in dark mode: the beacon recipe in the crafting table window with five glass, one nether star and three obsidian; where to find diamonds as a height curve with the best level at Y −59; the pattern workshop with cyan as the base color and three patterns: creeper, bordure and gradient.',
          es: 'Tres pantallas de móvil de Craftionary en modo oscuro: la receta del faro en la ventana de la mesa de crafteo con cinco cristales, una estrella del Nether y tres de obsidiana; dónde encontrar diamantes como curva de alturas con la mejor altura en Y −59; el taller de diseños con cian como color base y tres diseños: creeper, borde y degradado.',
          fr: 'Trois écrans de téléphone de Craftionary en mode sombre : la recette de la balise dans la fenêtre de l’établi avec cinq verres, une étoile du Nether et trois obsidiennes ; où trouver les diamants sous forme de courbe des hauteurs avec la meilleure hauteur en Y −59 ; l’atelier de motifs avec le cyan comme couleur de base et trois motifs : creeper, bordure et dégradé.',
          it: 'Tre schermate di telefono di Craftionary in modalità scura: la ricetta del faro nella finestra del banco da lavoro con cinque vetri, una stella del Nether e tre ossidiane; dove trovare i diamanti come curva delle altezze con l’altezza migliore a Y −59; il laboratorio di motivi con il ciano come colore di base e tre motivi: creeper, bordo e sfumatura.',
          nl: 'Drie telefoonschermen van Craftionary in donkere modus: het recept voor het baken in het werkbankvenster met vijf glas, één Nether-ster en drie obsidiaan; waar je diamanten vindt als hoogtecurve met de beste hoogte op Y −59; de patroonwerkplaats met cyaan als basiskleur en drie patronen: creeper, rand en kleurverloop.',
          pl: 'Trzy ekrany telefonu z Craftionary w trybie ciemnym: receptura latarni w oknie stołu rzemieślniczego z pięcioma szkłami, jedną gwiazdą Netheru i trzema obsydianami; gdzie znaleźć diamenty jako krzywa wysokości z najlepszą wysokością Y −59; warsztat wzorów z cyjanowym kolorem podstawowym i trzema wzorami: creeper, obramowanie i gradient.',
          pt: 'Três telas de celular do Craftionary em modo escuro: a receita do sinalizador na janela da bancada de trabalho com cinco vidros, uma estrela do Nether e três obsidianas; onde encontrar diamantes como curva de alturas com a melhor altura em Y −59; a oficina de padrões com ciano como cor de base e três padrões: creeper, borda e degradê.',
          tr: 'Craftionary’den koyu modda üç telefon ekranı: beş cam, bir Nether yıldızı ve üç obsidyenle çalışma masası penceresinde fener tarifi; en iyi yükseklik Y −59 olan yükseklik eğrisi olarak elmasların bulunduğu yerler; taban rengi camgöbeği olan ve üç desen içeren desen atölyesi: creeper, kenarlık ve renk geçişi.',
          ru: 'Три экрана телефона с Craftionary в тёмной теме: рецепт маяка в окне верстака с пятью стёклами, звездой Незера и тремя обсидианами; где искать алмазы, в виде кривой высот с лучшей высотой Y −59; мастерская узоров с бирюзовым основным цветом и тремя узорами: крипер, кайма и градиент.',
          hi: 'डार्क मोड में Craftionary की तीन फ़ोन स्क्रीन: क्राफ़्टिंग टेबल की विंडो में बीकन की रेसिपी, पाँच ग्लास, एक नेदर स्टार और तीन ऑब्सीडियन के साथ; हीरे कहाँ मिलते हैं, ऊँचाई के कर्व के रूप में, सबसे अच्छी ऊँचाई Y −59; पैटर्न वर्कशॉप, जिसमें सियान आधार रंग और तीन पैटर्न हैं: क्रीपर, किनारी और ग्रेडिएंट।',
          zh: 'Craftionary 深色模式下的三个手机画面：工作台窗口里的信标配方，需要五块玻璃、一颗下界之星和三块黑曜石；钻石的分布高度曲线，最佳高度为 Y −59；图案工坊，底色为青色，有三个图案：苦力怕、边框和渐变。',
          ja: 'ダークモードの Craftionary のスマートフォン画面3枚：作業台の画面に表示したビーコンのレシピ（ガラス5個、ネザースター1個、黒曜石3個）、最適な高さ Y −59 を示したダイヤモンドの高さの曲線、ベースの色をシアンにして、クリーパー、縁取り、グラデーションの3つの模様を重ねた模様の工房。',
          ko: '어두운 모드의 Craftionary 휴대폰 화면 세 개: 제작대 창에 표시된 신호기 조합법(유리 다섯 개, 네더의 별 하나, 흑요석 세 개), 최적 높이 Y −59가 표시된 다이아몬드 높이 곡선, 바탕색이 청록색이고 크리퍼, 테두리, 그라데이션 무늬 세 개를 넣은 무늬 공방.'
        }
      }
    ],
    steps: {
      de: [
        'Oben suchen, auf Deutsch, Englisch oder in der eingestellten Sprache. Die Suche verträgt Tippfehler und Mengen („16 Fackeln“). Oder darunter eine der neun Stationen antippen und im Rezeptbuch blättern.',
        'Auf der Item-Seite zeigt „Herstellen“ das Rezept im Spielfenster samt Menge, Brennstoff und Resten, „Verwendet in“ alles, wofür du es brauchst, und „Fundorte“, wo es vorkommt (bei Erzen mit Höhenkurve und bester Y-Höhe). Darüber stehen die /give-Befehle zum Kopieren.',
        'Für die Optik wie im Spiel in den Einstellungen einmal „Von Mojang laden“ (rund 41 MB), danach läuft Craftionary auch ohne Netz. Zeigt der Browser oben den Knopf „Installieren“, richtet ein Tipp die App ein. Auf dem iPhone geht das in Safari über Teilen und „Zum Home-Bildschirm“.'
      ],
      en: [
        'Search at the top, in English, German or the language you picked. The search copes with typos and amounts (“16 torches”). Or tap one of the nine stations below it and browse its recipe book.',
        'On an item page, “How to make” shows the recipe in the game window with amount, fuel and leftovers, “Used in” everything it is needed for, and “Where to find” where it turns up (for ores with a height curve and the best Y level). The /give commands to copy sit above.',
        'For the in-game look, tap “Load from Mojang” once in the settings (about 41 MB). After that Craftionary also works offline. If your browser shows the “Install” button at the top, one tap sets up the app. On an iPhone, use Share and “Add to Home Screen” in Safari.'
      ],
      es: [
        'Busca arriba, en español, inglés o alemán: la búsqueda tolera erratas y cantidades («16 antorchas»). O toca debajo una de las nueve estaciones y hojea su libro de recetas.',
        'En la página de un objeto, «Fabricar» muestra la receta en la ventana del juego con cantidad, combustible y sobrantes, «Se usa en» todo para lo que sirve y «Dónde encontrarlo» dónde aparece (en los minerales, con curva de alturas y la mejor altura Y). Encima están los comandos /give para copiar.',
        'Para el aspecto del juego, pulsa una vez «Cargar desde Mojang» en los ajustes (unos 41 MB). Después Craftionary funciona también sin conexión. Si el navegador muestra arriba el botón «Instalar», un toque instala la app. En el iPhone, usa Compartir y «Añadir a pantalla de inicio» en Safari.'
      ],
      fr: [
        'Cherchez en haut, en français, en anglais ou en allemand. La recherche tolère les fautes de frappe et les quantités (« 16 torches »). Ou touchez l’une des neuf stations juste en dessous et feuilletez son livre de recettes.',
        'Sur la page d’un objet, « Fabriquer » montre la recette dans la fenêtre du jeu avec quantité, combustible et restes, « Utilisé dans » tout ce à quoi il sert, et « Où le trouver » où il se trouve (pour les minerais avec une courbe des hauteurs et la meilleure hauteur Y). Les commandes /give à copier se trouvent au-dessus.',
        'Pour l’aspect du jeu, appuyez une fois sur « Charger depuis Mojang » dans les réglages (environ 41 Mo). Ensuite Craftionary fonctionne aussi hors ligne. Si votre navigateur affiche en haut le bouton « Installer », un appui installe l’application. Sur iPhone, passez par Partager et « Sur l’écran d’accueil » dans Safari.'
      ],
      it: [
        'Cerca in alto, in italiano, inglese o tedesco: la ricerca tollera errori di battitura e quantità («16 torce»). Oppure tocca qui sotto una delle nove postazioni e sfoglia il suo ricettario.',
        'Nella pagina di un oggetto, «Fabbricare» mostra la ricetta nella finestra del gioco con quantità, combustibile e avanzi, «Usato in» tutto ciò per cui serve e «Dove trovarlo» dove si trova (per i minerali con curva delle altezze e l’altezza Y migliore). Sopra ci sono i comandi /give da copiare.',
        'Per l’aspetto del gioco, tocca una volta «Carica da Mojang» nelle impostazioni (circa 41 MB). Poi Craftionary funziona anche offline. Se il browser mostra in alto il pulsante «Installa», un tocco installa l’app. Su iPhone usa Condividi e «Aggiungi alla schermata Home» in Safari.'
      ],
      nl: [
        'Zoek bovenaan, in het Nederlands, Engels of Duits. De zoekfunctie kan tegen typfouten en aantallen (‘16 fakkels’). Of tik eronder op een van de negen werkplekken en blader door het receptenboek.',
        'Op een itempagina toont ‘Maken’ het recept in het spelvenster met aantal, brandstof en restjes, ‘Gebruikt in’ alles waarvoor je het nodig hebt en ‘Vindplaatsen’ waar het voorkomt (bij ertsen met een hoogtecurve en de beste Y-hoogte). Daarboven staan de /give-commando’s om te kopiëren.',
        'Voor het uiterlijk van het spel tik je in de instellingen één keer op ‘Laden van Mojang’ (ongeveer 41 MB). Daarna werkt Craftionary ook offline. Toont je browser bovenaan de knop ‘Installeren’, dan installeer je de app met één tik. Op een iPhone gaat dat in Safari via Deel en ‘Zet op beginscherm’.'
      ],
      pl: [
        'Szukaj u góry, po polsku, angielsku lub niemiecku. Wyszukiwarka radzi sobie z literówkami i ilościami („16 pochodni”). Albo dotknij pod spodem jednego z dziewięciu stanowisk i przeglądaj jego księgę receptur.',
        'Na stronie przedmiotu „Wytwarzanie” pokazuje recepturę w oknie gry z ilością, paliwem i resztkami, „Używane w” wszystko, do czego jest potrzebny, a „Gdzie znaleźć”, gdzie występuje (przy rudach z krzywą wysokości i najlepszą wysokością Y). Nad tym są komendy /give do skopiowania.',
        'Dla wyglądu jak w grze dotknij raz w ustawieniach „Pobierz od Mojang” (ok. 41 MB). Potem Craftionary działa też offline. Jeśli przeglądarka pokazuje u góry przycisk „Zainstaluj”, jedno dotknięcie instaluje aplikację. Na iPhonie użyj w Safari Udostępnij i „Do ekranu początkowego”.'
      ],
      pt: [
        'Pesquise no topo, em português, inglês ou alemão. A pesquisa aguenta erros de digitação e quantidades («16 tochas»). Ou toque logo abaixo numa das nove estações e folheie o livro de receitas dela.',
        'Na página de um item, «Fabricar» mostra a receita na janela do jogo com quantidade, combustível e sobras, «Usado em» tudo para que ele serve e «Onde encontrar» onde ele aparece (nos minérios com curva de alturas e a melhor altura Y). Em cima ficam os comandos /give para copiar.',
        'Para o visual do jogo, toque uma vez em «Carregar da Mojang» nas configurações (cerca de 41 MB). Depois disso o Craftionary também funciona offline. Se o navegador mostrar no topo o botão «Instalar», um toque instala o app. No iPhone, use Compartilhar e «Adicionar à Tela de Início» no Safari.'
      ],
      tr: [
        'Üstte Türkçe, İngilizce ya da Almanca arayın. Arama yazım hatalarını ve miktarları kaldırır (“16 meşale”). Ya da hemen altındaki dokuz istasyondan birine dokunup tarif kitabına göz atın.',
        'Bir eşya sayfasında “Üretim” tarifi oyun penceresinde miktar, yakıt ve artanlarla gösterir, “Kullanıldığı yerler” neye yaradığını, “Nerede bulunur” ise nerede bulunduğunu (madenlerde yükseklik eğrisi ve en iyi Y yüksekliğiyle). Kopyalanacak /give komutları bunun üstündedir.',
        'Oyundaki görünüm için ayarlarda bir kez “Mojang’dan yükle”ye dokunun (yaklaşık 41 MB). Sonra Craftionary çevrimdışı da çalışır. Tarayıcınız üstte “Yükle” düğmesini gösteriyorsa tek dokunuşla uygulama kurulur. iPhone’da Safari’de Paylaş ve “Ana Ekrana Ekle”yi kullanın.'
      ],
      ru: [
        'Ищите вверху по-русски, по-английски или по-немецки. Поиск прощает опечатки и понимает количества («16 факелов»). Или коснитесь под ним одной из девяти станций и листайте её книгу рецептов.',
        'На странице предмета «Создание» показывает рецепт в окне игры с количеством, топливом и остатками, «Используется в» показывает всё, для чего он нужен, а «Где найти» показывает, где он встречается (у руд с кривой высот и лучшей высотой Y). Над этим находятся команды /give для копирования.',
        'Для вида как в игре один раз нажмите в настройках «Загрузить с Mojang» (около 41 МБ). После этого Craftionary работает и офлайн. Если браузер показывает вверху кнопку «Установить», одно касание установит приложение. На iPhone используйте в Safari «Поделиться» и «На экран „Домой“».'
      ],
      hi: [
        'ऊपर हिंदी, अंग्रेज़ी या जर्मन में खोजें। खोज टाइपो और मात्राएँ समझती है (“16 मशाल”)। या उसके नीचे नौ स्टेशनों में से किसी पर टैप करके उसकी रेसिपी पुस्तक देखें।',
        'आइटम पेज पर “बनाना” रेसिपी को गेम की विंडो में मात्रा, ईंधन और बचे सामान के साथ दिखाता है, “इसमें इस्तेमाल” वह सब जिसमें यह लगता है, और “कहाँ मिलता है” कि यह कहाँ मिलता है (अयस्कों के लिए ऊँचाई कर्व और सबसे अच्छी Y ऊँचाई के साथ)। ऊपर कॉपी करने के लिए /give कमांड हैं।',
        'गेम जैसे रूप के लिए सेटिंग्स में एक बार “Mojang से लोड करें” दबाएँ (लगभग 41 MB)। उसके बाद Craftionary ऑफ़लाइन भी चलता है। अगर ब्राउज़र ऊपर “इंस्टॉल करें” बटन दिखाता है, तो एक टैप से ऐप इंस्टॉल हो जाता है। iPhone पर Safari में शेयर और “होम स्क्रीन में जोड़ें” इस्तेमाल करें।'
      ],
      zh: [
        '在顶部用中文、英语或德语搜索。搜索能容忍错别字，也认得数量（“16个火把”）。也可以点下方九个工作站之一，翻看它的配方书。',
        '在物品页上，“合成”在游戏窗口里显示配方及数量、燃料和剩余，“用于”列出它的所有用途，“获取途径”显示在哪里出现（矿石还有高度曲线和最佳 Y 高度）。上方是可复制的 /give 命令。',
        '想要游戏里的外观，在设置里点一次“从 Mojang 载入”（约 41 MB），之后 Craftionary 也能离线使用。如果浏览器在顶部显示“安装”按钮，点一下即可安装应用。在 iPhone 上，请用 Safari 的“分享”和“添加到主屏幕”。'
      ],
      ja: [
        '上の検索欄に日本語・英語・ドイツ語で入力します。打ち間違いや数量（「松明 16個」）にも対応します。または、その下の9つの作業場所のどれかをタップしてレシピブックを見ます。',
        'アイテムのページでは「作り方」がレシピをゲーム画面のとおりに数量・燃料・余りつきで、「使い道」がそのアイテムを使うレシピを、「入手場所」がどこで手に入るかを表示します。鉱石なら高さの曲線と最適な Y 座標も出ます。その上にコピーできる /give コマンドがあります。',
        'ゲームと同じ見た目にするには、設定で一度「Mojang から読み込む」（約 41 MB）を押します。その後はオフラインでも使えます。ブラウザーが上部に「インストール」ボタンを表示していれば、タップでアプリをインストールできます。iPhone では Safari の共有から「ホーム画面に追加」を使います。'
      ],
      ko: [
        '위에서 한국어, 영어 또는 독일어로 검색합니다. 오타와 수량(‘횃불 16개’)도 알아듣습니다. 또는 그 아래 아홉 작업대 중 하나를 눌러 레시피 책을 넘겨 보세요.',
        '아이템 페이지에서 ‘만드는 법’은 레시피를 게임 창 그대로 수량, 연료, 남는 양과 함께 보여 주고, ‘사용처’는 쓰이는 곳을, ‘얻는 곳’은 나오는 곳을 보여 줍니다. 광석이면 높이 곡선과 최적 Y 높이까지요. 그 위에 복사할 /give 명령어가 있습니다.',
        '게임 같은 모습을 원하면 설정에서 ‘Mojang에서 불러오기’를 한 번 누르세요(약 41 MB). 그 뒤로는 오프라인에서도 작동합니다. 브라우저가 위쪽에 ‘설치’ 버튼을 보여 주면 한 번 눌러 앱을 설치하고, iPhone에서는 Safari의 공유 → ‘홈 화면에 추가’를 쓰면 됩니다.'
      ]
    },
    pitfalls: {
      de: [
        'Craftionary kennt Minecraft Java 26.3. Bedrock und ältere Versionen haben zum Teil andere Rezepte.',
        'Die /give-Befehle brauchen eingeschaltete Cheats. Was länger als 256 Zeichen ist, passt nicht in den Chat, dann einen Befehlsblock nehmen.',
        'Die Chancen unter „Fundorte“ sind ohne Glück, Plünderung und Behutsamkeit gerechnet. Strukturnamen haben im Spiel keine offizielle Übersetzung.',
        'Craftionary bringt keine Minecraft-Grafiken mit: Ohne geladene Texturen stehen in den Feldern Buchstaben mit Legende. Wer die Texturen vor der Muster-Werkstatt geladen hat, lädt sie für deren Vorschau einmal neu.',
        'Die App spricht 14 Sprachen. Umstellen kannst du sie oben mit dem Sprachkürzel oder in den Einstellungen.'
      ],
      en: [
        'Craftionary covers Minecraft Java 26.3. Bedrock and older versions sometimes have different recipes.',
        'The /give commands need cheats switched on. Anything longer than 256 characters does not fit into chat, so use a command block instead.',
        'The chances under “Where to find” leave out Fortune, Looting and Silk Touch. Structure names have no official translation in the game.',
        'Craftionary ships no Minecraft artwork: without loaded textures the slots show letters with a key. If you loaded the textures before the pattern workshop existed, load them once more for its preview.',
        'The app speaks 14 languages. Switch with the language code at the top or in the settings.'
      ],
      es: [
        'Craftionary cubre Minecraft Java 26.3. Bedrock y las versiones antiguas tienen a veces otras recetas.',
        'Los comandos /give necesitan los trucos activados. Lo que pase de 256 caracteres no cabe en el chat: entonces usa un bloque de comandos.',
        'Las probabilidades de «Dónde encontrarlo» no incluyen Fortuna, Botín ni Toque de seda. Los nombres de las estructuras no tienen traducción oficial en el juego.',
        'Craftionary no trae gráficos de Minecraft: sin texturas cargadas, las casillas muestran letras con una leyenda. Si cargaste las texturas antes de que existiera el taller de diseños, vuelve a cargarlas una vez para su vista previa.',
        'La app habla 14 idiomas. Cámbialo arriba con el código de idioma o en los ajustes.'
      ],
      fr: [
        'Craftionary couvre Minecraft Java 26.3. Bedrock et les anciennes versions ont parfois d’autres recettes.',
        'Les commandes /give demandent les commandes de triche activées. Au-delà de 256 caractères, cela ne tient pas dans le chat, utilisez alors un bloc de commande.',
        'Les probabilités de « Où le trouver » ne tiennent pas compte de Fortune, Butin ni Toucher de soie. Les noms des structures n’ont pas de traduction officielle dans le jeu.',
        'Craftionary ne fournit aucun graphisme de Minecraft : sans textures chargées, les cases affichent des lettres avec une légende. Si vous avez chargé les textures avant l’atelier de motifs, rechargez-les une fois pour son aperçu.',
        'L’application parle 14 langues. Changez de langue avec le code de langue en haut ou dans les réglages.'
      ],
      it: [
        'Craftionary copre Minecraft Java 26.3. Bedrock e le versioni più vecchie hanno a volte ricette diverse.',
        'I comandi /give richiedono i trucchi attivi. Ciò che supera i 256 caratteri non entra nella chat: in quel caso usa un blocco comandi.',
        'Le probabilità sotto «Dove trovarlo» non tengono conto di Fortuna, Saccheggio e Tocco di velluto. I nomi delle strutture non hanno una traduzione ufficiale nel gioco.',
        'Craftionary non include grafica di Minecraft: senza texture caricate gli slot mostrano lettere con una legenda. Se hai caricato le texture prima che esistesse il laboratorio dei motivi, ricaricale una volta per la sua anteprima.',
        'L’app parla 14 lingue. La cambi in alto con il codice della lingua o nelle impostazioni.'
      ],
      nl: [
        'Craftionary kent Minecraft Java 26.3. Bedrock en oudere versies hebben soms andere recepten.',
        'De /give-commando’s werken alleen met cheats aan. Wat langer is dan 256 tekens past niet in de chat, gebruik dan een opdrachtblok.',
        'De kansen onder ‘Vindplaatsen’ zijn berekend zonder Geluk, Plundering en Zijden streling. Namen van bouwwerken hebben in het spel geen officiële vertaling.',
        'Craftionary levert geen Minecraft-afbeeldingen mee: zonder geladen texturen tonen de vakjes letters met een legenda. Heb je de texturen geladen vóór de patroonwerkplaats bestond, laad ze dan voor het voorbeeld nog één keer.',
        'De app spreekt 14 talen. Wissel bovenaan via de taalcode of in de instellingen.'
      ],
      pl: [
        'Craftionary obejmuje Minecraft Java 26.3. Bedrock i starsze wersje mają czasem inne receptury.',
        'Komendy /give wymagają włączonych kodów. Co ma ponad 256 znaków, nie zmieści się na czacie, wtedy użyj bloku poleceń.',
        'Szanse w „Gdzie znaleźć” są liczone bez Szczęścia, Grabieży i Jedwabnego dotyku. Nazwy struktur nie mają w grze oficjalnego tłumaczenia.',
        'Craftionary nie zawiera grafik z Minecrafta: bez wczytanych tekstur pola pokazują litery z legendą. Jeśli wczytano tekstury przed powstaniem pracowni wzorów, wczytaj je raz jeszcze dla jej podglądu.',
        'Aplikacja mówi w 14 językach. Zmienisz język u góry kodem języka albo w ustawieniach.'
      ],
      pt: [
        'O Craftionary cobre o Minecraft Java 26.3. A Bedrock e as versões antigas às vezes têm receitas diferentes.',
        'Os comandos /give precisam dos cheats ativados. O que passar de 256 caracteres não cabe no chat, então use um bloco de comando.',
        'As probabilidades em «Onde encontrar» não contam Fortuna, Saque nem Toque Suave. Os nomes das estruturas não têm tradução oficial no jogo.',
        'O Craftionary não traz gráficos do Minecraft: sem texturas carregadas, os espaços mostram letras com legenda. Se você carregou as texturas antes de existir a oficina de figuras, carregue de novo para a prévia.',
        'O app fala 14 idiomas. Troque no topo pelo código do idioma ou nas configurações.'
      ],
      tr: [
        'Craftionary Minecraft Java 26.3’ü kapsar. Bedrock ve eski sürümlerde bazı tarifler farklıdır.',
        '/give komutları için hileler açık olmalıdır. 256 karakterden uzun olan sohbete sığmaz, o zaman bir komut bloğu kullanın.',
        '“Nerede bulunur” altındaki olasılıklar Servet, Ganimet ve İpeksi Dokunuş olmadan hesaplanır. Yapı adlarının oyunda resmî çevirisi yoktur.',
        'Craftionary Minecraft grafikleri içermez: Dokular yüklenmeden kutularda açıklamalı harfler görünür. Dokuları desen atölyesinden önce yüklediyseniz önizleme için bir kez yeniden yükleyin.',
        'Uygulama 14 dil konuşur. Dili üstteki dil kodundan ya da ayarlardan değiştirebilirsiniz.'
      ],
      ru: [
        'Craftionary охватывает Minecraft Java 26.3. В Bedrock и старых версиях некоторые рецепты отличаются.',
        'Для команд /give нужны включённые читы. То, что длиннее 256 символов, не помещается в чат, тогда используйте командный блок.',
        'Шансы в разделе «Где найти» посчитаны без Удачи, Добычи и Шёлкового касания. У названий построек в игре нет официального перевода.',
        'Craftionary не содержит графики Minecraft: без загруженных текстур в ячейках видны буквы с легендой. Если текстуры загружены до появления мастерской узоров, загрузите их ещё раз для её превью.',
        'Приложение говорит на 14 языках. Сменить язык можно кнопкой с кодом языка вверху или в настройках.'
      ],
      hi: [
        'Craftionary Minecraft Java 26.3 पर आधारित है। Bedrock और पुराने वर्ज़न में कुछ रेसिपी अलग होती हैं।',
        '/give कमांड के लिए चीट्स चालू होने चाहिए। 256 अक्षरों से लंबा कमांड चैट में नहीं आता, तब कमांड ब्लॉक इस्तेमाल करें।',
        '“कहाँ मिलता है” के मौके भाग्य, लूटपाट और सिल्क टच के बिना गिने गए हैं। संरचनाओं के नामों का गेम में कोई आधिकारिक अनुवाद नहीं है।',
        'Craftionary के साथ Minecraft के ग्राफ़िक्स नहीं आते: टेक्सचर लोड किए बिना खानों में सूची के साथ अक्षर दिखते हैं। अगर आपने चित्र कार्यशाला से पहले टेक्सचर लोड किए थे, तो उसके पूर्वावलोकन के लिए उन्हें एक बार फिर लोड करें।',
        'ऐप 14 भाषाएँ बोलता है। भाषा ऊपर भाषा कोड वाले बटन से या सेटिंग्स में बदलें।'
      ],
      zh: [
        'Craftionary 对应 Minecraft Java 26.3。基岩版和旧版本的部分配方不同。',
        '/give 命令需要开启作弊。超过 256 个字符的命令放不进聊天栏，这时请用命令方块。',
        '“获取途径”里的概率未计入时运、抢夺和精准采集。结构名称在游戏中没有官方译名。',
        'Craftionary 不附带 Minecraft 图像：未加载材质时，格子里显示字母和图例。如果在图案工坊出现之前加载过材质，请再加载一次以显示它的预览。',
        '应用支持 14 种语言。可以用顶部的语言代码按钮或在设置中切换。'
      ],
      ja: [
        'Craftionary は Minecraft Java 26.3 に対応しています。統合版や古いバージョンでは一部のレシピが違います。',
        '/give コマンドにはチートの有効化が必要です。256 文字を超えるとチャットに入らないので、その場合はコマンドブロックを使います。',
        '「入手場所」の確率は幸運、ドロップ増加、シルクタッチなしで計算しています。構造物の名前にはゲーム内の公式な訳がありません。',
        'Craftionary には Minecraft の画像は含まれていません。テクスチャを読み込まないと、マスには凡例つきの文字が表示されます。模様工房ができる前にテクスチャを読み込んだ場合は、プレビューのために一度読み込み直してください。',
        'アプリは14の言語に対応しています。上部の言語コードのボタンか設定で切り替えられます。'
      ],
      ko: [
        'Craftionary는 Minecraft Java 26.3 기준입니다. 베드락과 이전 버전은 일부 조합법이 다릅니다.',
        '/give 명령어는 치트가 켜져 있어야 합니다. 256자를 넘으면 채팅에 들어가지 않으니 명령 블록을 쓰세요.',
        '‘얻는 곳’의 확률은 행운, 약탈, 섬세한 손길 없이 계산했습니다. 구조물 이름은 게임에 공식 번역이 없습니다.',
        'Craftionary에는 Minecraft 그래픽이 들어 있지 않습니다. 텍스처를 불러오지 않으면 칸에 범례와 함께 글자가 표시됩니다. 무늬 공방이 생기기 전에 텍스처를 불러왔다면 미리 보기를 위해 한 번 더 불러오세요.',
        '앱은 14개 언어를 지원합니다. 위쪽의 언어 코드 버튼이나 설정에서 바꿀 수 있습니다.'
      ]
    },
    docs: {
      de: 'https://github.com/Dennismit2n/craftionary/blob/main/README.md',
      en: 'https://github.com/Dennismit2n/craftionary/blob/main/README.md',
      es: 'https://github.com/Dennismit2n/craftionary/blob/main/README.md',
      fr: 'https://github.com/Dennismit2n/craftionary/blob/main/README.md',
      it: 'https://github.com/Dennismit2n/craftionary/blob/main/README.md',
      nl: 'https://github.com/Dennismit2n/craftionary/blob/main/README.md',
      pl: 'https://github.com/Dennismit2n/craftionary/blob/main/README.md',
      pt: 'https://github.com/Dennismit2n/craftionary/blob/main/README.md',
      tr: 'https://github.com/Dennismit2n/craftionary/blob/main/README.md',
      ru: 'https://github.com/Dennismit2n/craftionary/blob/main/README.md',
      hi: 'https://github.com/Dennismit2n/craftionary/blob/main/README.md',
      zh: 'https://github.com/Dennismit2n/craftionary/blob/main/README.md',
      ja: 'https://github.com/Dennismit2n/craftionary/blob/main/README.md',
      ko: 'https://github.com/Dennismit2n/craftionary/blob/main/README.md'
    }
  },
  vault: {
    purpose: {
      de: 'Das Handbuch für Borderlands 4 nach der Kampagne: Meta-Builds für alle sechs Vault Hunter, alle Legendaries und Pearls mit Fundort und Drop-Chance, Raid-Guides, Firmware, ein Farm-Planer und jede Woche das Neueste. Das Vault-Handbuch läuft im Browser auf dem Handy (Android und iOS) und am Desktop und lässt sich als App installieren.',
      en: 'The handbook for Borderlands 4 after the campaign: meta builds for all six Vault Hunters, every legendary and Pearl with location and drop chance, raid guides, firmware, a farm planner and the latest news every week. The Vault-Handbuch runs in the browser on your phone (Android and iOS) and on desktop, and installs as an app.',
      es: 'El manual de Borderlands 4 tras la campaña: builds meta para los seis Vault Hunters, todos los legendarios y Pearls con ubicación y probabilidad de botín, guías de raids, firmware, un planificador de farmeo y cada semana lo último. El Vault-Handbuch funciona en el navegador del móvil (Android e iOS) y del ordenador, y se instala como app.',
      fr: 'Le manuel de Borderlands 4 après la campagne : builds méta pour les six Vault Hunters, tous les légendaires et Pearls avec lieu et taux de drop, guides de raids, firmware, un planificateur de farm et chaque semaine les dernières infos. Le Vault-Handbuch fonctionne dans le navigateur du téléphone (Android et iOS) et de l’ordinateur, et s’installe comme application.',
      it: 'Il manuale di Borderlands 4 dopo la campagna: build meta per tutti e sei i Vault Hunter, tutti i leggendari e le Pearls con luogo e probabilità di drop, guide ai raid, firmware, un pianificatore di farm e ogni settimana le ultime novità. Il Vault-Handbuch funziona nel browser del telefono (Android e iOS) e del computer, e si installa come app.',
      nl: 'Het handboek voor Borderlands 4 na de campagne: metabuilds voor alle zes Vault Hunters, alle legendaries en Pearls met vindplaats en dropkans, raidguides, firmware, een farmplanner en elke week het nieuwste. Het Vault-Handbuch draait in de browser op je telefoon (Android en iOS) en op de computer, en installeert als app.',
      pl: 'Podręcznik do Borderlands 4 po kampanii: buildy meta dla wszystkich sześciu Vault Hunterów, wszystkie legendarne przedmioty i Pearls z miejscem i szansą dropu, poradniki do raidów, firmware, planer farmienia i co tydzień najnowsze informacje. Vault-Handbuch działa w przeglądarce na telefonie (Android i iOS) i na komputerze i instaluje się jako aplikacja.',
      pt: 'O manual de Borderlands 4 depois da campanha: builds meta para os seis Vault Hunters, todos os lendários e Pearls com local e chance de drop, guias de raids, firmware, um planejador de farm e toda semana as novidades. O Vault-Handbuch funciona no navegador do celular (Android e iOS) e do computador, e pode ser instalado como app.',
      tr: 'Kampanyadan sonrası için Borderlands 4 el kitabı: altı Vault Hunter’ın tümü için meta buildler, konum ve düşme şansıyla tüm efsaneviler ve Pearls, raid rehberleri, firmware, bir farm planlayıcı ve her hafta en yeni bilgiler. Vault-Handbuch telefonda (Android ve iOS) ve bilgisayarda tarayıcıda çalışır ve uygulama olarak kurulabilir.',
      ru: 'Справочник по Borderlands 4 после кампании: мета-билды для всех шести Vault Hunter, все легендарки и Pearls с местом и шансом дропа, гайды по рейдам, прошивки, планировщик фарма и каждую неделю свежие новости. Vault-Handbuch работает в браузере на телефоне (Android и iOS) и на компьютере и устанавливается как приложение.',
      hi: 'कैंपेन के बाद के लिए Borderlands 4 की हैंडबुक: सभी छह Vault Hunter के मेटा बिल्ड, जगह और ड्रॉप चांस के साथ सारे लेजेंडरी और Pearls, रेड गाइड, फ़र्मवेयर, फ़ार्म प्लानर और हर हफ़्ते ताज़ा जानकारी। Vault-Handbuch फ़ोन (Android और iOS) और डेस्कटॉप के ब्राउज़र में चलता है और ऐप की तरह इंस्टॉल होता है।',
      zh: '通关剧情后的 Borderlands 4 手册：全部六位秘藏猎人的 Meta 配装、所有传奇与 Pearls 的掉落地点和概率、团本攻略、固件、刷宝规划，每周还有最新资讯。Vault-Handbuch 可在手机（Android 和 iOS）和电脑的浏览器中运行，也能安装为应用。',
      ja: 'キャンペーン後の Borderlands 4 ハンドブック。6人すべての Vault Hunter のメタビルド、すべてのレジェンダリーと Pearls の入手場所とドロップ率、レイドガイド、ファームウェア、周回計画、そして毎週の最新情報。Vault-Handbuch はスマートフォン（Android と iOS）とパソコンのブラウザーで動き、アプリとしてインストールできます。',
      ko: '캠페인 이후를 위한 Borderlands 4 핸드북: 여섯 Vault Hunter 모두의 메타 빌드, 위치와 드롭 확률이 담긴 모든 전설과 Pearls, 레이드 가이드, 펌웨어, 파밍 플래너, 그리고 매주 새 소식. Vault-Handbuch는 휴대폰(Android와 iOS)과 데스크톱 브라우저에서 돌아가고 앱으로 설치할 수 있습니다.'
    },
    shots: [
      {
        file: 'vault-de.webp',
        w: 1446,
        h: 848,
        alt: {
          de: 'Drei Handy-Ansichten des BL4 Vault-Handbuchs: der Fahrplan mit dem erledigten Schritt „UVH 5 freischalten“ und den Wildcard-Missionen dafür; ein Build für C4SH mit Spielstil und Action Skill; die eigene Sammlung als Kacheln nach Waffen, Schilden, Klassenmods und weiteren Gruppen.',
          en: 'Three phone screens of the BL4 Vault-Handbuch (German interface): the roadmap with the finished step “unlock UVH 5” and the Wildcard Missions it takes; a build for C4SH with play style and action skill; your own collection as tiles by weapons, shields, class mods and other groups.',
          es: 'Tres pantallas de móvil del BL4 Vault-Handbuch (interfaz en alemán): la hoja de ruta con el paso completado «desbloquear UVH 5» y las Wildcard Missions necesarias; un build para C4SH con estilo de juego y habilidad de acción; tu colección en mosaicos por armas, escudos, mods de clase y otros grupos.',
          fr: 'Trois écrans de téléphone du BL4 Vault-Handbuch (interface en allemand) : la feuille de route avec l’étape terminée « débloquer UVH 5 » et les Wildcard Missions nécessaires ; un build pour C4SH avec style de jeu et compétence d’action ; votre collection en tuiles par armes, boucliers, mods de classe et autres groupes.',
          it: 'Tre schermate di telefono del BL4 Vault-Handbuch (interfaccia in tedesco): la tabella di marcia con il passo completato «sbloccare UVH 5» e le Wildcard Mission necessarie; una build per C4SH con stile di gioco e abilità d’azione; la tua collezione in riquadri per armi, scudi, mod di classe e altri gruppi.',
          nl: 'Drie telefoonschermen van het BL4 Vault-Handbuch (Duitse interface): het routeplan met de voltooide stap ‘UVH 5 vrijspelen’ en de Wildcard Missions die daarvoor nodig zijn; een build voor C4SH met speelstijl en action skill; je eigen collectie als tegels per wapens, schilden, class mods en andere groepen.',
          pl: 'Trzy ekrany telefonu z BL4 Vault-Handbuch (interfejs po niemiecku): plan z ukończonym krokiem „odblokuj UVH 5” i potrzebnymi Wildcard Missions; build dla C4SH ze stylem gry i umiejętnością akcji; własna kolekcja w kafelkach według broni, tarcz, modów klas i innych grup.',
          pt: 'Três telas de celular do BL4 Vault-Handbuch (interface em alemão): o plano com o passo concluído «desbloquear UVH 5» e as Wildcard Missions necessárias; um build para C4SH com estilo de jogo e habilidade de ação; a sua coleção em mosaicos por armas, escudos, mods de classe e outros grupos.',
          tr: 'BL4 Vault-Handbuch’tan üç telefon ekranı (Almanca arayüz): tamamlanmış “UVH 5’i aç” adımı ve bunun için gereken Wildcard Mission’larla yol planı; oynanış tarzı ve aksiyon yeteneğiyle C4SH için bir build; silahlar, kalkanlar, sınıf modları ve diğer gruplara göre kutucuklar hâlinde kendi koleksiyonunuz.',
          ru: 'Три экрана телефона с BL4 Vault-Handbuch (немецкий интерфейс): маршрут с выполненным шагом «открыть UVH 5» и нужными для этого Wildcard Missions; билд для C4SH со стилем игры и активным навыком; ваша коллекция в плитках по оружию, щитам, классовым модам и другим группам.',
          hi: 'BL4 Vault-Handbuch की तीन फ़ोन स्क्रीन (जर्मन इंटरफ़ेस): पूरा हो चुके चरण “UVH 5 अनलॉक करें” और उसके लिए ज़रूरी Wildcard Missions वाला रोडमैप; खेलने के अंदाज़ और एक्शन स्किल के साथ C4SH का एक बिल्ड; हथियार, ढाल, क्लास मॉड और दूसरे समूहों की टाइलों में आपका अपना कलेक्शन।',
          zh: 'BL4 Vault-Handbuch 的三个手机画面（德语界面）：路线图，显示已完成的“解锁 UVH 5”及所需的 Wildcard Mission；C4SH 的一套配装，含玩法风格和主动技能；按武器、护盾、职业模组等分组的个人收藏方块。',
          ja: 'BL4 Vault-Handbuch のスマートフォン画面3枚（ドイツ語版の表示）：完了した「UVH 5 の解放」とそのための Wildcard Mission を示したロードマップ、プレイスタイルとアクションスキルつきの C4SH のビルド、武器・シールド・クラスMODなどのグループ別タイルで表示した自分のコレクション。',
          ko: 'BL4 Vault-Handbuch 휴대폰 화면 세 개(독일어 인터페이스): 완료된 ‘UVH 5 해금’ 단계와 필요한 Wildcard Mission이 있는 로드맵, 플레이 스타일과 액션 스킬이 담긴 C4SH 빌드, 무기·실드·클래스 모드 등 그룹별 타일로 보이는 내 수집 현황.'
        }
      }
    ],
    steps: {
      de: [
        'Oben deinen UVH-Rang einstellen. Dann rechnet das Handbuch die Drop-Chancen passend aus, und „Dein Fahrplan“ hebt hervor, was als Nächstes dran ist.',
        'Über „Menü“ zu Klassen & Builds, Waffen, Firmware, Loot-Datenbank oder Farming springen oder oben nach Item, Boss oder Skill suchen. In der Loot-Datenbank hakst du mit „Hab ich“ ab, was du schon hast.',
        '„Diese Woche“ zeigt Big-Encore-Boss, Wildcard Mission, Maurice’s Black Market und aktive SHiFT-Codes zum Kopieren, das Update läuft donnerstagabends. Unten im Menü steht der Knopf „App installieren“, auf dem iPhone der Weg über Teilen und „Zum Home-Bildschirm“. Nach dem ersten Besuch geht das Handbuch auch offline.'
      ],
      en: [
        'Set your UVH rank at the top. The handbook then works out the drop chances for it, and “Your roadmap” highlights what comes next.',
        'Use “Menu” to jump to classes and builds, weapons, firmware, the loot database or farming, or search for an item, boss or skill at the top. In the loot database, “Got it” checks off what you already own.',
        '“This week” shows the Big Encore boss, the Wildcard Mission, Maurice’s Black Market and active SHiFT codes to copy, and it updates on Thursday evenings. At the bottom of the menu sits the “Install app” button, on an iPhone the way via Share and “Add to Home Screen”. After the first visit the handbook also works offline.'
      ],
      es: [
        'Elige arriba tu rango UVH. El manual calcula entonces las probabilidades de botín para él, y «Tu hoja de ruta» resalta lo siguiente que toca.',
        'Con «Menú» salta a clases y builds, armas, firmware, la base de datos de botín o el farmeo, o busca arriba un objeto, jefe o habilidad. En la base de datos de botín, «Lo tengo» marca lo que ya tienes.',
        '«Esta semana» muestra el jefe de Big Encore, la Wildcard Mission, Maurice’s Black Market y los códigos SHiFT activos para copiar, y se actualiza los jueves por la noche. Abajo en el menú está el botón «Instalar app», en el iPhone el camino por Compartir y «Añadir a pantalla de inicio». Tras la primera visita, el manual funciona también sin conexión.'
      ],
      fr: [
        'Réglez en haut votre rang UVH. Le manuel calcule alors les taux de drop correspondants, et « Votre feuille de route » met en avant l’étape suivante.',
        'Avec « Menu », allez aux classes et builds, aux armes, au firmware, à la base de butin ou au farm, ou cherchez en haut un objet, un boss ou une compétence. Dans la base de butin, « Je l’ai » coche ce que vous possédez déjà.',
        '« Cette semaine » montre le boss du Big Encore, la Wildcard Mission, Maurice’s Black Market et les codes SHiFT actifs à copier, et la mise à jour se fait le jeudi soir. En bas du menu se trouve le bouton « Installer l’appli », sur iPhone le chemin par Partager et « Sur l’écran d’accueil ». Après la première visite, le manuel fonctionne aussi hors ligne.'
      ],
      it: [
        'Imposta in alto il tuo rango UVH. Il manuale calcola allora le probabilità di drop adatte, e «La tua tabella di marcia» evidenzia il prossimo passo.',
        'Con «Menu» passa a classi e build, armi, firmware, database del loot o farm, oppure cerca in alto un oggetto, un boss o un’abilità. Nel database del loot, «Ce l’ho» spunta ciò che possiedi già.',
        '«Questa settimana» mostra il boss del Big Encore, la Wildcard Mission, Maurice’s Black Market e i codici SHiFT attivi da copiare, e si aggiorna il giovedì sera. In fondo al menu c’è il pulsante «Installa app», su iPhone la via con Condividi e «Aggiungi alla schermata Home». Dopo la prima visita il manuale funziona anche offline.'
      ],
      nl: [
        'Stel bovenaan je UVH-rang in. Het handboek rekent dan de dropkansen daarvoor uit, en ‘Jouw stappenplan’ laat zien wat er nu aan de beurt is.',
        'Ga via ‘Menu’ naar klassen en builds, wapens, firmware, de lootdatabase of farmen, of zoek bovenaan een item, baas of skill. In de lootdatabase vink je met ‘Heb ik’ af wat je al hebt.',
        '‘Deze week’ toont de Big Encore-baas, de Wildcard Mission, Maurice’s Black Market en actieve SHiFT-codes om te kopiëren, en de update komt op donderdagavond. Onderaan in het menu staat de knop ‘App installeren’, op een iPhone de weg via Deel en ‘Zet op beginscherm’. Na het eerste bezoek werkt het handboek ook offline.'
      ],
      pl: [
        'Ustaw u góry swoją rangę UVH. Podręcznik przelicza wtedy szanse dropu, a „Twój plan” wyróżnia, co teraz jest do zrobienia.',
        'Przez „Menu” przejdź do klas i buildów, broni, firmware’u, bazy lootu albo farmienia albo szukaj u góry przedmiotu, bossa lub umiejętności. W bazie lootu „Mam” odhacza to, co już masz.',
        '„Ten tydzień” pokazuje bossa Big Encore, Wildcard Mission, Maurice’s Black Market i aktywne kody SHiFT do skopiowania, a aktualizacja przychodzi w czwartki wieczorem. Na dole menu jest przycisk „Zainstaluj aplikację”, na iPhonie droga przez Udostępnij i „Do ekranu początkowego”. Po pierwszej wizycie podręcznik działa też offline.'
      ],
      pt: [
        'Defina no topo o seu rank UVH. O manual então calcula as chances de drop para ele, e «Seu roteiro» destaca o próximo passo.',
        'Com «Menu», vá para classes e builds, armas, firmware, o banco de dados de loot ou o farm, ou pesquise no topo um item, chefe ou habilidade. No banco de dados de loot, «Tenho» marca o que você já tem.',
        '«Esta semana» mostra o chefe do Big Encore, a Wildcard Mission, Maurice’s Black Market e os códigos SHiFT ativos para copiar, e a atualização chega às quintas à noite. No fim do menu fica o botão «Instalar app», no iPhone o caminho por Compartilhar e «Adicionar à Tela de Início». Depois da primeira visita, o manual também funciona offline.'
      ],
      tr: [
        'Üstte UVH rütbenizi seçin. El kitabı düşme şanslarını buna göre hesaplar ve “Yol haritanız” sıradakini öne çıkarır.',
        '“Menü” ile sınıflar ve buildler, silahlar, firmware, ganimet veritabanı ya da farm bölümüne gidin veya üstte eşya, boss ya da yetenek arayın. Ganimet veritabanında “Bende var” zaten sahip olduklarınızı işaretler.',
        '“Bu hafta” Big Encore boss’unu, Wildcard Mission’ı, Maurice’s Black Market’i ve kopyalanacak etkin SHiFT kodlarını gösterir, güncelleme de perşembe akşamları gelir. Menünün altında “Uygulamayı yükle” düğmesi, iPhone’da ise Paylaş ve “Ana Ekrana Ekle” yolu durur. İlk ziyaretten sonra el kitabı çevrimdışı da çalışır.'
      ],
      ru: [
        'Выберите вверху свой ранг UVH. Справочник пересчитает под него шансы дропа, а «Ваш план» выделит следующий шаг.',
        'Через «Меню» переходите к классам и билдам, оружию, прошивкам, базе лута или фарму или ищите вверху предмет, босса или навык. В базе лута «Есть» отмечает то, что у вас уже есть.',
        '«Эта неделя» показывает босса Big Encore, Wildcard Mission, Maurice’s Black Market и действующие SHiFT-коды для копирования, а обновление выходит по четвергам вечером. Внизу меню есть кнопка «Установить приложение», на iPhone путь идёт через «Поделиться» и «На экран „Домой“». После первого посещения справочник работает и офлайн.'
      ],
      hi: [
        'ऊपर अपनी UVH रैंक चुनें। हैंडबुक उसके हिसाब से ड्रॉप चांस निकालती है, और “आपका रोडमैप” अगला कदम उभारकर दिखाता है।',
        '“मेन्यू” से क्लास और बिल्ड, हथियार, फ़र्मवेयर, लूट डेटाबेस या फ़ार्मिंग पर जाएँ या ऊपर कोई आइटम, बॉस या स्किल खोजें। लूट डेटाबेस में “मेरे पास है” से जो आपके पास है, उस पर निशान लगाएँ।',
        '“इस हफ़्ते” Big Encore बॉस, Wildcard Mission, Maurice’s Black Market और कॉपी करने लायक सक्रिय SHiFT कोड दिखाता है, और अपडेट गुरुवार शाम आता है। मेन्यू में नीचे “ऐप इंस्टॉल करें” बटन है, iPhone पर शेयर और “होम स्क्रीन में जोड़ें” का रास्ता। पहली विज़िट के बाद हैंडबुक ऑफ़लाइन भी चलती है।'
      ],
      zh: [
        '在顶部设定你的 UVH 等级。手册会据此算出掉落概率，“你的路线”会突出显示下一步。',
        '通过“菜单”跳到职业与配装、武器、固件、战利品数据库或刷宝，或在顶部搜索物品、首领或技能。在战利品数据库里，用“已拥有”勾掉已有的东西。',
        '“本周”显示 Big Encore 首领、Wildcard Mission、Maurice’s Black Market 和可复制的有效 SHiFT 兑换码，每周四晚上更新。菜单底部有“安装应用”按钮，iPhone 上则是“分享”→“添加到主屏幕”。首次访问后，手册也能离线使用。'
      ],
      ja: [
        '上部で自分の UVH ランクを設定します。するとそのランクに合わせてドロップ率が計算され、「あなたのロードマップ」が次にやることを強調します。',
        '「メニュー」からクラスとビルド、武器、ファームウェア、ルートデータベース、周回へ移動するか、上部でアイテム・ボス・スキルを検索します。ルートデータベースでは「入手済み」で、もう持っているアイテムにチェックを付けられます。',
        '「今週」は Big Encore のボス、Wildcard Mission、Maurice’s Black Market、コピーできる有効な SHiFT コードを表示し、毎週木曜の夜に更新されます。メニューの下に「アプリをインストール」ボタンがあり、iPhone では共有から「ホーム画面に追加」を使います。初回アクセス後はオフラインでも使えます。'
      ],
      ko: [
        '위에서 자신의 UVH 등급을 고르세요. 그러면 그에 맞춰 드롭 확률이 계산되고, ‘내 로드맵’이 다음에 할 일을 강조합니다.',
        '‘메뉴’로 클래스와 빌드, 무기, 펌웨어, 전리품 데이터베이스, 파밍으로 이동하거나 위에서 아이템, 보스, 스킬을 검색하세요. 전리품 데이터베이스에서는 ‘있음’으로 이미 가진 것을 표시합니다.',
        '‘이번 주’는 Big Encore 보스, Wildcard Mission, Maurice’s Black Market, 복사할 수 있는 유효한 SHiFT 코드를 보여 주며 매주 목요일 저녁에 업데이트됩니다. 메뉴 아래에 ‘앱 설치’ 버튼이 있고, iPhone에서는 공유 → ‘홈 화면에 추가’를 씁니다. 첫 방문 후에는 오프라인에서도 작동합니다.'
      ]
    },
    pitfalls: {
      de: [
        'Nur die Bedienung gibt es in 14 Sprachen (umstellen unten im Menü unter „Sprache“), Builds, Raid-Guides, Item-Effekte und Wochendaten sind auf Deutsch. Item-Namen bleiben wie im deutschen Spiel meist englisch, die Suche findet auch die wenigen übersetzten.',
        'Builds und Ranglisten sind Einschätzungen aus der Community mit Quellenangabe, nicht offiziell. Ein Patch kann sie verschieben.',
        'Bis zum Update am Donnerstagabend zeigt „Diese Woche“ manchmal noch die Vorwoche, das steht dann ausdrücklich dabei.',
        'Dein UVH-Rang und was du abgehakt hast, liegen nur in diesem Browser.'
      ],
      en: [
        'Only the interface comes in 14 languages (switch it at the bottom of the menu under “Language”). Builds, raid guides, item effects and the weekly data are in German. Item names mostly stay English, as in the German game, and the search also finds the few translated ones.',
        'Builds and rankings are community assessments with their sources named, not official. A patch can shift them.',
        'Until the Thursday evening update, “This week” sometimes still shows last week, and it then says so.',
        'Your UVH rank and what you checked off live only in this browser.'
      ],
      es: [
        'Solo la interfaz está en 14 idiomas (cámbiala abajo en el menú, en «Idioma»). Los builds, las guías de raids, los efectos de objetos y los datos semanales están en alemán. Los nombres de objetos siguen casi siempre en inglés, como en el juego en alemán, y la búsqueda encuentra también los pocos traducidos.',
        'Los builds y rankings son valoraciones de la comunidad con sus fuentes, no oficiales: un parche puede cambiarlos.',
        'Hasta la actualización del jueves por la noche, «Esta semana» a veces aún muestra la semana anterior, y entonces lo indica.',
        'Tu rango UVH y lo que has marcado solo se guardan en este navegador.'
      ],
      fr: [
        'Seule l’interface existe en 14 langues (changez-la en bas du menu, sous « Langue »). Les builds, les guides de raid, les effets des objets et les données hebdomadaires sont en allemand. Les noms d’objets restent le plus souvent en anglais, comme dans le jeu allemand, et la recherche trouve aussi les rares traduits.',
        'Les builds et classements sont des avis de la communauté avec leurs sources, pas officiels. Un patch peut les faire bouger.',
        'Jusqu’à la mise à jour du jeudi soir, « Cette semaine » affiche parfois encore la semaine précédente, et c’est alors indiqué.',
        'Votre rang UVH et ce que vous avez coché restent uniquement dans ce navigateur.'
      ],
      it: [
        'Solo l’interfaccia è in 14 lingue (la cambi in fondo al menu, sotto «Lingua»). Build, guide ai raid, effetti degli oggetti e dati settimanali sono in tedesco. I nomi degli oggetti restano quasi sempre in inglese, come nel gioco tedesco, e la ricerca trova anche i pochi tradotti.',
        'Build e classifiche sono valutazioni della community con le fonti indicate, non ufficiali: una patch può spostarle.',
        'Fino all’aggiornamento del giovedì sera, «Questa settimana» a volte mostra ancora la settimana precedente, e in quel caso lo dice.',
        'Il tuo rango UVH e ciò che hai spuntato restano solo in questo browser.'
      ],
      nl: [
        'Alleen de bediening is er in 14 talen (wisselen onderaan in het menu onder ‘Taal’). Builds, raidguides, itemeffecten en weekgegevens zijn in het Duits. Itemnamen blijven meestal Engels, net als in het Duitse spel, en de zoekfunctie vindt ook de paar vertaalde.',
        'Builds en ranglijsten zijn inschattingen uit de community met bronvermelding, niet officieel. Een patch kan ze verschuiven.',
        'Tot de update op donderdagavond toont ‘Deze week’ soms nog de vorige week, en dat staat er dan bij.',
        'Je UVH-rang en wat je hebt afgevinkt staan alleen in deze browser.'
      ],
      pl: [
        'Tylko interfejs jest w 14 językach (zmienisz go na dole menu w polu „Język”). Buildy, poradniki do raidów, efekty przedmiotów i dane tygodniowe są po niemiecku. Nazwy przedmiotów zostają zwykle po angielsku, jak w niemieckiej wersji gry, a wyszukiwarka znajduje też te nieliczne przetłumaczone.',
        'Buildy i rankingi to oceny społeczności z podanymi źródłami, nie oficjalne. Patch może je zmienić.',
        'Do czwartkowej aktualizacji wieczorem „Ten tydzień” czasem pokazuje jeszcze poprzedni tydzień, i wtedy jest to zaznaczone.',
        'Twoja ranga UVH i to, co odhaczono, są zapisane tylko w tej przeglądarce.'
      ],
      pt: [
        'Só a interface está em 14 idiomas (troque embaixo no menu, em «Idioma»). Builds, guias de raids, efeitos de itens e dados semanais estão em alemão. Os nomes dos itens ficam quase sempre em inglês, como no jogo em alemão, e a pesquisa também encontra os poucos traduzidos.',
        'Builds e rankings são avaliações da comunidade com fontes indicadas, não oficiais. Um patch pode mudar tudo isso.',
        'Até a atualização de quinta à noite, «Esta semana» às vezes ainda mostra a semana anterior, e nesse caso isso aparece indicado.',
        'O seu rank UVH e o que você marcou ficam só neste navegador.'
      ],
      tr: [
        'Yalnızca arayüz 14 dilde (menünün altındaki “Dil” bölümünden değiştirebilirsiniz). Buildler, raid rehberleri, eşya etkileri ve haftalık veriler Almancadır. Eşya adları, Almanca oyunda olduğu gibi çoğunlukla İngilizce kalır, arama az sayıdaki çevrilmiş adları da bulur.',
        'Buildler ve sıralamalar kaynakları belirtilmiş topluluk değerlendirmeleridir, resmî değildir. Bir yama onları değiştirebilir.',
        'Perşembe akşamı güncellemesine kadar “Bu hafta” bazen hâlâ önceki haftayı gösterir, o zaman bu açıkça yazar.',
        'UVH rütbeniz ve işaretledikleriniz yalnızca bu tarayıcıda durur.'
      ],
      ru: [
        'Только интерфейс есть на 14 языках (переключить можно внизу меню, в пункте «Язык»). Билды, гайды по рейдам, эффекты предметов и недельные данные на немецком. Названия предметов, как и в немецкой версии игры, в основном остаются английскими, и поиск находит и немногие переведённые.',
        'Билды и рейтинги основаны на оценках сообщества с указанием источников, они не официальные. Патч может их сдвинуть.',
        'До обновления в четверг вечером «Эта неделя» иногда ещё показывает прошлую неделю, и тогда это прямо указано.',
        'Ваш ранг UVH и отмеченные предметы хранятся только в этом браузере.'
      ],
      hi: [
        'सिर्फ़ इंटरफ़ेस 14 भाषाओं में है (मेन्यू में सबसे नीचे “भाषा” से बदलें)। बिल्ड, रेड गाइड, आइटम के इफ़ेक्ट और हफ़्ते का डेटा जर्मन में हैं। आइटम के नाम, जर्मन गेम की तरह, ज़्यादातर अंग्रेज़ी में ही रहते हैं, और खोज कुछ अनूदित नाम भी ढूँढ लेती है।',
        'बिल्ड और रैंकिंग स्रोतों के साथ कम्युनिटी के आकलन हैं, आधिकारिक नहीं। कोई पैच इन्हें बदल सकता है।',
        'गुरुवार शाम के अपडेट तक “इस हफ़्ते” कभी-कभी पिछला हफ़्ता दिखाता है, और तब यह साफ़ लिखा रहता है।',
        'आपकी UVH रैंक और जिन पर निशान लगाया, वे सिर्फ़ इसी ब्राउज़र में रहते हैं।'
      ],
      zh: [
        '只有界面有 14 种语言（在菜单底部的“语言”中切换）。配装、团本攻略、物品效果和每周数据都是德语。物品名称和德语版游戏一样大多保留英文，搜索也能找到少数已翻译的名称。',
        '配装和排名是标明来源的社区评估，并非官方。补丁可能改变它们。',
        '在周四晚上更新之前，“本周”有时仍显示上一周，这时会明确注明。',
        '你的 UVH 等级和勾选记录只保存在这个浏览器里。'
      ],
      ja: [
        '14言語に対応しているのは操作画面だけです（メニュー下部の「言語」で切り替えます）。ビルド、レイドガイド、アイテムの効果、週ごとのデータはドイツ語です。アイテム名はドイツ語版のゲームと同じくほとんど英語のままですが、検索は数少ない翻訳名も見つけます。',
        'ビルドとランキングは出典を示したコミュニティの評価で、公式ではありません。パッチで変わることがあります。',
        '木曜夜の更新までは「今週」がまだ先週の内容のことがあり、その場合ははっきり表示されます。',
        'UVH ランクとチェックした内容は、このブラウザーの中にだけ保存されます。'
      ],
      ko: [
        '14개 언어로 나오는 것은 화면 조작 부분뿐입니다(메뉴 맨 아래 ‘언어’에서 바꿀 수 있습니다). 빌드, 레이드 가이드, 아이템 효과, 주간 데이터는 독일어입니다. 아이템 이름은 독일어판 게임처럼 대부분 영어로 남아 있고, 검색은 몇 안 되는 번역된 이름도 찾습니다.',
        '빌드와 순위는 출처를 밝힌 커뮤니티 평가일 뿐 공식이 아닙니다. 패치로 바뀔 수 있습니다.',
        '목요일 저녁 업데이트 전까지 ‘이번 주’는 가끔 지난주 내용을 보여 주며, 그때는 분명히 표시됩니다.',
        'UVH 등급과 표시한 항목은 이 브라우저에만 저장됩니다.'
      ]
    },
    docs: {
      de: 'https://github.com/Dennismit2n/dennismit2n.github.io/tree/main/bl4',
      en: 'https://github.com/Dennismit2n/dennismit2n.github.io/tree/main/bl4',
      es: 'https://github.com/Dennismit2n/dennismit2n.github.io/tree/main/bl4',
      fr: 'https://github.com/Dennismit2n/dennismit2n.github.io/tree/main/bl4',
      it: 'https://github.com/Dennismit2n/dennismit2n.github.io/tree/main/bl4',
      nl: 'https://github.com/Dennismit2n/dennismit2n.github.io/tree/main/bl4',
      pl: 'https://github.com/Dennismit2n/dennismit2n.github.io/tree/main/bl4',
      pt: 'https://github.com/Dennismit2n/dennismit2n.github.io/tree/main/bl4',
      tr: 'https://github.com/Dennismit2n/dennismit2n.github.io/tree/main/bl4',
      ru: 'https://github.com/Dennismit2n/dennismit2n.github.io/tree/main/bl4',
      hi: 'https://github.com/Dennismit2n/dennismit2n.github.io/tree/main/bl4',
      zh: 'https://github.com/Dennismit2n/dennismit2n.github.io/tree/main/bl4',
      ja: 'https://github.com/Dennismit2n/dennismit2n.github.io/tree/main/bl4',
      ko: 'https://github.com/Dennismit2n/dennismit2n.github.io/tree/main/bl4'
    }
  },
  ruestkammer: {
    purpose: {
      de: 'Das Nachschlagewerk zu Call of Duty: Modern Warfare 4: alle Waffen mit Werten, Meta-Builds, Apex-Aufsatz und Time to Kill, dazu Tierlisten, empfohlene Klassen und die Patch-Chronik. Die Rüstkammer läuft im Browser auf dem Handy (Android und iOS) und am Desktop und lässt sich als App installieren.',
      en: 'The reference for Call of Duty: Modern Warfare 4: every weapon with stats, meta builds, Apex attachment and time to kill, plus tier lists, recommended classes and the patch history. The Rüstkammer runs in the browser on your phone (Android and iOS) and on desktop, and installs as an app.',
      es: 'La referencia de Call of Duty: Modern Warfare 4: todas las armas con estadísticas, builds meta, accesorio Apex y time to kill, además de listas de niveles, clases recomendadas y el historial de parches. La Rüstkammer funciona en el navegador del móvil (Android e iOS) y del ordenador, y se instala como app.',
      fr: 'La référence de Call of Duty: Modern Warfare 4 : toutes les armes avec statistiques, builds méta, accessoire Apex et time to kill, plus tier lists, classes recommandées et historique des patchs. La Rüstkammer fonctionne dans le navigateur du téléphone (Android et iOS) et de l’ordinateur, et s’installe comme application.',
      it: 'Il riferimento per Call of Duty: Modern Warfare 4: tutte le armi con statistiche, build meta, accessorio Apex e time to kill, più tier list, classi consigliate e cronologia delle patch. La Rüstkammer funziona nel browser del telefono (Android e iOS) e del computer, e si installa come app.',
      nl: 'Het naslagwerk voor Call of Duty: Modern Warfare 4: alle wapens met statistieken, metabuilds, Apex-attachment en time to kill, plus tierlijsten, aanbevolen klassen en de patchgeschiedenis. De Rüstkammer draait in de browser op je telefoon (Android en iOS) en op de computer, en installeert als app.',
      pl: 'Kompendium do Call of Duty: Modern Warfare 4: wszystkie bronie ze statystykami, buildami meta, dodatkiem Apex i time to kill, do tego tier listy, polecane klasy i historia patchy. Rüstkammer działa w przeglądarce na telefonie (Android i iOS) i na komputerze i instaluje się jako aplikacja.',
      pt: 'A referência de Call of Duty: Modern Warfare 4: todas as armas com estatísticas, builds meta, acessório Apex e time to kill, além de tier lists, classes recomendadas e o histórico de patches. A Rüstkammer funciona no navegador do celular (Android e iOS) e do computador, e pode ser instalada como app.',
      tr: 'Call of Duty: Modern Warfare 4 başvuru kaynağı: istatistikleri, meta buildleri, Apex eklentisi ve time to kill değeriyle tüm silahlar, ayrıca tier listeleri, önerilen sınıflar ve yama geçmişi. Rüstkammer telefonda (Android ve iOS) ve bilgisayarda tarayıcıda çalışır ve uygulama olarak kurulabilir.',
      ru: 'Справочник по Call of Duty: Modern Warfare 4: всё оружие с характеристиками, мета-сборками, модулем Apex и time to kill, а также тир-листы, рекомендуемые классы и история патчей. Rüstkammer работает в браузере на телефоне (Android и iOS) и на компьютере и устанавливается как приложение.',
      hi: 'Call of Duty: Modern Warfare 4 की संदर्भ पुस्तिका: हर हथियार उसके आँकड़ों, मेटा बिल्ड, Apex अटैचमेंट और time to kill के साथ, साथ में टियर लिस्ट, सुझाई गई क्लास और पैच इतिहास। Rüstkammer फ़ोन (Android और iOS) और डेस्कटॉप के ब्राउज़र में चलता है और ऐप की तरह इंस्टॉल होता है।',
      zh: 'Call of Duty: Modern Warfare 4 资料库：所有武器的数值、Meta 配装、Apex 配件和击杀时间，另有梯队榜、推荐配装和补丁记录。Rüstkammer 可在手机（Android 和 iOS）和电脑的浏览器中运行，也能安装为应用。',
      ja: 'Call of Duty: Modern Warfare 4 のリファレンス。全武器のステータス、メタビルド、Apex アタッチメント、キルタイムに加え、ティアリスト、おすすめクラス、パッチ履歴。Rüstkammer はスマートフォン（Android と iOS）とパソコンのブラウザーで動き、アプリとしてインストールできます。',
      ko: 'Call of Duty: Modern Warfare 4 참고서: 모든 무기의 능력치, 메타 빌드, Apex 부착물, 킬 타임과 함께 티어 리스트, 추천 클래스, 패치 기록. Rüstkammer는 휴대폰(Android와 iOS)과 데스크톱 브라우저에서 돌아가고 앱으로 설치할 수 있습니다.'
    },
    shots: [
      {
        file: 'ruestkammer-de.webp',
        w: 1446,
        h: 848,
        alt: {
          de: 'Drei Handy-Ansichten der MW4 Rüstkammer: das Arsenal mit Suche, Filtern nach Waffenart und den Sturmgewehren samt Kadenz, Time to Kill und Tier; die Han 86 mit Tier, Nutzung und Werten wie Kadenz, Magazin und Freischaltung; die TTK-Analyse mit Messung, Distanz und Klasse und der schnellsten Waffe zuerst.',
          en: 'Three phone screens of the MW4 Rüstkammer (German interface): the Arsenal with search, filters by weapon type and the assault rifles with fire rate, time to kill and tier; the Han 86 with tier, usage and stats such as fire rate, magazine and unlock; the TTK analysis with measurement, range and class and the fastest weapon first.',
          es: 'Tres pantallas de móvil de la MW4 Rüstkammer (interfaz en alemán): el Arsenal con búsqueda, filtros por tipo de arma y los fusiles de asalto con cadencia, time to kill y nivel; la Han 86 con nivel, uso y estadísticas como cadencia, cargador y desbloqueo; el análisis de TTK con medición, distancia y clase, y el arma más rápida primero.',
          fr: 'Trois écrans de téléphone de la MW4 Rüstkammer (interface en allemand) : l’Arsenal avec recherche, filtres par type d’arme et les fusils d’assaut avec cadence, time to kill et tier ; la Han 86 avec tier, taux d’utilisation et statistiques comme la cadence, le chargeur et le déblocage ; l’analyse du TTK avec mesure, distance et classe, l’arme la plus rapide en tête.',
          it: 'Tre schermate di telefono della MW4 Rüstkammer (interfaccia in tedesco): l’Arsenal con ricerca, filtri per tipo di arma e i fucili d’assalto con cadenza, time to kill e tier; la Han 86 con tier, utilizzo e statistiche come cadenza, caricatore e sblocco; l’analisi del TTK con misurazione, distanza e classe e l’arma più veloce in cima.',
          nl: 'Drie telefoonschermen van de MW4 Rüstkammer (Duitse interface): het Arsenal met zoeken, filters op wapentype en de aanvalsgeweren met vuursnelheid, time to kill en tier; de Han 86 met tier, gebruik en statistieken zoals vuursnelheid, magazijn en ontgrendeling; de TTK-analyse met meting, afstand en klasse en het snelste wapen bovenaan.',
          pl: 'Trzy ekrany telefonu z MW4 Rüstkammer (interfejs po niemiecku): Arsenal z wyszukiwaniem, filtrami według rodzaju broni i karabinami szturmowymi z szybkostrzelnością, time to kill i tierem; Han 86 z tierem, popularnością i statystykami jak szybkostrzelność, magazynek i odblokowanie; analiza TTK z pomiarem, dystansem i klasą, najszybsza broń na górze.',
          pt: 'Três telas de celular da MW4 Rüstkammer (interface em alemão): o Arsenal com pesquisa, filtros por tipo de arma e os fuzis de assalto com cadência, time to kill e tier; a Han 86 com tier, uso e estatísticas como cadência, carregador e desbloqueio; a análise de TTK com medição, distância e classe, e a arma mais rápida primeiro.',
          tr: 'MW4 Rüstkammer’dan üç telefon ekranı (Almanca arayüz): arama, silah türü filtreleri ve atış hızı, time to kill ve tier ile saldırı tüfekleriyle Arsenal; tier, kullanım oranı ve atış hızı, şarjör, kilit açma gibi değerlerle Han 86; ölçüm, mesafe ve sınıfla, en hızlı silah önde olacak şekilde TTK analizi.',
          ru: 'Три экрана телефона с MW4 Rüstkammer (немецкий интерфейс): Arsenal с поиском, фильтрами по типу оружия и штурмовыми винтовками со скорострельностью, time to kill и тиром; Han 86 с тиром, популярностью и характеристиками вроде скорострельности, магазина и разблокировки; анализ TTK по замеру, дистанции и классу, самое быстрое оружие сверху.',
          hi: 'MW4 Rüstkammer की तीन फ़ोन स्क्रीन (जर्मन इंटरफ़ेस): खोज, हथियार के प्रकार के फ़िल्टर और फ़ायर रेट, time to kill व टियर के साथ असॉल्ट राइफ़लों वाला Arsenal; टियर, इस्तेमाल और फ़ायर रेट, मैगज़ीन व अनलॉक जैसे आँकड़ों के साथ Han 86; माप, दूरी और क्लास के साथ TTK विश्लेषण, सबसे तेज़ हथियार सबसे ऊपर।',
          zh: 'MW4 Rüstkammer 的三个手机画面（德语界面）：Arsenal，带搜索、武器类型筛选，以及列出射速、击杀时间和梯队的突击步枪；Han 86，显示梯队、使用率以及射速、弹匣、解锁等数值；TTK 分析，可按测量方式、距离和类别查看，最快的武器排在最前。',
          ja: 'MW4 Rüstkammer のスマートフォン画面3枚（ドイツ語版の表示）：検索と武器種フィルター、連射速度・キルタイム・ティアつきのアサルトライフルが並ぶ Arsenal、ティア・使用率と連射速度・マガジン・解除条件などのステータスを示した Han 86、測定方法・距離・クラスで並べ替え、最速の武器が先頭に来る TTK 分析。',
          ko: 'MW4 Rüstkammer 휴대폰 화면 세 개(독일어 인터페이스): 검색, 무기 종류 필터, 연사 속도·킬 타임·티어가 표시된 돌격소총이 있는 Arsenal, 티어·사용률과 연사 속도·탄창·해금 같은 능력치가 있는 Han 86, 측정 방식·거리·클래스별로 가장 빠른 무기부터 보여 주는 TTK 분석.'
        }
      }
    ],
    steps: {
      de: [
        'Unten zwischen Arsenal, Meta, TTK, Klassen und Intel wechseln. Im Arsenal nach Waffe, Apex oder Klasse suchen oder nach Waffenart filtern.',
        'Eine Waffe antippen: Werte, Time to Kill, Meta-Builds und Apex-Aufsatz. Unter „Mein Waffenlevel“ trägst du deinen Stand ein. Unter TTK vergleichst du nach Messung, Distanz und Klasse.',
        'Unter Intel stehen Datenstand und Patches, „Nach Updates suchen“ und (wo der Browser es anbietet) der Knopf „App installieren“. Auf dem iPhone geht das in Safari über Teilen und „Zum Home-Bildschirm“. Nach dem ersten Besuch läuft die Rüstkammer auch offline.'
      ],
      en: [
        'Switch between Arsenal, Meta, TTK, Classes and Intel at the bottom. In the Arsenal, search for a weapon, Apex or class, or filter by weapon type.',
        'Tap a weapon: stats, time to kill, meta builds and the Apex attachment. Under “My weapon level” you enter your progress. Under TTK you compare by measurement, range and class.',
        'Intel holds the data date and patches, “Check for updates” and, where your browser offers it, the “Install app” button. On an iPhone, use Share and “Add to Home Screen” in Safari. After the first visit the Rüstkammer also works offline.'
      ],
      es: [
        'Cambia abajo entre Arsenal, Meta, TTK, Clases e Intel. En el Arsenal, busca un arma, un Apex o una clase, o filtra por tipo de arma.',
        'Toca un arma: estadísticas, time to kill, builds meta y accesorio Apex. En «Mi nivel de arma» anotas tu progreso. En TTK comparas por medición, distancia y clase.',
        'En Intel están la fecha de los datos y los parches, «Buscar actualizaciones» y, donde el navegador lo ofrece, el botón «Instalar app». En el iPhone, usa Compartir y «Añadir a pantalla de inicio» en Safari. Tras la primera visita, la Rüstkammer funciona también sin conexión.'
      ],
      fr: [
        'En bas, passez d’Arsenal à Méta, TTK, Classes et Intel. Dans l’Arsenal, cherchez une arme, un Apex ou une classe, ou filtrez par type d’arme.',
        'Touchez une arme : statistiques, time to kill, builds méta et accessoire Apex. Sous « Mon niveau d’arme », vous notez votre progression. Sous TTK, vous comparez selon la mesure, la distance et la classe.',
        'Intel regroupe la date des données et les patchs, « Rechercher des mises à jour » et, là où le navigateur le propose, le bouton « Installer l’appli ». Sur iPhone, passez par Partager et « Sur l’écran d’accueil » dans Safari. Après la première visite, la Rüstkammer fonctionne aussi hors ligne.'
      ],
      it: [
        'In basso passa tra Arsenale, Meta, TTK, Classi e Intel. Nell’Arsenale cerca un’arma, un Apex o una classe, oppure filtra per tipo di arma.',
        'Tocca un’arma: statistiche, time to kill, build meta e accessorio Apex. In «Il mio livello arma» inserisci i tuoi progressi. In TTK confronti per misurazione, distanza e classe.',
        'In Intel ci sono la data dei dati e le patch, «Cerca aggiornamenti» e, dove il browser lo offre, il pulsante «Installa app». Su iPhone usa Condividi e «Aggiungi alla schermata Home» in Safari. Dopo la prima visita la Rüstkammer funziona anche offline.'
      ],
      nl: [
        'Wissel onderaan tussen Arsenaal, Meta, TTK, Klassen en Intel. Zoek in het Arsenaal naar een wapen, Apex of klasse, of filter op wapentype.',
        'Tik op een wapen: statistieken, time to kill, metabuilds en de Apex-attachment. Onder ‘Mijn wapenlevel’ vul je je voortgang in. Onder TTK vergelijk je op meting, afstand en klasse.',
        'Intel bevat de datum van de gegevens en de patches, ‘Naar updates zoeken’ en, waar je browser het aanbiedt, de knop ‘App installeren’. Op een iPhone gebruik je in Safari Deel en ‘Zet op beginscherm’. Na het eerste bezoek werkt de Rüstkammer ook offline.'
      ],
      pl: [
        'Na dole przełączasz zakładki: Arsenał, Meta, TTK, Klasy i Intel. W zakładce Arsenał szukaj broni, Apexu lub klasy albo filtruj według rodzaju broni.',
        'Dotknij broni: statystyki, time to kill, buildy meta i dodatek Apex. W polu „Mój poziom broni” wpisujesz swój postęp. W TTK porównujesz według pomiaru, dystansu i klasy.',
        'W Intel są data danych i patche, „Sprawdź aktualizacje” oraz, tam gdzie przeglądarka to oferuje, przycisk „Zainstaluj aplikację”. Na iPhonie użyj w Safari Udostępnij i „Do ekranu początkowego”. Po pierwszej wizycie Rüstkammer działa też offline.'
      ],
      pt: [
        'Embaixo, alterne entre Arsenal, Meta, TTK, Classes e Intel. No Arsenal, pesquise uma arma, um Apex ou uma classe, ou filtre por tipo de arma.',
        'Toque numa arma: estatísticas, time to kill, builds meta e acessório Apex. Em «Meu nível de arma» você registra o seu progresso. Em TTK você compara por medição, distância e classe.',
        'Em Intel ficam a data dos dados e os patches, «Buscar atualizações» e, onde o navegador oferece, o botão «Instalar app». No iPhone, use Compartilhar e «Adicionar à Tela de Início» no Safari. Depois da primeira visita, a Rüstkammer também funciona offline.'
      ],
      tr: [
        'Altta Cephanelik, Meta, TTK, Sınıflar ve Intel arasında geçiş yapın. Cephanelik’te silah, Apex ya da sınıf arayın veya silah türüne göre filtreleyin.',
        'Bir silaha dokunun: istatistikler, time to kill, meta buildler ve Apex eklentisi. “Silah seviyem” altında ilerlemenizi girersiniz. TTK’da ölçüm, mesafe ve sınıfa göre karşılaştırırsınız.',
        'Intel’de veri tarihi ve yamalar, “Güncellemeleri ara” ve tarayıcının sunduğu yerde “Uygulamayı yükle” düğmesi bulunur. iPhone’da Safari’de Paylaş ve “Ana Ekrana Ekle”yi kullanın. İlk ziyaretten sonra Rüstkammer çevrimdışı da çalışır.'
      ],
      ru: [
        'Внизу переключайтесь между вкладками «Арсенал», «Мета», «TTK», «Классы» и «Intel». Во вкладке «Арсенал» ищите оружие, Apex или класс либо фильтруйте по типу оружия.',
        'Коснитесь оружия: характеристики, time to kill, мета-сборки и модуль Apex. В разделе «Мой уровень оружия» вы отмечаете свой прогресс. В TTK сравнивайте по замеру, дистанции и классу.',
        'В Intel есть дата данных и патчи, «Проверить обновления» и, где браузер это предлагает, кнопка «Установить приложение». На iPhone используйте в Safari «Поделиться» и «На экран „Домой“». После первого посещения Rüstkammer работает и офлайн.'
      ],
      hi: [
        'नीचे शस्त्रागार, मेटा, TTK, क्लास और Intel के बीच बदलें। शस्त्रागार में कोई हथियार, Apex या क्लास खोजें, या हथियार के प्रकार से छाँटें।',
        'किसी हथियार पर टैप करें: आँकड़े, time to kill, मेटा बिल्ड और Apex अटैचमेंट। “मेरा हथियार लेवल” में आप अपनी प्रगति भरते हैं। TTK में माप, दूरी और क्लास के हिसाब से तुलना करें।',
        'Intel में डेटा की तारीख़ और पैच, “अपडेट खोजें” और, जहाँ ब्राउज़र यह देता है, “ऐप इंस्टॉल करें” बटन है। iPhone पर Safari में शेयर और “होम स्क्रीन में जोड़ें” इस्तेमाल करें। पहली विज़िट के बाद Rüstkammer ऑफ़लाइन भी चलता है।'
      ],
      zh: [
        '在底部切换军械库、Meta、TTK、配装和 Intel。在军械库里可搜索武器、Apex 或配装，或按武器类型筛选。',
        '点一把武器：数值、击杀时间、Meta 配装和 Apex 配件。在“我的武器等级”里记录你的进度。在 TTK 里按测量方式、距离和类别比较。',
        'Intel 里有数据日期和补丁、“检查更新”，以及在浏览器支持时出现的“安装应用”按钮。在 iPhone 上请用 Safari 的“分享”和“添加到主屏幕”。首次访问后，Rüstkammer 也能离线使用。'
      ],
      ja: [
        '下部で武器庫、メタ、TTK、クラス、Intel を切り替えます。武器庫では武器・Apex・クラスで検索するか、武器種で絞り込みます。',
        '武器をタップすると、ステータス、キルタイム、メタビルド、Apex アタッチメントが表示されます。「自分の武器レベル」に進み具合を入力できます。TTK では測定方法・距離・クラスで比較します。',
        'Intel にはデータの日付とパッチ、「更新を確認」、そしてブラウザーが対応していれば「アプリをインストール」ボタンがあります。iPhone では Safari の共有から「ホーム画面に追加」を使います。初回アクセス後はオフラインでも使えます。'
      ],
      ko: [
        '아래에서 무기고, 메타, TTK, 클래스, Intel 사이를 오갑니다. 무기고에서는 무기, Apex, 클래스로 검색하거나 무기 종류로 거릅니다.',
        '무기를 누르면 능력치, 킬 타임, 메타 빌드, Apex 부착물이 나옵니다. ‘내 무기 레벨’에 진행 상황을 넣으세요. TTK에서는 측정 방식, 거리, 클래스별로 비교합니다.',
        'Intel에는 데이터 날짜와 패치, ‘업데이트 확인’, 그리고 브라우저가 지원하면 ‘앱 설치’ 버튼이 있습니다. iPhone에서는 Safari의 공유 → ‘홈 화면에 추가’를 쓰세요. 첫 방문 후에는 오프라인에서도 작동합니다.'
      ]
    },
    pitfalls: {
      de: [
        'Nur die Bedienung gibt es in 14 Sprachen (umstellen unter Intel bei „Sprache“), Waffenhinweise, Aufsatz-Effekte, Build-Notizen und die Patch-Chronik sind auf Deutsch.',
        'Die Hardcore-Werte (≈) sind geschätzt, nicht gemessen.',
        'Nach einem Tuning-Patch können Werte veralten. Oben stehen der Datenstand und, wenn angekündigt, ein Tuning-Hinweis.',
        'Dein Waffenlevel und deine Einstellungen liegen nur in diesem Browser.'
      ],
      en: [
        'Only the interface comes in 14 languages (switch it under Intel at “Language”). Weapon notes, attachment effects, build notes and the patch history are in German.',
        'Hardcore values (≈) are estimates, not measurements.',
        'A tuning patch can make values outdated. The data date sits at the top, together with a notice when tuning has been announced.',
        'Your weapon level and settings live only in this browser.'
      ],
      es: [
        'Solo la interfaz está en 14 idiomas (cámbiala en Intel, en «Idioma»). Las notas de armas, los efectos de accesorios, las notas de builds y el historial de parches están en alemán.',
        'Los valores de Hardcore (≈) son estimaciones, no mediciones.',
        'Tras un parche de ajustes, los valores pueden quedar desfasados. Arriba están la fecha de los datos y, si se ha anunciado, un aviso de ajustes.',
        'Tu nivel de arma y tus ajustes solo se guardan en este navegador.'
      ],
      fr: [
        'Seule l’interface existe en 14 langues (changez-la dans Intel, sous « Langue »). Les notes sur les armes, les effets des accessoires, les notes de build et l’historique des patchs sont en allemand.',
        'Les valeurs Hardcore (≈) sont des estimations, pas des mesures.',
        'Après un patch d’équilibrage, des valeurs peuvent être dépassées. En haut figurent la date des données et, s’il est annoncé, un avertissement d’équilibrage.',
        'Votre niveau d’arme et vos réglages restent uniquement dans ce navigateur.'
      ],
      it: [
        'Solo l’interfaccia è in 14 lingue (la cambi in Intel, sotto «Lingua»). Note sulle armi, effetti degli accessori, note sulle build e cronologia delle patch sono in tedesco.',
        'I valori Hardcore (≈) sono stime, non misurazioni.',
        'Dopo una patch di bilanciamento i valori possono essere superati. In alto ci sono la data dei dati e, se annunciato, un avviso di bilanciamento.',
        'Il tuo livello arma e le tue impostazioni restano solo in questo browser.'
      ],
      nl: [
        'Alleen de bediening is er in 14 talen (wisselen onder Intel bij ‘Taal’). Wapennotities, effecten van attachments, buildnotities en de patchgeschiedenis zijn in het Duits.',
        'Hardcore-waarden (≈) zijn schattingen, geen metingen.',
        'Na een tuningpatch kunnen waarden verouderd zijn. Bovenaan staan de datum van de gegevens en, als het is aangekondigd, een tuningmelding.',
        'Je wapenlevel en instellingen staan alleen in deze browser.'
      ],
      pl: [
        'Tylko interfejs jest w 14 językach (zmienisz go w Intel, w polu „Język”). Uwagi o broniach, efekty dodatków, notatki do buildów i historia patchy są po niemiecku.',
        'Wartości Hardcore (≈) są szacunkami, nie pomiarami.',
        'Po patchu balansującym wartości mogą się zdezaktualizować. U góry jest data danych i, jeśli zapowiedziano, informacja o zmianach balansu.',
        'Twój poziom broni i ustawienia są zapisane tylko w tej przeglądarce.'
      ],
      pt: [
        'Só a interface está em 14 idiomas (troque em Intel, em «Idioma»). Notas das armas, efeitos dos acessórios, notas dos builds e o histórico de patches estão em alemão.',
        'Os valores de Hardcore (≈) são estimativas, não medições.',
        'Depois de um patch de ajuste, os valores podem ficar desatualizados. No topo ficam a data dos dados e, se anunciado, um aviso de ajuste.',
        'O seu nível de arma e as configurações ficam só neste navegador.'
      ],
      tr: [
        'Yalnızca arayüz 14 dilde (Intel altındaki “Dil” bölümünden değiştirebilirsiniz). Silah notları, eklenti etkileri, build notları ve yama geçmişi Almancadır.',
        'Hardcore değerleri (≈) tahmindir, ölçüm değildir.',
        'Bir ayar yamasından sonra değerler eskiyebilir. Üstte veri tarihi ve duyurulduysa bir ayar uyarısı yer alır.',
        'Silah seviyeniz ve ayarlarınız yalnızca bu tarayıcıda durur.'
      ],
      ru: [
        'Только интерфейс есть на 14 языках (переключить можно в Intel, в пункте «Язык»). Заметки об оружии, эффекты модулей, заметки к билдам и история патчей на немецком.',
        'Значения для Hardcore (≈) не замерены, а оценены.',
        'После патча с балансировкой значения могут устареть. Вверху указаны дата данных и, если объявлено, предупреждение о балансировке.',
        'Ваш уровень оружия и настройки хранятся только в этом браузере.'
      ],
      hi: [
        'सिर्फ़ इंटरफ़ेस 14 भाषाओं में है (Intel में “भाषा” से बदलें)। हथियारों के नोट, अटैचमेंट के इफ़ेक्ट, बिल्ड नोट और पैच इतिहास जर्मन में हैं।',
        'Hardcore मान (≈) अनुमान हैं, माप नहीं।',
        'ट्यूनिंग पैच के बाद मान पुराने पड़ सकते हैं। ऊपर डेटा की तारीख़ और, घोषणा होने पर, ट्यूनिंग की सूचना रहती है।',
        'आपका हथियार लेवल और सेटिंग्स सिर्फ़ इसी ब्राउज़र में रहती हैं।'
      ],
      zh: [
        '只有界面有 14 种语言（在 Intel 的“语言”中切换）。武器说明、配件效果、配装备注和补丁记录都是德语。',
        'Hardcore 数值（≈）是估算，不是实测。',
        '平衡调整补丁之后，数值可能过时。顶部有数据日期，宣布调整时还会有提示。',
        '你的武器等级和设置只保存在这个浏览器里。'
      ],
      ja: [
        '14言語に対応しているのは操作画面だけです（Intel の「言語」で切り替えます）。武器の注記、アタッチメントの効果、ビルドのメモ、パッチ履歴はドイツ語です。',
        'Hardcore の値（≈）は推定で、実測ではありません。',
        '調整パッチの後は値が古くなることがあります。上部にデータの日付と、予告があれば調整の注意が表示されます。',
        '武器レベルと設定は、このブラウザーの中にだけ保存されます。'
      ],
      ko: [
        '14개 언어로 나오는 것은 화면 조작 부분뿐입니다(Intel의 ‘언어’에서 바꿀 수 있습니다). 무기 메모, 부착물 효과, 빌드 메모, 패치 기록은 독일어입니다.',
        'Hardcore 수치(≈)는 측정값이 아니라 추정치입니다.',
        '밸런스 패치 뒤에는 수치가 낡을 수 있습니다. 위쪽에 데이터 날짜와, 예고가 있으면 밸런스 안내가 표시됩니다.',
        '무기 레벨과 설정은 이 브라우저에만 저장됩니다.'
      ]
    },
    docs: {
      de: 'https://github.com/Dennismit2n/dennismit2n.github.io/tree/main/tools/mw4',
      en: 'https://github.com/Dennismit2n/dennismit2n.github.io/tree/main/tools/mw4',
      es: 'https://github.com/Dennismit2n/dennismit2n.github.io/tree/main/tools/mw4',
      fr: 'https://github.com/Dennismit2n/dennismit2n.github.io/tree/main/tools/mw4',
      it: 'https://github.com/Dennismit2n/dennismit2n.github.io/tree/main/tools/mw4',
      nl: 'https://github.com/Dennismit2n/dennismit2n.github.io/tree/main/tools/mw4',
      pl: 'https://github.com/Dennismit2n/dennismit2n.github.io/tree/main/tools/mw4',
      pt: 'https://github.com/Dennismit2n/dennismit2n.github.io/tree/main/tools/mw4',
      tr: 'https://github.com/Dennismit2n/dennismit2n.github.io/tree/main/tools/mw4',
      ru: 'https://github.com/Dennismit2n/dennismit2n.github.io/tree/main/tools/mw4',
      hi: 'https://github.com/Dennismit2n/dennismit2n.github.io/tree/main/tools/mw4',
      zh: 'https://github.com/Dennismit2n/dennismit2n.github.io/tree/main/tools/mw4',
      ja: 'https://github.com/Dennismit2n/dennismit2n.github.io/tree/main/tools/mw4',
      ko: 'https://github.com/Dennismit2n/dennismit2n.github.io/tree/main/tools/mw4'
    }
  },
  pocketsum: {
    purpose: {
      de: 'Für die kleinen Rechnungen zwischendurch: Was kostet das netto? Wie viel Trinkgeld, und was zahlt jeder? Was macht der neue Spritpreis im Monat aus? Was bleibt von der Dividende nach Steuern? Und was kostet es wirklich, 250 € in Bitcoin zu stecken? Fünf Rechner in einer Datei, die auf deinem Gerät rechnet und deine Eingaben nirgendwohin schickt.',
      en: 'For the small sums in between: what is that net of VAT? How much tip, and what does everyone pay? What does the new fuel price add up to each month? What is left of a dividend after tax? And what does it really cost to put €250 into Bitcoin? Five calculators in one file that works on your device and never sends what you enter anywhere.',
      es: 'Para las pequeñas cuentas del día a día: ¿cuánto es sin IVA? ¿Cuánta propina, y cuánto paga cada uno? ¿Qué supone el nuevo precio del combustible al mes? ¿Qué queda de un dividendo después de impuestos? ¿Y cuánto cuesta de verdad meter 250 € en Bitcoin? Cinco calculadoras en un archivo que calcula en tu dispositivo y no envía a ningún sitio lo que introduces.',
      fr: 'Pour les petits calculs du quotidien : combien cela fait-il hors taxes ? Quel pourboire, et combien paie chacun ? Que représente le nouveau prix du carburant par mois ? Que reste-t-il d’un dividende après impôts ? Et que coûte vraiment un placement de 250 € en Bitcoin ? Cinq calculatrices dans un seul fichier qui calcule sur votre appareil et n’envoie nulle part ce que vous saisissez.',
      it: 'Per i piccoli conti di tutti i giorni: quanto fa senza IVA? Quanta mancia, e quanto paga ognuno? Quanto pesa al mese il nuovo prezzo del carburante? Cosa resta di un dividendo dopo le tasse? E quanto costa davvero mettere 250 € in Bitcoin? Cinque calcolatrici in un solo file che calcola sul tuo dispositivo e non invia da nessuna parte ciò che inserisci.',
      nl: 'Voor de kleine sommetjes tussendoor: wat is dat zonder btw? Hoeveel fooi, en wat betaalt ieder? Wat scheelt de nieuwe brandstofprijs per maand? Wat blijft er van een dividend over na belasting? En wat kost het echt om € 250 in bitcoin te steken? Vijf rekenhulpjes in één bestand dat op je apparaat rekent en wat je invult nergens naartoe stuurt.',
      pl: 'Do drobnych obliczeń na co dzień: ile to netto? Jaki napiwek i ile płaci każdy? Ile miesięcznie kosztuje nowa cena paliwa? Co zostaje z dywidendy po podatkach? I ile naprawdę kosztuje włożenie 250 € w bitcoina? Pięć kalkulatorów w jednym pliku, który liczy na twoim urządzeniu i nigdzie nie wysyła tego, co wpisujesz.',
      pt: 'Para as pequenas contas do dia a dia: quanto é sem IVA? Quanto de gorjeta, e quanto paga cada um? Quanto pesa por mês o novo preço do combustível? O que sobra de um dividendo depois dos impostos? E quanto custa de verdade colocar 250 € em Bitcoin? Cinco calculadoras num só arquivo que calcula no seu dispositivo e não envia para lugar nenhum o que você digita.',
      tr: 'Aradaki küçük hesaplar için: Bu KDV’siz ne kadar? Ne kadar bahşiş, kim ne öder? Yeni yakıt fiyatı ayda ne kadar tutar? Vergiden sonra temettüden ne kalır? Ve 250 €’yu Bitcoin’e yatırmak gerçekte kaça mal olur? Cihazınızda hesaplayan ve girdiklerinizi hiçbir yere göndermeyen tek bir dosyada beş hesap makinesi.',
      ru: 'Для маленьких расчётов между делом: сколько это без НДС? Сколько оставить чаевых и сколько платит каждый? Во что обходится новая цена топлива за месяц? Что остаётся от дивиденда после налогов? И сколько на самом деле стоит вложить 250 € в биткоин? Пять калькуляторов в одном файле, который считает на вашем устройстве и никуда не отправляет то, что вы вводите.',
      hi: 'बीच-बीच की छोटी गणनाओं के लिए: VAT के बिना यह कितना है? कितनी टिप, और हर कोई कितना दे? नई ईंधन कीमत से हर माह कितना फ़र्क पड़ता है? कर के बाद लाभांश में से कितना बचता है? और Bitcoin में 250 € लगाना असल में कितना पड़ता है? एक फ़ाइल में पाँच कैलकुलेटर, जो आपके डिवाइस पर गणना करते हैं और आप जो भरते हैं उसे कहीं नहीं भेजते।',
      zh: '用于日常的小计算：不含税是多少？给多少小费，每人付多少？新油价每月要多花多少？股息扣税后还剩多少？把 250 欧元投进比特币，实际要花多少成本？一个文件里的五个计算器，在你的设备上计算，不会把你输入的内容发送到任何地方。',
      ja: 'ちょっとした計算のために：税抜きだといくら？ チップはいくらで、1人いくら払う？ 新しい燃料価格で毎月いくら変わる？ 税引き後に配当はいくら残る？ そして 250 ユーロをビットコインに入れると実際いくらかかる？ あなたの端末の中で計算し、入力した内容をどこにも送らない、1つのファイルに入った5つの計算機です。',
      ko: '틈틈이 하는 작은 계산을 위해: 부가세 빼면 얼마일까? 팁은 얼마이고 각자 얼마를 낼까? 새 연료 가격이면 한 달에 얼마가 더 들까? 세금 떼고 배당은 얼마가 남을까? 그리고 250 €를 비트코인에 넣으면 실제로 비용이 얼마나 들까? 기기 안에서 계산하고 입력한 내용을 어디로도 보내지 않는, 파일 하나에 담긴 계산기 다섯 개입니다.'
    },
    shots: [
      {
        files: {
          de: ['pocketsum-de.webp', 1440, 874],
          en: ['pocketsum-en.webp', 1440, 874]
        },
        alt: {
          de: 'Drei Handy-Ansichten von Pocketsum: Trade-Kosten für 250 Euro in Bitcoin mit Gebühr, Aufschlag, erhaltener Stückzahl, effektivem Kurs und dem nötigen Kursanstieg bis zur Gewinnschwelle; Dividende mit Netto pro Jahr und Monat und der Zahl der Aktien für ein Wunsch-Netto; Spritpreis mit dem Anstieg in Prozent, den Mehrkosten pro Monat und einer Tabelle für Tankfüllung, 100 km, Monat und Jahr.',
          en: 'Three phone screens of Pocketsum: trading costs for 250 euros in Bitcoin with fee, markup, units received, effective price and the rise needed to break even; dividends with net per year and month and the number of shares for a desired net income; fuel price with the increase in percent, the extra cost per month and a table for a full tank, 100 km, a month and a year.',
          es: 'Tres pantallas de móvil de Pocketsum: costes de comprar 250 euros en Bitcoin con comisión, recargo, unidades recibidas, precio efectivo y la subida necesaria para no perder; dividendos con el neto al año y al mes y el número de acciones para un neto deseado; precio del combustible con la subida en porcentaje, el gasto extra al mes y una tabla para depósito lleno, 100 km, mes y año.',
          fr: 'Trois écrans de téléphone de Pocketsum : frais d’un achat de 250 euros en Bitcoin avec commission, majoration, unités reçues, cours effectif et la hausse nécessaire pour rentrer dans ses frais ; dividendes avec le net par an et par mois et le nombre d’actions pour un net souhaité ; prix du carburant avec la hausse en pour cent, le surcoût par mois et un tableau pour un plein, 100 km, un mois et une année.',
          it: 'Tre schermate di telefono di Pocketsum: costi di un acquisto di 250 euro in Bitcoin con commissione, ricarico, unità ricevute, prezzo effettivo e l’aumento necessario per andare in pari; dividendi con il netto all’anno e al mese e il numero di azioni per un netto desiderato; prezzo del carburante con l’aumento in percentuale, il costo in più al mese e una tabella per pieno, 100 km, mese e anno.',
          nl: 'Drie telefoonschermen van Pocketsum: kosten van 250 euro in bitcoin met provisie, opslag, ontvangen stuks, effectieve koers en de stijging die nodig is om quitte te spelen; dividend met netto per jaar en per maand en het aantal aandelen voor een gewenst netto; brandstofprijs met de stijging in procent, de extra kosten per maand en een tabel voor een volle tank, 100 km, een maand en een jaar.',
          pl: 'Trzy ekrany telefonu z Pocketsum: koszty zakupu bitcoina za 250 euro z prowizją, narzutem, liczbą otrzymanych jednostek, kursem efektywnym i wzrostem potrzebnym do wyjścia na zero; dywidendy z kwotą netto rocznie i miesięcznie oraz liczbą akcji dla wymarzonego netto; cena paliwa ze wzrostem w procentach, dodatkowym kosztem na miesiąc i tabelą dla pełnego baku, 100 km, miesiąca i roku.',
          pt: 'Três telas de celular do Pocketsum: custos de comprar 250 euros em Bitcoin com taxa, acréscimo, unidades recebidas, cotação efetiva e a alta necessária para empatar; dividendos com o líquido por ano e por mês e o número de ações para um líquido desejado; preço do combustível com o aumento em porcentagem, o custo a mais por mês e uma tabela para tanque cheio, 100 km, mês e ano.',
          tr: 'Pocketsum’dan üç telefon ekranı: komisyon, ek fiyat, alınan adet, efektif fiyat ve başa baş için gereken artışla 250 euroluk Bitcoin alımının maliyeti; yıllık ve aylık net temettü ile istenen net için gereken hisse sayısı; yüzde olarak artış, aylık ek maliyet ve dolu depo, 100 km, ay ve yıl için bir tabloyla yakıt fiyatı.',
          ru: 'Три экрана телефона с Pocketsum: расходы на покупку биткоина на 250 евро с комиссией, наценкой, полученным количеством, фактической ценой и ростом, нужным для выхода в ноль; дивиденды с суммой нетто за год и в месяц и числом акций для желаемого дохода; цена топлива с ростом в процентах, дополнительными расходами в месяц и таблицей для полного бака, 100 км, месяца и года.',
          hi: 'Pocketsum की तीन फ़ोन स्क्रीन: Bitcoin में 250 यूरो लगाने की लागत, शुल्क, अतिरिक्त, मिली यूनिट, असल भाव और ब्रेक-ईवन तक ज़रूरी बढ़ोतरी के साथ; प्रति वर्ष और प्रति माह नेट लाभांश और चाही गई नेट आय के लिए शेयरों की संख्या; ईंधन की कीमत, प्रतिशत में बढ़ोतरी, हर माह का अतिरिक्त ख़र्च और पूरी टंकी, 100 किमी, माह और वर्ष की तालिका के साथ।',
          zh: 'Pocketsum 的三个手机画面：用 250 欧元买比特币的成本，含手续费、加价、得到的份数、实际价格和回本所需的涨幅；股息，含每年和每月的税后金额，以及达到目标税后收入所需的股数；油价，含上涨百分比、每月多花的钱，以及加满一箱、100 公里、每月和每年的对比表。',
          ja: 'Pocketsum のスマートフォン画面3枚: 250 ユーロ分のビットコイン購入にかかるコスト（手数料、上乗せ、受け取る量、実質価格、損益ゼロに必要な値上がり）、配当（年間と月あたりの手取り、目標の手取りに必要な株数）、燃料価格（値上がり率、月あたりの増加額、満タン・100 km・月・年の比較表）。',
          ko: 'Pocketsum 휴대폰 화면 세 개: 비트코인 250유로어치 매수 비용(수수료, 가산, 받는 수량, 실제 단가, 본전까지 필요한 상승), 배당(연간·월간 세후 금액과 원하는 세후 금액에 필요한 주식 수), 연료 가격(인상률, 월 추가 비용, 가득 주유·100 km·월·연 비교표).'
        }
      }
    ],
    steps: {
      de: [
        'Pocketsum öffnen und oben einen der fünf Rechner wählen. Sprache und Darstellung stehen ganz oben. Zahlen schreibst du so, wie man sie in deiner Sprache schreibt, auf Deutsch ist „5.000“ also fünftausend.',
        'Werte eintragen, Pocketsum rechnet sofort mit. Ein roter Rahmen heißt: Diese Eingabe versteht Pocketsum nicht. Beim Trade-Rechner zuerst ein Gebühren-Beispiel wählen und dann die Preisliste deines Anbieters eintragen.',
        '„Ergebnis kopieren“ legt eine Zusammenfassung in die Zwischenablage, „Zurücksetzen“ holt die Startwerte dieses Rechners zurück. Sonst bleiben deine Eingaben gespeichert. Nach dem ersten Besuch läuft Pocketsum auch ohne Netz, und ganz unten gibt es die App als eine Datei zum Herunterladen. Zeigt dein Browser oben den Knopf „Installieren“, richtet ein Tipp darauf Pocketsum als App ein.'
      ],
      en: [
        'Open Pocketsum and pick one of the five calculators at the top. Language and appearance sit right at the top. Write numbers the way your language writes them: in English, “5,000” is five thousand.',
        'Enter your values and the result updates instantly. A red outline means Pocketsum cannot read that input. In the trading calculator, pick a sample fee model first, then enter your provider’s price list.',
        '“Copy result” puts a summary on the clipboard, “Reset” brings back that calculator’s starting values. Otherwise your entries stay saved. After the first visit Pocketsum also works without a connection, and at the very bottom you can download the whole app as a single file. If your browser shows the “Install” button at the top, one tap sets Pocketsum up as an app.'
      ],
      es: [
        'Abre Pocketsum y elige arriba una de las cinco calculadoras. El idioma y la apariencia están arriba del todo. Escribe los números como se escriben en tu idioma: en español, «5.000» son cinco mil.',
        'Introduce los valores y el resultado se calcula al instante. Un marco rojo significa que Pocketsum no entiende esa entrada. En la calculadora de operaciones, elige primero un modelo de comisiones de ejemplo y luego introduce las tarifas de tu proveedor.',
        '«Copiar resultado» copia un resumen al portapapeles y «Restablecer» recupera los valores iniciales de esa calculadora. Si no, tus datos quedan guardados. Tras la primera visita Pocketsum funciona también sin conexión, y abajo del todo puedes descargar la app entera como un solo archivo. Si tu navegador muestra arriba el botón «Instalar», con un toque Pocketsum se instala como app.'
      ],
      fr: [
        'Ouvrir Pocketsum et choisir en haut l’une des cinq calculatrices. La langue et l’apparence se trouvent tout en haut. Écrivez les nombres comme on les écrit dans votre langue : en français, « 5 000 » fait cinq mille.',
        'Saisir les valeurs : le résultat se calcule aussitôt. Un cadre rouge signifie que Pocketsum ne comprend pas cette saisie. Dans la calculatrice de frais, choisir d’abord un modèle de frais d’exemple, puis saisir la grille tarifaire de votre fournisseur.',
        '« Copier le résultat » place un résumé dans le presse-papiers, « Réinitialiser » rétablit les valeurs de départ de cette calculatrice. Sinon, vos saisies restent enregistrées. Après la première visite, Pocketsum fonctionne aussi sans connexion, et tout en bas l’application entière se télécharge en un seul fichier. Si votre navigateur affiche en haut le bouton « Installer », un appui installe Pocketsum comme application.'
      ],
      it: [
        'Apri Pocketsum e scegli in alto una delle cinque calcolatrici. Lingua e aspetto sono proprio in cima. Scrivi i numeri come si scrivono nella tua lingua: in italiano «5.000» sono cinquemila.',
        'Inserisci i valori e il risultato si aggiorna subito. Un bordo rosso vuol dire che Pocketsum non capisce quell’inserimento. Nella calcolatrice delle operazioni scegli prima un modello di commissioni di esempio, poi inserisci il listino del tuo fornitore.',
        '«Copia risultato» mette un riepilogo negli appunti, «Reimposta» riporta i valori iniziali di quella calcolatrice. Altrimenti i tuoi dati restano salvati. Dopo la prima visita Pocketsum funziona anche senza connessione, e in fondo alla pagina puoi scaricare l’intera app come un unico file. Se il browser mostra in alto il pulsante «Installa», con un tocco Pocketsum si installa come app.'
      ],
      nl: [
        'Open Pocketsum en kies bovenaan een van de vijf rekenhulpjes. Taal en weergave staan helemaal bovenaan. Schrijf getallen zoals jouw taal ze schrijft: in het Nederlands is ‘5.000’ vijfduizend.',
        'Vul de waarden in, het resultaat rekent meteen mee. Een rode rand betekent dat Pocketsum die invoer niet begrijpt. Kies in de transactiecalculator eerst een voorbeeld-kostenmodel en vul daarna de prijslijst van je aanbieder in.',
        '‘Resultaat kopiëren’ zet een samenvatting op het klembord, ‘Herstellen’ haalt de startwaarden van dat rekenhulpje terug. Verder blijft wat je invult bewaard. Na het eerste bezoek werkt Pocketsum ook zonder verbinding, en helemaal onderaan kun je de hele app als één bestand downloaden. Toont je browser bovenaan de knop ‘Installeren’, dan installeer je Pocketsum met één tik als app.'
      ],
      pl: [
        'Otwórz Pocketsum i wybierz u góry jeden z pięciu kalkulatorów. Język i wygląd są na samej górze. Liczby zapisuj tak, jak zapisuje się je w twoim języku: po polsku „5000” to pięć tysięcy.',
        'Wpisz wartości, a wynik przelicza się od razu. Czerwona ramka oznacza, że Pocketsum nie rozumie tego wpisu. W kalkulatorze transakcji wybierz najpierw przykładowy model opłat, a potem wpisz cennik swojego dostawcy.',
        '„Kopiuj wynik” kopiuje podsumowanie do schowka, „Resetuj” przywraca wartości początkowe tego kalkulatora. Poza tym twoje wpisy zostają zapisane. Po pierwszej wizycie Pocketsum działa też bez internetu, a na samym dole można pobrać całą aplikację jako jeden plik. Jeśli przeglądarka pokazuje u góry przycisk „Zainstaluj”, jedno dotknięcie instaluje Pocketsum jako aplikację.'
      ],
      pt: [
        'Abra o Pocketsum e escolha em cima uma das cinco calculadoras. O idioma e a aparência ficam bem no topo. Escreva os números como se escreve no seu idioma: em português, «5.000» são cinco mil.',
        'Digite os valores e o resultado é calculado na hora. Uma borda vermelha significa que o Pocketsum não entende esse valor. Na calculadora de operações, escolha primeiro um exemplo de taxas e depois digite a tabela de preços da sua corretora.',
        '«Copiar resultado» copia um resumo para a área de transferência, «Redefinir» volta aos valores iniciais dessa calculadora. Fora isso, os seus dados ficam salvos. Depois da primeira visita o Pocketsum também funciona sem internet, e no fim da página você pode baixar o app inteiro como um único arquivo. Se o navegador mostrar no topo o botão «Instalar», um toque instala o Pocketsum como app.'
      ],
      tr: [
        'Pocketsum’u açın ve üstten beş hesap makinesinden birini seçin. Dil ve görünüm en üstte. Sayıları dilinizde nasıl yazılıyorsa öyle yazın: Türkçede “5.000” beş bindir.',
        'Değerleri girin, sonuç anında hesaplanır. Kırmızı çerçeve, Pocketsum’un o girdiyi anlamadığı anlamına gelir. İşlem hesaplayıcısında önce örnek bir ücret modeli seçin, sonra sağlayıcınızın fiyat listesini girin.',
        '“Sonucu kopyala” bir özeti panoya alır, “Sıfırla” o hesap makinesinin başlangıç değerlerini geri getirir. Bunun dışında girdikleriniz kayıtlı kalır. İlk ziyaretten sonra Pocketsum bağlantı olmadan da çalışır ve sayfanın en altında uygulamanın tamamını tek bir dosya olarak indirebilirsiniz. Tarayıcınız üstte “Yükle” düğmesini gösteriyorsa, tek dokunuşla Pocketsum uygulama olarak kurulur.'
      ],
      ru: [
        'Откройте Pocketsum и выберите вверху один из пяти калькуляторов. Язык и оформление находятся в самом верху. Пишите числа так, как их пишут на вашем языке: по-русски «5 000» означает пять тысяч.',
        'Введите значения, и результат пересчитается сразу. Красная рамка означает, что Pocketsum не понимает этот ввод. В калькуляторе сделок сначала выберите примерную модель комиссий, а затем введите тарифы своего провайдера.',
        '«Скопировать результат» кладёт сводку в буфер обмена, «Сбросить» возвращает начальные значения этого калькулятора. В остальном введённое сохраняется. После первого посещения Pocketsum работает и без интернета, а в самом низу можно скачать всё приложение одним файлом. Если браузер показывает вверху кнопку «Установить», одно касание установит Pocketsum как приложение.'
      ],
      hi: [
        'Pocketsum खोलें और ऊपर पाँच में से कोई एक कैलकुलेटर चुनें। भाषा और रूप सबसे ऊपर हैं। संख्याएँ वैसे लिखें जैसे आपकी भाषा में लिखी जाती हैं: हिन्दी में “5,000” पाँच हज़ार है।',
        'मान भरें, नतीजा तुरंत बदलता है। लाल किनारे का मतलब है कि Pocketsum वह प्रविष्टि नहीं समझता। ट्रेड कैलकुलेटर में पहले कोई उदाहरण शुल्क मॉडल चुनें, फिर अपने प्रदाता की रेट लिस्ट भरें।',
        '“नतीजा कॉपी करें” एक सारांश क्लिपबोर्ड में रखता है, “रीसेट करें” इस कैलकुलेटर के शुरुआती मान वापस लाता है। वरना आपकी प्रविष्टियाँ सहेजी रहती हैं। पहली विज़िट के बाद Pocketsum बिना इंटरनेट के भी चलता है, और सबसे नीचे पूरी ऐप एक फ़ाइल के रूप में डाउनलोड की जा सकती है। अगर ब्राउज़र ऊपर “इंस्टॉल करें” बटन दिखाता है, तो एक टैप से Pocketsum ऐप की तरह इंस्टॉल हो जाता है।'
      ],
      zh: [
        '打开 Pocketsum，在顶部选择五个计算器之一。语言和外观在最上方。数字按你的语言习惯书写：中文里“5,000”就是五千。',
        '填入数值，结果会立刻更新。红框表示 Pocketsum 看不懂这个输入。在交易计算器里，先选一个示例收费模式，再填入你的服务商价目表。',
        '“复制结果”会把摘要放进剪贴板，“重置”恢复该计算器的初始值。不重置的话，你的输入会一直保留。首次访问后，Pocketsum 无需联网也能使用，页面最底部还可以把整个应用下载为单个文件。如果浏览器在顶部显示“安装”按钮，点一下即可把 Pocketsum 安装为应用。'
      ],
      ja: [
        'Pocketsum を開き、上で5つの計算機のどれかを選びます。言語と表示はいちばん上にあります。数字はあなたの言語の書き方で入力します。日本語なら「5,000」は五千です。',
        '値を入れると結果がすぐに計算されます。赤い枠は、Pocketsum がその入力を読み取れないという意味です。取引の計算では、まず手数料のサンプルを選び、それから利用先の料金表を入れてください。',
        '「結果をコピー」で要約がクリップボードに入り、「リセット」でその計算機の初期値に戻ります。リセットしない限り、入力した内容は保存されたままです。一度アクセスすればオフラインでも動き、ページのいちばん下からアプリ全体を1つのファイルとしてダウンロードできます。ブラウザーが上部に「インストール」ボタンを表示していれば、タップするだけで Pocketsum をアプリとしてインストールできます。'
      ],
      ko: [
        'Pocketsum을 열고 위에서 계산기 다섯 개 중 하나를 고릅니다. 언어와 화면 모드는 맨 위에 있습니다. 숫자는 사용하는 언어의 표기대로 쓰면 됩니다. 한국어라면 ‘5,000’은 오천입니다.',
        '값을 넣으면 결과가 바로 계산됩니다. 빨간 테두리는 Pocketsum이 그 입력을 이해하지 못한다는 뜻입니다. 거래 계산기에서는 먼저 예시 수수료 모델을 고르고, 그다음 이용하는 곳의 요금표를 넣으세요.',
        '‘결과 복사’는 요약을 클립보드에 넣고, ‘초기화’는 그 계산기의 처음 값으로 되돌립니다. 초기화하지 않으면 입력한 내용은 저장된 채로 남습니다. 처음 한 번 방문한 뒤에는 인터넷 없이도 작동하며, 맨 아래에서 앱 전체를 파일 하나로 내려받을 수 있습니다. 브라우저가 위쪽에 ‘설치’ 버튼을 보여 주면 한 번 눌러 Pocketsum을 앱으로 설치할 수 있습니다.'
      ]
    },
    pitfalls: {
      de: [
        'Der Dividendenrechner folgt dem deutschen Steuerrecht in vereinfachter Form: keine Günstigerprüfung, keine Verlustverrechnung, keine Vorabpauschale bei Fonds. Wer nicht in Deutschland steuerpflichtig ist, nimmt den Haken bei „Steuern nach deutschem Recht abziehen“ heraus.',
        'Die Gebühren-Beispiele sind Musterfälle, keine Preislisten echter Anbieter. Was dein Anbieter nimmt, steht in seinem Preisverzeichnis. Bei Krypto-Apps steckt ein Teil oft im Kurs statt in der Gebühr.',
        '„Aufschlag je Kauf oder Verkauf“ zählt beim Kauf und beim Verkauf je einmal. Nennt dein Anbieter einen Geld-Brief-Spread, trag nur die Hälfte ein.',
        '19 % und 7 % sind die deutschen Mehrwertsteuersätze. Für andere Länder den eigenen Satz wählen.',
        'Die Eingaben liegen nur im Browser dieses Geräts. Wer die Browserdaten löscht, löscht sie mit, und ein anderes Gerät sieht sie nicht.'
      ],
      en: [
        'The dividend calculator follows German tax law in a simplified form: no lower-rate check against your personal income tax, no offsetting of losses, no advance lump sum (Vorabpauschale) on funds. If you are not taxed in Germany, uncheck “Deduct taxes under German law”.',
        'The fee examples are generic models, not price lists of real providers. What your provider charges is in its price list. With crypto apps, part of the cost is often hidden in the price rather than in the fee.',
        '“Markup per buy or sell” counts once when buying and once when selling. If your provider quotes a bid-ask spread, enter only half of it.',
        '19% and 7% are the German VAT rates. For other countries, choose your own rate.',
        'Your entries live only in this device’s browser. Clearing the browser data clears them too, and another device does not see them.'
      ],
      es: [
        'La calculadora de dividendos sigue la ley fiscal alemana de forma simplificada: sin comparación con el tipo personal (Günstigerprüfung), sin compensación de pérdidas y sin el pago anticipado a tanto alzado (Vorabpauschale) de los fondos. Si no tributas en Alemania, desmarca «Descontar impuestos según la ley alemana».',
        'Las comisiones de ejemplo son modelos orientativos, no tarifas de proveedores reales. Lo que cobra tu proveedor está en su lista de precios. En las apps de cripto, parte del coste suele ir en el precio en lugar de en la comisión.',
        '«Recargo por compra o venta» cuenta una vez al comprar y otra al vender. Si tu proveedor indica un diferencial de compraventa, introduce solo la mitad.',
        'El 19 % y el 7 % son los tipos de IVA de Alemania. Para otros países, elige tu propio tipo.',
        'Tus datos solo están en el navegador de este dispositivo. Si borras los datos del navegador, también se borran, y otro dispositivo no los ve.'
      ],
      fr: [
        'La calculatrice de dividendes suit le droit fiscal allemand de façon simplifiée : pas de comparaison avec le barème personnel (Günstigerprüfung), pas d’imputation des pertes, pas de forfait anticipé (Vorabpauschale) sur les fonds. Si vous n’êtes pas imposable en Allemagne, décochez « Déduire les impôts selon le droit allemand ».',
        'Les frais d’exemple sont des cas types, pas les grilles tarifaires de vrais fournisseurs. Ce que prend votre fournisseur figure dans sa grille tarifaire. Dans les applis crypto, une partie du coût se cache souvent dans le cours plutôt que dans les frais.',
        '« Majoration par achat ou vente » compte une fois à l’achat et une fois à la vente. Si votre fournisseur indique un écart achat-vente, n’en saisissez que la moitié.',
        '19 % et 7 % sont les taux de TVA allemands. Pour d’autres pays, choisissez votre propre taux.',
        'Vos saisies ne se trouvent que dans le navigateur de cet appareil. Effacer les données du navigateur les efface aussi, et un autre appareil ne les voit pas.'
      ],
      it: [
        'La calcolatrice dei dividendi segue il fisco tedesco in forma semplificata: niente confronto con l’aliquota personale (Günstigerprüfung), niente compensazione delle perdite, niente imposta anticipata forfettaria (Vorabpauschale) sui fondi. Se non paghi le tasse in Germania, togli la spunta da «Detrai le tasse secondo la legge tedesca».',
        'Le commissioni di esempio sono tipologie, non listini di fornitori reali. Quanto chiede il tuo fornitore sta nel suo listino. Nelle app di cripto una parte del costo spesso è nascosta nel prezzo invece che nella commissione.',
        '«Ricarico per acquisto o vendita» conta una volta all’acquisto e una alla vendita. Se il tuo fornitore indica uno spread denaro-lettera, inseriscine solo la metà.',
        '19% e 7% sono le aliquote IVA tedesche. Per altri paesi scegli la tua aliquota.',
        'I tuoi dati stanno solo nel browser di questo dispositivo. Se cancelli i dati del browser, cancelli anche questi, e un altro dispositivo non li vede.'
      ],
      nl: [
        'De dividendcalculator volgt het Duitse belastingrecht in vereenvoudigde vorm: geen vergelijking met je persoonlijke tarief (Günstigerprüfung), geen verliesverrekening, geen voorschotheffing (Vorabpauschale) op fondsen. Ben je niet in Duitsland belastingplichtig, haal dan het vinkje bij ‘Belasting volgens Duits recht aftrekken’ weg.',
        'De voorbeeldkosten zijn typen, geen prijslijsten van echte aanbieders. Wat jouw aanbieder rekent, staat in diens prijslijst. Bij crypto-apps zit een deel vaak in de koers in plaats van in de kosten.',
        '‘Opslag per aan- of verkoop’ telt één keer bij aankoop en één keer bij verkoop. Noemt je aanbieder een bied-laatspread, vul dan alleen de helft in.',
        '19% en 7% zijn de Duitse btw-tarieven. Kies voor andere landen je eigen tarief.',
        'Wat je invult staat alleen in de browser van dit apparaat. Wie de browsergegevens wist, wist het mee, en een ander apparaat ziet het niet.'
      ],
      pl: [
        'Kalkulator dywidend stosuje niemieckie prawo podatkowe w uproszczeniu: bez porównania z osobistą stawką (Günstigerprüfung), bez rozliczania strat, bez zaliczkowego ryczałtu (Vorabpauschale) od funduszy. Jeśli nie płacisz podatków w Niemczech, odznacz „Odlicz podatki według prawa niemieckiego”.',
        'Przykładowe opłaty to typy, a nie cenniki prawdziwych dostawców. Ile bierze twój dostawca, znajdziesz w jego cenniku. W aplikacjach kryptowalutowych część kosztu często kryje się w kursie, a nie w opłacie.',
        '„Narzut na kupno lub sprzedaż” liczy się raz przy kupnie i raz przy sprzedaży. Jeśli dostawca podaje spread kupna-sprzedaży, wpisz tylko połowę.',
        '19% i 7% to niemieckie stawki VAT. Dla innych krajów wybierz własną stawkę.',
        'Twoje wpisy są tylko w przeglądarce tego urządzenia. Usunięcie danych przeglądarki usuwa także wpisy, a inne urządzenie ich nie widzi.'
      ],
      pt: [
        'A calculadora de dividendos segue a lei tributária alemã de forma simplificada: sem comparação com a alíquota pessoal (Günstigerprüfung), sem compensação de perdas e sem o pagamento antecipado fixo (Vorabpauschale) dos fundos. Se você não paga impostos na Alemanha, desmarque «Descontar impostos segundo a lei alemã».',
        'As taxas de exemplo são casos genéricos, não tabelas de preços de corretoras reais. O que a sua corretora cobra está na tabela de preços dela. Nos apps de cripto, parte do custo muitas vezes está na cotação e não na taxa.',
        '«Acréscimo por compra ou venda» conta uma vez na compra e outra na venda. Se a sua corretora informar um spread de compra e venda, digite só a metade.',
        '19% e 7% são as alíquotas de IVA alemãs. Para outros países, escolha a sua própria alíquota.',
        'Os seus dados ficam só no navegador deste dispositivo. Quem apaga os dados do navegador apaga esses dados junto, e outro dispositivo não vê nada.'
      ],
      tr: [
        'Temettü hesaplayıcısı Alman vergi hukukunu basitleştirilmiş biçimde uygular: kişisel orana göre karşılaştırma (Günstigerprüfung) yok, zarar mahsubu yok, fonlar için peşin götürü vergi (Vorabpauschale) yok. Almanya’da vergi mükellefi değilseniz “Vergileri Alman hukukuna göre düş” işaretini kaldırın.',
        'Örnek ücretler birer türdür, gerçek sağlayıcıların fiyat listeleri değildir. Sağlayıcınızın ne aldığı kendi fiyat listesinde yazar. Kripto uygulamalarında maliyetin bir kısmı çoğu zaman ücrette değil fiyatın içindedir.',
        '“Alış veya satış başına ek fiyat” alışta bir kez, satışta bir kez sayılır. Sağlayıcınız bir alış-satış farkı belirtiyorsa yalnızca yarısını girin.',
        '%19 ve %7 Almanya’daki KDV oranlarıdır. Başka ülkeler için kendi oranınızı seçin.',
        'Girdikleriniz yalnızca bu cihazın tarayıcısında durur. Tarayıcı verilerini silen onları da siler ve başka bir cihaz onları görmez.'
      ],
      ru: [
        'Калькулятор дивидендов упрощённо следует немецкому налоговому праву: без сравнения с личной ставкой (Günstigerprüfung), без зачёта убытков, без авансового паушального налога (Vorabpauschale) для фондов. Если вы не платите налоги в Германии, снимите флажок «Вычесть налоги по немецкому праву».',
        'Примеры комиссий не тарифы настоящих провайдеров, а условные типы. Сколько берёт ваш провайдер, написано в его тарифах. В криптоприложениях часть расходов часто спрятана в цене, а не в комиссии.',
        '«Наценка на покупку или продажу» учитывается один раз при покупке и один раз при продаже. Если провайдер указывает спред между покупкой и продажей, введите только половину.',
        'В Германии ставки НДС составляют 19 % и 7 %. Для других стран выберите свою ставку.',
        'Введённое хранится только в браузере этого устройства. Кто удаляет данные браузера, удаляет и его, а на другом устройстве его не видно.'
      ],
      hi: [
        'लाभांश कैलकुलेटर जर्मन कर क़ानून को सरल रूप में अपनाता है: निजी दर से तुलना (Günstigerprüfung) नहीं, घाटे का समायोजन नहीं, और फ़ंड के लिए अग्रिम एकमुश्त कर (Vorabpauschale) नहीं। अगर आप जर्मनी में कर नहीं भरते, तो “जर्मन क़ानून के अनुसार कर घटाएँ” का निशान हटा दें।',
        'उदाहरण वाले शुल्क सिर्फ़ प्रकार हैं, असली प्रदाताओं की रेट लिस्ट नहीं। आपका प्रदाता कितना लेता है, यह उसकी रेट लिस्ट में लिखा है। क्रिप्टो ऐप में लागत का एक हिस्सा अक्सर शुल्क में नहीं, भाव में छिपा होता है।',
        '“हर ख़रीद या बिक्री पर अतिरिक्त” एक बार ख़रीद पर और एक बार बिक्री पर गिना जाता है। अगर आपका प्रदाता बिड-आस्क स्प्रेड बताता है, तो सिर्फ़ उसका आधा भरें।',
        '19% और 7% जर्मनी की VAT दरें हैं। दूसरे देशों के लिए अपनी दर चुनें।',
        'आपकी प्रविष्टियाँ सिर्फ़ इसी डिवाइस के ब्राउज़र में रहती हैं। ब्राउज़र का डेटा मिटाने पर ये भी मिट जाती हैं, और दूसरे डिवाइस पर ये नहीं दिखतीं।'
      ],
      zh: [
        '股息计算器以简化方式遵循德国税法：不做与个人税率的比较（Günstigerprüfung），不做亏损抵扣，也不计基金的预缴定额税（Vorabpauschale）。如果你不在德国纳税，请取消勾选“按德国法律扣税”。',
        '示例费用只是类型，不是真实服务商的价目表。你的服务商收多少钱，请看它的价目表。在加密货币应用里，部分成本常常藏在价格里，而不在手续费里。',
        '“每次买入或卖出的加价”在买入时算一次，卖出时再算一次。如果服务商给出的是买卖价差，请只填一半。',
        '19% 和 7% 是德国的增值税税率。其他国家请选择自定义税率。',
        '你的输入只保存在这台设备的浏览器里。清除浏览器数据会一并清除它们，换一台设备也看不到。'
      ],
      ja: [
        '配当の計算はドイツの税法を簡略化して使っています。個人の税率との比較（Günstigerprüfung）、損失の通算、ファンドの前払い一括課税（Vorabpauschale）は含みません。ドイツで納税していない場合は「ドイツの法律に従って税金を差し引く」のチェックを外してください。',
        '手数料の例は型であって、実在する業者の料金表ではありません。利用先が実際にいくら取るかは、その料金表に書いてあります。暗号資産アプリでは、コストの一部が手数料ではなく価格に含まれていることがよくあります。',
        '「売買ごとの上乗せ」は、購入時と売却時にそれぞれ1回ずつかかります。利用先が売値と買値の差（スプレッド）を示している場合は、その半分だけを入れてください。',
        '19% と 7% はドイツの付加価値税率です。ほかの国では「その他」を選んで税率を入れてください。',
        '入力した内容はこの端末のブラウザーの中にだけあります。ブラウザーのデータを消すと一緒に消え、別の端末からは見えません。'
      ],
      ko: [
        '배당 계산기는 독일 세법을 단순화해서 따릅니다. 개인 세율과의 비교(Günstigerprüfung), 손실 상계, 펀드의 선납 정액세(Vorabpauschale)는 계산하지 않습니다. 독일에서 세금을 내지 않는다면 ‘독일 법에 따라 세금 공제’ 체크를 해제하세요.',
        '수수료 예시는 유형일 뿐, 실제 회사의 요금표가 아닙니다. 이용하는 곳이 얼마를 받는지는 그곳의 요금표에 나와 있습니다. 암호화폐 앱에서는 비용 일부가 수수료가 아니라 가격에 숨어 있는 경우가 많습니다.',
        '‘매수 또는 매도마다 붙는 가산액’은 매수할 때 한 번, 매도할 때 한 번 계산됩니다. 이용하는 곳이 매수·매도 호가 차이(스프레드)를 알려 준다면 절반만 넣으세요.',
        '19%와 7%는 독일의 부가가치세율입니다. 다른 나라는 ‘직접 입력’을 골라 세율을 넣으세요.',
        '입력한 내용은 이 기기의 브라우저에만 있습니다. 브라우저 데이터를 지우면 함께 지워지고, 다른 기기에서는 보이지 않습니다.'
      ]
    },
    docs: {
      de: 'https://github.com/Dennismit2n/pocketsum/blob/main/README.de.md',
      en: 'https://github.com/Dennismit2n/pocketsum/blob/main/README.md',
      es: 'https://github.com/Dennismit2n/pocketsum/blob/main/README.md',
      fr: 'https://github.com/Dennismit2n/pocketsum/blob/main/README.md',
      it: 'https://github.com/Dennismit2n/pocketsum/blob/main/README.md',
      nl: 'https://github.com/Dennismit2n/pocketsum/blob/main/README.md',
      pl: 'https://github.com/Dennismit2n/pocketsum/blob/main/README.md',
      pt: 'https://github.com/Dennismit2n/pocketsum/blob/main/README.md',
      tr: 'https://github.com/Dennismit2n/pocketsum/blob/main/README.md',
      ru: 'https://github.com/Dennismit2n/pocketsum/blob/main/README.md',
      hi: 'https://github.com/Dennismit2n/pocketsum/blob/main/README.md',
      zh: 'https://github.com/Dennismit2n/pocketsum/blob/main/README.md',
      ja: 'https://github.com/Dennismit2n/pocketsum/blob/main/README.md',
      ko: 'https://github.com/Dennismit2n/pocketsum/blob/main/README.md'
    }
  },
  heizwarte: {
    purpose: {
      de: 'Heizwarte ist für alle, deren Heizung lange braucht, bis es warm wird. Sie schaut aufs Wetter der nächsten Tage und sagt dir rechtzeitig, wann du höher stellen solltest, damit es drinnen nicht kalt wird, wenn draußen der Frost kommt. Die Heiz-Ampel hat vier Stufen von „Ruhig“ bis „Frost oder Sturm“ und rechnet die Aufheizzeit deiner Heizart mit ein. Bis zu fünf Orte, ohne Konto, in 14 Sprachen.',
      en: 'Heizwarte is for everyone whose heating takes a long time to warm up. It watches the weather for the next few days and tells you in good time when to turn the heating up, so it doesn’t get cold inside when the frost arrives outside. The heating traffic light has four levels, from “Calm” to “Frost or storm”, and factors in how long your kind of heating needs to warm up. Up to five places, no account, in 14 languages.',
      es: 'Heizwarte es para todos los que tienen una calefacción que tarda en calentar. Mira el tiempo de los próximos días y te avisa a tiempo de cuándo subir la calefacción, para que dentro no haga frío cuando llegue la helada. El semáforo de calefacción tiene cuatro niveles, de «Tranquilo» a «Helada o tormenta», y tiene en cuenta cuánto tarda en calentar tu tipo de calefacción. Hasta cinco lugares, sin cuenta, en 14 idiomas.',
      fr: 'Heizwarte est fait pour tous ceux dont le chauffage met longtemps à chauffer. Il regarde la météo des jours à venir et vous dit à temps quand monter le chauffage, pour qu’il ne fasse pas froid à l’intérieur quand le gel arrive. Le feu tricolore du chauffage a quatre niveaux, de « Calme » à « Gel ou tempête », et tient compte du temps de chauffe de votre type de chauffage. Jusqu’à cinq lieux, sans compte, en 14 langues.',
      it: 'Heizwarte è per chi ha un riscaldamento che ci mette tanto a scaldare. Guarda il meteo dei prossimi giorni e ti dice in tempo quando alzare il riscaldamento, così in casa non fa freddo quando fuori arriva il gelo. Il semaforo del riscaldamento ha quattro livelli, da «Tranquillo» a «Gelo o tempesta», e tiene conto di quanto ci mette a scaldare il tuo tipo di impianto. Fino a cinque luoghi, senza account, in 14 lingue.',
      nl: 'Heizwarte is voor iedereen bij wie de verwarming lang nodig heeft om warm te worden. Het kijkt naar het weer van de komende dagen en zegt je op tijd wanneer je de verwarming hoger moet zetten, zodat het binnen niet koud wordt als buiten de vorst komt. Het verwarmingsstoplicht heeft vier standen, van ‘Rustig’ tot ‘Vorst of storm’, en rekent mee hoe lang jouw soort verwarming nodig heeft. Tot vijf plaatsen, zonder account, in 14 talen.',
      pl: 'Heizwarte jest dla każdego, czyje ogrzewanie długo się nagrzewa. Sprawdza pogodę na najbliższe dni i mówi ci z wyprzedzeniem, kiedy podkręcić ogrzewanie, żeby w domu nie zrobiło się zimno, gdy na zewnątrz przyjdzie mróz. Sygnalizator ogrzewania ma cztery poziomy, od „Spokojnie” do „Mróz albo burza”, i uwzględnia, ile czasu potrzebuje twój rodzaj ogrzewania. Do pięciu miejsc, bez konta, w 14 językach.',
      pt: 'O Heizwarte é para quem tem um aquecimento que demora para esquentar. Ele olha a previsão dos próximos dias e avisa você a tempo de quando aumentar o aquecimento, para que não fique frio dentro de casa quando a geada chegar. O semáforo do aquecimento tem quatro níveis, de «Tranquilo» a «Geada ou tempestade», e leva em conta quanto tempo o seu tipo de aquecimento precisa para esquentar. Até cinco lugares, sem conta, em 14 idiomas.',
      tr: 'Heizwarte, ısıtması geç ısınan herkes için. Önümüzdeki günlerin havasına bakar ve dışarıda don geldiğinde içerisi soğumasın diye ısıtmayı ne zaman açmanız gerektiğini size zamanında söyler. Isıtma trafik ışığının “Sakin” ile “Don ya da fırtına” arasında dört seviyesi vardır ve ısıtma türünüzün ısınma süresini hesaba katar. En fazla beş yer, hesap yok, 14 dil.',
      ru: 'Heizwarte для всех, у кого отопление долго прогревается. Приложение смотрит прогноз на ближайшие дни и вовремя подсказывает, когда прибавить отопление, чтобы дома не стало холодно, когда на улицу придут морозы. У отопительного светофора четыре уровня, от «Спокойно» до «Мороз или буря», и он учитывает, сколько времени нужно вашему типу отопления. До пяти мест, без учётной записи, на 14 языках.',
      hi: 'Heizwarte उन सबके लिए है जिनकी हीटिंग को गर्म होने में देर लगती है। यह अगले कुछ दिनों का मौसम देखता है और आपको समय रहते बताता है कि हीटिंग कब बढ़ानी है, ताकि बाहर पाला पड़ने पर घर के अंदर ठंड न हो। हीटिंग ट्रैफ़िक लाइट के चार स्तर हैं, “शांत” से “पाला या तूफ़ान” तक, और यह आपकी हीटिंग के गर्म होने का समय भी गिनती में लेता है। पाँच जगहों तक, बिना खाते के, 14 भाषाओं में।',
      zh: 'Heizwarte 适合暖气升温很慢的人。它查看未来几天的天气，及时告诉你什么时候该把暖气调高，这样外面降霜结冰时屋里也不会冷。暖气红绿灯有四级，从“平静”到“霜冻或风暴”，并会把你家暖气类型的升温时间算进去。最多五个地点，无需账号，支持 14 种语言。',
      ja: 'Heizwarte は、暖房が温まるまでに時間がかかる人のためのアプリです。この先数日の天気を見て、外が冷え込んでも部屋が寒くならないよう、暖房を強めるタイミングを早めに教えてくれます。暖房信号は「穏やか」から「霜または嵐」までの4段階で、お使いの暖房の種類ごとの立ち上がり時間も計算に入れます。登録できる場所は5か所まで、アカウント不要で、14の言語に対応しています。',
      ko: 'Heizwarte는 난방이 데워지기까지 오래 걸리는 분들을 위한 앱입니다. 앞으로 며칠간의 날씨를 보고, 바깥에 서리가 내려도 실내가 춥지 않도록 난방을 언제 올려야 할지 미리 알려 줍니다. 난방 신호등은 ‘평온’부터 ‘서리 또는 폭풍’까지 네 단계이며, 사용하는 난방 방식이 데워지는 데 걸리는 시간도 함께 계산합니다. 장소는 다섯 곳까지, 계정 없이 쓸 수 있고, 14개 언어를 지원합니다.'
    },
    shots: [
      {
        file: 'heizwarte-de.webp',
        w: 1600,
        h: 2000,
        alt: {
          de: 'Die Startansicht von Heizwarte für Berlin: oben das Wetter jetzt, darunter die Heiz-Ampel mit ihrer Stufe und dem Satz, was zu tun ist, und unten die nächsten drei Tage mit Tiefst- und Höchstwerten.',
          en: 'The Heizwarte start view for Berlin: at the top the weather right now, below it the heating traffic light with its level and the sentence telling you what to do, and at the bottom the next three days with lows and highs.',
          es: 'La vista inicial de Heizwarte para Berlín: arriba el tiempo de ahora, debajo el semáforo de calefacción con su nivel y la frase que dice qué hacer, y abajo los próximos tres días con mínimas y máximas.',
          fr: 'La vue d’accueil de Heizwarte pour Berlin : en haut la météo du moment, en dessous le feu de chauffage avec son niveau et la phrase qui dit quoi faire, et en bas les trois prochains jours avec minimales et maximales.',
          it: 'La vista iniziale di Heizwarte per Berlino: in alto il meteo di adesso, sotto il semaforo del riscaldamento con il suo livello e la frase che dice cosa fare, e in basso i prossimi tre giorni con minime e massime.',
          nl: 'Het startscherm van Heizwarte voor Berlijn: bovenaan het weer van nu, daaronder het verwarmingsstoplicht met zijn stand en de zin die zegt wat je moet doen, en onderaan de komende drie dagen met minima en maxima.',
          pl: 'Widok startowy Heizwarte dla Berlina: u góry pogoda teraz, niżej sygnalizator ogrzewania ze swoim stopniem i zdaniem, co zrobić, a na dole trzy najbliższe dni z temperaturami minimalnymi i maksymalnymi.',
          pt: 'A tela inicial do Heizwarte para Berlim: no topo o tempo agora, abaixo o semáforo de aquecimento com seu nível e a frase que diz o que fazer, e embaixo os próximos três dias com mínimas e máximas.',
          tr: 'Heizwarte’nin Berlin için başlangıç görünümü: üstte şu anki hava, altında kademesi ve ne yapılacağını söyleyen cümlesiyle ısıtma trafik ışığı, en altta en düşük ve en yüksek sıcaklıklarla önümüzdeki üç gün.',
          ru: 'Стартовый экран Heizwarte для Берлина: вверху погода сейчас, ниже светофор отопления со своей ступенью и фразой, что делать, а внизу ближайшие три дня с минимальной и максимальной температурой.',
          hi: 'बर्लिन के लिए Heizwarte की शुरुआती स्क्रीन: ऊपर अभी का मौसम, उसके नीचे हीटिंग ट्रैफ़िक लाइट अपने स्तर और उस वाक्य के साथ जो बताता है कि क्या करना है, और नीचे अगले तीन दिन न्यूनतम और अधिकतम तापमान के साथ।',
          zh: 'Heizwarte 的柏林起始画面：最上方是当前天气，下面是供暖信号灯及其等级和一句该怎么做的提示，底部是未来三天的最低和最高气温。',
          ja: 'ベルリンを表示した Heizwarte の開始画面。上に現在の天気、その下に暖房信号とその段階、どうすればよいかを示す一文、下に今後3日間の最低気温と最高気温。',
          ko: '베를린을 표시한 Heizwarte 시작 화면. 맨 위에 현재 날씨, 그 아래 난방 신호등과 단계, 무엇을 해야 하는지 알려 주는 문장, 맨 아래에 앞으로 사흘의 최저 기온과 최고 기온.'
        }
      }
    ],
    steps: {
      de: [
        'Heizwarte öffnen und deinen Ort festlegen, per Adresse oder mit „Meinen Standort verwenden“. Der Standort wird dabei auf etwa 100 m gerundet. Dann prüfen, ob der gefundene Ort stimmt, und ihm einen Namen geben.',
        'Die Heizart wählen: Heizkörper, Fußbodenheizung im Estrich oder im Trockenbau, Wärmepumpe mit Fußbodenheizung oder Nachtspeicher. Davon hängt ab, wie früh Heizwarte dich warnt. Wer es nicht weiß, tippt auf „Weiß ich nicht“, dann rechnet Heizwarte mit Heizkörpern.',
        'Die Startansicht zeigt das Wetter jetzt, die Heiz-Ampel mit einem Satz, was zu tun ist, und die nächsten drei Tage. Unter „Einstellungen“ stellst du Wunschtemperatur und Aufheizzeiten ein, mit „Ort hinzufügen“ kommen weitere Orte dazu. Nach dem ersten Besuch zeigt Heizwarte auch ohne Netz den letzten Stand.'
      ],
      en: [
        'Open Heizwarte and set your place, either by address or with “Use my location”. Your location is rounded to about 100 m. Then check that the place it found is right and give it a name.',
        'Pick your kind of heating: radiators, underfloor heating in screed or in a dry build, a heat pump with underfloor heating, or night storage heaters. This decides how early Heizwarte warns you. If you don’t know, tap “I don’t know”, and Heizwarte assumes radiators.',
        'The start view shows the weather right now, the heating traffic light with one sentence on what to do, and the next three days. Under “Settings” you set the room temperature you want and the warm-up times, and “Add place” adds more places. After the first visit Heizwarte shows the last state even without a connection.'
      ],
      es: [
        'Abre Heizwarte y fija tu lugar, con una dirección o con «Usar mi ubicación». La ubicación se redondea a unos 100 m. Luego comprueba que el lugar encontrado es el correcto y ponle un nombre.',
        'Elige tu tipo de calefacción: radiadores, suelo radiante en solera o en construcción en seco, bomba de calor con suelo radiante o acumuladores nocturnos. De eso depende con cuánta antelación te avisa Heizwarte. Si no lo sabes, toca «No lo sé» y Heizwarte supone radiadores.',
        'La vista de inicio muestra el tiempo actual, el semáforo de calefacción con una frase sobre qué hacer y los próximos tres días. En «Ajustes» fijas la temperatura que quieres y los tiempos de calentamiento, y con «Añadir lugar» añades más lugares. Después de la primera visita, Heizwarte muestra el último estado también sin conexión.'
      ],
      fr: [
        'Ouvrez Heizwarte et indiquez votre lieu, par adresse ou avec « Utiliser ma position ». La position est arrondie à environ 100 m. Vérifiez ensuite que le lieu trouvé est le bon et donnez-lui un nom.',
        'Choisissez votre type de chauffage : radiateurs, plancher chauffant dans une chape ou en construction sèche, pompe à chaleur avec plancher chauffant ou radiateurs à accumulation. C’est ce qui décide combien de temps à l’avance Heizwarte vous prévient. Si vous ne savez pas, touchez « Je ne sais pas », Heizwarte part alors sur des radiateurs.',
        'L’écran d’accueil montre la météo du moment, le feu tricolore du chauffage avec une phrase sur ce qu’il faut faire, et les trois prochains jours. Dans « Réglages », vous réglez la température souhaitée et les temps de chauffe, et « Ajouter un lieu » ajoute d’autres lieux. Après la première visite, Heizwarte affiche le dernier état même sans connexion.'
      ],
      it: [
        'Apri Heizwarte e imposta il tuo luogo, con un indirizzo o con «Usa la mia posizione». La posizione viene arrotondata a circa 100 m. Poi controlla che il luogo trovato sia giusto e dagli un nome.',
        'Scegli il tipo di riscaldamento: termosifoni, riscaldamento a pavimento nel massetto o a secco, pompa di calore con pavimento radiante oppure stufe ad accumulo. Da questo dipende con quanto anticipo Heizwarte ti avvisa. Se non lo sai, tocca «Non lo so» e Heizwarte considera i termosifoni.',
        'La schermata iniziale mostra il meteo di adesso, il semaforo del riscaldamento con una frase su cosa fare e i prossimi tre giorni. In «Impostazioni» imposti la temperatura che vuoi e i tempi di riscaldamento, con «Aggiungi luogo» aggiungi altri luoghi. Dopo la prima visita Heizwarte mostra l’ultimo stato anche senza connessione.'
      ],
      nl: [
        'Open Heizwarte en leg je plaats vast, met een adres of met ‘Mijn locatie gebruiken’. De locatie wordt daarbij op ongeveer 100 m afgerond. Controleer dan of de gevonden plaats klopt en geef hem een naam.',
        'Kies je soort verwarming: radiatoren, vloerverwarming in de dekvloer of in droogbouw, een warmtepomp met vloerverwarming of nachtaccumulatoren. Daarvan hangt af hoe vroeg Heizwarte je waarschuwt. Weet je het niet, tik dan op ‘Weet ik niet’, dan rekent Heizwarte met radiatoren.',
        'Het startscherm toont het weer van nu, het verwarmingsstoplicht met één zin over wat je moet doen, en de komende drie dagen. Onder ‘Instellingen’ zet je de gewenste temperatuur en de opwarmtijden, met ‘Plaats toevoegen’ komen er plaatsen bij. Na het eerste bezoek toont Heizwarte ook zonder verbinding de laatste stand.'
      ],
      pl: [
        'Otwórz Heizwarte i ustal swoje miejsce, podając adres albo przez „Użyj mojej lokalizacji”. Lokalizacja jest przy tym zaokrąglana do około 100 m. Potem sprawdź, czy znalezione miejsce się zgadza, i nadaj mu nazwę.',
        'Wybierz rodzaj ogrzewania: grzejniki, ogrzewanie podłogowe w wylewce lub w suchej zabudowie, pompę ciepła z ogrzewaniem podłogowym albo piece akumulacyjne. Od tego zależy, jak wcześnie Heizwarte cię ostrzeże. Jeśli nie wiesz, stuknij „Nie wiem”, a Heizwarte przyjmie grzejniki.',
        'Ekran startowy pokazuje aktualną pogodę, sygnalizator ogrzewania z jednym zdaniem, co robić, i najbliższe trzy dni. W menu „Ustawienia” ustawiasz żądaną temperaturę i czasy nagrzewania, a „Dodaj miejsce” dodaje kolejne miejsca. Po pierwszej wizycie Heizwarte pokazuje ostatni stan także bez internetu.'
      ],
      pt: [
        'Abra o Heizwarte e defina o seu lugar, por endereço ou com «Usar minha localização». A localização é arredondada para cerca de 100 m. Depois confira se o lugar encontrado está certo e dê um nome a ele.',
        'Escolha o seu tipo de aquecimento: radiadores, piso aquecido no contrapiso ou em construção a seco, bomba de calor com piso aquecido ou aquecedores de acumulação. Disso depende com quanta antecedência o Heizwarte avisa você. Se não souber, toque em «Não sei» e o Heizwarte considera radiadores.',
        'A tela inicial mostra o tempo agora, o semáforo do aquecimento com uma frase sobre o que fazer e os próximos três dias. Em «Configurações» você define a temperatura que quer e os tempos de aquecimento, e «Adicionar local» adiciona mais lugares. Depois da primeira visita, o Heizwarte mostra o último estado mesmo sem internet.'
      ],
      tr: [
        'Heizwarte’yi açın ve yerinizi belirleyin, adresle ya da “Konumumu kullan” ile. Konum bu sırada yaklaşık 100 m’ye yuvarlanır. Sonra bulunan yerin doğru olup olmadığını kontrol edin ve ona bir ad verin.',
        'Isıtma türünüzü seçin: radyatör, şapın içinde ya da kuru sistemde yerden ısıtma, yerden ısıtmalı ısı pompası veya gece depolu ısıtıcı. Heizwarte’nin sizi ne kadar erken uyaracağı buna bağlıdır. Bilmiyorsanız “Bilmiyorum” düğmesine dokunun, Heizwarte radyatör varsayar.',
        'Başlangıç ekranı şu anki havayı, ne yapılacağını tek cümleyle söyleyen ısıtma trafik ışığını ve sonraki üç günü gösterir. “Ayarlar” altında istediğiniz sıcaklığı ve ısınma sürelerini ayarlarsınız, “Yer ekle” ile başka yerler eklenir. İlk ziyaretten sonra Heizwarte bağlantı olmadan da son durumu gösterir.'
      ],
      ru: [
        'Откройте Heizwarte и укажите своё место, по адресу или кнопкой «Использовать моё местоположение». Местоположение при этом округляется примерно до 100 м. Затем проверьте, верно ли найдено место, и дайте ему название.',
        'Выберите тип отопления: радиаторы, тёплый пол в стяжке или в сухой конструкции, тепловой насос с тёплым полом или аккумуляционные печи. От этого зависит, как рано Heizwarte вас предупредит. Если не знаете, нажмите «Не знаю», и Heizwarte будет считать, что у вас радиаторы.',
        'На стартовом экране видны погода сейчас, отопительный светофор с одной фразой о том, что делать, и ближайшие три дня. В разделе «Настройки» задаются желаемая температура и время прогрева, а «Добавить место» добавляет новые места. После первого посещения Heizwarte показывает последнее состояние и без интернета.'
      ],
      hi: [
        'Heizwarte खोलें और अपनी जगह तय करें, पते से या “मेरी लोकेशन इस्तेमाल करें” से। लोकेशन को लगभग 100 मीटर तक गोल किया जाता है। फिर जाँच लें कि मिली हुई जगह सही है और उसे एक नाम दें।',
        'अपनी हीटिंग का प्रकार चुनें: रेडिएटर, स्क्रीड में या ड्राई कंस्ट्रक्शन में फ़्लोर हीटिंग, फ़्लोर हीटिंग वाला हीट पंप, या नाइट स्टोरेज हीटर। इसी से तय होता है कि Heizwarte आपको कितना पहले चेतावनी देगा। अगर आपको पता नहीं है, तो “पता नहीं” दबाएँ, तब Heizwarte रेडिएटर मानकर चलता है।',
        'शुरुआती स्क्रीन पर अभी का मौसम, एक वाक्य में क्या करना है बताने वाली हीटिंग ट्रैफ़िक लाइट, और अगले तीन दिन दिखते हैं। “सेटिंग्स” में आप चाहा गया तापमान और गर्म होने का समय सेट करते हैं, और “जगह जोड़ें” से और जगहें जुड़ती हैं। पहली विज़िट के बाद Heizwarte बिना इंटरनेट के भी आख़िरी स्थिति दिखाता है।'
      ],
      zh: [
        '打开 Heizwarte，设定你的地点，可以输入地址，也可以点“使用我的位置”。位置会被四舍五入到约 100 米。然后确认找到的地点是否正确，并给它起个名字。',
        '选择你的暖气类型：暖气片、找平层里的地暖、干式施工的地暖、带地暖的热泵，或夜间蓄热式电暖器。Heizwarte 提前多久提醒你，就取决于这一项。如果不清楚，点“不知道”，Heizwarte 会按暖气片来算。',
        '首页显示现在的天气、用一句话告诉你该做什么的暖气红绿灯，以及接下来三天的预报。在“设置”里可以设定想要的室温和升温时间，点“添加地点”可以添加更多地点。首次访问之后，即使没有网络，Heizwarte 也会显示最后一次的数据。'
      ],
      ja: [
        'Heizwarte を開き、住所を入力するか「現在地を使う」で場所を決めます。現在地はおよそ100 mの単位に丸められます。見つかった場所が正しいか確認し、名前を付けます。',
        '暖房の種類を選びます。ラジエーター、モルタル埋め込み式または乾式の床暖房、床暖房付きヒートポンプ、夜間蓄熱暖房機のいずれかです。これによって Heizwarte がどれだけ早く知らせるかが決まります。わからない場合は「わからない」をタップすると、ラジエーターとして計算します。',
        'ホーム画面には、今の天気、やるべきことを一文で伝える暖房信号、そして今後3日間の予報が表示されます。「設定」では希望の室温と暖まるまでの時間を設定でき、「場所を追加」で場所を増やせます。一度アクセスすれば、ネットにつながっていなくても最後のデータを表示します。'
      ],
      ko: [
        'Heizwarte를 열고 주소를 입력하거나 ‘내 위치 사용’으로 장소를 정합니다. 위치는 약 100 m 단위로 반올림됩니다. 그다음 찾은 장소가 맞는지 확인하고 이름을 붙입니다.',
        '난방 방식을 고릅니다. 라디에이터, 몰탈 속 바닥 난방이나 건식 바닥 난방, 바닥 난방이 딸린 히트펌프, 심야 축열기 가운데 하나입니다. 이에 따라 Heizwarte가 얼마나 일찍 알려 줄지가 정해집니다. 잘 모르겠으면 ‘모르겠음’을 누르세요. 그러면 라디에이터로 계산합니다.',
        '첫 화면에는 지금 날씨, 무엇을 해야 할지 한 문장으로 알려 주는 난방 신호등, 그리고 앞으로 사흘의 예보가 나옵니다. ‘설정’에서 원하는 실내 온도와 데워지는 시간을 정하고, ‘장소 추가’로 장소를 더할 수 있습니다. 처음 한 번 방문한 뒤에는 인터넷 없이도 마지막 데이터를 보여 줍니다.'
      ]
    },
    pitfalls: {
      de: [
        'Die Ampel ist eine Faustregel, keine Norm. Sie kennt das Wetter und deine Heizart, aber nicht dein Haus. Wird es bei dir trotzdem kalt, stell in den Einstellungen längere Aufheizzeiten ein.',
        'Die Vorhersage kommt von Open-Meteo, in Deutschland, Österreich und der Schweiz aus dem Modell ICON des Deutschen Wetterdienstes. Was in zwei Tagen kommt, kann sich noch ändern, „Neu laden“ holt den neuesten Stand.',
        'Deine Adresse geht einmal an die Ortssuche (Photon von komoot), die Wetterdienste bekommen nur auf etwa 100 m gerundete Koordinaten, Open-Meteo dazu die Höhe des Ortes. Die Orte liegen nur im Browser dieses Geräts, wer die Browserdaten löscht, löscht sie mit.'
      ],
      en: [
        'The traffic light is a rule of thumb, not a standard. It knows the weather and your kind of heating, but not your home. If it still gets cold at your place, set longer warm-up times in the settings.',
        'The forecast comes from Open-Meteo, in Germany, Austria and Switzerland from the ICON model of the German Weather Service. What is due in two days can still change, and “Reload” fetches the latest.',
        'Your address goes once to the place search (Photon by komoot), and the weather services only get coordinates rounded to about 100 m, Open-Meteo also gets the elevation of the place. Your places live only in this device’s browser, so clearing the browser data clears them too.'
      ],
      es: [
        'El semáforo es una regla práctica, no una norma. Conoce el tiempo y tu tipo de calefacción, pero no tu casa. Si aun así hace frío en tu casa, pon tiempos de calentamiento más largos en los ajustes.',
        'La previsión viene de Open-Meteo, y en Alemania, Austria y Suiza del modelo ICON del Servicio Meteorológico Alemán. Lo que viene dentro de dos días aún puede cambiar, y «Recargar» trae lo más reciente.',
        'Tu dirección va una sola vez a la búsqueda de lugares (Photon de komoot), y los servicios meteorológicos solo reciben coordenadas redondeadas a unos 100 m, Open-Meteo también la altitud del lugar. Los lugares se guardan solo en el navegador de este dispositivo, así que si borras los datos del navegador, también se borran.'
      ],
      fr: [
        'Le feu tricolore est une règle empirique, pas une norme. Il connaît la météo et votre type de chauffage, mais pas votre logement. S’il fait quand même froid chez vous, réglez des temps de chauffe plus longs dans les réglages.',
        'La prévision vient d’Open-Meteo, et en Allemagne, en Autriche et en Suisse du modèle ICON du service météo allemand. Ce qui est prévu dans deux jours peut encore changer, et « Recharger » récupère la dernière version.',
        'Votre adresse part une seule fois vers la recherche de lieux (Photon de komoot), et les services météo ne reçoivent que des coordonnées arrondies à environ 100 m, Open-Meteo reçoit en plus l’altitude du lieu. Les lieux restent uniquement dans le navigateur de cet appareil, effacer les données du navigateur les efface aussi.'
      ],
      it: [
        'Il semaforo è una regola pratica, non una norma. Conosce il meteo e il tuo tipo di riscaldamento, ma non la tua casa. Se da te fa comunque freddo, imposta tempi di riscaldamento più lunghi nelle impostazioni.',
        'La previsione arriva da Open-Meteo, e in Germania, Austria e Svizzera dal modello ICON del servizio meteorologico tedesco. Quello che arriva fra due giorni può ancora cambiare, e «Ricarica» prende i dati più recenti.',
        'Il tuo indirizzo va una sola volta alla ricerca dei luoghi (Photon di komoot), e i servizi meteo ricevono solo coordinate arrotondate a circa 100 m, Open-Meteo anche l’altitudine del luogo. I luoghi restano solo nel browser di questo dispositivo, quindi se cancelli i dati del browser spariscono anche loro.'
      ],
      nl: [
        'Het stoplicht is een vuistregel, geen norm. Het kent het weer en je soort verwarming, maar niet je huis. Wordt het bij jou toch koud, stel dan in de instellingen langere opwarmtijden in.',
        'De voorspelling komt van Open-Meteo, en in Duitsland, Oostenrijk en Zwitserland van het ICON-model van de Duitse weerdienst. Wat over twee dagen komt, kan nog veranderen, en ‘Opnieuw laden’ haalt de nieuwste stand op.',
        'Je adres gaat één keer naar de plaatszoeker (Photon van komoot), de weerdiensten krijgen alleen coördinaten die op ongeveer 100 m zijn afgerond, Open-Meteo daarnaast de hoogte van de plaats. De plaatsen staan alleen in de browser van dit apparaat, wie de browsergegevens wist, wist ze mee.'
      ],
      pl: [
        'Sygnalizator to reguła kciuka, a nie norma. Zna pogodę i twój rodzaj ogrzewania, ale nie twój dom. Jeśli mimo to robi się u ciebie zimno, ustaw w ustawieniach dłuższe czasy nagrzewania.',
        'Prognoza pochodzi z Open-Meteo, a w Niemczech, Austrii i Szwajcarii z modelu ICON niemieckiej służby meteorologicznej. To, co ma przyjść za dwa dni, może się jeszcze zmienić, a „Odśwież” pobiera najnowsze dane.',
        'Twój adres trafia jeden raz do wyszukiwarki miejsc (Photon od komoot), a serwisy pogodowe dostają tylko współrzędne zaokrąglone do około 100 m, Open-Meteo dodatkowo wysokość miejsca. Miejsca są zapisane tylko w przeglądarce tego urządzenia, więc usunięcie danych przeglądarki usuwa też je.'
      ],
      pt: [
        'O semáforo é uma regra prática, não uma norma. Ele conhece o tempo e o seu tipo de aquecimento, mas não a sua casa. Se mesmo assim ficar frio aí, defina tempos de aquecimento mais longos nas configurações.',
        'A previsão vem do Open-Meteo, e na Alemanha, Áustria e Suíça do modelo ICON do Serviço Meteorológico Alemão. O que vem daqui a dois dias ainda pode mudar, e «Recarregar» busca a versão mais recente.',
        'O seu endereço vai uma única vez para a busca de lugares (Photon, da komoot), e os serviços de meteorologia só recebem coordenadas arredondadas para cerca de 100 m, o Open-Meteo também a altitude do local. Os lugares ficam só no navegador deste aparelho, então apagar os dados do navegador apaga eles também.'
      ],
      tr: [
        'Trafik ışığı bir kural değil, pratik bir ölçüdür. Havayı ve ısıtma türünüzü bilir ama evinizi bilmez. Buna rağmen evinizde soğuk oluyorsa ayarlarda daha uzun ısınma süreleri girin.',
        'Tahmin Open-Meteo’dan gelir, Almanya, Avusturya ve İsviçre’de Alman Meteoroloji Servisi’nin ICON modelinden. İki gün sonrası için olanlar hâlâ değişebilir, “Yeniden yükle” en güncel durumu getirir.',
        'Adresiniz bir kez yer aramasına (komoot’un Photon’u) gider, hava servisleri ise yalnızca yaklaşık 100 m’ye yuvarlanmış koordinatları alır, Open-Meteo ayrıca yerin rakımını alır. Yerler yalnızca bu cihazın tarayıcısında durur, tarayıcı verilerini silen onları da siler.'
      ],
      ru: [
        'Светофор подсказывает по общему правилу, это не норматив. Он знает погоду и ваш тип отопления, но не ваш дом. Если у вас всё равно становится холодно, задайте в настройках более долгое время прогрева.',
        'Прогноз берётся из Open-Meteo, а в Германии, Австрии и Швейцарии из модели ICON Немецкой метеослужбы. То, что ожидается через два дня, ещё может измениться, а «Обновить» загружает свежие данные.',
        'Ваш адрес один раз уходит в поиск мест (Photon от komoot), а метеосервисы получают только координаты, округлённые примерно до 100 м, Open-Meteo ещё и высоту места. Места хранятся только в браузере этого устройства, поэтому при очистке данных браузера они тоже удаляются.'
      ],
      hi: [
        'यह ट्रैफ़िक लाइट एक मोटा अनुमान है, कोई मानक नहीं। यह मौसम और आपकी हीटिंग का प्रकार जानती है, लेकिन आपका घर नहीं। अगर फिर भी आपके यहाँ ठंड हो जाए, तो सेटिंग्स में गर्म होने का समय बढ़ा दें।',
        'पूर्वानुमान Open-Meteo से आता है, और जर्मनी, ऑस्ट्रिया और स्विट्ज़रलैंड में जर्मन मौसम सेवा के ICON मॉडल से। दो दिन बाद का मौसम अभी बदल सकता है, और “फिर से लोड करें” सबसे नई जानकारी लाता है।',
        'आपका पता एक बार जगह खोजने वाली सेवा (komoot का Photon) को जाता है, और मौसम सेवाओं को सिर्फ़ लगभग 100 मीटर तक गोल किए गए निर्देशांक मिलते हैं, Open-Meteo को जगह की ऊँचाई भी। जगहें सिर्फ़ इसी डिवाइस के ब्राउज़र में रहती हैं, इसलिए ब्राउज़र का डेटा मिटाने पर वे भी मिट जाती हैं।'
      ],
      zh: [
        '红绿灯只是经验法则，不是标准。它了解天气和你的暖气类型，但不了解你的房子。如果家里还是冷，就在设置里把升温时间调长一些。',
        '天气预报来自 Open-Meteo，在德国、奥地利和瑞士则来自德国气象局的 ICON 模型。两天后的天气还可能变化，点“重新加载”可以获取最新数据。',
        '你的地址只会发送一次给地点搜索（komoot 的 Photon），气象服务只收到四舍五入到约 100 米的坐标，Open-Meteo 还会收到该地点的海拔。地点只保存在这台设备的浏览器里，清除浏览器数据时它们也会被一起删除。'
      ],
      ja: [
        '信号はあくまで目安で、規格ではありません。天気と暖房の種類は知っていますが、お住まいの建物までは知りません。それでも寒くなるようなら、設定で暖まるまでの時間を長くしてください。',
        '予報は Open-Meteo から取得し、ドイツ、オーストリア、スイスではドイツ気象局の ICON モデルを使います。2日後の予報はまだ変わることがあり、「再読み込み」で最新の状態を取得できます。',
        '住所は場所検索（komoot の Photon）に一度だけ送られ、気象サービスにはおよそ100 m単位に丸めた座標しか渡りません（Open-Meteo にはその場所の標高も渡ります）。場所はこの端末のブラウザーにだけ保存されるので、ブラウザーのデータを消すと一緒に消えます。'
      ],
      ko: [
        '신호등은 어림잡은 기준일 뿐 규정이 아닙니다. 날씨와 난방 방식은 알지만 집 자체는 모릅니다. 그런데도 집이 추워지면 설정에서 데워지는 시간을 더 길게 잡으세요.',
        '예보는 Open-Meteo에서 가져오며, 독일·오스트리아·스위스에서는 독일 기상청의 ICON 모델을 씁니다. 이틀 뒤의 날씨는 아직 바뀔 수 있고, ‘새로 고침’을 누르면 최신 상태를 가져옵니다.',
        '주소는 장소 검색(komoot의 Photon)으로 한 번만 보내지고, 기상 서비스에는 약 100 m 단위로 반올림한 좌표만 전달되고, Open-Meteo에는 그 장소의 고도도 전달됩니다. 장소는 이 기기의 브라우저에만 저장되므로 브라우저 데이터를 지우면 함께 지워집니다.'
      ]
    },
    docs: {
      de: 'https://github.com/Dennismit2n/heizwarte',
      en: 'https://github.com/Dennismit2n/heizwarte',
      es: 'https://github.com/Dennismit2n/heizwarte',
      fr: 'https://github.com/Dennismit2n/heizwarte',
      it: 'https://github.com/Dennismit2n/heizwarte',
      nl: 'https://github.com/Dennismit2n/heizwarte',
      pl: 'https://github.com/Dennismit2n/heizwarte',
      pt: 'https://github.com/Dennismit2n/heizwarte',
      tr: 'https://github.com/Dennismit2n/heizwarte',
      ru: 'https://github.com/Dennismit2n/heizwarte',
      hi: 'https://github.com/Dennismit2n/heizwarte',
      zh: 'https://github.com/Dennismit2n/heizwarte',
      ja: 'https://github.com/Dennismit2n/heizwarte',
      ko: 'https://github.com/Dennismit2n/heizwarte'
    }
  },
  hourbridge: {
    purpose: {
      de: 'Für alle, die wissen wollen, wie spät es woanders ist: Wie viel Uhr ist 14:00 UTC bei uns? Wann muss ich für den Anruf in New York wach sein? Hourbridge rechnet UTC in deutsche Zeit um und zurück, für so viele Orte, wie du brauchst, und sagt dir, wenn die Zeitumstellung den gewohnten Abstand verschiebt. Die Zeitzonenregeln kommen aus deinem Browser, nachgeladen wird nichts.',
      en: 'For anyone who wants to know what time it is somewhere else: what is 14:00 UTC in Germany? When do I need to be awake for the call to New York? Hourbridge converts UTC to German time and back, for as many places as you need, and tells you when a clock change shifts the usual gap. The time zone rules come from your browser, nothing is loaded from elsewhere.',
      es: 'Para quien quiere saber qué hora es en otro sitio: ¿qué hora son las 14:00 UTC en Alemania? ¿A qué hora tengo que estar despierto para la llamada a Nueva York? Hourbridge convierte UTC a hora alemana y al revés, para todos los lugares que necesites, y te avisa cuando un cambio de hora mueve la diferencia de siempre. Las reglas de zonas horarias vienen de tu navegador, no se descarga nada más.',
      fr: 'Pour tous ceux qui veulent savoir quelle heure il est ailleurs : quelle heure fait 14:00 UTC en Allemagne ? À quelle heure faut-il être réveillé pour l’appel à New York ? Hourbridge convertit l’UTC en heure allemande et inversement, pour autant de lieux que nécessaire, et vous prévient quand un changement d’heure décale l’écart habituel. Les règles des fuseaux horaires viennent de votre navigateur, rien n’est téléchargé en plus.',
      it: 'Per chi vuole sapere che ore sono altrove: che ora sono le 14:00 UTC in Germania? A che ora devo essere sveglio per la chiamata a New York? Hourbridge converte UTC nell’ora tedesca e ritorno, per tutti i luoghi che ti servono, e ti avvisa quando un cambio d’ora sposta la differenza solita. Le regole dei fusi orari vengono dal tuo browser, non si scarica nient’altro.',
      nl: 'Voor iedereen die wil weten hoe laat het ergens anders is: hoe laat is 14:00 UTC in Duitsland? Wanneer moet ik wakker zijn voor het gesprek met New York? Hourbridge rekent UTC om naar Duitse tijd en terug, voor zoveel plaatsen als je nodig hebt, en zegt het je als een klokwissel het gewone verschil verschuift. De tijdzoneregels komen uit je browser, er wordt niets bijgeladen.',
      pl: 'Dla każdego, kto chce wiedzieć, która godzina jest gdzie indziej: która to godzina 14:00 UTC w Niemczech? O której muszę wstać na rozmowę z Nowym Jorkiem? Hourbridge przelicza UTC na czas niemiecki i z powrotem, dla tylu miejsc, ilu potrzebujesz, i mówi ci, kiedy zmiana czasu przesuwa zwykłą różnicę. Reguły stref czasowych pochodzą z twojej przeglądarki, nic nie jest dociągane.',
      pt: 'Para quem quer saber que horas são em outro lugar: que horas são 14:00 UTC na Alemanha? A que horas você precisa estar acordado para a chamada com Nova York? O Hourbridge converte UTC para o horário alemão e vice-versa, para quantos lugares você precisar, e avisa quando uma mudança de horário altera a diferença de sempre. As regras de fuso horário vêm do seu navegador, nada mais é baixado.',
      tr: 'Başka bir yerde saatin kaç olduğunu bilmek isteyen herkes için: 14:00 UTC Almanya’da saat kaç? New York’la görüşme için kaçta uyanık olmam gerek? Hourbridge UTC’yi Alman saatine ve geri çevirir, ihtiyacınız olan kadar yer için, ve bir saat değişikliği alışılmış farkı kaydırdığında size söyler. Saat dilimi kuralları tarayıcınızdan gelir, başka bir şey indirilmez.',
      ru: 'Для всех, кто хочет знать, сколько времени в другом месте: сколько будет 14:00 UTC в Германии? Во сколько нужно проснуться для звонка в Нью-Йорк? Hourbridge переводит UTC в немецкое время и обратно, для стольких мест, сколько вам нужно, и предупреждает, когда перевод часов сдвигает привычную разницу. Правила часовых поясов берутся из вашего браузера, ничего не подгружается.',
      hi: 'उन सबके लिए जो जानना चाहते हैं कि कहीं और क्या समय है: 14:00 UTC जर्मनी में कितने बजे होता है? न्यूयॉर्क वाली कॉल के लिए आपको कब जागना होगा? Hourbridge UTC को जर्मन समय में और वापस बदलता है, जितनी जगहें आपको चाहिए उतनी के लिए, और बताता है जब घड़ी बदलने से सामान्य अंतर खिसक जाता है। समय क्षेत्र के नियम आपके ब्राउज़र से आते हैं, कुछ भी अलग से लोड नहीं होता।',
      zh: '适合想知道别处现在几点的人：UTC 14:00 是德国几点？和纽约通电话得几点起床？Hourbridge 在 UTC 和德国时间之间互相换算，地点要几个就加几个，调钟让平常的时差变了时也会告诉你。时区规则来自你的浏览器，不会额外下载任何东西。',
      ja: 'ほかの場所がいま何時かを知りたい人のために。UTC 14:00 はドイツで何時？ニューヨークとの通話には何時に起きればいい？Hourbridge は UTC とドイツ時間を相互に換算し、必要なだけ場所を追加でき、時刻の切り替えでいつもの時差がずれるときは知らせてくれます。タイムゾーンの規則はブラウザーに入っているものを使い、ほかから読み込むものはありません。',
      ko: '다른 곳이 지금 몇 시인지 알고 싶은 분을 위한 도구입니다. UTC 14:00은 독일에서 몇 시일까요? 뉴욕과 통화하려면 몇 시에 일어나야 할까요? Hourbridge는 UTC와 독일 시간을 서로 바꿔 주고, 장소는 필요한 만큼 넣을 수 있으며, 시간 변경 때문에 평소 시차가 달라지면 알려 줍니다. 시간대 규칙은 브라우저에 들어 있는 것을 쓰고, 다른 곳에서 내려받는 것은 없습니다.'
    },
    shots: [
      {
        files: {
          de: ['hourbridge-de.webp', 1440, 927],
          en: ['hourbridge-en.webp', 1440, 927]
        },
        alt: {
          de: 'Hourbridge im Dunkelmodus am 20. März 2027: oben „14:00 UTC ist 15:00 MEZ in Berlin“, darunter Karten für UTC, Berlin, New York und Tokio, jede mit Uhrzeit, Versatz und einer 24-Stunden-Leiste mit grüner Arbeitszeit. New York steht wegen der früheren Umstellung schon auf UTC−4, nur 5 Stunden hinter Berlin.',
          en: 'Hourbridge in dark mode on March 20, 2027: at the top “14:00 UTC is 15:00 CET in Berlin”, below it cards for UTC, Berlin, New York and Tokyo, each with time, offset and a 24-hour bar with working hours in green. Because its clocks changed earlier, New York is already on UTC−4, only 5 hours behind Berlin.',
          es: 'Hourbridge en modo oscuro el 20 de marzo de 2027: arriba la respuesta, 14:00 UTC equivale a 15:00 CET en Berlín, debajo tarjetas para UTC, Berlín, Nueva York y Tokio, cada una con hora, desfase y una barra de 24 horas con el horario laboral en verde. Como cambió la hora antes, Nueva York ya está en UTC−4, solo 5 horas por detrás de Berlín.',
          fr: 'Hourbridge en mode sombre le 20 mars 2027 : en haut la réponse, 14:00 UTC correspond à 15:00 CET à Berlin, en dessous des cartes pour UTC, Berlin, New York et Tokyo, chacune avec l’heure, le décalage et une barre de 24 heures où les heures de bureau sont en vert. Ayant changé d’heure plus tôt, New York est déjà en UTC−4, à seulement 5 heures de Berlin.',
          it: 'Hourbridge in modalità scura il 20 marzo 2027: in alto la risposta, 14:00 UTC corrisponde alle 15:00 CET a Berlino, sotto le schede per UTC, Berlino, New York e Tokyo, ognuna con ora, scarto e una barra di 24 ore con l’orario di lavoro in verde. Avendo cambiato l’ora prima, New York è già su UTC−4, solo 5 ore dietro Berlino.',
          nl: 'Hourbridge in donkere modus op 20 maart 2027: bovenaan het antwoord, 14:00 UTC is 15:00 CET in Berlijn, daaronder kaarten voor UTC, Berlijn, New York en Tokio, elk met tijd, verschil en een balk van 24 uur met de werktijd in groen. Omdat de klok daar eerder is verzet, staat New York al op UTC−4, maar 5 uur achter Berlijn.',
          pl: 'Hourbridge w trybie ciemnym 20 marca 2027: u góry odpowiedź, że 14:00 UTC to 15:00 CET w Berlinie, pod spodem karty dla UTC, Berlina, Nowego Jorku i Tokio, każda z godziną, przesunięciem i paskiem 24 godzin z godzinami pracy na zielono. Nowy Jork zmienił czas wcześniej i jest już na UTC−4, tylko 5 godzin za Berlinem.',
          pt: 'Hourbridge no modo escuro em 20 de março de 2027: no topo a resposta, 14:00 UTC equivale a 15:00 CET em Berlim, embaixo cartões para UTC, Berlim, Nova York e Tóquio, cada um com horário, diferença e uma barra de 24 horas com o horário de trabalho em verde. Como mudou o horário antes, Nova York já está em UTC−4, só 5 horas atrás de Berlim.',
          tr: '20 Mart 2027’de karanlık modda Hourbridge: üstte 14:00 UTC’nin Berlin’de 15:00 CET olduğu cevabı, altında UTC, Berlin, New York ve Tokyo kartları, her birinde saat, fark ve mesai saatleri yeşil olan 24 saatlik bir çubuk. Saatini daha erken değiştirdiği için New York şimdiden UTC−4’te, Berlin’in yalnızca 5 saat gerisinde.',
          ru: 'Hourbridge в тёмном режиме 20 марта 2027 года: вверху ответ, что 14:00 UTC соответствует 15:00 CET в Берлине, ниже карточки для UTC, Берлина, Нью-Йорка и Токио, в каждой время, смещение и полоса на 24 часа с рабочим временем зелёным. Нью-Йорк перевёл часы раньше и уже живёт по UTC−4, всего на 5 часов позади Берлина.',
          hi: '20 मार्च 2027 को डार्क मोड में Hourbridge: ऊपर जवाब कि 14:00 UTC बर्लिन में 15:00 CET है, नीचे UTC, बर्लिन, न्यूयॉर्क और टोक्यो के कार्ड, हर एक में समय, अंतर और 24 घंटे की पट्टी जिसमें काम के घंटे हरे हैं। न्यूयॉर्क ने घड़ी पहले बदली है, इसलिए वह पहले से UTC−4 पर है, बर्लिन से सिर्फ़ 5 घंटे पीछे।',
          zh: '2027 年 3 月 20 日深色模式下的 Hourbridge：顶部给出答案：UTC 14:00 相当于柏林 CET 15:00，下面是 UTC、柏林、纽约和东京的卡片，每张都有时间、时差和一条 24 小时条，工作时间标为绿色。纽约调钟更早，已经是 UTC−4，只比柏林晚 5 小时。',
          ja: '2027年3月20日、ダークモードの Hourbridge。上に UTC 14:00 がベルリンの CET 15:00 にあたるという答え、その下に UTC、ベルリン、ニューヨーク、東京のカードがあり、それぞれ時刻、時差、勤務時間が緑の24時間バーを表示。ニューヨークは先に切り替えたので、すでに UTC−4 で、ベルリンとの差は5時間だけです。',
          ko: '2027년 3월 20일 다크 모드의 Hourbridge. 맨 위에 UTC 14:00이 베를린 CET 15:00이라는 답, 그 아래 UTC, 베를린, 뉴욕, 도쿄 카드가 있고, 각 카드에 시각, 시차, 근무 시간이 초록색인 24시간 막대가 있습니다. 뉴욕은 먼저 시간을 바꿔서 이미 UTC−4이고, 베를린보다 5시간만 늦습니다.'
        }
      }
    ],
    steps: {
      de: [
        'Hourbridge öffnen. Oben steht sofort die Antwort, etwa „14:00 UTC ist 15:00 MEZ in Berlin“, live auf die Sekunde. Sprache und Darstellung stehen ganz oben, darunter das Suchfeld für weitere Orte: „Tokio“, „9am New York“ oder Kürzel wie PST. „Meine Zeitzone“ fügt die Zone deines Geräts hinzu, ohne nach dem Standort zu fragen.',
        'Eine andere Zeit wählst du, indem du an der Zeitleiste eines Orts ziehst, darauf klickst oder die Pfeiltasten nimmst. Alle Uhren laufen mit. Du kannst die Uhrzeit auch direkt in eine Karte tippen, „Jetzt“ springt zurück zur aktuellen Zeit.',
        '„Link kopieren“ merkt sich genau diese Ansicht mit Orten und Uhrzeit, „Zeiten kopieren“ legt sie als Text ab, „In den Kalender“ lädt eine .ics-Datei herunter. Mit dem Haken „Orte auf diesem Gerät merken“ sind deine Orte beim nächsten Öffnen wieder da. Nach dem ersten Besuch läuft Hourbridge auch ohne Netz, und zeigt dein Browser oben „Installieren“, richtet ein Tipp darauf Hourbridge als App ein.'
      ],
      en: [
        'Open Hourbridge. The answer is right at the top, for example “14:00 UTC is 15:00 CET in Berlin”, live to the second. Language and appearance sit at the very top, below them the search field for more places: “Tokyo”, “9am New York” or abbreviations like PST. “My time zone” adds your device’s zone without asking for your location.',
        'To pick another time, drag along a place’s timeline, click on it or use the arrow keys. Every clock moves along. You can also type a time straight into a card, and “Now” jumps back to the current time.',
        '“Copy link” keeps exactly this view with its places and time, “Copy times” puts it on the clipboard as text, “Add to calendar” downloads an .ics file. Check “Remember places on this device” and your places are back the next time you open it. After the first visit Hourbridge also works without a connection, and if your browser shows “Install” at the top, one tap sets Hourbridge up as an app.'
      ],
      es: [
        'Abre Hourbridge. Arriba aparece enseguida la respuesta en una frase, en directo al segundo. El idioma y la apariencia están arriba del todo, debajo el campo de búsqueda para más lugares: «Tokio», «9am Nueva York» o abreviaturas como PST. «Mi zona horaria» añade la zona de tu dispositivo sin pedir tu ubicación.',
        'Para elegir otra hora, arrastra sobre la línea de tiempo de un lugar, haz clic en ella o usa las flechas del teclado. Todos los relojes se mueven a la vez. También puedes escribir la hora directamente en una tarjeta, y «Ahora» vuelve a la hora actual.',
        '«Copiar enlace» guarda exactamente esta vista con lugares y hora, «Copiar horas» la copia como texto, «Añadir al calendario» descarga un archivo .ics. Si marcas «Recordar lugares en este dispositivo», tus lugares vuelven a estar ahí la próxima vez. Tras la primera visita Hourbridge funciona también sin conexión, y si tu navegador muestra «Instalar» arriba, con un toque Hourbridge se instala como app.'
      ],
      fr: [
        'Ouvrez Hourbridge. La réponse s’affiche tout de suite en haut, en une phrase, en direct à la seconde près. La langue et l’apparence sont tout en haut, en dessous le champ de recherche pour d’autres lieux : « Tokyo », « 9am New York » ou des abréviations comme PST. « Mon fuseau » ajoute le fuseau de votre appareil sans demander votre position.',
        'Pour choisir une autre heure, faites glisser la frise d’un lieu, cliquez dessus ou utilisez les flèches du clavier. Toutes les horloges suivent. Vous pouvez aussi taper l’heure directement dans une carte, et « Maintenant » revient à l’heure actuelle.',
        '« Copier le lien » garde exactement cette vue avec les lieux et l’heure, « Copier les heures » la copie en texte, « Ajouter au calendrier » télécharge un fichier .ics. En cochant « Retenir les lieux sur cet appareil », vos lieux sont de nouveau là à la prochaine ouverture. Après la première visite, Hourbridge fonctionne aussi sans connexion, et si votre navigateur affiche « Installer » en haut, un appui installe Hourbridge comme application.'
      ],
      it: [
        'Apri Hourbridge. In alto c’è subito la risposta in una frase, in diretta al secondo. Lingua e aspetto sono proprio in cima, sotto c’è il campo di ricerca per altri luoghi: «Tokyo», «9am New York» o sigle come PST. «Il mio fuso» aggiunge il fuso del tuo dispositivo senza chiedere la posizione.',
        'Per scegliere un’altra ora trascina sulla linea del tempo di un luogo, cliccaci sopra o usa i tasti freccia. Tutti gli orologi si muovono insieme. Puoi anche scrivere l’ora direttamente in una scheda, e «Adesso» torna all’ora attuale.',
        '«Copia link» conserva esattamente questa vista con luoghi e ora, «Copia orari» la copia come testo, «Aggiungi al calendario» scarica un file .ics. Se spunti «Ricorda i luoghi su questo dispositivo», i tuoi luoghi ci sono anche la prossima volta. Dopo la prima visita Hourbridge funziona anche senza rete, e se il browser mostra «Installa» in alto, con un tocco Hourbridge si installa come app.'
      ],
      nl: [
        'Open Hourbridge. Bovenaan staat meteen het antwoord in één zin, live op de seconde. Taal en weergave staan helemaal bovenaan, daaronder het zoekveld voor meer plaatsen: ‘Tokio’, ‘9am New York’ of afkortingen als PST. ‘Mijn tijdzone’ voegt de zone van je apparaat toe zonder naar je locatie te vragen.',
        'Een andere tijd kies je door over de tijdlijn van een plaats te slepen, erop te klikken of de pijltjestoetsen te gebruiken. Alle klokken lopen mee. Je kunt de tijd ook direct in een kaart typen, en ‘Nu’ springt terug naar de huidige tijd.',
        '‘Link kopiëren’ bewaart precies deze weergave met plaatsen en tijd, ‘Tijden kopiëren’ zet hem als tekst klaar, ‘Aan agenda toevoegen’ downloadt een .ics-bestand. Vink je ‘Plaatsen op dit apparaat onthouden’ aan, dan staan je plaatsen er de volgende keer weer. Na het eerste bezoek werkt Hourbridge ook zonder verbinding, en toont je browser bovenaan ‘Installeren’, dan installeer je Hourbridge met één tik als app.'
      ],
      pl: [
        'Otwórz Hourbridge. Na górze od razu widać odpowiedź w jednym zdaniu, na żywo co do sekundy. Język i wygląd są na samej górze, pod nimi pole wyszukiwania kolejnych miejsc: „Tokio”, „9am New York” albo skróty jak PST. „Moja strefa” dodaje strefę twojego urządzenia bez pytania o lokalizację.',
        'Inną godzinę wybierasz, przeciągając po osi czasu miejsca, klikając w nią albo używając strzałek. Wszystkie zegary przesuwają się razem. Godzinę możesz też wpisać prosto w kartę, a „Teraz” wraca do bieżącego czasu.',
        '„Kopiuj link” zapamiętuje dokładnie ten widok z miejscami i godziną, „Kopiuj godziny” kopiuje go jako tekst, „Dodaj do kalendarza” pobiera plik .ics. Gdy zaznaczysz „Zapamiętaj miejsca na tym urządzeniu”, twoje miejsca będą przy następnym otwarciu. Po pierwszej wizycie Hourbridge działa też bez sieci, a jeśli przeglądarka pokazuje u góry „Zainstaluj”, jedno dotknięcie instaluje Hourbridge jako aplikację.'
      ],
      pt: [
        'Abra o Hourbridge. No topo aparece logo a resposta em uma frase, ao vivo até o segundo. O idioma e a aparência ficam bem no topo, embaixo o campo de busca para mais lugares: «Tóquio», «9am Nova York» ou siglas como PST. «Meu fuso» adiciona o fuso do seu dispositivo sem pedir sua localização.',
        'Para escolher outro horário, arraste na linha do tempo de um lugar, clique nela ou use as setas do teclado. Todos os relógios andam juntos. Você também pode digitar o horário direto em um cartão, e «Agora» volta para o horário atual.',
        '«Copiar link» guarda exatamente esta vista com lugares e horário, «Copiar horários» copia como texto, «Adicionar à agenda» baixa um arquivo .ics. Se você marcar «Lembrar lugares neste dispositivo», seus lugares estarão lá da próxima vez. Após a primeira visita o Hourbridge funciona também sem conexão, e se o navegador mostrar «Instalar» no topo, um toque instala o Hourbridge como app.'
      ],
      tr: [
        'Hourbridge’i açın. En üstte hemen tek cümlelik cevap görünür, saniyesi saniyesine canlı. Dil ve görünüm en üstte, altında başka yerler için arama alanı: “Tokyo”, “9am New York” ya da PST gibi kısaltmalar. “Saat dilimim” konumunuzu sormadan cihazınızın saat dilimini ekler.',
        'Başka bir saat seçmek için bir yerin zaman çizelgesinde sürükleyin, üzerine tıklayın ya da ok tuşlarını kullanın. Bütün saatler birlikte kayar. Saati doğrudan bir karta da yazabilirsiniz, “Şimdi” ise şu anki saate döner.',
        '“Bağlantıyı kopyala” tam bu görünümü yerleri ve saatiyle saklar, “Saatleri kopyala” metin olarak kopyalar, “Takvime ekle” bir .ics dosyası indirir. “Yerleri bu cihazda hatırla” işaretliyse yerleriniz bir sonraki açılışta yine oradadır. İlk ziyaretten sonra Hourbridge bağlantı olmadan da çalışır, tarayıcınız üstte “Yükle” gösteriyorsa tek dokunuşla Hourbridge uygulama olarak kurulur.'
      ],
      ru: [
        'Откройте Hourbridge. Вверху сразу виден ответ одной фразой, в реальном времени до секунды. Язык и оформление находятся в самом верху, под ними поле поиска для других мест: «Токио», «9am New York» или сокращения вроде PST. «Мой часовой пояс» добавляет пояс вашего устройства, не спрашивая местоположение.',
        'Чтобы выбрать другое время, потяните шкалу времени любого места, щёлкните по ней или используйте клавиши со стрелками. Все часы двигаются вместе. Время можно ввести и прямо в карточку, а «Сейчас» возвращает к текущему времени.',
        '«Копировать ссылку» сохраняет именно этот вид с местами и временем, «Копировать время» копирует его текстом, «В календарь» скачивает файл .ics. Если отметить «Запомнить места на этом устройстве», ваши места будут на месте при следующем открытии. После первого посещения Hourbridge работает и без сети, а если браузер показывает вверху «Установить», одно касание устанавливает Hourbridge как приложение.'
      ],
      hi: [
        'Hourbridge खोलें। सबसे ऊपर तुरंत एक वाक्य में जवाब दिखता है, सेकंड तक लाइव। भाषा और रूप सबसे ऊपर हैं, उनके नीचे और जगहों के लिए खोज फ़ील्ड: “टोक्यो”, “9am New York” या PST जैसे संक्षिप्त नाम। “मेरा समय क्षेत्र” आपकी लोकेशन पूछे बिना आपके डिवाइस का समय क्षेत्र जोड़ देता है।',
        'कोई दूसरा समय चुनने के लिए किसी जगह की टाइमलाइन पर खींचें, उस पर क्लिक करें या तीर वाली कुंजियाँ इस्तेमाल करें। सारी घड़ियाँ साथ चलती हैं। आप समय सीधे किसी कार्ड में भी टाइप कर सकते हैं, और “अभी” मौजूदा समय पर लौट आता है।',
        '“लिंक कॉपी करें” ठीक यही दृश्य जगहों और समय के साथ सहेजता है, “समय कॉपी करें” इसे टेक्स्ट के रूप में कॉपी करता है, “कैलेंडर में जोड़ें” एक .ics फ़ाइल डाउनलोड करता है। “इस डिवाइस पर जगहें याद रखें” पर निशान लगाने से आपकी जगहें अगली बार भी मौजूद रहती हैं। पहली विज़िट के बाद Hourbridge बिना इंटरनेट के भी चलता है, और अगर आपका ब्राउज़र ऊपर “इंस्टॉल करें” दिखाता है, तो एक टैप से Hourbridge ऐप की तरह इंस्टॉल हो जाता है।'
      ],
      zh: [
        '打开 Hourbridge。最上方马上用一句话给出答案，实时精确到秒。语言和外观在最上方，下面是添加更多地点的搜索框：“东京”、“9am New York”或 PST 之类的缩写。“我的时区”会添加你设备的时区，不会询问你的位置。',
        '想选别的时间，就在某个地点的时间轴上拖动、点击，或者用方向键。所有时钟一起走。也可以直接在卡片里输入时间，“现在”会回到当前时间。',
        '“复制链接”会保存当前这个视图，包括地点和时间；“复制时间”把它复制成文本；“添加到日历”会下载一个 .ics 文件。勾选“在此设备上记住地点”后，下次打开时你的地点还在。首次访问后 Hourbridge 断网也能用；如果浏览器在顶部显示“安装”，点一下就能把 Hourbridge 安装为应用。'
      ],
      ja: [
        'Hourbridge を開きます。いちばん上にすぐ答えが一文で出ます。秒単位でリアルタイムです。言語と表示はいちばん上、その下にほかの場所を追加する検索欄があります。「東京」「9am New York」や PST のような略称も使えます。「自分のタイムゾーン」は位置情報をたずねずに、端末のタイムゾーンを追加します。',
        '別の時刻にするには、場所のタイムラインをドラッグするか、クリックするか、矢印キーを使います。すべての時計が一緒に動きます。カードに時刻を直接入力することもでき、「現在」で今の時刻に戻ります。',
        '「リンクをコピー」はこの表示を場所と時刻ごと保存し、「時刻をコピー」はテキストとしてコピーし、「カレンダーに追加」は .ics ファイルをダウンロードします。「この端末で場所を記憶」にチェックを入れると、次に開いたときも場所が残っています。初回アクセス後はネットがなくても動き、ブラウザーの上部に「インストール」が出ていれば、タップひとつで Hourbridge をアプリとしてインストールできます。'
      ],
      ko: [
        'Hourbridge를 엽니다. 맨 위에 바로 한 문장으로 답이 나오고, 초 단위로 실시간입니다. 언어와 화면 모드는 맨 위에 있고, 그 아래에 장소를 더 넣는 검색창이 있습니다. ‘도쿄’, ‘9am New York’ 또는 PST 같은 약어도 됩니다. ‘내 시간대’는 위치를 묻지 않고 기기의 시간대를 추가합니다.',
        '다른 시간을 고르려면 장소의 타임라인을 끌거나, 클릭하거나, 화살표 키를 쓰세요. 모든 시계가 함께 움직입니다. 카드에 시간을 바로 입력할 수도 있고, ‘지금’을 누르면 현재 시간으로 돌아갑니다.',
        '‘링크 복사’는 지금 이 화면을 장소와 시간 그대로 저장하고, ‘시간 복사’는 텍스트로 복사하며, ‘캘린더에 추가’는 .ics 파일을 내려받습니다. ‘이 기기에 장소 기억’을 체크하면 다음에 열 때도 장소가 남아 있습니다. 첫 방문 후에는 인터넷 없이도 작동하고, 브라우저 위쪽에 ‘설치’가 보이면 한 번 눌러 Hourbridge를 앱으로 설치할 수 있습니다.'
      ]
    },
    pitfalls: {
      de: [
        'Im März fehlt eine Stunde, im Oktober gibt es eine doppelt. Liegt deine Zeit in der Lücke, zeigt Hourbridge die Uhrzeit nach dem Sprung. Bei der doppelten Stunde wählst du mit „Zweites Mal zeigen“, welche gemeint ist.',
        'USA und Europa stellen an verschiedenen Tagen um. In diesen Wochen liegen etwa Berlin und New York 5 statt 6 Stunden auseinander. Hourbridge warnt davor, prüf Termine in dieser Zeit trotzdem lieber zweimal.',
        'Die Zeitzonenregeln kommen aus deinem Browser. Ändert ein Land seine Regeln, kennt ein lange nicht aktualisierter Browser sie noch nicht. Ein Update behebt das.',
        'Die grün unterstrichene Arbeitszeit ist eine Faustregel: 9 bis 17 Uhr Ortszeit.',
        'Ohne Haken stehen deine Orte nur im Link, nicht auf dem Gerät. Gemerkte Orte liegen nur im Browser dieses Geräts. Wer die Browserdaten löscht, löscht sie mit, und ein anderes Gerät sieht sie nicht. Ein geteilter Link nimmt die Orte dagegen mit.'
      ],
      en: [
        'In March an hour goes missing, in October one happens twice. If your time falls into the gap, Hourbridge shows the time after the jump. For the repeated hour, “Show the second one” lets you pick which one you mean.',
        'The US and Europe change their clocks on different days. In those weeks Berlin and New York, for example, are 5 hours apart instead of 6. Hourbridge warns you, but double-check appointments in that period anyway.',
        'The time zone rules come from your browser. When a country changes its rules, a browser that has not been updated in a long time does not know them yet. An update fixes that.',
        'The working hours underlined in green are a rule of thumb: 9 to 5 local time.',
        'Without the check mark your places live only in the link, not on the device. Remembered places live only in this device’s browser. Clearing the browser data clears them too, and another device does not see them. A shared link, on the other hand, carries the places with it.'
      ],
      es: [
        'En marzo falta una hora y en octubre una se repite. Si tu hora cae en el hueco, Hourbridge muestra la hora después del salto. En la hora repetida eliges con «Mostrar la segunda» cuál quieres decir.',
        'EE. UU. y Europa cambian la hora en días distintos. En esas semanas, por ejemplo, Berlín y Nueva York están a 5 horas en lugar de 6. Hourbridge te avisa, pero revisa dos veces las citas de esas fechas.',
        'Las reglas de zonas horarias vienen de tu navegador. Si un país cambia sus reglas, un navegador que lleva mucho sin actualizarse aún no las conoce. Una actualización lo arregla.',
        'El horario laboral subrayado en verde es una regla práctica: de 9 a 17 h, hora local.',
        'Sin la casilla marcada, tus lugares solo están en el enlace, no en el dispositivo. Los lugares recordados solo están en el navegador de este dispositivo. Si borras los datos del navegador, se borran también, y otro dispositivo no los ve. Un enlace compartido, en cambio, lleva los lugares consigo.'
      ],
      fr: [
        'En mars, une heure manque, en octobre, une heure se répète. Si votre heure tombe dans le trou, Hourbridge affiche l’heure après le saut. Pour l’heure en double, « Afficher la seconde » vous permet de choisir laquelle vous voulez dire.',
        'Les États-Unis et l’Europe changent d’heure à des dates différentes. Pendant ces semaines, Berlin et New York, par exemple, ont 5 heures d’écart au lieu de 6. Hourbridge vous prévient, vérifiez quand même deux fois les rendez-vous de cette période.',
        'Les règles des fuseaux horaires viennent de votre navigateur. Quand un pays change ses règles, un navigateur pas mis à jour depuis longtemps ne les connaît pas encore. Une mise à jour règle le problème.',
        'Les heures de bureau soulignées en vert sont une règle empirique : de 9 h à 17 h, heure locale.',
        'Sans la case cochée, vos lieux ne sont que dans le lien, pas sur l’appareil. Les lieux retenus restent uniquement dans le navigateur de cet appareil. Effacer les données du navigateur les efface aussi, et un autre appareil ne les voit pas. Un lien partagé, en revanche, emporte les lieux avec lui.'
      ],
      it: [
        'A marzo manca un’ora, a ottobre una si ripete. Se la tua ora cade nel buco, Hourbridge mostra l’ora dopo il salto. Per l’ora doppia scegli con «Mostra la seconda» quale intendi.',
        'Stati Uniti ed Europa cambiano l’ora in giorni diversi. In quelle settimane, per esempio, Berlino e New York sono a 5 ore invece di 6. Hourbridge ti avvisa, ma controlla comunque due volte gli appuntamenti di quel periodo.',
        'Le regole dei fusi orari vengono dal tuo browser. Se un paese cambia le sue regole, un browser non aggiornato da tanto non le conosce ancora. Un aggiornamento risolve.',
        'L’orario di lavoro sottolineato in verde è una regola pratica: dalle 9 alle 17, ora locale.',
        'Senza la spunta i tuoi luoghi stanno solo nel link, non sul dispositivo. I luoghi ricordati stanno solo nel browser di questo dispositivo. Chi cancella i dati del browser cancella anche loro, e un altro dispositivo non li vede. Un link condiviso, invece, porta con sé i luoghi.'
      ],
      nl: [
        'In maart ontbreekt een uur, in oktober komt er een twee keer voor. Valt je tijd in het gat, dan toont Hourbridge de tijd na de sprong. Bij het dubbele uur kies je met ‘Tweede keer tonen’ welke je bedoelt.',
        'De VS en Europa verzetten de klok op verschillende dagen. In die weken liggen Berlijn en New York bijvoorbeeld 5 in plaats van 6 uur uit elkaar. Hourbridge waarschuwt je, controleer afspraken in die periode toch maar twee keer.',
        'De tijdzoneregels komen uit je browser. Verandert een land zijn regels, dan kent een browser die lang niet is bijgewerkt ze nog niet. Een update lost dat op.',
        'De groen onderstreepte werktijd is een vuistregel: 9 tot 17 uur lokale tijd.',
        'Zonder vinkje staan je plaatsen alleen in de link, niet op het apparaat. Onthouden plaatsen staan alleen in de browser van dit apparaat. Wie de browsergegevens wist, wist ze mee, en een ander apparaat ziet ze niet. Een gedeelde link neemt de plaatsen juist wel mee.'
      ],
      pl: [
        'W marcu brakuje godziny, w październiku jedna powtarza się dwa razy. Jeśli twoja godzina wypada w luce, Hourbridge pokazuje czas po przeskoku. Przy podwójnej godzinie przyciskiem „Pokaż drugą” wybierasz, o którą chodzi.',
        'USA i Europa zmieniają czas w różne dni. W tych tygodniach na przykład Berlin i Nowy Jork dzieli 5 zamiast 6 godzin. Hourbridge ostrzega, ale terminy z tego okresu i tak lepiej sprawdź dwa razy.',
        'Reguły stref czasowych pochodzą z twojej przeglądarki. Gdy jakiś kraj zmienia reguły, przeglądarka dawno nieaktualizowana jeszcze ich nie zna. Aktualizacja to naprawia.',
        'Godziny pracy podkreślone na zielono to reguła kciuka: od 9 do 17 czasu lokalnego.',
        'Bez zaznaczenia twoje miejsca są tylko w linku, nie na urządzeniu. Zapamiętane miejsca są tylko w przeglądarce tego urządzenia. Kto usunie dane przeglądarki, usunie i je, a inne urządzenie ich nie widzi. Udostępniony link za to zabiera miejsca ze sobą.'
      ],
      pt: [
        'Em março falta uma hora, em outubro uma se repete. Se o seu horário cair no buraco, o Hourbridge mostra o horário depois do salto. Na hora repetida, você escolhe com «Mostrar a segunda» qual quer dizer.',
        'Os EUA e a Europa mudam o horário em dias diferentes. Nessas semanas, por exemplo, Berlim e Nova York ficam 5 horas de diferença em vez de 6. O Hourbridge avisa, mas confira duas vezes os compromissos desse período.',
        'As regras de fuso horário vêm do seu navegador. Se um país muda suas regras, um navegador sem atualização há muito tempo ainda não as conhece. Uma atualização resolve.',
        'O horário de trabalho sublinhado em verde é uma regra prática: das 9 às 17 h, hora local.',
        'Sem a caixa marcada, seus lugares ficam só no link, não no dispositivo. Os lugares lembrados ficam só no navegador deste dispositivo. Se você apagar os dados do navegador, eles somem junto, e outro dispositivo não os vê. Já um link compartilhado leva os lugares junto.'
      ],
      tr: [
        'Mart’ta bir saat eksik, Ekim’de bir saat iki kez yaşanır. Saatiniz bu boşluğa düşerse Hourbridge sıçramadan sonraki saati gösterir. İki kez yaşanan saatte hangisini kastettiğinizi “İkincisini göster” ile seçersiniz.',
        'ABD ve Avrupa saatlerini farklı günlerde değiştirir. Bu haftalarda örneğin Berlin ile New York arasında 6 değil 5 saat fark olur. Hourbridge sizi uyarır, yine de o dönemdeki randevuları iki kez kontrol edin.',
        'Saat dilimi kuralları tarayıcınızdan gelir. Bir ülke kurallarını değiştirdiğinde, uzun süredir güncellenmemiş bir tarayıcı bunları henüz bilmez. Bir güncelleme bunu düzeltir.',
        'Yeşil altı çizili mesai saatleri pratik bir ölçüdür: yerel saatle 9 ile 17 arası.',
        'İşaret yoksa yerleriniz yalnızca bağlantıda durur, cihazda değil. Hatırlanan yerler yalnızca bu cihazın tarayıcısında durur. Tarayıcı verilerini silen onları da siler, başka bir cihaz da onları görmez. Paylaşılan bir bağlantı ise yerleri yanında götürür.'
      ],
      ru: [
        'В марте пропадает один час, в октябре один час повторяется. Если ваше время попадает в пропуск, Hourbridge показывает время после скачка. Для повторяющегося часа кнопкой «Показать второй раз» вы выбираете, какой имеется в виду.',
        'США и Европа переводят часы в разные дни. В эти недели, например, между Берлином и Нью-Йорком 5 часов разницы вместо 6. Hourbridge предупреждает об этом, но встречи в этот период всё же лучше проверить дважды.',
        'Правила часовых поясов берутся из вашего браузера. Если страна меняет свои правила, браузер, который давно не обновлялся, их ещё не знает. Обновление это исправляет.',
        'Рабочее время, подчёркнутое зелёным, это общее правило: с 9 до 17 по местному времени.',
        'Без галочки ваши места хранятся только в ссылке, а не на устройстве. Запомненные места хранятся только в браузере этого устройства. Если удалить данные браузера, удалятся и они, а другое устройство их не видит. Зато ссылка, которой вы поделились, переносит места с собой.'
      ],
      hi: [
        'मार्च में एक घंटा गायब होता है, अक्टूबर में एक घंटा दो बार आता है। अगर आपका समय इस खाली जगह में पड़ता है, तो Hourbridge छलांग के बाद का समय दिखाता है। दोहराए गए घंटे में “दूसरी बार दिखाएँ” से आप चुनते हैं कि कौन-सा मतलब है।',
        'अमेरिका और यूरोप अलग-अलग दिन घड़ी बदलते हैं। उन हफ़्तों में, जैसे, बर्लिन और न्यूयॉर्क के बीच 6 की जगह 5 घंटे का अंतर होता है। Hourbridge चेतावनी देता है, फिर भी उस समय की मीटिंग दो बार जाँच लें।',
        'समय क्षेत्र के नियम आपके ब्राउज़र से आते हैं। कोई देश अपने नियम बदले, तो लंबे समय से अपडेट न हुआ ब्राउज़र उन्हें अभी नहीं जानता। अपडेट करने से यह ठीक हो जाता है।',
        'हरे रंग से रेखांकित काम के घंटे एक मोटा नियम हैं: स्थानीय समय से 9 से 17 बजे तक।',
        'निशान के बिना आपकी जगहें सिर्फ़ लिंक में रहती हैं, डिवाइस पर नहीं। याद रखी गई जगहें सिर्फ़ इसी डिवाइस के ब्राउज़र में रहती हैं। ब्राउज़र का डेटा मिटाने पर वे भी मिट जाती हैं, और दूसरा डिवाइस उन्हें नहीं देखता। साझा किया गया लिंक जगहों को अपने साथ ले जाता है।'
      ],
      zh: [
        '三月会少一小时，十月有一小时会出现两次。如果你选的时间落在空缺里，Hourbridge 会显示跳过之后的时间。遇到重复的那一小时，用“显示第二次”选你指的是哪一次。',
        '美国和欧洲在不同的日子调钟。那几周里，比如柏林和纽约只差 5 小时，而不是 6 小时。Hourbridge 会提醒你，但这段时间的约会最好再核对一遍。',
        '时区规则来自你的浏览器。某个国家改了规则时，很久没更新的浏览器还不知道。更新一下就好。',
        '绿色下划线标出的工作时间只是个大概：当地时间 9 点到 17 点。',
        '不勾选时，你的地点只在链接里，不在设备上。记住的地点只保存在这台设备的浏览器里。清除浏览器数据会把它们一起删掉，别的设备也看不到。分享出去的链接则会带上这些地点。'
      ],
      ja: [
        '3月には1時間が抜け、10月には1時間が2回あります。選んだ時刻が抜けた時間に入ると、Hourbridge は切り替え後の時刻を表示します。2回ある時間では「2 回目を表示」でどちらの意味かを選びます。',
        'アメリカとヨーロッパは別々の日に時刻を切り替えます。その数週間は、たとえばベルリンとニューヨークの差が6時間ではなく5時間になります。Hourbridge は警告しますが、その時期の予定は念のため二度確認してください。',
        'タイムゾーンの規則はブラウザーから来ます。ある国が規則を変えると、長く更新していないブラウザーはまだそれを知りません。更新すれば直ります。',
        '緑の下線の勤務時間は目安です。現地時間の9時から17時です。',
        'チェックを入れないと、場所はリンクの中だけにあり、端末には残りません。記憶した場所はこの端末のブラウザーの中だけにあります。ブラウザーのデータを消すと一緒に消え、ほかの端末からは見えません。一方、共有したリンクは場所ごと伝わります。'
      ],
      ko: [
        '3월에는 한 시간이 빠지고, 10월에는 한 시간이 두 번 옵니다. 고른 시간이 빠진 구간에 들어가면 Hourbridge는 건너뛴 뒤의 시간을 보여 줍니다. 두 번 오는 시간에서는 ‘두 번째 보기’로 어느 쪽인지 고릅니다.',
        '미국과 유럽은 서로 다른 날 시간을 바꿉니다. 그 몇 주 동안은 예를 들어 베를린과 뉴욕의 차이가 6시간이 아니라 5시간입니다. Hourbridge가 경고하지만, 그 기간의 일정은 한 번 더 확인하세요.',
        '시간대 규칙은 브라우저에서 옵니다. 어떤 나라가 규칙을 바꾸면, 오래 업데이트하지 않은 브라우저는 아직 모릅니다. 업데이트하면 해결됩니다.',
        '초록 밑줄로 표시된 근무 시간은 대략적인 기준입니다. 현지 시간 9시부터 17시까지입니다.',
        '체크하지 않으면 장소는 링크에만 있고 기기에는 남지 않습니다. 기억한 장소는 이 기기의 브라우저에만 있습니다. 브라우저 데이터를 지우면 함께 지워지고, 다른 기기에서는 보이지 않습니다. 반면 공유한 링크는 장소를 함께 전합니다.'
      ]
    },
    docs: {
      de: 'https://github.com/Dennismit2n/hourbridge/blob/main/README.de.md',
      en: 'https://github.com/Dennismit2n/hourbridge/blob/main/README.md',
      es: 'https://github.com/Dennismit2n/hourbridge/blob/main/README.md',
      fr: 'https://github.com/Dennismit2n/hourbridge/blob/main/README.md',
      it: 'https://github.com/Dennismit2n/hourbridge/blob/main/README.md',
      nl: 'https://github.com/Dennismit2n/hourbridge/blob/main/README.md',
      pl: 'https://github.com/Dennismit2n/hourbridge/blob/main/README.md',
      pt: 'https://github.com/Dennismit2n/hourbridge/blob/main/README.md',
      tr: 'https://github.com/Dennismit2n/hourbridge/blob/main/README.md',
      ru: 'https://github.com/Dennismit2n/hourbridge/blob/main/README.md',
      hi: 'https://github.com/Dennismit2n/hourbridge/blob/main/README.md',
      zh: 'https://github.com/Dennismit2n/hourbridge/blob/main/README.md',
      ja: 'https://github.com/Dennismit2n/hourbridge/blob/main/README.md',
      ko: 'https://github.com/Dennismit2n/hourbridge/blob/main/README.md'
    }
  },
  kugelblitz: {
    purpose: {
      de: 'Für alle, die zwischendurch eine Runde Flipper spielen wollen, ohne etwas zu installieren. Kugelblitz ist ein ganzer Tisch auf einem Bildschirm: Abschussrampe, zwei Flipper, drei Bumper, Ziele und in der Mitte die Zündkammer, die startet, was gerade leuchtet. Fünf Missionen bringen dich durch sechs Ränge bis zum Multiball. Es läuft im Browser am Rechner, am Handy und am Tablet, ohne Ton und ohne Blitze. Dein Browser merkt sich nur deine Einstellungen und deine Bestenliste.',
      en: 'For anyone who wants a quick round of pinball without installing anything. Kugelblitz is a whole table on one screen: the plunger lane, two flippers, three bumpers, targets and, in the middle, the Chamber, which starts whatever is lit. Five missions take you through six ranks up to the multiball. It runs in the browser on computers, phones and tablets, with no sound and no flashes. Your browser only remembers your settings and your high scores.',
      es: 'Para quien quiere echar una partida de pinball sin instalar nada. Kugelblitz es una mesa entera en una sola pantalla: el carril de lanzamiento, dos flippers, tres bumpers, dianas y, en el centro, la Cámara, que pone en marcha lo que esté encendido. Cinco misiones te llevan por seis rangos hasta la multibola. Funciona en el navegador del ordenador, del móvil y de la tableta, sin sonido y sin destellos. Tu navegador solo recuerda tus ajustes y tus mejores puntuaciones.',
      fr: 'Pour tous ceux qui veulent faire une partie de flipper sans rien installer. Kugelblitz est une table entière sur un seul écran : le couloir de lancement, deux flippers, trois bumpers, des cibles et, au milieu, la Chambre, qui déclenche ce qui est allumé. Cinq missions vous font passer par six rangs jusqu’à la multibille. Il tourne dans le navigateur, sur ordinateur, téléphone et tablette, sans son et sans flash. Votre navigateur ne retient que vos réglages et vos meilleurs scores.',
      it: 'Per chi vuole fare una partita a flipper senza installare niente. Kugelblitz è un tavolo intero su un solo schermo: la corsia di lancio, due flipper, tre bumper, bersagli e, al centro, la Camera, che avvia ciò che è acceso. Cinque missioni ti portano attraverso sei gradi fino al multiball. Funziona nel browser su computer, telefono e tablet, senza audio e senza lampi. Il tuo browser ricorda solo le tue impostazioni e la tua classifica.',
      nl: 'Voor iedereen die tussendoor een potje wil flipperen zonder iets te installeren. Kugelblitz is een hele kast op één scherm: de schietbaan, twee flippers, drie bumpers, doelen en in het midden de ontstekingskamer, die start wat er brandt. Vijf missies brengen je via zes rangen tot aan de multiball. Het draait in de browser op computer, telefoon en tablet, zonder geluid en zonder flitsen. Je browser onthoudt alleen je instellingen en je topscores.',
      pl: 'Dla każdego, kto chce między jednym a drugim zagrać w pinball bez instalowania czegokolwiek. Kugelblitz to cały stół na jednym ekranie: tor wyrzutni, dwa flippery, trzy bumpery, cele, a pośrodku komora zapłonu, która uruchamia to, co akurat świeci. Pięć misji prowadzi cię przez sześć rang aż do multiballa. Działa w przeglądarce na komputerze, telefonie i tablecie, bez dźwięku i bez błysków. Twoja przeglądarka zapamiętuje tylko twoje ustawienia i najlepsze wyniki.',
      pt: 'Para quem quer jogar uma partida de pinball sem instalar nada. O Kugelblitz é uma mesa inteira em uma só tela: a pista de lançamento, dois flippers, três bumpers, alvos e, no centro, a Câmara, que ativa o que estiver aceso. Cinco missões levam você por seis níveis até a multibola. Funciona no navegador do computador, do celular e do tablet, sem som e sem flashes. Seu navegador guarda apenas as suas configurações e o seu ranking.',
      tr: 'Bir şey kurmadan arada bir pinball oynamak isteyen herkes için. Kugelblitz tek ekranda koca bir masa: atış şeridi, iki flipper, üç bumper, hedefler ve ortada, o an yanan şeyi başlatan Ateşleme Odası. Beş görev sizi altı rütbeden geçirip multiball’a kadar götürür. Bilgisayarda, telefonda ve tablette tarayıcıda çalışır, ses yok, flaş yok. Tarayıcınız yalnızca ayarlarınızı ve en iyi skorlarınızı hatırlar.',
      ru: 'Для всех, кто хочет между делом сыграть в пинбол, ничего не устанавливая. Kugelblitz представляет собой целый стол на одном экране: пусковая дорожка, два флиппера, три бампера, мишени, а посередине камера зажигания, которая запускает то, что сейчас горит. Пять миссий ведут вас через шесть рангов до мультибола. Работает в браузере на компьютере, телефоне и планшете, без звука и без вспышек. Браузер запоминает только ваши настройки и таблицу рекордов.',
      hi: 'उन सबके लिए जो बिना कुछ इंस्टॉल किए बीच-बीच में पिनबॉल का एक दौर खेलना चाहते हैं। Kugelblitz एक ही स्क्रीन पर पूरी टेबल है: लॉन्च लेन, दो फ़्लिपर, तीन बंपर, टारगेट और बीच में प्रज्वलन कक्ष, जो उस समय जो जल रहा हो उसे शुरू करता है। पाँच मिशन आपको छह रैंक से होते हुए मल्टीबॉल तक ले जाते हैं। यह कंप्यूटर, फ़ोन और टैबलेट पर ब्राउज़र में चलता है, बिना आवाज़ और बिना चमक के। आपका ब्राउज़र सिर्फ़ आपकी सेटिंग्स और आपके सर्वश्रेष्ठ स्कोर याद रखता है।',
      zh: '适合想随手玩一局弹珠台、又不想安装任何东西的人。Kugelblitz 把整张球台放在一个屏幕上：发射道、两个挡板、三个弹柱、目标，中间是点火室，它会启动当前亮着的东西。五个任务带你经过六个等级，一直到多球。它在电脑、手机和平板的浏览器里运行，没有声音，也没有闪光。浏览器只会记住你的设置和你的排行榜。',
      ja: '何もインストールせずに、ちょっとピンボールを1ゲーム遊びたい人のために。Kugelblitz は1画面に台をまるごと収めています。発射レーン、フリッパー2本、バンパー3つ、ターゲット、そして中央には、いま光っているものを始動させる点火室。5つのミッションで6つのランクを上がり、マルチボールまで進みます。パソコン、スマホ、タブレットのブラウザで動き、音も点滅もありません。ブラウザが覚えているのは、あなたの設定とハイスコアだけです。',
      ko: '아무것도 설치하지 않고 틈틈이 핀볼 한 판을 하고 싶은 분을 위한 게임입니다. Kugelblitz는 화면 하나에 테이블 전체를 담았습니다. 발사 레인, 플리퍼 두 개, 범퍼 세 개, 타깃, 그리고 가운데에는 지금 켜져 있는 것을 시작하는 점화실이 있습니다. 미션 다섯 개를 거치며 등급 여섯 개를 올라 멀티볼까지 갑니다. 컴퓨터, 휴대폰, 태블릿의 브라우저에서 작동하며 소리도 번쩍임도 없습니다. 브라우저는 설정과 순위표만 기억합니다.'
    },
    shots: [
      {
        files: {
          de: ['kugelblitz-de.webp', 1440, 900],
          en: ['kugelblitz-en.webp', 1440, 900]
        },
        alt: {
          de: 'Kugelblitz am Rechner während des Multiballs: in der Mitte der dunkelviolette Flippertisch mit zwei Kugeln, drei Bumpern mit Goldring und dem Band „Jackpot: 50.000“, links die Kacheln für Punkte, Kugel, Rang, Mission und Bonus, rechts Bestenliste, Einstellungen und Tasten.',
          en: 'Kugelblitz on a computer during multiball: in the middle the dark violet pinball table with two balls, three bumpers with gold rings and the banner “Jackpot: 50,000”, on the left the tiles for score, ball, rank, mission and bonus, on the right high scores, settings and keys.',
          es: 'Kugelblitz en el ordenador durante la multibola: en el centro la mesa violeta oscura con dos bolas, tres bumpers con anillo dorado y el letrero «Jackpot: 50,000», a la izquierda las tarjetas de puntos, bola, rango, misión y bonus, a la derecha mejores puntuaciones, ajustes y teclas. La interfaz de la imagen está en inglés.',
          fr: 'Kugelblitz sur ordinateur pendant la multibille : au milieu la table violet foncé avec deux billes, trois bumpers cerclés d’or et le bandeau « Jackpot: 50,000 », à gauche les tuiles des points, de la bille, du rang, de la mission et du bonus, à droite meilleurs scores, réglages et touches. L’interface de l’image est en anglais.',
          it: 'Kugelblitz sul computer durante il multiball: al centro il tavolo viola scuro con due palline, tre bumper con anello dorato e la scritta «Jackpot: 50,000», a sinistra le schede di punti, pallina, grado, missione e bonus, a destra classifica, impostazioni e tasti. L’interfaccia nell’immagine è in inglese.',
          nl: 'Kugelblitz op de computer tijdens de multiball: in het midden de donkerpaarse kast met twee ballen, drie bumpers met een gouden ring en de banner ‘Jackpot: 50,000’, links de tegels voor punten, bal, rang, missie en bonus, rechts topscores, instellingen en toetsen. De interface in de afbeelding is Engels.',
          pl: 'Kugelblitz na komputerze podczas multiballa: pośrodku ciemnofioletowy stół z dwiema kulkami, trzema bumperami w złotych obręczach i napisem „Jackpot: 50,000”, po lewej kafelki z punktami, kulką, rangą, misją i bonusem, po prawej najlepsze wyniki, ustawienia i klawisze. Interfejs na obrazku jest po angielsku.',
          pt: 'O Kugelblitz no computador durante a multibola: no centro a mesa roxo-escura com duas bolas, três bumpers com anel dourado e a faixa «Jackpot: 50,000», à esquerda os cartões de pontos, bola, nível, missão e bônus, à direita ranking, configurações e teclas. A interface na imagem está em inglês.',
          tr: 'Multiball sırasında bilgisayarda Kugelblitz: ortada iki toplu, altın halkalı üç bumperlı koyu mor masa ve “Jackpot: 50,000” şeridi, solda puan, top, rütbe, görev ve bonus kutuları, sağda en iyi skorlar, ayarlar ve tuşlar. Görseldeki arayüz İngilizcedir.',
          ru: 'Kugelblitz на компьютере во время мультибола: в центре тёмно-фиолетовый стол с двумя шарами, тремя бамперами в золотых кольцах и надписью «Jackpot: 50,000», слева плитки с очками, шаром, рангом, миссией и бонусом, справа рекорды, настройки и клавиши. Интерфейс на снимке на английском.',
          hi: 'मल्टीबॉल के दौरान कंप्यूटर पर Kugelblitz: बीच में गहरे बैंगनी रंग की टेबल, जिस पर दो गेंदें, सुनहरे छल्ले वाले तीन बंपर और “Jackpot: 50,000” वाली पट्टी है, बाईं ओर अंक, गेंद, रैंक, मिशन और बोनस की टाइलें, दाईं ओर सर्वश्रेष्ठ स्कोर, सेटिंग्स और कुंजियाँ। चित्र में इंटरफ़ेस अंग्रेज़ी में है।',
          zh: '电脑上多球进行中的 Kugelblitz：中间是深紫色球台，上面有两颗球、三个带金环的弹柱和“Jackpot: 50,000”横幅，左边是得分、球、等级、任务和奖励卡片，右边是排行榜、设置和按键。图中界面为英文。',
          ja: 'マルチボール中のパソコン版 Kugelblitz。中央に濃い紫の台があり、ボール2つ、金の輪の付いたバンパー3つ、「Jackpot: 50,000」の帯。左にスコア、ボール、ランク、ミッション、ボーナスのタイル、右にハイスコア、設定、キー。画像の画面は英語です。',
          ko: '멀티볼 중인 컴퓨터 화면의 Kugelblitz. 가운데에 짙은 보라색 테이블이 있고 볼 두 개, 금색 고리가 달린 범퍼 세 개, ‘Jackpot: 50,000’ 띠가 보입니다. 왼쪽에는 점수, 볼, 등급, 미션, 보너스 타일, 오른쪽에는 순위표, 설정, 키가 있습니다. 그림 속 화면은 영어입니다.'
        }
      },
      {
        files: {
          de: ['kugelblitz-handy-de.webp', 780, 1688],
          en: ['kugelblitz-handy-en.webp', 780, 1688]
        },
        alt: {
          de: 'Kugelblitz auf dem Handy: oben Punkte, Kugel 1 von 3 und der Rang, darunter der Tisch über die ganze Breite mit dem Band zum neuen Rang, dann vier Knöpfe zum Schubsen nach links, oben und rechts und für Pause, ganz unten die Kachel mit den Punkten.',
          en: 'Kugelblitz on a phone: at the top score, ball 1 of 3 and the rank, below it the table across the full width with the banner for the new rank, then four buttons to nudge left, up and right and to pause, and at the very bottom the score tile.',
          es: 'Kugelblitz en el móvil: arriba los puntos, la bola 1 de 3 y el rango, debajo la mesa a todo lo ancho con el letrero del nuevo rango, luego cuatro botones para empujar a la izquierda, arriba y a la derecha y para pausar, y abajo del todo la tarjeta de puntos. La interfaz de la imagen está en inglés.',
          fr: 'Kugelblitz sur téléphone : en haut les points, la bille 1 sur 3 et le rang, en dessous la table sur toute la largeur avec le bandeau du nouveau rang, puis quatre boutons pour secouer à gauche, en haut et à droite et pour la pause, et tout en bas la tuile des points. L’interface de l’image est en anglais.',
          it: 'Kugelblitz sul telefono: in alto punti, pallina 1 di 3 e grado, sotto il tavolo a tutta larghezza con la scritta del nuovo grado, poi quattro pulsanti per la spinta a sinistra, in alto e a destra e per la pausa, e in fondo la scheda dei punti. L’interfaccia nell’immagine è in inglese.',
          nl: 'Kugelblitz op de telefoon: bovenaan punten, bal 1 van 3 en de rang, daaronder de kast over de volle breedte met de banner van de nieuwe rang, dan vier knoppen om naar links, omhoog en naar rechts te duwen en voor pauze, en helemaal onderaan de tegel met de punten. De interface in de afbeelding is Engels.',
          pl: 'Kugelblitz na telefonie: u góry punkty, kulka 1 z 3 i ranga, pod spodem stół na całą szerokość z napisem o nowej randze, potem cztery przyciski do pchnięcia w lewo, w górę i w prawo oraz do pauzy, a na samym dole kafelek z punktami. Interfejs na obrazku jest po angielsku.',
          pt: 'O Kugelblitz no celular: no topo os pontos, a bola 1 de 3 e o nível, embaixo a mesa na largura toda com a faixa do novo nível, depois quatro botões para empurrar para a esquerda, para cima e para a direita e para pausar, e lá embaixo o cartão de pontos. A interface na imagem está em inglês.',
          tr: 'Telefonda Kugelblitz: üstte puan, 3 toptan 1. top ve rütbe, altında yeni rütbenin şeridiyle tam genişlikte masa, sonra sola, yukarı ve sağa sarsmak ve duraklatmak için dört düğme, en altta puan kutusu. Görseldeki arayüz İngilizcedir.',
          ru: 'Kugelblitz на телефоне: вверху очки, шар 1 из 3 и ранг, под ними стол во всю ширину с надписью о новом ранге, затем четыре кнопки для толчка влево, вверх и вправо и для паузы, а в самом низу плитка с очками. Интерфейс на снимке на английском.',
          hi: 'फ़ोन पर Kugelblitz: ऊपर अंक, 3 में से गेंद 1 और रैंक, उसके नीचे पूरी चौड़ाई में टेबल और नई रैंक वाली पट्टी, फिर बाएँ, ऊपर और दाएँ धक्का देने और विराम के चार बटन, और सबसे नीचे अंकों वाली टाइल। चित्र में इंटरफ़ेस अंग्रेज़ी में है।',
          zh: '手机上的 Kugelblitz：顶部是得分、第 1 球（共 3 球）和等级，下面是占满宽度的球台和新等级的横幅，再往下是向左、向上、向右推台和暂停的四个按钮，最下面是得分卡片。图中界面为英文。',
          ja: 'スマホ版 Kugelblitz。上にスコア、ボール 1/3、ランク。その下に横幅いっぱいの台と新しいランクの帯、続いて左・上・右に揺らすボタンと一時停止の4つのボタン、いちばん下にスコアのタイル。画像の画面は英語です。',
          ko: '휴대폰의 Kugelblitz. 위쪽에 점수, 볼 1/3, 등급이 있고, 그 아래에 화면 너비를 채운 테이블과 새 등급 띠가 있습니다. 이어서 왼쪽, 위, 오른쪽으로 흔드는 버튼과 일시정지 버튼 네 개, 맨 아래에 점수 타일이 있습니다. 그림 속 화면은 영어입니다.'
        }
      }
    ],
    steps: {
      de: [
        'Kugelblitz öffnen und mit Enter, F2 oder einem Klick ein neues Spiel starten, am Handy tippst du auf den Tisch. Leertaste oder ↓ halten und loslassen schießt die Kugel ab. Mit den Fingern hältst du die Rampe rechts unten oder ziehst sie nach unten.',
        'Die Flipper schlagen mit Shift links und rechts, mit ← und → oder mit Y und der Minustaste (auf einer englischen Tastatur Z und /). Mit den Fingern tippst du auf die linke oder rechte Tischhälfte. Schubsen geht mit X, Punkt oder ↑, am Handy mit den Knöpfen unter dem Tisch. P oder Esc hält das Spiel an.',
        'Neben dem Tisch, am Handy darunter, stehen Punkte, Kugel, Rang, Mission und Bonus. Jede Mission bringt dich einen Rang höher, ab Rang Gewitter startet die Zündkammer den Multiball „Gewittersturm“. Unter „Einstellungen“ wählst du Sprache, „Lichtstärke“, „Weniger Bewegung“ und „Darstellung“. Zeigt dein Browser dort „Installieren“, richtet ein Tipp darauf Kugelblitz als App ein, nach dem ersten Besuch läuft es auch ohne Netz.'
      ],
      en: [
        'Open Kugelblitz and start a new game with Enter, F2 or a click, or tap the table on a phone. Hold Space or ↓ and let go to launch the ball. With your fingers, hold the plunger lane at the bottom right or pull it down.',
        'The flippers fire with left and right Shift, with ← and → or with Z and / (Y and the minus key on a German keyboard). With your fingers, tap the left or right half of the table. Nudge with X, the period key or ↑, or on a phone with the buttons below the table. P or Esc pauses the game.',
        'Next to the table, or below it on a phone, you see score, ball, rank, mission and bonus. Every mission takes you one rank higher, and from the rank Thunder on, the Chamber starts the “Thunderstorm” multiball. Under “Settings” you choose the language, “Light intensity”, “Reduce motion” and “Appearance”. If your browser shows “Install” there, one tap sets Kugelblitz up as an app, and after the first visit it also works without a connection.'
      ],
      es: [
        'Abre Kugelblitz y empieza una partida nueva con Intro, F2 o un clic, o toca la mesa en el móvil. Mantén Espacio o ↓ y suelta para lanzar la bola. Con los dedos, mantén el carril de lanzamiento abajo a la derecha o tira de él hacia abajo.',
        'Los flippers se mueven con Mayús izquierda y derecha o con ← y →. En «Teclas», el juego muestra un tercer par con el nombre que tiene en tu teclado. Con los dedos, toca la mitad izquierda o derecha de la mesa. Para empujar, X, punto o ↑, y en el móvil los botones bajo la mesa. P o Esc pausa la partida.',
        'Junto a la mesa, o debajo en el móvil, ves los puntos, la bola, el rango, la misión y el bonus. Cada misión te sube un rango, y a partir del rango Trueno la Cámara lanza la multibola «Tormenta eléctrica». En «Ajustes» eliges el idioma, «Intensidad de luz», «Menos movimiento» y «Apariencia». Si tu navegador muestra ahí «Instalar», un toque instala Kugelblitz como app, y tras la primera visita funciona también sin conexión.'
      ],
      fr: [
        'Ouvrez Kugelblitz et lancez une nouvelle partie avec Entrée, F2 ou un clic, ou touchez la table sur un téléphone. Maintenez Espace ou ↓ puis relâchez pour lancer la bille. Avec les doigts, maintenez le couloir de lancement en bas à droite ou tirez-le vers le bas.',
        'Les flippers se commandent avec Maj gauche et droite ou avec ← et →. Sous « Touches », le jeu affiche une troisième paire avec le nom qu’elle porte sur votre clavier. Avec les doigts, touchez la moitié gauche ou droite de la table. Pour secouer, X, point ou ↑, et sur téléphone les boutons sous la table. P ou Échap met la partie en pause.',
        'À côté de la table, ou en dessous sur un téléphone, s’affichent les points, la bille, le rang, la mission et le bonus. Chaque mission vous fait monter d’un rang, et à partir du rang Orage la Chambre lance la multibille « Tempête ». Dans « Réglages », vous choisissez la langue, « Intensité des lumières », « Moins d’animations » et « Apparence ». Si votre navigateur y affiche « Installer », un appui installe Kugelblitz comme application, et après la première visite il fonctionne aussi hors ligne.'
      ],
      it: [
        'Apri Kugelblitz e avvia una nuova partita con Invio, F2 o un clic, oppure tocca il tavolo sul telefono. Tieni premuto Spazio o ↓ e rilascia per lanciare la pallina. Con le dita tieni premuta la corsia di lancio in basso a destra o trascinala giù.',
        'I flipper si muovono con Maiusc sinistro e destro o con ← e →. Sotto «Tasti» il gioco mostra una terza coppia con il nome che ha sulla tua tastiera. Con le dita tocca la metà sinistra o destra del tavolo. Per la spinta usa X, punto o ↑, sul telefono i pulsanti sotto il tavolo. P o Esc mette in pausa.',
        'Accanto al tavolo, o sotto sul telefono, trovi punti, pallina, grado, missione e bonus. Ogni missione ti fa salire di un grado, e dal grado Temporale in poi la Camera avvia il multiball «Tempesta». In «Impostazioni» scegli la lingua, «Intensità delle luci», «Meno movimento» e «Aspetto». Se lì il browser mostra «Installa», un tocco installa Kugelblitz come app, e dopo la prima visita funziona anche senza rete.'
      ],
      nl: [
        'Open Kugelblitz en start een nieuw spel met Enter, F2 of een klik, of tik op je telefoon op de kast. Houd de spatiebalk of ↓ vast en laat los om de bal af te schieten. Met je vingers houd je de schietbaan rechtsonder vast of trek je hem omlaag.',
        'De flippers sla je met Shift links en rechts of met ← en →. Onder ‘Toetsen’ toont het spel nog een paar, met de naam die het op jouw toetsenbord heeft. Met je vingers tik je op de linker- of rechterhelft van de kast. Duwen gaat met X, punt of ↑, op je telefoon met de knoppen onder de kast. P of Esc pauzeert het spel.',
        'Naast de kast, op je telefoon eronder, staan punten, bal, rang, missie en bonus. Elke missie brengt je een rang hoger, en vanaf de rang Onweer start de ontstekingskamer de multiball ‘Onweersstorm’. Onder ‘Instellingen’ kies je de taal, ‘Lichtsterkte’, ‘Minder beweging’ en ‘Weergave’. Toont je browser daar ‘Installeren’, dan zet één tik Kugelblitz als app op je apparaat, en na het eerste bezoek werkt het ook zonder verbinding.'
      ],
      pl: [
        'Otwórz Kugelblitz i zacznij nową grę klawiszem Enter, F2 albo kliknięciem, a na telefonie stuknij w stół. Przytrzymaj spację lub ↓ i puść, żeby wystrzelić kulkę. Palcami przytrzymaj tor wyrzutni w prawym dolnym rogu albo pociągnij go w dół.',
        'Flippery poruszasz lewym i prawym Shiftem albo strzałkami ← i →. W sekcji „Klawisze” gra pokazuje jeszcze jedną parę, z nazwami z twojej klawiatury. Palcami stukasz w lewą lub prawą połowę stołu. Pchnięcie to X, kropka lub ↑, a na telefonie przyciski pod stołem. P lub Esc wstrzymuje grę.',
        'Obok stołu, a na telefonie pod nim, widać punkty, kulkę, rangę, misję i bonus. Każda misja daje ci rangę wyżej, a od rangi Burza komora zapłonu uruchamia multiball „Nawałnica”. W sekcji „Ustawienia” wybierasz język, „Jasność świateł”, „Mniej ruchu” i „Wygląd”. Jeśli przeglądarka pokazuje tam „Zainstaluj”, jedno stuknięcie instaluje Kugelblitz jako aplikację, a po pierwszej wizycie działa on też bez sieci.'
      ],
      pt: [
        'Abra o Kugelblitz e comece um novo jogo com Enter, F2 ou um clique, ou toque na mesa no celular. Segure Espaço ou ↓ e solte para lançar a bola. Com os dedos, segure a pista de lançamento no canto inferior direito ou puxe-a para baixo.',
        'Os flippers batem com Shift esquerdo e direito ou com ← e →. Em «Teclas», o jogo mostra mais um par, com o nome que ele tem no seu teclado. Com os dedos, toque na metade esquerda ou direita da mesa. Para empurrar, use X, ponto ou ↑, e no celular os botões embaixo da mesa. P ou Esc pausa o jogo.',
        'Ao lado da mesa, ou embaixo dela no celular, aparecem pontos, bola, nível, missão e bônus. Cada missão sobe você um nível, e a partir do nível Trovoada a Câmara inicia a multibola «Tempestade». Em «Configurações» você escolhe o idioma, «Intensidade das luzes», «Menos movimento» e «Aparência». Se o navegador mostrar «Instalar» ali, um toque instala o Kugelblitz como app, e depois da primeira visita ele funciona também sem conexão.'
      ],
      tr: [
        'Kugelblitz’i açın ve Enter, F2 ya da bir tıklamayla yeni bir oyun başlatın, telefonda masaya dokunun. Topu atmak için Boşluk’u ya da ↓’yi basılı tutup bırakın. Parmaklarınızla sağ alttaki atış şeridini basılı tutun ya da aşağı çekin.',
        'Flipperları sol ve sağ Shift ya da ← ve → ile çalıştırırsınız. Oyun “Tuşlar” bölümünde, klavyenizdeki adlarıyla bir çift tuş daha gösterir. Parmaklarınızla masanın sol ya da sağ yarısına dokunun. Sarsmak için X, nokta ya da ↑, telefonda masanın altındaki düğmeler. P ya da Esc oyunu duraklatır.',
        'Masanın yanında, telefonda ise altında puan, top, rütbe, görev ve bonus durur. Her görev sizi bir rütbe yükseltir, Şimşek rütbesinden itibaren de Ateşleme Odası “Fırtına” multiball’unu başlatır. “Ayarlar” altında dili, “Işık gücü”nü, “Daha az hareket”i ve “Görünüm”ü seçersiniz. Tarayıcınız orada “Yükle” gösteriyorsa tek dokunuş Kugelblitz’i uygulama olarak kurar, ilk ziyaretten sonra bağlantı olmadan da çalışır.'
      ],
      ru: [
        'Откройте Kugelblitz и начните новую игру клавишей Enter, F2 или щелчком, а на телефоне коснитесь стола. Удерживайте пробел или ↓ и отпустите, чтобы запустить шар. Пальцами удерживайте пусковую дорожку справа внизу или потяните её вниз.',
        'Флипперы работают от левого и правого Shift или от ← и →. В разделе «Клавиши» игра показывает ещё одну пару с теми названиями, что стоят на вашей клавиатуре. Пальцами касайтесь левой или правой половины стола. Толчок делается клавишами X, точка или ↑, на телефоне кнопками под столом. P или Esc ставит игру на паузу.',
        'Рядом со столом, а на телефоне под ним, видны очки, шар, ранг, миссия и бонус. Каждая миссия поднимает вас на ранг выше, а начиная с ранга Гроза камера зажигания запускает мультибол «Буря». В разделе «Настройки» выбираются язык, «Яркость огней», «Меньше движения» и «Оформление». Если браузер показывает там «Установить», одно касание установит Kugelblitz как приложение, а после первого посещения он работает и без сети.'
      ],
      hi: [
        'Kugelblitz खोलें और Enter, F2 या एक क्लिक से नया खेल शुरू करें, फ़ोन पर टेबल पर टैप करें। गेंद छोड़ने के लिए स्पेस या ↓ दबाए रखें और फिर छोड़ें। उँगलियों से दाईं ओर नीचे की लॉन्च लेन दबाए रखें या उसे नीचे खींचें।',
        'फ़्लिपर बाएँ और दाएँ Shift से या ← और → से चलते हैं। “कुंजियाँ” में खेल एक और जोड़ी दिखाता है, उसी नाम से जो आपके कीबोर्ड पर है। उँगलियों से टेबल के बाएँ या दाएँ आधे हिस्से पर टैप करें। धक्का X, बिंदु या ↑ से लगता है, फ़ोन पर टेबल के नीचे के बटनों से। P या Esc खेल रोक देता है।',
        'टेबल के बगल में, फ़ोन पर उसके नीचे, अंक, गेंद, रैंक, मिशन और बोनस दिखते हैं। हर मिशन आपको एक रैंक ऊपर ले जाता है, और रैंक गर्जन से प्रज्वलन कक्ष मल्टीबॉल “तूफ़ान” शुरू करता है। “सेटिंग्स” में आप भाषा, “रोशनी की तीव्रता”, “कम हलचल” और “थीम” चुनते हैं। अगर आपका ब्राउज़र वहाँ “इंस्टॉल करें” दिखाता है, तो एक टैप से Kugelblitz ऐप की तरह इंस्टॉल हो जाता है, और पहली विज़िट के बाद यह बिना नेटवर्क के भी चलता है।'
      ],
      zh: [
        '打开 Kugelblitz，用 Enter、F2 或点击开始新游戏，手机上点一下球台即可。按住空格或 ↓ 再松开，就能把球发射出去。用手指时，按住右下方的发射道或把它往下拉。',
        '挡板用左右 Shift 或 ← 和 → 控制。游戏会在“按键”里再列出一对按键，名称和你键盘上的一样。用手指时，点球台的左半边或右半边。推台用 X、句点或 ↑，手机上用球台下方的按钮。P 或 Esc 暂停游戏。',
        '球台旁边（手机上在球台下方）显示得分、球、等级、任务和奖励。每完成一个任务就升一级，从“雷暴”等级起，点火室会开启多球“暴风雨”。在“设置”里可以选择语言、“灯光亮度”、“减少动态”和“外观”。如果浏览器在那里显示“安装”，点一下就能把 Kugelblitz 安装为应用，首次访问后没有网络也能玩。'
      ],
      ja: [
        'Kugelblitz を開き、Enter、F2、クリックでニューゲームを始めます。スマホでは台をタップします。スペースか ↓ を長押しして離すとボールを発射します。指で遊ぶときは、右下の発射レーンを長押しするか下に引きます。',
        'フリッパーは左右の Shift か ← と → で動かします。「キー」には、あなたのキーボードでの名前でもう1組のキーも表示されます。指で遊ぶときは台の左半分か右半分をタップします。台を揺らすのは X、ピリオド、↑ で、スマホでは台の下のボタンです。P か Esc で一時停止します。',
        '台の横（スマホでは台の下）に、スコア、ボール、ランク、ミッション、ボーナスが表示されます。ミッションを1つ達成するごとにランクが1つ上がり、ランク「雷雨」からは点火室がマルチボール「大嵐」を始めます。「設定」では言語、「ライトの明るさ」、「動きを減らす」、「外観」を選べます。そこに「インストール」が表示されていれば、タップで Kugelblitz をアプリとしてインストールでき、初回アクセス後はネットなしでも遊べます。'
      ],
      ko: [
        'Kugelblitz를 열고 Enter, F2 또는 클릭으로 새 게임을 시작합니다. 휴대폰에서는 테이블을 탭합니다. 스페이스나 ↓를 누르고 있다가 떼면 볼이 발사됩니다. 손가락으로는 오른쪽 아래 발사 레인을 누르고 있거나 아래로 당깁니다.',
        '플리퍼는 왼쪽과 오른쪽 Shift 또는 ←와 →로 칩니다. ‘키’ 항목에는 내 키보드에 적힌 이름으로 키 한 쌍이 더 나옵니다. 손가락으로는 테이블의 왼쪽이나 오른쪽 절반을 탭합니다. 흔들기는 X, 마침표, ↑로 하고, 휴대폰에서는 테이블 아래 버튼을 씁니다. P 또는 Esc로 일시정지합니다.',
        '테이블 옆(휴대폰에서는 아래)에 점수, 볼, 등급, 미션, 보너스가 나옵니다. 미션을 하나 마칠 때마다 등급이 하나 오르고, ‘뇌우’ 등급부터는 점화실이 멀티볼 ‘폭풍우’를 시작합니다. ‘설정’에서 언어, ‘조명 밝기’, ‘동작 줄이기’, ‘테마’를 고릅니다. 브라우저가 그곳에 ‘설치’를 보여 주면 한 번 눌러 Kugelblitz를 앱으로 설치할 수 있고, 첫 방문 후에는 인터넷 없이도 작동합니다.'
      ]
    },
    pitfalls: {
      de: [
        'Drei schnelle Schubser kippen den Tisch. Die ersten beiden bringen „Vorsicht“, der dritte TILT: Die Flipper sind aus, bis die Kugel weg ist, und es gibt keinen Bonus.',
        'Die Taste T stellt die Physik auf die Schrittweite der Lektion 04 von Ten Minute Physics um, auf der Kugelblitz aufbaut. Dann rutschen schnelle Kugeln durch die Flipper. Ein zweites T schaltet die Unterschritte wieder ein.',
        'Bestenliste und Einstellungen liegen nur in diesem Browser auf diesem Gerät. Löschst du die Websitedaten, sind sie weg, und auf einem anderen Gerät fängt die Liste leer an.',
        'Auf dem iPhone gibt es keinen Knopf „Installieren“. Dort richtest du Kugelblitz in Safari über Teilen und „Zum Home-Bildschirm“ als App ein.'
      ],
      en: [
        'Three quick nudges tilt the table. The first two bring “Danger”, the third TILT: the flippers are off until the ball drains, and there is no bonus.',
        'The T key switches the physics to the step size of lesson 04 of Ten Minute Physics, which Kugelblitz is built on. Fast balls then slip through the flippers. Press T again to switch the substeps back on.',
        'High scores and settings live only in this browser on this device. If you clear the site data, they are gone, and on another device the list starts empty.',
        'There is no “Install” button on an iPhone. There you set Kugelblitz up as an app in Safari with Share and “Add to Home Screen”.'
      ],
      es: [
        'Tres empujones rápidos inclinan la mesa. Los dos primeros traen «Cuidado», el tercero TILT: los flippers se apagan hasta que cae la bola, y no hay bonus.',
        'La tecla T cambia la física al paso de la lección 04 de Ten Minute Physics, en la que se basa Kugelblitz. Entonces las bolas rápidas atraviesan los flippers. Pulsa T otra vez para volver a los subpasos.',
        'Las mejores puntuaciones y los ajustes solo se guardan en este navegador de este dispositivo. Si borras los datos del sitio, desaparecen, y en otro dispositivo la lista empieza vacía.',
        'En el iPhone no hay botón «Instalar». Allí instalas Kugelblitz como app en Safari con Compartir y «Añadir a pantalla de inicio».'
      ],
      fr: [
        'Trois secousses rapides font basculer la table. Les deux premières affichent « Attention », la troisième TILT : les flippers sont coupés jusqu’à la perte de la bille, et il n’y a pas de bonus.',
        'La touche T fait passer la physique au pas de la leçon 04 de Ten Minute Physics, sur laquelle repose Kugelblitz. Les billes rapides traversent alors les flippers. Appuyez de nouveau sur T pour rétablir les sous-pas.',
        'Meilleurs scores et réglages ne sont enregistrés que dans ce navigateur, sur cet appareil. Si vous effacez les données du site, ils disparaissent, et sur un autre appareil la liste commence vide.',
        'Sur iPhone, il n’y a pas de bouton « Installer ». Vous y installez Kugelblitz comme application dans Safari, avec Partager et « Sur l’écran d’accueil ».'
      ],
      it: [
        'Tre spinte veloci mandano il tavolo in tilt. Le prime due mostrano «Attenzione», la terza TILT: i flipper restano spenti finché la pallina non esce, e niente bonus.',
        'Il tasto T porta la fisica al passo della lezione 04 di Ten Minute Physics, su cui si basa Kugelblitz. Allora le palline veloci attraversano i flipper. Premi di nuovo T per riattivare i sottopassi.',
        'Classifica e impostazioni restano solo in questo browser su questo dispositivo. Se cancelli i dati del sito spariscono, e su un altro dispositivo la classifica parte vuota.',
        'Su iPhone non c’è il pulsante «Installa». Lì installi Kugelblitz come app in Safari con Condividi e «Aggiungi alla schermata Home».'
      ],
      nl: [
        'Drie snelle duwen laten de kast kantelen. De eerste twee geven ‘Pas op’, de derde TILT: de flippers zijn uit tot de bal weg is, en er is geen bonus.',
        'De toets T zet de natuurkunde op de stapgrootte van les 04 van Ten Minute Physics, waarop Kugelblitz is gebouwd. Snelle ballen glippen dan door de flippers. Druk nog eens op T om de deelstappen weer aan te zetten.',
        'Topscores en instellingen staan alleen in deze browser op dit apparaat. Wis je de websitegegevens, dan zijn ze weg, en op een ander apparaat begint de lijst leeg.',
        'Op een iPhone is er geen knop ‘Installeren’. Daar zet je Kugelblitz als app neer in Safari via Deel en ‘Zet op beginscherm’.'
      ],
      pl: [
        'Trzy szybkie pchnięcia przechylają stół. Dwa pierwsze dają „Uwaga”, trzecie TILT: flippery są wyłączone, aż kulka odpadnie, i nie ma bonusu.',
        'Klawisz T przełącza fizykę na krok z lekcji 04 Ten Minute Physics, na której opiera się Kugelblitz. Wtedy szybkie kulki przelatują przez flippery. Drugie naciśnięcie T przywraca podkroki.',
        'Najlepsze wyniki i ustawienia są zapisane tylko w tej przeglądarce na tym urządzeniu. Gdy usuniesz dane strony, znikną, a na innym urządzeniu lista zaczyna się pusta.',
        'Na iPhonie nie ma przycisku „Zainstaluj”. Tam instalujesz Kugelblitz jako aplikację w Safari przez Udostępnij i „Do ekranu początkowego”.'
      ],
      pt: [
        'Três empurrões rápidos inclinam a mesa. Os dois primeiros mostram «Cuidado», o terceiro TILT: os flippers ficam desligados até a bola cair, e não há bônus.',
        'A tecla T muda a física para o passo da lição 04 do Ten Minute Physics, na qual o Kugelblitz se baseia. Aí as bolas rápidas atravessam os flippers. Aperte T de novo para voltar aos subpassos.',
        'O ranking e as configurações ficam só neste navegador, neste aparelho. Se você apagar os dados do site, eles somem, e em outro aparelho a lista começa vazia.',
        'No iPhone não existe o botão «Instalar». Lá você instala o Kugelblitz como app no Safari, com Compartilhar e «Adicionar à Tela de Início».'
      ],
      tr: [
        'Üç hızlı sarsma masayı devirir. İlk ikisi “Dikkat” gösterir, üçüncüsü TILT: top düşene kadar flipperlar kapalı kalır ve bonus yoktur.',
        'T tuşu fiziği, Kugelblitz’in dayandığı Ten Minute Physics ders 04’ün adım boyuna çevirir. O zaman hızlı toplar flipperların içinden geçer. Alt adımları geri açmak için T’ye bir kez daha basın.',
        'En iyi skorlar ve ayarlar yalnızca bu cihazdaki bu tarayıcıda durur. Site verilerini silerseniz kaybolurlar, başka bir cihazda da liste boş başlar.',
        'iPhone’da “Yükle” düğmesi yoktur. Orada Kugelblitz’i Safari’de Paylaş ve “Ana Ekrana Ekle” ile uygulama olarak kurarsınız.'
      ],
      ru: [
        'Три быстрых толчка опрокидывают стол. Первые два дают «Осторожно», третий TILT: флипперы выключены, пока шар не уйдёт, и бонуса нет.',
        'Клавиша T переключает физику на шаг из урока 04 Ten Minute Physics, на котором построен Kugelblitz. Тогда быстрые шары проскакивают сквозь флипперы. Повторное нажатие T снова включает подшаги.',
        'Рекорды и настройки хранятся только в этом браузере на этом устройстве. Если удалить данные сайта, они пропадут, а на другом устройстве таблица начнётся с нуля.',
        'На iPhone кнопки «Установить» нет. Там Kugelblitz устанавливается как приложение в Safari через «Поделиться» и «На экран „Домой“».'
      ],
      hi: [
        'तीन तेज़ धक्के टेबल को झुका देते हैं। पहले दो पर “सावधान” आता है, तीसरे पर TILT: गेंद जाने तक फ़्लिपर बंद रहते हैं और कोई बोनस नहीं मिलता।',
        'T कुंजी फ़िज़िक्स को Ten Minute Physics के पाठ 04 के कदम पर ले आती है, जिस पर Kugelblitz बना है। तब तेज़ गेंदें फ़्लिपर के आर-पार निकल जाती हैं। उप-कदम वापस चालू करने के लिए T फिर से दबाएँ।',
        'सर्वश्रेष्ठ स्कोर और सेटिंग्स सिर्फ़ इसी डिवाइस के इसी ब्राउज़र में रहती हैं। साइट का डेटा मिटाने पर वे चली जाती हैं, और किसी दूसरे डिवाइस पर सूची ख़ाली शुरू होती है।',
        'iPhone पर “इंस्टॉल करें” बटन नहीं होता। वहाँ Safari में शेयर और “होम स्क्रीन में जोड़ें” से Kugelblitz को ऐप की तरह इंस्टॉल करें।'
      ],
      zh: [
        '连续快速推台三次，球台就会倾斜。前两次会显示“小心”，第三次就是 TILT：在球落下之前挡板都会关闭，也没有奖励。',
        '按 T 键会把物理切换成 Ten Minute Physics 第 04 课的步长，Kugelblitz 正是基于这一课。这时快速的球会穿过挡板。再按一次 T 就会恢复子步。',
        '排行榜和设置只保存在这台设备的这个浏览器里。清除网站数据后它们就没了，换一台设备，排行榜也是空的。',
        'iPhone 上没有“安装”按钮。在那里请用 Safari 的“分享”和“添加到主屏幕”把 Kugelblitz 安装为应用。'
      ],
      ja: [
        '素早く3回揺らすと台が傾きます。最初の2回は「注意」、3回目で TILT になり、ボールが落ちるまでフリッパーが止まり、ボーナスもありません。',
        'T キーを押すと、物理演算が Kugelblitz のもとになった Ten Minute Physics レッスン04の刻み幅に切り替わり、速いボールがフリッパーをすり抜けるようになります。もう一度 T を押すとサブステップに戻ります。',
        'ハイスコアと設定は、この端末のこのブラウザにだけ保存されます。サイトのデータを消すとなくなり、別の端末ではリストが空から始まります。',
        'iPhone には「インストール」ボタンがありません。Safari の共有から「ホーム画面に追加」で Kugelblitz をアプリとして追加します。'
      ],
      ko: [
        '빠르게 세 번 흔들면 테이블이 기울어집니다. 처음 두 번은 ‘조심’이 뜨고, 세 번째에 TILT가 됩니다. 볼이 빠질 때까지 플리퍼가 꺼지고 보너스도 없습니다.',
        'T 키를 누르면 물리가 Kugelblitz의 바탕인 Ten Minute Physics 레슨 04의 단계 크기로 바뀝니다. 그러면 빠른 볼이 플리퍼를 뚫고 지나갑니다. T를 한 번 더 누르면 하위 단계가 다시 켜집니다.',
        '순위표와 설정은 이 기기의 이 브라우저에만 저장됩니다. 사이트 데이터를 지우면 사라지고, 다른 기기에서는 목록이 비어 있는 상태로 시작합니다.',
        'iPhone에는 ‘설치’ 버튼이 없습니다. 그곳에서는 Safari의 공유 → ‘홈 화면에 추가’로 Kugelblitz를 앱으로 설치합니다.'
      ]
    },
    docs: {
      de: 'https://github.com/Dennismit2n/kugelblitz/blob/main/README.de.md',
      en: 'https://github.com/Dennismit2n/kugelblitz/blob/main/README.md',
      es: 'https://github.com/Dennismit2n/kugelblitz/blob/main/README.md',
      fr: 'https://github.com/Dennismit2n/kugelblitz/blob/main/README.md',
      it: 'https://github.com/Dennismit2n/kugelblitz/blob/main/README.md',
      nl: 'https://github.com/Dennismit2n/kugelblitz/blob/main/README.md',
      pl: 'https://github.com/Dennismit2n/kugelblitz/blob/main/README.md',
      pt: 'https://github.com/Dennismit2n/kugelblitz/blob/main/README.md',
      tr: 'https://github.com/Dennismit2n/kugelblitz/blob/main/README.md',
      ru: 'https://github.com/Dennismit2n/kugelblitz/blob/main/README.md',
      hi: 'https://github.com/Dennismit2n/kugelblitz/blob/main/README.md',
      zh: 'https://github.com/Dennismit2n/kugelblitz/blob/main/README.md',
      ja: 'https://github.com/Dennismit2n/kugelblitz/blob/main/README.md',
      ko: 'https://github.com/Dennismit2n/kugelblitz/blob/main/README.md'
    }
  },
  automap: {
    purpose: {
      de: 'Für alle, die in GTA VI den Überblick behalten wollen, ohne sich das Spiel verraten zu lassen. Gee Tee Auto-MAP+ ist eine inoffizielle Karte mit Checkliste: Orte und Läden aus der Community-Karte gtadb.org, die 100-%-Liste des Spiels, Missionen, ein Nachschlagen für Ausrüstung und Herausforderungen und deine eigenen Pins. Ein Schalter hält alles spoilerfrei bis zu dem Kapitel, in dem du gerade bist. Dein Fortschritt liegt nur in deinem Browser, ohne Konto. Die Seite ist ein Fanprojekt und nicht verbunden mit Rockstar Games oder Take-Two Interactive.',
      en: 'For everyone who wants to keep track in GTA VI without having the game spoiled. Gee Tee Auto-MAP+ is an unofficial map with a checklist: places and shops from the community map gtadb.org, the game’s 100% list, missions, a look-up section for gear and challenges, and your own pins. A switch keeps everything spoiler free up to the chapter you are in. Your progress stays in your browser only, no account. The site is a fan project and is not affiliated with Rockstar Games or Take-Two Interactive.',
      es: 'Para quien quiere llevar el control en GTA VI sin que le destripen el juego. Gee Tee Auto-MAP+ es un mapa no oficial con lista de control: lugares y tiendas del mapa de la comunidad gtadb.org, la lista del 100 % del juego, misiones, un apartado de consulta para equipo y desafíos y tus propios pins. Un interruptor mantiene todo sin spoilers hasta el capítulo en el que estás. Tu progreso se queda solo en tu navegador, sin cuenta. La página es un proyecto de fan y no está afiliada a Rockstar Games ni a Take-Two Interactive.',
      fr: 'Pour tous ceux qui veulent garder le fil dans GTA VI sans se faire gâcher le jeu. Gee Tee Auto-MAP+ est une carte non officielle avec liste de suivi : lieux et boutiques de la carte communautaire gtadb.org, la liste des 100 % du jeu, les missions, une section de consultation pour l’équipement et les défis, et vos propres pins. Un interrupteur garde tout sans spoiler jusqu’au chapitre où vous en êtes. Votre progression reste uniquement dans votre navigateur, sans compte. Le site est un projet de fan et n’est pas affilié à Rockstar Games ni à Take-Two Interactive.',
      it: 'Per chi vuole tenere il filo in GTA VI senza farsi rovinare il gioco. Gee Tee Auto-MAP+ è una mappa non ufficiale con checklist: luoghi e negozi della mappa della community gtadb.org, la lista del 100 % del gioco, missioni, una sezione di consultazione per equipaggiamento e sfide e i tuoi pin. Un interruttore tiene tutto senza spoiler fino al capitolo in cui ti trovi. I tuoi progressi restano solo nel tuo browser, senza account. Il sito è un progetto di fan e non è affiliato a Rockstar Games né a Take-Two Interactive.',
      nl: 'Voor iedereen die in GTA VI het overzicht wil houden zonder dat het spel wordt verklapt. Gee Tee Auto-MAP+ is een onofficiële kaart met checklist: plekken en winkels van de communitykaart gtadb.org, de 100%-lijst van het spel, missies, een opzoekgedeelte voor uitrusting en uitdagingen en je eigen pins. Een schakelaar houdt alles spoilervrij tot het hoofdstuk waarin je zit. Je voortgang blijft alleen in je browser, zonder account. De site is een fanproject en is niet verbonden met Rockstar Games of Take-Two Interactive.',
      pl: 'Dla każdego, kto chce w GTA VI mieć wszystko pod kontrolą, bez psucia sobie gry. Gee Tee Auto-MAP+ to nieoficjalna mapa z listą kontrolną: miejsca i sklepy z mapy społeczności gtadb.org, lista 100% z gry, misje, sekcja wyszukiwania sprzętu i wyzwań oraz twoje własne piny. Przełącznik trzyma wszystko bez spoilerów do rozdziału, w którym jesteś. Twój postęp zostaje tylko w twojej przeglądarce, bez konta. Strona jest projektem fanowskim i nie ma związku z Rockstar Games ani Take-Two Interactive.',
      pt: 'Para quem quer acompanhar tudo em GTA VI sem ter o jogo estragado. Gee Tee Auto-MAP+ é um mapa não oficial com checklist: lugares e lojas do mapa da comunidade gtadb.org, a lista dos 100% do jogo, missões, uma seção de consulta para equipamentos e desafios e seus próprios pins. Um interruptor mantém tudo sem spoilers até o capítulo em que você está. Seu progresso fica só no seu navegador, sem conta. O site é um projeto de fã e não tem vínculo com a Rockstar Games nem com a Take-Two Interactive.',
      tr: 'GTA VI’da oyunun spoiler’ını yemeden yolunu bulmak isteyen herkes için. Gee Tee Auto-MAP+, kontrol listeli resmî olmayan bir haritadır: topluluk haritası gtadb.org’dan yerler ve dükkânlar, oyunun %100 listesi, görevler, ekipman ve meydan okumalara bakmak için bir bölüm ve kendi pinleriniz. Bir anahtar, içinde bulunduğunuz bölüme kadar her şeyi spoilersiz tutar. İlerlemeniz yalnızca tarayıcınızda durur, hesap yok. Site bir hayran projesidir ve Rockstar Games ya da Take-Two Interactive ile bağlantılı değildir.',
      ru: 'Для всех, кто хочет не терять ориентиры в GTA VI и не нарваться на спойлеры. Gee Tee Auto-MAP+ представляет собой неофициальную карту с чек-листом: места и магазины с карты сообщества gtadb.org, список 100% из игры, миссии, раздел поиска по снаряжению и испытаниям и ваши собственные метки. Переключатель скрывает всё, что идёт после вашей главы. Прогресс хранится только в вашем браузере, без аккаунта. Сайт является фанатским проектом и не связан с Rockstar Games или Take-Two Interactive.',
      hi: 'उन सबके लिए जो GTA VI में खेल का मज़ा बिगड़े बिना सब कुछ याद रखना चाहते हैं। Gee Tee Auto-MAP+ चेकलिस्ट वाला एक ग़ैर-आधिकारिक नक्शा है: कम्युनिटी नक्शे gtadb.org की जगहें और दुकानें, खेल की 100% सूची, मिशन, साज़ो-सामान और चुनौतियाँ खोजने का एक हिस्सा, और आपके अपने पिन। एक स्विच आपके मौजूदा चैप्टर तक सब कुछ स्पॉइलर-मुक्त रखता है। आपकी प्रगति सिर्फ़ आपके ब्राउज़र में रहती है, कोई खाता नहीं। यह साइट एक फ़ैन प्रोजेक्ट है और Rockstar Games या Take-Two Interactive से जुड़ी नहीं है।',
      zh: '适合想在 GTA VI 里掌握全局、又不想被剧透的人。Gee Tee Auto-MAP+ 是一张带清单的非官方地图：来自社区地图 gtadb.org 的地点和商店、游戏的 100% 清单、任务、用来查装备和挑战的查询栏目，还有你自己的标记。一个开关会把所有内容隐藏到你当前所在的章节为止。你的进度只保存在浏览器里，无需账号。本站是粉丝项目，与 Rockstar Games 或 Take-Two Interactive 无关。',
      ja: 'GTA VI で、ゲームのネタバレを受けずに全体を把握したい人のために。Gee Tee Auto-MAP+ はチェックリスト付きの非公式マップです。コミュニティマップ gtadb.org の場所や店、ゲームの100%リスト、ミッション、装備やチャレンジを調べるコーナー、そして自分のピンがあります。スイッチをオンにすると、いま進めている章より先の内容はすべて隠れます。進捗はブラウザの中だけに残り、アカウントは要りません。このサイトはファンプロジェクトで、Rockstar Games や Take-Two Interactive とは関係がありません。',
      ko: 'GTA VI에서 게임을 스포일러당하지 않고 전체를 파악하고 싶은 분을 위한 지도입니다. Gee Tee Auto-MAP+는 체크리스트가 있는 비공식 지도로, 커뮤니티 지도 gtadb.org의 장소와 상점, 게임의 100% 목록, 미션, 장비와 도전 과제를 찾아보는 코너, 그리고 내 핀이 있습니다. 스위치 하나로 지금 진행 중인 챕터 이후의 내용은 모두 숨겨집니다. 진행 상황은 브라우저에만 저장되며 계정은 필요 없습니다. 이 사이트는 팬 프로젝트이며 Rockstar Games나 Take-Two Interactive와 무관합니다.'
    },
    shots: [
      {
        files: {
          de: ['automap-de.webp', 1440, 900],
          en: ['automap-en.webp', 1440, 900]
        },
        alt: {
          de: 'Gee Tee Auto-MAP+ am Rechner: links die dunkle Karte, herangezoomt auf Vice City mit Straßennamen, rosa Punkten für Community-Orte und kleinen Piktogrammen für Restaurants, Hotels, Haltestellen und ein Parkhaus mit blauem „P“. Darüber die Knöpfe „Pin setzen“, „Pins teilen“ und „Ganze Karte“. Oben der Kopf mit dem grünen Schalter „SPOILERFREI“, Durchgang, Kapitel 1, Darstellung, Sprache und dem Knopf „Cheats“, darunter das Suchfeld und rechts daneben der Knopf zum Aktualisieren. Rechts die Reiter Karte, 100 %, Nachschlagen, Missionen, Updates und Daten, die Platte „Meine Auswahl“ mit den Knöpfen „Auswahl merken“, „Gemerkte Auswahl zeigen“ und „Alles leeren“ und darunter der Fortschritt (0/44 Orte, 0/1.923 Fundorte, 0/35 Zeilen). Auf der Karte sind die Fundorte von WAiNK-Orten, Flamingos und Sammelkarten eingeschaltet, jeder als goldenes Piktogramm.',
          en: 'Gee Tee Auto-MAP+ on a computer: on the left the dark map, zoomed in on Vice City with street names, pink dots for community places and small pictograms for restaurants, hotels, transit stops and a parking garage with a blue “P”. Above it the buttons “Set pin”, “Share pins” and “Whole map”. At the top the header with the green “SPOILER FREE” switch, playthrough, chapter 1, appearance, language and the “Cheats” button, below it the search field with the refresh button to its right. On the right the tabs Map, 100%, Look up, Missions, Updates and Data, the “My selection” panel with the buttons “Save selection”, “Show saved selection” and “Clear everything”, and below it the progress (0/44 places, 0/1,923 locations, 0/35 rows). The locations of WAiNK spots, flamingos and trading cards are switched on in the map, each as a gold pictogram.',
          es: 'Gee Tee Auto-MAP+ en el ordenador: a la izquierda el mapa oscuro, ampliado sobre Vice City con nombres de calles, puntos rosas para lugares de la comunidad y pequeños pictogramas de restaurantes, hoteles, paradas y un aparcamiento con una «P» azul. Encima los botones «Set pin», «Share pins» y «Whole map». Arriba la cabecera con el interruptor verde «SPOILER FREE», partida, capítulo 1, apariencia, idioma y el botón «Cheats», y debajo el campo de búsqueda con el botón de actualizar a su derecha. A la derecha las pestañas Map, 100%, Look up, Missions, Updates y Data, el panel «My selection» con los botones «Save selection», «Show saved selection» y «Clear everything» y, debajo, el progreso (0/44 lugares, 0/1.923 ubicaciones, 0/35 filas). En el mapa están activadas las ubicaciones de los puntos WAiNK, los flamencos y los cromos, cada una con un pictograma dorado.',
          fr: 'Gee Tee Auto-MAP+ sur ordinateur : à gauche la carte sombre, zoomée sur Vice City avec les noms de rues, des points roses pour les lieux de la communauté et de petits pictogrammes de restaurants, d’hôtels, d’arrêts et d’un parking avec un « P » bleu. Au-dessus les boutons « Set pin », « Share pins » et « Whole map ». En haut l’en-tête avec l’interrupteur vert « SPOILER FREE », la partie, le chapitre 1, l’apparence, la langue et le bouton « Cheats », en dessous le champ de recherche et, à sa droite, le bouton d’actualisation. À droite les onglets Map, 100%, Look up, Missions, Updates et Data, le panneau « My selection » avec les boutons « Save selection », « Show saved selection » et « Clear everything » et, en dessous, la progression (0/44 lieux, 0/1 923 emplacements, 0/35 lignes). Sur la carte, les emplacements des lieux WAiNK, des flamants et des cartes à collectionner sont affichés, chacun avec un pictogramme doré.',
          it: 'Gee Tee Auto-MAP+ sul computer: a sinistra la mappa scura, ingrandita su Vice City con i nomi delle strade, punti rosa per i luoghi della community e piccoli pittogrammi di ristoranti, hotel, fermate e un parcheggio con una «P» blu. Sopra i pulsanti «Set pin», «Share pins» e «Whole map». In alto l’intestazione con l’interruttore verde «SPOILER FREE», partita, capitolo 1, aspetto, lingua e il pulsante «Cheats», sotto il campo di ricerca con a destra il pulsante di aggiornamento. A destra le schede Map, 100%, Look up, Missions, Updates e Data, il pannello «My selection» con i pulsanti «Save selection», «Show saved selection» e «Clear everything» e, sotto, i progressi (0/44 luoghi, 0/1.923 punti di raccolta, 0/35 righe). Sulla mappa sono attivi i punti di raccolta dei luoghi WAiNK, dei fenicotteri e delle figurine, ognuno con un pittogramma dorato.',
          nl: 'Gee Tee Auto-MAP+ op de computer: links de donkere kaart, ingezoomd op Vice City met straatnamen, roze stippen voor plekken van de community en kleine pictogrammen voor restaurants, hotels, haltes en een parkeergarage met een blauwe „P”. Erboven de knoppen „Set pin”, „Share pins” en „Whole map”. Bovenaan de kop met de groene schakelaar „SPOILER FREE”, speelronde, hoofdstuk 1, weergave, taal en de knop „Cheats”, daaronder het zoekveld met rechts ernaast de knop om te verversen. Rechts de tabbladen Map, 100%, Look up, Missions, Updates en Data, het paneel „My selection” met de knoppen „Save selection”, „Show saved selection” en „Clear everything” en daaronder de voortgang (0/44 plekken, 0/1.923 vindplaatsen, 0/35 regels). Op de kaart staan de vindplaatsen van WAiNK-plekken, flamingo’s en verzamelkaarten aan, elk als gouden pictogram.',
          pl: 'Gee Tee Auto-MAP+ na komputerze: po lewej ciemna mapa, przybliżona na Vice City, z nazwami ulic, różowymi punktami miejsc ze społeczności i małymi piktogramami restauracji, hoteli, przystanków oraz parkingu z niebieskim „P”. Nad nią przyciski „Set pin”, „Share pins” i „Whole map”. U góry nagłówek z zielonym przełącznikiem „SPOILER FREE”, podejściem, rozdziałem 1, wyglądem, językiem i przyciskiem „Cheats”, pod nim pole wyszukiwania, a po jego prawej stronie przycisk odświeżania. Po prawej karty Map, 100%, Look up, Missions, Updates i Data, panel „My selection” z przyciskami „Save selection”, „Show saved selection” i „Clear everything”, a pod nim postęp (0/44 miejsc, 0/1923 lokalizacji, 0/35 wierszy). Na mapie włączone są lokalizacje miejsc WAiNK, flamingów i kart kolekcjonerskich, każda jako złoty piktogram.',
          pt: 'Gee Tee Auto-MAP+ no computador: à esquerda o mapa escuro, ampliado em Vice City, com nomes de ruas, pontos rosa para lugares da comunidade e pequenos pictogramas de restaurantes, hotéis, pontos de parada e um estacionamento com um “P” azul. Acima os botões “Set pin”, “Share pins” e “Whole map”. No alto o cabeçalho com o interruptor verde “SPOILER FREE”, campanha, capítulo 1, aparência, idioma e o botão “Cheats”, e abaixo o campo de busca com o botão de atualizar à direita. À direita as abas Map, 100%, Look up, Missions, Updates e Data, o painel “My selection” com os botões “Save selection”, “Show saved selection” e “Clear everything” e, abaixo, o progresso (0/44 lugares, 0/1.923 locais, 0/35 linhas). No mapa estão ativados os locais dos pontos WAiNK, dos flamingos e dos cards colecionáveis, cada um com um pictograma dourado.',
          tr: 'Bilgisayarda Gee Tee Auto-MAP+: solda koyu harita, Vice City’ye yakınlaştırılmış; sokak adları, topluluk yerleri için pembe noktalar, restoranlar, oteller, duraklar ve mavi “P” işaretli bir otopark için küçük simgeler var. Üstte “Set pin”, “Share pins” ve “Whole map” düğmeleri. En üstte yeşil “SPOILER FREE” anahtarı, oynayış, 1. bölüm, görünüm, dil ve “Cheats” düğmesi ile altında arama alanı ve onun sağında yenileme düğmesi olan başlık. Sağda Map, 100%, Look up, Missions, Updates ve Data sekmeleri, “Save selection”, “Show saved selection” ve “Clear everything” düğmeleriyle “My selection” paneli ve altında ilerleme (0/44 yer, 0/1.923 konum, 0/35 satır). Haritada WAiNK noktalarının, flamingoların ve koleksiyon kartlarının konumları açık, her biri altın renkli bir piktogramla.',
          ru: 'Gee Tee Auto-MAP+ на компьютере: слева тёмная карта, приближенная к Vice City, с названиями улиц, розовыми точками для мест от сообщества и маленькими значками ресторанов, отелей, остановок и парковки с синей буквой «P». Над ней кнопки «Set pin», «Share pins» и «Whole map». Вверху шапка с зелёным переключателем «SPOILER FREE», прохождением, главой 1, оформлением, языком и кнопкой «Cheats», ниже поле поиска и справа от него кнопка обновления. Справа вкладки Map, 100%, Look up, Missions, Updates и Data, панель «My selection» с кнопками «Save selection», «Show saved selection» и «Clear everything», а под ней прогресс (0/44 места, 0/1923 точек, 0/35 строк). На карте включены точки WAiNK, фламинго и коллекционных карточек, каждая со своим золотым значком.',
          hi: 'कंप्यूटर पर Gee Tee Auto-MAP+: बाईं ओर गहरे रंग का नक्शा, Vice City पर ज़ूम किया हुआ, सड़कों के नामों, कम्युनिटी जगहों के गुलाबी बिंदुओं और रेस्तराँ, होटल, स्टॉप तथा नीले “P” वाली पार्किंग के छोटे चिह्नों के साथ। उसके ऊपर “Set pin”, “Share pins” और “Whole map” बटन। सबसे ऊपर हेडर में हरा “SPOILER FREE” स्विच, प्लेथ्रू, चैप्टर 1, दिखावट, भाषा और “Cheats” बटन, उनके नीचे खोज बॉक्स और उसके दाईं ओर रीफ़्रेश बटन। दाईं ओर Map, 100%, Look up, Missions, Updates और Data टैब, “Save selection”, “Show saved selection” और “Clear everything” बटनों वाला “My selection” पैनल और उसके नीचे प्रगति (0/44 जगहें, 0/1,923 ठिकाने, 0/35 पंक्तियाँ)। नक्शे पर WAiNK जगहों, फ़्लेमिंगो और ट्रेडिंग कार्ड के ठिकाने चालू हैं, हर एक सुनहरे चित्रचिह्न के साथ।',
          zh: '电脑上的 Gee Tee Auto-MAP+：左边是深色地图，放大到 Vice City，有街道名称、表示社区地点的粉色圆点，以及餐厅、酒店、车站和带蓝色“P”的停车场的小图标。地图上方是“Set pin”“Share pins”和“Whole map”按钮。顶部是页眉，有绿色的“SPOILER FREE”开关、周目、第 1 章、外观、语言和“Cheats”按钮，下面是搜索框，右侧是刷新按钮。右边是 Map、100%、Look up、Missions、Updates 和 Data 标签页、带有“Save selection”“Show saved selection”和“Clear everything”按钮的“My selection”面板，下面是进度（0/44 个地点、0/1,923 个收集地点、0/35 行）。地图上打开了 WAiNK 地点、火烈鸟和收集卡的收集地点，每个都显示为金色图标。',
          ja: 'パソコン版 Gee Tee Auto-MAP+。左に暗い地図があり、Vice City にズームして、通りの名前、コミュニティの場所を示すピンクの点、レストラン、ホテル、停留所、青い「P」の駐車場の小さなアイコンが見えます。その上に「Set pin」「Share pins」「Whole map」のボタン。いちばん上のヘッダーには緑の「SPOILER FREE」スイッチ、プレイスルー、第1章、外観、言語、「Cheats」ボタンがあり、その下に検索欄と、その右に更新ボタンがあります。右にはタブ Map、100%、Look up、Missions、Updates、Data、「Save selection」「Show saved selection」「Clear everything」のボタンがある「My selection」パネル、その下に進捗（場所0/44、収集地点0/1,923、行0/35）が並びます。地図では WAiNK スポット、フラミンゴ、トレーディングカードの収集地点が表示され、それぞれ金色のピクトグラムで示されています。',
          ko: '컴퓨터의 Gee Tee Auto-MAP+입니다. 왼쪽에 어두운 지도가 Vice City로 확대되어 있고, 거리 이름, 커뮤니티 장소를 나타내는 분홍색 점, 식당, 호텔, 정류장, 파란 “P”가 있는 주차장의 작은 아이콘이 보입니다. 그 위에 “Set pin”, “Share pins”, “Whole map” 버튼이 있습니다. 맨 위 헤더에는 초록색 “SPOILER FREE” 스위치, 플레이스루, 챕터 1, 화면 테마, 언어, “Cheats” 버튼이 있고 그 아래에 검색창과 그 오른쪽에 새로 고침 버튼이 있습니다. 오른쪽에는 Map, 100%, Look up, Missions, Updates, Data 탭과 “Save selection”, “Show saved selection”, “Clear everything” 버튼이 있는 “My selection” 패널, 그 아래에 진행 상황(장소 0/44, 수집 위치 0/1,923, 줄 0/35)이 있습니다. 지도에는 WAiNK 장소, 플라밍고, 트레이딩 카드의 수집 위치가 켜져 있으며 각각 금색 픽토그램으로 표시됩니다.'
        }
      },
      {
        files: {
          de: ['automap-handy-de.webp', 780, 1688],
          en: ['automap-handy-en.webp', 780, 1688]
        },
        alt: {
          de: 'Gee Tee Auto-MAP+ auf dem Handy hochkant: oben der Kopf mit Name, grünem Schalter „SPOILERFREI“, Durchgang, Kapitel, Darstellung, Sprache und Suchfeld. Darunter die ganze Karte im Raster der Planquadrate A bis M und 1 bis 9, mit Bündeln in den Farben der Countys, die die Zahl ihrer Orte tragen, einzelnen Pins und Piktogrammen. Über der Karte die Knöpfe „Pin setzen“, „Pins teilen“ und „Ganze Karte“, unten die Quellenangabe gtadb.org, mapheist.com und gta.wiki und die Legende.',
          en: 'Gee Tee Auto-MAP+ on a phone held upright: at the top the header with the name, the green “SPOILER FREE” switch, playthrough, chapter, appearance, language and the search field. Below it the whole map in a grid from A to M and 1 to 9, with clusters in the colors of the counties that carry the number of their places, single pins and pictograms. Above the map the buttons “Set pin”, “Share pins” and “Whole map”, at the bottom the credits gtadb.org, mapheist.com and gta.wiki and the legend.',
          es: 'Gee Tee Auto-MAP+ en el móvil en vertical: arriba la cabecera con el nombre, el interruptor verde «SPOILER FREE», partida, capítulo, apariencia, idioma y el campo de búsqueda. Debajo el mapa entero en una cuadrícula de la A a la M y del 1 al 9, con grupos en los colores de los condados que llevan el número de sus lugares, pins sueltos y pictogramas. Sobre el mapa los botones «Set pin», «Share pins» y «Whole map», abajo los créditos gtadb.org, mapheist.com y gta.wiki y la leyenda.',
          fr: 'Gee Tee Auto-MAP+ sur téléphone en position verticale : en haut l’en-tête avec le nom, l’interrupteur vert « SPOILER FREE », la partie, le chapitre, l’apparence, la langue et le champ de recherche. En dessous toute la carte dans une grille de A à M et de 1 à 9, avec des groupes aux couleurs des comtés qui portent le nombre de leurs lieux, des pins isolés et des pictogrammes. Au-dessus de la carte les boutons « Set pin », « Share pins » et « Whole map », en bas les sources gtadb.org, mapheist.com et gta.wiki et la légende.',
          it: 'Gee Tee Auto-MAP+ sul telefono in verticale: in alto l’intestazione con il nome, l’interruttore verde «SPOILER FREE», partita, capitolo, aspetto, lingua e il campo di ricerca. Sotto l’intera mappa in una griglia da A a M e da 1 a 9, con gruppi nei colori delle contee che riportano il numero dei loro luoghi, singoli pin e pittogrammi. Sopra la mappa i pulsanti «Set pin», «Share pins» e «Whole map», in basso le fonti gtadb.org, mapheist.com e gta.wiki e la legenda.',
          nl: 'Gee Tee Auto-MAP+ op een telefoon rechtop: bovenaan de kop met de naam, de groene schakelaar „SPOILER FREE”, speelronde, hoofdstuk, weergave, taal en het zoekveld. Daaronder de hele kaart in een raster van A tot M en 1 tot 9, met clusters in de kleuren van de counties die het aantal plekken dragen, losse pins en pictogrammen. Boven de kaart de knoppen „Set pin”, „Share pins” en „Whole map”, onderaan de bronvermelding gtadb.org, mapheist.com en gta.wiki en de legenda.',
          pl: 'Gee Tee Auto-MAP+ na telefonie w pionie: u góry nagłówek z nazwą, zielonym przełącznikiem „SPOILER FREE”, podejściem, rozdziałem, wyglądem, językiem i polem wyszukiwania. Pod nim cała mapa w siatce od A do M i od 1 do 9, ze skupiskami w kolorach hrabstw, które pokazują liczbę swoich miejsc, pojedynczymi pinami i piktogramami. Nad mapą przyciski „Set pin”, „Share pins” i „Whole map”, na dole źródła gtadb.org, mapheist.com i gta.wiki oraz legenda.',
          pt: 'Gee Tee Auto-MAP+ no celular na vertical: no alto o cabeçalho com o nome, o interruptor verde “SPOILER FREE”, campanha, capítulo, aparência, idioma e o campo de busca. Abaixo o mapa inteiro em uma grade de A a M e de 1 a 9, com grupos nas cores dos condados que mostram o número de seus lugares, pins avulsos e pictogramas. Acima do mapa os botões “Set pin”, “Share pins” e “Whole map”, embaixo os créditos gtadb.org, mapheist.com e gta.wiki e a legenda.',
          tr: 'Gee Tee Auto-MAP+ telefonda dik tutulmuş: üstte adı, yeşil “SPOILER FREE” anahtarı, oynayış, bölüm, görünüm, dil ve arama alanı olan başlık. Altında A’dan M’ye ve 1’den 9’a kare ızgarasında tüm harita; ilçelerin renklerinde, yer sayısını taşıyan kümeler, tek pinler ve simgeler. Haritanın üstünde “Set pin”, “Share pins” ve “Whole map” düğmeleri, altta gtadb.org, mapheist.com ve gta.wiki kaynak bilgisi ile lejant.',
          ru: 'Gee Tee Auto-MAP+ на телефоне в вертикальном положении: вверху шапка с названием, зелёным переключателем «SPOILER FREE», прохождением, главой, оформлением, языком и полем поиска. Ниже вся карта в сетке квадратов от A до M и от 1 до 9, с кластерами в цветах округов, на которых указано число мест, одиночными метками и значками. Над картой кнопки «Set pin», «Share pins» и «Whole map», внизу источники gtadb.org, mapheist.com и gta.wiki и легенда.',
          hi: 'फ़ोन पर सीधा पकड़े हुए Gee Tee Auto-MAP+: ऊपर हेडर में नाम, हरा “SPOILER FREE” स्विच, प्लेथ्रू, चैप्टर, दिखावट, भाषा और खोज बॉक्स। उसके नीचे A से M और 1 से 9 तक के ग्रिड में पूरा नक्शा, काउंटियों के रंगों में गुच्छे जिन पर जगहों की संख्या लिखी है, अकेले पिन और चिह्न। नक्शे के ऊपर “Set pin”, “Share pins” और “Whole map” बटन, नीचे gtadb.org, mapheist.com और gta.wiki के स्रोत और लेजेंड।',
          zh: '竖拿手机上的 Gee Tee Auto-MAP+：顶部页眉有名称、绿色的“SPOILER FREE”开关、周目、章节、外观、语言和搜索框。下面是按 A 到 M、1 到 9 方格划分的整张地图，有按各郡颜色显示、标着地点数量的聚合点，以及单个标记和图标。地图上方是“Set pin”“Share pins”和“Whole map”按钮，底部是 gtadb.org、mapheist.com 和 gta.wiki 的来源说明以及图例。',
          ja: 'スマホを縦にした Gee Tee Auto-MAP+。上のヘッダーに名前、緑の「SPOILER FREE」スイッチ、プレイスルー、章、外観、言語、検索欄があります。その下に、A から M と 1 から 9 のマス目に区切った地図全体があり、場所の数が書かれた各郡の色のまとまり、単独のピン、アイコンが見えます。地図の上に「Set pin」「Share pins」「Whole map」のボタン、下には gtadb.org、mapheist.com、gta.wiki の出典と凡例があります。',
          ko: '휴대폰을 세로로 든 Gee Tee Auto-MAP+입니다. 위쪽 헤더에 이름, 초록색 “SPOILER FREE” 스위치, 플레이스루, 챕터, 화면 테마, 언어, 검색창이 있습니다. 그 아래에는 A부터 M, 1부터 9까지의 격자로 나뉜 전체 지도가 있고, 장소 수가 적힌 카운티 색 묶음, 개별 핀, 아이콘이 보입니다. 지도 위에 “Set pin”, “Share pins”, “Whole map” 버튼이 있고, 아래에는 gtadb.org, mapheist.com, gta.wiki 출처와 범례가 있습니다.'
        }
      }
    ],
    steps: {
      de: [
        'Gee Tee Auto-MAP+ öffnen und oben dein Kapitel wählen. Solange „SPOILERFREI“ grün ist, verbirgt die Karte alles, was danach kommt: Missionsnamen, spätere Orte, Geheimnisse. Für einen zweiten Spielstand legst du im Reiter „Daten“ einen neuen Durchgang an.',
        'Suchen oder filtern: Das Suchfeld findet Orte, Läden nach ihrer Art (etwa „Kleidung“ oder „Parkhaus“), Zeilen der 100-%-Liste und Radiotitel. Unter „Countys“, „Kategorien“ und „Arten“ blendest du nur ein, was du sehen willst. Ein Klick auf einen Ort öffnet sein Fenster. Die festen Orte wie Unterschlüpfe, Garagen und Sehenswertes hakst du dort ab.',
        'Eigene Fundorte setzt du mit „Pin setzen“ und einem Tipp auf die Stelle. In den Reitern „100 %“, „Nachschlagen“ und „Missionen“ hakst du ab, was erledigt ist. „Pins teilen“ macht aus deinen Pins einen Link für Freunde, „Exportieren“ im Reiter „Daten“ sichert alles als Datei.'
      ],
      en: [
        'Open Gee Tee Auto-MAP+ and pick your chapter at the top. As long as “SPOILER FREE” is green, the map hides everything that comes later: mission names, later places, secrets. For a second save you create a new playthrough in the “Data” tab.',
        'Search or filter: the search field finds places, shops by type (such as “clothing” or “parking garage”), rows of the 100% list and radio songs. Under “Counties”, “Categories” and “Types” you show only what you want to see. A click on a place opens its window. The fixed places such as safehouses, garages and sights can be ticked off there.',
        'Mark your own finds with “Set pin” and a tap on the spot. In the “100%”, “Look up” and “Missions” tabs you tick off what is done. “Share pins” turns your pins into a link for friends, “Export” in the “Data” tab saves everything as a file.'
      ],
      es: [
        'Abre Gee Tee Auto-MAP+ y elige tu capítulo arriba. Mientras «SPOILER FREE» esté en verde, el mapa oculta todo lo que viene después: nombres de misiones, lugares posteriores, secretos. Para otra partida guardada, crea una nueva partida en la pestaña «Data».',
        'Busca o filtra: el campo de búsqueda encuentra lugares, tiendas por tipo (como «clothing» o «parking garage»), filas de la lista del 100 % y canciones de radio. En «Counties», «Categories» y «Types» muestras solo lo que quieres ver. Un clic en un lugar abre su ventana. Los lugares fijos, como escondites, garajes y sitios de interés, se marcan ahí.',
        'Marca tus propios hallazgos con «Set pin» y un toque en el sitio. En las pestañas «100%», «Look up» y «Missions» marcas lo que ya está hecho. «Share pins» convierte tus pins en un enlace para amigos, y «Export» en la pestaña «Data» guarda todo como archivo.'
      ],
      fr: [
        'Ouvrez Gee Tee Auto-MAP+ et choisissez votre chapitre en haut. Tant que « SPOILER FREE » est vert, la carte masque tout ce qui vient après : noms de missions, lieux ultérieurs, secrets. Pour une deuxième sauvegarde, vous créez une nouvelle partie dans l’onglet « Data ».',
        'Cherchez ou filtrez : le champ de recherche trouve des lieux, des boutiques par type (comme « clothing » ou « parking garage »), des lignes de la liste des 100 % et des titres de radio. Sous « Counties », « Categories » et « Types », vous n’affichez que ce que vous voulez voir. Un clic sur un lieu ouvre sa fenêtre. Les lieux fixes comme les planques, les garages et les sites à voir s’y cochent.',
        'Marquez vos propres trouvailles avec « Set pin » et un appui sur l’endroit. Dans les onglets « 100% », « Look up » et « Missions », vous cochez ce qui est fait. « Share pins » transforme vos pins en lien pour vos amis, « Export » dans l’onglet « Data » sauvegarde tout dans un fichier.'
      ],
      it: [
        'Apri Gee Tee Auto-MAP+ e scegli il tuo capitolo in alto. Finché «SPOILER FREE» è verde, la mappa nasconde tutto ciò che viene dopo: nomi delle missioni, luoghi successivi, segreti. Per un secondo salvataggio crei una nuova partita nella scheda «Data».',
        'Cerca o filtra: il campo di ricerca trova luoghi, negozi per tipo (come «clothing» o «parking garage»), righe della lista del 100 % e brani radio. Sotto «Counties», «Categories» e «Types» mostri solo ciò che vuoi vedere. Un clic su un luogo apre la sua finestra. I luoghi fissi come rifugi, garage e attrazioni li spunti lì.',
        'Segna le tue scoperte con «Set pin» e un tocco sul punto. Nelle schede «100%», «Look up» e «Missions» spunti ciò che è fatto. «Share pins» trasforma i tuoi pin in un link per gli amici, «Export» nella scheda «Data» salva tutto in un file.'
      ],
      nl: [
        'Open Gee Tee Auto-MAP+ en kies bovenaan je hoofdstuk. Zolang „SPOILER FREE” groen is, verbergt de kaart alles wat daarna komt: missienamen, latere plekken, geheimen. Voor een tweede spelstand maak je in het tabblad „Data” een nieuwe speelronde aan.',
        'Zoeken of filteren: het zoekveld vindt plekken, winkels op soort (zoals „clothing” of „parking garage”), regels van de 100%-lijst en radionummers. Onder „Counties”, „Categories” en „Types” toon je alleen wat je wilt zien. Een klik op een plek opent het venster ervan. De vaste plekken zoals schuilplaatsen, garages en bezienswaardigheden vink je daar af.',
        'Markeer je eigen vondsten met „Set pin” en een tik op de plek. In de tabbladen „100%”, „Look up” en „Missions” vink je af wat klaar is. „Share pins” maakt van je pins een link voor vrienden, „Export” in het tabblad „Data” bewaart alles als bestand.'
      ],
      pl: [
        'Otwórz Gee Tee Auto-MAP+ i wybierz u góry swój rozdział. Dopóki „SPOILER FREE” jest zielone, mapa ukrywa wszystko, co przychodzi później: nazwy misji, późniejsze miejsca, sekrety. Dla drugiego zapisu gry zakładasz nowe podejście na karcie „Data”.',
        'Szukaj lub filtruj: pole wyszukiwania znajduje miejsca, sklepy według rodzaju (na przykład „clothing” albo „parking garage”), wiersze listy 100% i utwory z radia. W „Counties”, „Categories” i „Types” pokazujesz tylko to, co chcesz zobaczyć. Kliknięcie miejsca otwiera jego okno. Stałe miejsca, takie jak kryjówki, garaże i atrakcje, odhaczasz tam.',
        'Własne znaleziska oznaczasz przez „Set pin” i dotknięcie miejsca. Na kartach „100%”, „Look up” i „Missions” odhaczasz to, co zrobione. „Share pins” zamienia twoje piny w link dla znajomych, a „Export” na karcie „Data” zapisuje wszystko jako plik.'
      ],
      pt: [
        'Abra o Gee Tee Auto-MAP+ e escolha seu capítulo no alto. Enquanto “SPOILER FREE” estiver verde, o mapa esconde tudo o que vem depois: nomes de missões, lugares posteriores, segredos. Para um segundo save, crie uma nova campanha na aba “Data”.',
        'Pesquise ou filtre: o campo de busca encontra lugares, lojas por tipo (como “clothing” ou “parking garage”), linhas da lista dos 100% e músicas de rádio. Em “Counties”, “Categories” e “Types” você mostra só o que quer ver. Um clique em um lugar abre a janela dele. Os lugares fixos, como esconderijos, garagens e pontos turísticos, são marcados ali.',
        'Marque seus próprios achados com “Set pin” e um toque no local. Nas abas “100%”, “Look up” e “Missions” você marca o que já foi feito. “Share pins” transforma seus pins em um link para os amigos, e “Export” na aba “Data” salva tudo como arquivo.'
      ],
      tr: [
        'Gee Tee Auto-MAP+’ı açın ve üstten bölümünüzü seçin. “SPOILER FREE” yeşil olduğu sürece harita sonrasında gelen her şeyi gizler: görev adları, sonraki yerler, sırlar. İkinci bir kayıt için “Data” sekmesinde yeni bir oynayış oluşturun.',
        'Arayın veya filtreleyin: arama alanı yerleri, türüne göre dükkânları (örneğin “clothing” ya da “parking garage”), %100 listesinin satırlarını ve radyo şarkılarını bulur. “Counties”, “Categories” ve “Types” altında yalnızca görmek istediklerinizi gösterirsiniz. Bir yere tıklamak penceresini açar. Sığınaklar, garajlar ve görülecek yerler gibi sabit yerleri orada işaretleyebilirsiniz.',
        'Kendi buluntularınızı “Set pin” ile ve yere dokunarak işaretleyin. “100%”, “Look up” ve “Missions” sekmelerinde bitirdiklerinizi işaretlersiniz. “Share pins” pinlerinizi arkadaşlar için bir bağlantıya çevirir, “Data” sekmesindeki “Export” her şeyi dosya olarak kaydeder.'
      ],
      ru: [
        'Откройте Gee Tee Auto-MAP+ и выберите вверху свою главу. Пока «SPOILER FREE» горит зелёным, карта скрывает всё, что идёт дальше: названия миссий, поздние места, секреты. Для второго сохранения создайте новое прохождение во вкладке «Data».',
        'Ищите или фильтруйте: поле поиска находит места, магазины по типу (например, «clothing» или «parking garage»), строки списка 100% и радиотреки. В разделах «Counties», «Categories» и «Types» вы оставляете только то, что хотите видеть. Щелчок по месту открывает его окно. Постоянные места вроде убежищ, гаражей и достопримечательностей можно отметить там же.',
        'Свои находки отмечайте через «Set pin» и касание нужной точки. Во вкладках «100%», «Look up» и «Missions» вы отмечаете выполненное. «Share pins» превращает ваши метки в ссылку для друзей, «Export» во вкладке «Data» сохраняет всё в файл.'
      ],
      hi: [
        'Gee Tee Auto-MAP+ खोलें और ऊपर अपना चैप्टर चुनें। जब तक “SPOILER FREE” हरा है, नक्शा उसके बाद आने वाली हर चीज़ छिपाए रखता है: मिशनों के नाम, आगे की जगहें, राज़। दूसरे सेव के लिए “Data” टैब में नया प्लेथ्रू बनाएँ।',
        'खोजें या फ़िल्टर करें: खोज बॉक्स जगहों, किस्म के हिसाब से दुकानों (जैसे “clothing” या “parking garage”), 100% सूची की पंक्तियों और रेडियो गानों को ढूँढता है। “Counties”, “Categories” और “Types” के नीचे आप सिर्फ़ वही दिखाते हैं जो देखना चाहते हैं। किसी जगह पर क्लिक करने से उसकी विंडो खुलती है। ठिकाने, गैराज और देखने लायक जगहों जैसी तय जगहें आप वहीं टिक कर सकते हैं।',
        'अपनी खोजी जगहों को “Set pin” से और जगह पर टैप करके चिह्नित करें। “100%”, “Look up” और “Missions” टैब में आप जो हो चुका है उसे टिक करते हैं। “Share pins” आपके पिन को दोस्तों के लिए एक लिंक में बदल देता है, “Data” टैब का “Export” सब कुछ फ़ाइल के रूप में सहेज लेता है।'
      ],
      zh: [
        '打开 Gee Tee Auto-MAP+，在顶部选择你的章节。只要“SPOILER FREE”是绿色，地图就会隐藏之后的一切：任务名称、后面的地点、秘密。想用第二个存档，就在“Data”标签页里新建一个周目。',
        '搜索或筛选：搜索框可以找到地点、按类型分的商店（比如“clothing”或“parking garage”）、100% 清单的各行和电台歌曲。在“Counties”“Categories”和“Types”下，只显示你想看的内容。点击一个地点会打开它的窗口。避难所、车库和景点这类固定地点可以在那里勾选。',
        '用“Set pin”并点按位置来标记自己的发现。在“100%”“Look up”和“Missions”标签页里勾掉已完成的内容。“Share pins”会把你的标记变成可发给朋友的链接，“Data”标签页里的“Export”会把全部内容保存为文件。'
      ],
      ja: [
        'Gee Tee Auto-MAP+ を開いて、上で自分の章を選びます。「SPOILER FREE」が緑のあいだは、その先にあるものをすべて地図が隠します。ミッション名も、あとで行く場所も、秘密もです。2つ目のセーブには、タブ「Data」で新しいプレイスルーを作ります。',
        '検索やフィルターを使います。検索欄では、場所、種類ごとの店（たとえば「clothing」や「parking garage」）、100%リストの行、ラジオの曲が見つかります。「Counties」「Categories」「Types」で、見たいものだけを表示できます。場所をクリックするとそのウィンドウが開きます。隠れ家、ガレージ、名所のような固定の場所は、そこでチェックできます。',
        '自分で見つけた場所は、「Set pin」を押して地点をタップして記録します。タブ「100%」「Look up」「Missions」では、済んだものにチェックを入れます。「Share pins」を使うと、自分のピンが友だち向けのリンクになり、タブ「Data」の「Export」を使うと、すべてをファイルに保存できます。'
      ],
      ko: [
        'Gee Tee Auto-MAP+를 열고 위에서 자신의 챕터를 고릅니다. “SPOILER FREE”가 초록색인 동안에는 그 뒤에 나오는 것을 지도가 모두 숨깁니다. 미션 이름, 나중에 가는 장소, 비밀까지 전부입니다. 두 번째 저장 데이터가 필요하면 “Data” 탭에서 새 플레이스루를 만드세요.',
        '검색하거나 필터를 씁니다. 검색창에서는 장소, 종류별 상점(예: “clothing” 또는 “parking garage”), 100% 목록의 줄, 라디오 곡을 찾을 수 있습니다. “Counties”, “Categories”, “Types”에서는 보고 싶은 것만 표시합니다. 장소를 클릭하면 그 창이 열립니다. 은신처, 차고, 명소 같은 고정 장소는 거기서 체크할 수 있습니다.',
        '직접 찾은 곳은 “Set pin”을 누르고 그 지점을 탭해서 표시합니다. “100%”, “Look up”, “Missions” 탭에서는 끝낸 것을 체크합니다. “Share pins”는 내 핀을 친구에게 보낼 링크로 만들어 주고, “Data” 탭의 “Export”는 모든 것을 파일로 저장합니다.'
      ]
    },
    pitfalls: {
      de: [
        'Die Karte kennt nur, was die Community eingetragen hat. Viele Läden und Sammelobjekte fehlen noch, und die Lage der festen Orte ist oft nur ungefähr. Was fehlt, setzt du als eigenen Pin.',
        'Fortschritt und Pins liegen nur in diesem Browser. Wer die Websitedaten löscht, löscht beides: vorher im Reiter „Daten“ exportieren. Auf ein zweites Gerät kommen sie ebenfalls per Export und Import.',
        'Offline geht es erst nach dem ersten Besuch, und nur mit den Teilen der Karte, die du schon angesehen hast.',
        'Die Oberfläche gibt es auf Deutsch und Englisch. Namen aus dem Spiel bleiben im Original.'
      ],
      en: [
        'The map only knows what the community has entered. Many shops and collectibles are still missing, and the position of the fixed places is often only approximate. What is missing you add as your own pin.',
        'Progress and pins live in this browser only. Clearing the site data deletes both: export in the “Data” tab first. Export and import also carry them to a second device.',
        'It works offline only after the first visit, and only with the parts of the map you have already looked at.',
        'The interface comes in German and English. Names from the game stay in the original.'
      ],
      es: [
        'El mapa solo conoce lo que ha anotado la comunidad. Todavía faltan muchas tiendas y coleccionables, y la posición de los lugares fijos suele ser solo aproximada. Lo que falta lo añades como pin propio.',
        'El progreso y los pins se guardan solo en este navegador. Si borras los datos del sitio, se borran los dos: exporta antes en la pestaña «Data». Con exportar e importar también pasan a un segundo dispositivo.',
        'Sin conexión solo funciona tras la primera visita, y solo con las partes del mapa que ya has mirado.',
        'La interfaz está en alemán y en inglés. Los nombres del juego se quedan en el original.'
      ],
      fr: [
        'La carte ne connaît que ce que la communauté a saisi. Beaucoup de boutiques et d’objets à collectionner manquent encore, et la position des lieux fixes n’est souvent qu’approximative. Ce qui manque, vous l’ajoutez comme pin personnel.',
        'La progression et les pins ne sont stockés que dans ce navigateur. Effacer les données du site supprime les deux : exportez d’abord dans l’onglet « Data ». L’export et l’import les transfèrent aussi sur un second appareil.',
        'Hors ligne, cela ne marche qu’après la première visite, et seulement avec les parties de la carte que vous avez déjà consultées.',
        'L’interface existe en allemand et en anglais. Les noms issus du jeu restent en version originale.'
      ],
      it: [
        'La mappa conosce solo ciò che la community ha inserito. Mancano ancora molti negozi e oggetti da collezione, e la posizione dei luoghi fissi è spesso solo approssimativa. Ciò che manca lo aggiungi come pin personale.',
        'Progressi e pin restano solo in questo browser. Cancellando i dati del sito si perdono entrambi: esporta prima nella scheda «Data». Con esportazione e importazione passano anche su un secondo dispositivo.',
        'Offline funziona solo dopo la prima visita, e solo con le parti della mappa che hai già guardato.',
        'L’interfaccia è in tedesco e in inglese. I nomi del gioco restano in originale.'
      ],
      nl: [
        'De kaart kent alleen wat de community heeft ingevoerd. Veel winkels en verzamelobjecten ontbreken nog, en de ligging van de vaste plekken is vaak maar bij benadering. Wat ontbreekt, voeg je toe als eigen pin.',
        'Voortgang en pins staan alleen in deze browser. Wis je de sitegegevens, dan verdwijnen allebei: exporteer eerst in het tabblad „Data”. Met exporteren en importeren zet je ze ook op een tweede apparaat.',
        'Offline werkt het pas na het eerste bezoek, en alleen met de delen van de kaart die je al hebt bekeken.',
        'De interface is er in het Duits en Engels. Namen uit het spel blijven in het origineel.'
      ],
      pl: [
        'Mapa zna tylko to, co wpisała społeczność. Wielu sklepów i znajdziek jeszcze brakuje, a położenie stałych miejsc bywa tylko przybliżone. To, czego brakuje, dodajesz jako własny pin.',
        'Postęp i piny są tylko w tej przeglądarce. Wyczyszczenie danych witryny usuwa jedno i drugie: najpierw wyeksportuj je na karcie „Data”. Eksport i import przenoszą je też na drugie urządzenie.',
        'Offline działa dopiero po pierwszej wizycie i tylko z tymi częściami mapy, które już oglądano.',
        'Interfejs jest po niemiecku i po angielsku. Nazwy z gry zostają w oryginale.'
      ],
      pt: [
        'O mapa só conhece o que a comunidade cadastrou. Muitas lojas e colecionáveis ainda faltam, e a posição dos lugares fixos costuma ser só aproximada. O que falta você adiciona como pin próprio.',
        'Progresso e pins ficam só neste navegador. Limpar os dados do site apaga os dois: exporte antes na aba “Data”. Exportar e importar também levam tudo para um segundo dispositivo.',
        'Offline só funciona após a primeira visita, e apenas com as partes do mapa que você já viu.',
        'A interface existe em alemão e inglês. Os nomes do jogo ficam no original.'
      ],
      tr: [
        'Harita yalnızca topluluğun girdiklerini bilir. Birçok dükkân ve koleksiyon öğesi hâlâ eksik, sabit yerlerin konumu da çoğu zaman yaklaşıktır. Eksik olanı kendi pininiz olarak eklersiniz.',
        'İlerleme ve pinler yalnızca bu tarayıcıda durur. Site verilerini silmek ikisini de siler: önce “Data” sekmesinden dışa aktarın. İkinci bir cihaza da dışa ve içe aktarma ile taşınırlar.',
        'Çevrimdışı çalışma ancak ilk ziyaretten sonra mümkündür, o da yalnızca haritanın daha önce baktığınız bölümleriyle.',
        'Arayüz Almanca ve İngilizce olarak sunuluyor. Oyundaki adlar orijinal hâliyle kalır.'
      ],
      ru: [
        'Карта знает только то, что внесло сообщество. Многих магазинов и коллекционных предметов пока нет, а расположение постоянных мест часто приблизительное. Чего не хватает, добавьте своей меткой.',
        'Прогресс и метки хранятся только в этом браузере. Если очистить данные сайта, пропадёт и то и другое: сначала сделайте экспорт во вкладке «Data». На второе устройство их тоже переносят экспорт и импорт.',
        'Офлайн всё работает только после первого посещения и только с теми частями карты, которые вы уже открывали.',
        'Интерфейс есть на немецком и английском. Названия из игры остаются в оригинале.'
      ],
      hi: [
        'नक्शा सिर्फ़ वही जानता है जो कम्युनिटी ने दर्ज किया है। कई दुकानें और जमा करने की चीज़ें अभी नहीं हैं, और तय जगहों की स्थिति अक्सर बस अंदाज़न होती है। जो कम है उसे आप अपने पिन के रूप में जोड़ें।',
        'प्रगति और पिन सिर्फ़ इसी ब्राउज़र में रहते हैं। साइट का डेटा मिटाने पर दोनों मिट जाते हैं: पहले “Data” टैब में एक्सपोर्ट कर लें। दूसरे डिवाइस पर भी वे एक्सपोर्ट और इंपोर्ट से ही पहुँचते हैं।',
        'ऑफ़लाइन यह पहली विज़िट के बाद ही चलता है, और वह भी सिर्फ़ नक्शे के उन हिस्सों के साथ जिन्हें आप पहले देख चुके हैं।',
        'इंटरफ़ेस जर्मन और अंग्रेज़ी में है। खेल के नाम मूल रूप में ही रहते हैं।'
      ],
      zh: [
        '地图只知道社区录入的内容。很多商店和收集品还没有，固定地点的位置也常常只是大致的。缺的部分，你可以自己加标记。',
        '进度和标记只保存在这个浏览器里。清除网站数据会把两者一起删掉：请先在“Data”标签页里导出。导出再导入，也能把它们带到第二台设备上。',
        '只有首次访问之后才能离线使用，而且只能用你已经看过的那部分地图。',
        '界面有德语和英语两种。游戏里的名称保持原样。'
      ],
      ja: [
        '地図が知っているのは、コミュニティが登録した内容だけです。多くの店や収集アイテムがまだ載っておらず、固定の場所の位置もおおよそのことが多いです。足りないものは、自分のピンとして追加してください。',
        '進捗とピンは、このブラウザの中にだけ保存されます。サイトのデータを消すと両方とも消えるので、先にタブ「Data」でエクスポートしてください。別の端末へも、エクスポートとインポートで移せます。',
        'オフラインで使えるのは初回アクセスのあとだけで、すでに見たことのある部分の地図に限られます。',
        '画面は、ドイツ語と英語で使えます。ゲームの中の名前は原文のままです。'
      ],
      ko: [
        '지도는 커뮤니티가 입력한 내용만 압니다. 많은 상점과 수집 요소가 아직 빠져 있고, 고정 장소의 위치도 대략적인 경우가 많습니다. 빠진 것은 내 핀으로 추가하세요.',
        '진행 상황과 핀은 이 브라우저에만 저장됩니다. 사이트 데이터를 지우면 둘 다 사라지니, 먼저 “Data” 탭에서 내보내기를 하세요. 다른 기기로도 내보내기와 가져오기로 옮길 수 있습니다.',
        '오프라인은 첫 방문 후에만 되고, 이미 본 지도 부분에서만 작동합니다.',
        '화면은 독일어와 영어로 제공됩니다. 게임 속 이름은 원어 그대로입니다.'
      ]
    },
    docs: {
      de: 'https://github.com/Dennismit2n/auto-map#readme',
      en: 'https://github.com/Dennismit2n/auto-map#readme',
      es: 'https://github.com/Dennismit2n/auto-map#readme',
      fr: 'https://github.com/Dennismit2n/auto-map#readme',
      it: 'https://github.com/Dennismit2n/auto-map#readme',
      nl: 'https://github.com/Dennismit2n/auto-map#readme',
      pl: 'https://github.com/Dennismit2n/auto-map#readme',
      pt: 'https://github.com/Dennismit2n/auto-map#readme',
      tr: 'https://github.com/Dennismit2n/auto-map#readme',
      ru: 'https://github.com/Dennismit2n/auto-map#readme',
      hi: 'https://github.com/Dennismit2n/auto-map#readme',
      zh: 'https://github.com/Dennismit2n/auto-map#readme',
      ja: 'https://github.com/Dennismit2n/auto-map#readme',
      ko: 'https://github.com/Dennismit2n/auto-map#readme'
    }
  },
  streckenblitz: {
    purpose: {
      de: 'Für alle, die zwischendurch ein paar Runden drehen wollen: am Rechner mit Tasten oder Gamepad, am Handy und Tablet mit den Fingern. Streckenblitz ist ein Formelrennen mit Blick von hinter dem Auto, auf einem kleinen Pixelraster mit vollen Farben, wie die frühen Rennspiele, nur in der Abenddämmerung und ohne einen einzigen Blitz. Drei Strecken, sieben Gegner mit eigenem Fahrstil und ein Zeitfahren mit Rekord je Strecke. In den Einstellungen gibt es dieselben Sehhilfen wie überall in der Werkstatt. Dein Browser merkt sich nur Sprache, Ton, Strecke, Darstellung und deine Bestzeiten.',
      en: 'For anyone who wants to drive a few laps in between: on a computer with keys or a gamepad, on phones and tablets with your fingers. Streckenblitz is a formula racer seen from behind the car, on a small pixel grid in full color, like the early racing games, only at dusk and without a single flash. Three tracks, seven rivals with their own driving styles and a time trial with a record per track. The settings have the same vision aids as everywhere in the workshop. Your browser only remembers the language, sound, track, appearance and your best times.',
      es: 'Para quien quiere dar unas vueltas de vez en cuando: en el ordenador con teclado o mando, en el móvil y la tableta con los dedos. Streckenblitz es una carrera de fórmula vista desde detrás del coche, en una pequeña rejilla de píxeles a todo color, como los primeros juegos de carreras, solo que al atardecer y sin un solo destello. Tres circuitos, siete rivales con su propio estilo y una contrarreloj con récord por circuito. En los ajustes están las mismas ayudas visuales que en todo el taller. Tu navegador solo recuerda el idioma, el sonido, el circuito, la apariencia y tus mejores tiempos.',
      fr: 'Pour tous ceux qui veulent faire quelques tours entre deux choses : sur ordinateur au clavier ou à la manette, sur téléphone et tablette avec les doigts. Streckenblitz est une course de formule vue de derrière la voiture, sur une petite grille de pixels en pleines couleurs, comme les premiers jeux de course, mais au crépuscule et sans un seul flash. Trois circuits, sept rivaux au style bien à eux et un contre-la-montre avec un record par circuit. Les réglages offrent les mêmes aides visuelles que partout dans l’atelier. Votre navigateur ne retient que la langue, le son, le circuit, l’apparence et vos meilleurs temps.',
      it: 'Per chi vuole fare qualche giro ogni tanto: sul computer con tastiera o gamepad, su telefono e tablet con le dita. Streckenblitz è una corsa di formula vista da dietro l’auto, su una piccola griglia di pixel a colori pieni, come i primi giochi di corse, solo al crepuscolo e senza un solo lampo. Tre circuiti, sette avversari con il loro stile di guida e una prova a tempo con record per circuito. Nelle impostazioni ci sono gli stessi aiuti visivi di tutto il laboratorio. Il tuo browser ricorda solo lingua, suono, circuito, aspetto e i tuoi tempi migliori.',
      nl: 'Voor iedereen die tussendoor een paar rondjes wil rijden: op de computer met toetsen of een gamepad, op telefoon en tablet met je vingers. Streckenblitz is een formulerace gezien van achter de auto, op een klein pixelraster met volle kleuren, zoals de vroege racegames, alleen in de schemering en zonder één flits. Drie circuits, zeven tegenstanders met een eigen rijstijl en een tijdrit met een record per circuit. In de instellingen staan dezelfde kijkhulpen als overal in de werkplaats. Je browser onthoudt alleen taal, geluid, circuit, weergave en je beste tijden.',
      pl: 'Dla każdego, kto chce przejechać kilka okrążeń w przerwie: na komputerze klawiszami albo padem, na telefonie i tablecie palcami. Streckenblitz to wyścig formuły widziany zza auta, na małej siatce pikseli w pełnych kolorach, jak dawne gry wyścigowe, tylko o zmierzchu i bez ani jednego błysku. Trzy tory, siedmiu rywali z własnym stylem jazdy i jazda na czas z rekordem dla każdego toru. W ustawieniach są te same pomoce wzrokowe co w całym warsztacie. Twoja przeglądarka zapamiętuje tylko język, dźwięk, tor, wygląd i twoje najlepsze czasy.',
      pt: 'Para quem quer dar umas voltas de vez em quando: no computador com teclado ou controle, no celular e no tablet com os dedos. Streckenblitz é uma corrida de fórmula vista de trás do carro, em uma pequena grade de pixels com cores cheias, como os primeiros jogos de corrida, só que ao entardecer e sem um único flash. Três pistas, sete rivais com estilo próprio e um contra o relógio com recorde por pista. Nos ajustes estão os mesmos recursos visuais de toda a oficina. Seu navegador guarda apenas o idioma, o som, a pista, a aparência e seus melhores tempos.',
      tr: 'Arada birkaç tur atmak isteyen herkes için: bilgisayarda klavye ya da gamepad ile, telefonda ve tablette parmaklarla. Streckenblitz, aracın arkasından görülen bir formül yarışıdır; küçük bir piksel ızgarasında, tam renklerle, ilk yarış oyunları gibi, ama alacakaranlıkta ve tek bir flaş olmadan. Üç pist, her biri kendi tarzında süren yedi rakip ve her pist için rekorlu zamana karşı modu. Ayarlarda atölyenin her yerindeki görme yardımları var. Tarayıcınız yalnızca dili, sesi, pisti, görünümü ve en iyi sürelerinizi hatırlar.',
      ru: 'Для всех, кто хочет между делом проехать пару кругов: на компьютере клавишами или геймпадом, на телефоне и планшете пальцами. Streckenblitz это гонка формулы с видом из-за машины, на маленькой пиксельной сетке и в полном цвете, как первые гоночные игры, только в сумерках и без единой вспышки. Три трассы, семь соперников со своим стилем езды и заезд на время с рекордом для каждой трассы. В настройках есть те же помощники для зрения, что и во всей мастерской. Браузер запоминает только язык, звук, трассу, оформление и ваши лучшие времена.',
      hi: 'उन सबके लिए जो बीच बीच में कुछ लैप लगाना चाहते हैं: कंप्यूटर पर कीबोर्ड या गेमपैड से, फ़ोन और टैबलेट पर उँगलियों से। Streckenblitz एक फ़ॉर्मूला रेस है जिसमें नज़ारा कार के पीछे से है, छोटे पिक्सेल ग्रिड पर पूरे रंगों में, शुरुआती रेसिंग गेम जैसा, बस शाम के धुंधलके में और बिना एक भी चमक के। तीन ट्रैक, अपने अपने अंदाज़ वाले सात प्रतिद्वंद्वी और हर ट्रैक के रिकॉर्ड वाला टाइम ट्रायल। सेटिंग्स में पूरी वर्कशॉप जैसी ही देखने की सहायता है। आपका ब्राउज़र सिर्फ़ भाषा, आवाज़, ट्रैक, थीम और आपके सबसे अच्छे समय याद रखता है।',
      zh: '适合想在空闲时跑几圈的人：电脑上用键盘或手柄，手机和平板上用手指。Streckenblitz 是一款从车后视角看的方程式赛车，画面是小小的像素网格，色彩饱满，像早期的赛车游戏，只是在黄昏里，而且没有一次闪光。三条赛道、七名驾驶风格各异的对手，还有每条赛道都记录成绩的计时赛。设置里有和整个工作室一样的视觉辅助。浏览器只会记住语言、声音、赛道、外观和你的最佳成绩。',
      ja: 'ちょっとした合間に何周か走りたい人のために。パソコンならキーかゲームパッド、スマホやタブレットなら指で遊べます。Streckenblitz は車の後ろから見るフォーミュラレースで、小さなピクセルの画面を豊かな色で描いています。昔のレースゲームのようで、ただし夕暮れの中、フラッシュは一度もありません。3つのコース、走り方の違うライバル7台、そしてコースごとに記録が残るタイムアタック。設定には工房のどこでも同じ見やすさの設定があります。ブラウザが覚えるのは言語、サウンド、コース、外観、ベストタイムだけです。',
      ko: '틈틈이 몇 바퀴 달리고 싶은 분을 위한 게임입니다. 컴퓨터에서는 키보드나 게임패드로, 휴대폰과 태블릿에서는 손가락으로 합니다. Streckenblitz는 차 뒤에서 보는 포뮬러 레이스로, 작은 픽셀 화면을 풍부한 색으로 그렸습니다. 초창기 레이싱 게임 같지만, 해 질 녘에 달리고 번쩍임은 한 번도 없습니다. 트랙 세 개, 저마다 운전 스타일이 다른 라이벌 7명, 트랙마다 기록이 남는 타임 트라이얼이 있습니다. 설정에는 작업실 어디서나 같은 보기 도움 기능이 있습니다. 브라우저는 언어, 소리, 트랙, 테마, 최고 기록만 기억합니다.'
    },
    shots: [
      {
        files: {
          de: ['streckenblitz-de.webp', 1440, 900],
          en: ['streckenblitz-en.webp', 1440, 900]
        },
        alt: {
          de: 'Streckenblitz am Rechner im Rennen auf Möwenkap in der Abenddämmerung: vorn der eigene petrolfarbene Formelwagen, davor ein roter Gegner und weiter vorn der Pulk, links und rechts Palmen unter violettem Himmel. Oben links Platz 7/8 und Runde 1/3, oben rechts die Zeit 0:05,1, unten links die Streckenkarte und daneben 305 km/h mit dem Akku-Balken, ganz unten die Tastenhilfe.',
          en: 'Streckenblitz on a computer, racing on Möwenkap at dusk: in front your own teal formula car, ahead of it a red rival and further on the pack, palms on both sides under a violet sky. Top left position 7/8 and lap 1/3, top right the time 0:05.1, bottom left the track map and next to it 305 km/h with the battery bar, at the very bottom the key help.',
          es: 'Streckenblitz en el ordenador, en carrera en Möwenkap al atardecer: delante tu propio coche de fórmula color petróleo, por delante un rival rojo y más lejos el pelotón, palmeras a ambos lados bajo un cielo violeta. Arriba a la izquierda Pos 7/8 y Lap 1/3, arriba a la derecha el tiempo 0:05.1, abajo a la izquierda el mapa del circuito y al lado 305 km/h con la barra Battery, y abajo del todo la ayuda de teclas. La interfaz de la imagen está en inglés.',
          fr: 'Streckenblitz sur ordinateur, en course à Möwenkap au crépuscule : devant, votre propre formule bleu pétrole, plus loin un rival rouge puis le peloton, des palmiers des deux côtés sous un ciel violet. En haut à gauche Pos 7/8 et Lap 1/3, en haut à droite le temps 0:05.1, en bas à gauche la carte du circuit et à côté 305 km/h avec la barre Battery, tout en bas l’aide des touches. L’interface de l’image est en anglais.',
          it: 'Streckenblitz sul computer, in gara a Möwenkap al crepuscolo: davanti la tua formula color petrolio, più avanti un avversario rosso e poi il gruppo, palme ai due lati sotto un cielo viola. In alto a sinistra Pos 7/8 e Lap 1/3, in alto a destra il tempo 0:05.1, in basso a sinistra la mappa del circuito e accanto 305 km/h con la barra Battery, in fondo l’aiuto dei tasti. L’interfaccia nell’immagine è in inglese.',
          nl: 'Streckenblitz op de computer, in een race op Möwenkap in de schemering: vooraan je eigen petrolblauwe formulewagen, daarvoor een rode tegenstander en verderop het peloton, palmen aan beide kanten onder een violette lucht. Linksboven Pos 7/8 en Lap 1/3, rechtsboven de tijd 0:05.1, linksonder de circuitkaart en daarnaast 305 km/h met de balk Battery, helemaal onderaan de toetsenhulp. De interface in de afbeelding is Engels.',
          pl: 'Streckenblitz na komputerze, wyścig na Möwenkap o zmierzchu: z przodu twój własny bolid w kolorze petrol, przed nim czerwony rywal, a dalej peleton, po obu stronach palmy pod fioletowym niebem. W lewym górnym rogu Pos 7/8 i Lap 1/3, w prawym górnym czas 0:05.1, w lewym dolnym mapa toru, obok 305 km/h z paskiem Battery, na samym dole pomoc klawiszy. Interfejs na obrazku jest po angielsku.',
          pt: 'Streckenblitz no computador, correndo em Möwenkap ao entardecer: na frente o seu carro de fórmula cor de petróleo, adiante um rival vermelho e mais longe o pelotão, palmeiras dos dois lados sob um céu violeta. No canto superior esquerdo Pos 7/8 e Lap 1/3, no superior direito o tempo 0:05.1, no inferior esquerdo o mapa da pista e ao lado 305 km/h com a barra Battery, e bem embaixo a ajuda de teclas. A interface na imagem está em inglês.',
          tr: 'Bilgisayarda Streckenblitz, alacakaranlıkta Möwenkap’ta yarış: önde kendi petrol mavisi formül aracınız, onun önünde kırmızı bir rakip ve daha ileride grup, iki yanda mor gökyüzü altında palmiyeler. Sol üstte Pos 7/8 ve Lap 1/3, sağ üstte 0:05.1 süresi, sol altta pist haritası ve yanında Battery çubuğuyla 305 km/h, en altta tuş yardımı. Görseldeki arayüz İngilizcedir.',
          ru: 'Streckenblitz на компьютере, гонка на Möwenkap в сумерках: впереди ваша машина цвета морской волны, перед ней красный соперник, дальше группа, по обеим сторонам пальмы под фиолетовым небом. Вверху слева Pos 7/8 и Lap 1/3, вверху справа время 0:05.1, внизу слева карта трассы, рядом 305 km/h с полоской Battery, в самом низу подсказка по клавишам. Интерфейс на снимке на английском.',
          hi: 'कंप्यूटर पर Streckenblitz, शाम के धुंधलके में Möwenkap पर रेस: सामने आपकी अपनी पेट्रोल नीले रंग की फ़ॉर्मूला कार, उसके आगे एक लाल प्रतिद्वंद्वी और और आगे बाकी कारें, दोनों ओर बैंगनी आसमान के नीचे ताड़ के पेड़। ऊपर बाईं ओर Pos 7/8 और Lap 1/3, ऊपर दाईं ओर समय 0:05.1, नीचे बाईं ओर ट्रैक का नक्शा और उसके पास Battery पट्टी के साथ 305 km/h, सबसे नीचे कुंजियों की मदद। चित्र में इंटरफ़ेस अंग्रेज़ी में है।',
          zh: '电脑上的 Streckenblitz，在黄昏的 Möwenkap 比赛：最前面是你自己的青绿色方程式赛车，前方有一辆红色对手，更远处是车群，两侧是紫色天空下的棕榈树。左上角是 Pos 7/8 和 Lap 1/3，右上角是时间 0:05.1，左下角是赛道地图，旁边是 305 km/h 和 Battery 电量条，最下面是按键提示。图中界面为英文。',
          ja: 'パソコン版 Streckenblitz、夕暮れの Möwenkap でのレース。手前に自分のティール色のフォーミュラカー、その先に赤いライバル、さらに先に集団、両側には紫の空の下にヤシの木。左上に Pos 7/8 と Lap 1/3、右上にタイム 0:05.1、左下にコースマップ、その横に 305 km/h と Battery のバー、いちばん下にキーの説明があります。画像の画面は英語です。',
          ko: '컴퓨터의 Streckenblitz, 해 질 녘 Möwenkap에서의 레이스입니다. 앞쪽에 내 청록색 포뮬러 카, 그 앞에 빨간 라이벌, 더 멀리 무리가 있고, 양쪽에는 보랏빛 하늘 아래 야자수가 서 있습니다. 왼쪽 위에 Pos 7/8과 Lap 1/3, 오른쪽 위에 시간 0:05.1, 왼쪽 아래에 트랙 지도와 그 옆에 Battery 막대와 함께 305 km/h, 맨 아래에 키 안내가 있습니다. 그림 속 화면은 영어입니다.'
        }
      },
      {
        files: {
          de: ['streckenblitz-handy-de.webp', 1688, 780],
          en: ['streckenblitz-handy-en.webp', 1688, 780]
        },
        alt: {
          de: 'Streckenblitz auf dem Handy quer im selben Rennen auf Möwenkap: links unten die Lenkzone mit Kugel und zwei Pfeilen, rechts die Knöpfe Bremse und Gas, über dem Gas der Knopf Turbo. Oben links der Pausenknopf, daneben Platz 7/8, Runde 1/3 und darunter 306 km/h mit dem Akku, oben rechts die Zeit 0:05,1 mit letzter und bester Runde, darunter die Streckenkarte.',
          en: 'Streckenblitz on a phone held sideways, same race on Möwenkap: bottom left the steering zone with a ball and two arrows, on the right the buttons Brake and Gas, above Gas the Boost button. Top left the pause button, next to it Pos 7/8, Lap 1/3 and below 305 km/h with the battery, top right the time 0:05.1 with last and best lap, below it the track map.',
          es: 'Streckenblitz en el móvil en horizontal, la misma carrera en Möwenkap: abajo a la izquierda la zona de dirección con una bola y dos flechas, a la derecha los botones Brake y Gas, encima de Gas el botón Boost. Arriba a la izquierda el botón de pausa, al lado Pos 7/8, Lap 1/3 y debajo 305 km/h con la batería, arriba a la derecha el tiempo 0:05.1 con la última y la mejor vuelta, y debajo el mapa del circuito. La interfaz de la imagen está en inglés.',
          fr: 'Streckenblitz sur téléphone à l’horizontale, même course à Möwenkap : en bas à gauche la zone de direction avec une bille et deux flèches, à droite les boutons Brake et Gas, au-dessus de Gas le bouton Boost. En haut à gauche le bouton pause, à côté Pos 7/8, Lap 1/3 et dessous 305 km/h avec la batterie, en haut à droite le temps 0:05.1 avec le dernier et le meilleur tour, dessous la carte du circuit. L’interface de l’image est en anglais.',
          it: 'Streckenblitz sul telefono in orizzontale, stessa gara a Möwenkap: in basso a sinistra la zona di sterzo con una sfera e due frecce, a destra i pulsanti Brake e Gas, sopra Gas il pulsante Boost. In alto a sinistra il pulsante pausa, accanto Pos 7/8, Lap 1/3 e sotto 305 km/h con la batteria, in alto a destra il tempo 0:05.1 con ultimo e miglior giro, sotto la mappa del circuito. L’interfaccia nell’immagine è in inglese.',
          nl: 'Streckenblitz op een telefoon die dwars ligt, dezelfde race op Möwenkap: linksonder de stuurzone met een bol en twee pijlen, rechts de knoppen Brake en Gas, boven Gas de knop Boost. Linksboven de pauzeknop, daarnaast Pos 7/8, Lap 1/3 en eronder 305 km/h met de accu, rechtsboven de tijd 0:05.1 met laatste en beste ronde, daaronder de circuitkaart. De interface in de afbeelding is Engels.',
          pl: 'Streckenblitz na telefonie trzymanym poziomo, ten sam wyścig na Möwenkap: w lewym dolnym rogu strefa skrętu z kulką i dwiema strzałkami, po prawej przyciski Brake i Gas, nad Gas przycisk Boost. W lewym górnym rogu przycisk pauzy, obok Pos 7/8, Lap 1/3, a pod nimi 305 km/h z baterią, w prawym górnym czas 0:05.1 z ostatnim i najlepszym okrążeniem, pod nim mapa toru. Interfejs na obrazku jest po angielsku.',
          pt: 'Streckenblitz no celular na horizontal, a mesma corrida em Möwenkap: no canto inferior esquerdo a zona de direção com uma bola e duas setas, à direita os botões Brake e Gas, acima de Gas o botão Boost. No canto superior esquerdo o botão de pausa, ao lado Pos 7/8, Lap 1/3 e abaixo 305 km/h com a bateria, no superior direito o tempo 0:05.1 com a última e a melhor volta, e abaixo o mapa da pista. A interface na imagem está em inglês.',
          tr: 'Yan tutulmuş telefonda Streckenblitz, Möwenkap’taki aynı yarış: sol altta top ve iki okla direksiyon alanı, sağda Brake ve Gas düğmeleri, Gas’ın üstünde Boost düğmesi. Sol üstte duraklatma düğmesi, yanında Pos 7/8, Lap 1/3 ve altında bataryayla 305 km/h, sağ üstte son ve en iyi turla 0:05.1 süresi, altında pist haritası. Görseldeki arayüz İngilizcedir.',
          ru: 'Streckenblitz на телефоне в горизонтальном положении, та же гонка на Möwenkap: внизу слева зона руля с шариком и двумя стрелками, справа кнопки Brake и Gas, над Gas кнопка Boost. Вверху слева кнопка паузы, рядом Pos 7/8, Lap 1/3, под ними 305 km/h с зарядом, вверху справа время 0:05.1 с последним и лучшим кругом, под ним карта трассы. Интерфейс на снимке на английском.',
          hi: 'फ़ोन को आड़ा पकड़कर Streckenblitz, Möwenkap पर वही रेस: नीचे बाईं ओर गेंद और दो तीरों वाला स्टीयरिंग क्षेत्र, दाईं ओर Brake और Gas बटन, Gas के ऊपर Boost बटन। ऊपर बाईं ओर विराम बटन, उसके पास Pos 7/8, Lap 1/3 और नीचे बैटरी के साथ 305 km/h, ऊपर दाईं ओर आख़िरी और सबसे अच्छे लैप के साथ समय 0:05.1, उसके नीचे ट्रैक का नक्शा। चित्र में इंटरफ़ेस अंग्रेज़ी में है।',
          zh: '横屏手机上的 Streckenblitz，同一场 Möwenkap 比赛：左下角是带一个圆球和两个箭头的转向区，右侧是 Brake 和 Gas 按钮，Gas 上方是 Boost 按钮。左上角是暂停按钮，旁边是 Pos 7/8、Lap 1/3，下面是 305 km/h 和电量，右上角是时间 0:05.1 以及上一圈和最佳圈，下面是赛道地图。图中界面为英文。',
          ja: '横向きのスマホで遊ぶ Streckenblitz、Möwenkap での同じレース。左下にボールと2つの矢印があるハンドル操作エリア、右に Brake と Gas のボタン、Gas の上に Boost のボタン。左上にポーズボタン、その横に Pos 7/8、Lap 1/3、その下にバッテリーと 305 km/h、右上に前の周とベストの周つきのタイム 0:05.1、その下にコースマップがあります。画像の画面は英語です。',
          ko: '가로로 든 휴대폰의 Streckenblitz, Möwenkap에서의 같은 레이스입니다. 왼쪽 아래에 공과 화살표 두 개가 있는 핸들 영역, 오른쪽에 Brake와 Gas 버튼, Gas 위에 Boost 버튼이 있습니다. 왼쪽 위에 일시정지 버튼, 그 옆에 Pos 7/8, Lap 1/3, 아래에 배터리와 305 km/h, 오른쪽 위에 이전 랩과 최고 랩이 붙은 시간 0:05.1, 그 아래에 트랙 지도가 있습니다. 그림 속 화면은 영어입니다.'
        }
      }
    ],
    steps: {
      de: [
        'Streckenblitz öffnen und in der Streckenwahl eine der drei Strecken nehmen: Möwenkap, Mondsenke oder Tannenjoch. Darunter wählst du „Rennen“ gegen sieben Gegner oder „Zeitfahren“ allein, dazu 3 oder 5 Runden, dann „Los“. Mit Tasten geht das auch: Enter startet, ← → wählt die Strecke, R und Z den Modus, 3 und 5 die Runden. Das Spiel startet stumm, „Ton aus“ oder die Taste T schaltet den Ton ein.',
        'Gas gibst du mit ↑ oder W, du bremst mit ↓, S oder der Leertaste und lenkst mit ← → oder A D. Am Gamepad lenken linker Stick oder Steuerkreuz, rechter Trigger oder A gibt Gas, linker Trigger oder B bremst. Am Handy hältst du es quer: links liegt die Lenkzone, die Stelle deines Fingers lenkt, rechts liegen „Gas“, „Bremse“ und „Turbo“. Wer zu schnell in die Kurve geht, den trägt die Fliehkraft ins Gras.',
        'Unter dem Tempo steht der Akku. Bremsen lädt ihn, Rollen ohne Gas ein wenig, Gas nie. Ab einem Viertel Ladung zünden E oder Umschalt, RB am Gamepad oder der Knopf „Turbo“ drei Sekunden Schub. Pause gibt es mit Esc, P, Start oder dem Knopf oben links. Am Ende siehst du Platz, Zeit und beste Runde je Fahrer, und die Bestzeit im Zeitfahren steht danach in der Streckenwahl.'
      ],
      en: [
        'Open Streckenblitz and pick one of the three tracks in the track selection: Möwenkap, Mondsenke or Tannenjoch. Below it you choose “Race” against seven rivals or “Time trial” on your own, plus 3 or 5 laps, then “Go”. Keys work too: Enter starts, ← → picks the track, R and Z the mode, 3 and 5 the laps. The game starts silent, “Sound off” or the T key turns the sound on.',
        'You accelerate with ↑ or W, brake with ↓, S or Space and steer with ← → or A D. On a gamepad the left stick or D-pad steers, the right trigger or A accelerates, the left trigger or B brakes. On a phone, hold it sideways: the steering zone is on the left, where your finger rests is where you steer, and “Gas”, “Brake” and “Boost” sit on the right. Take a corner too fast and the centrifugal force carries you into the grass.',
        'The battery sits below the speed. Braking charges it, rolling without throttle a little, the throttle never. From a quarter charge, E or Shift, RB on a gamepad or the “Boost” button fire three seconds of extra push. Pause with Esc, P, Start or the button at the top left. At the end you see position, time and best lap for every driver, and your time trial best then shows up in the track selection.'
      ],
      es: [
        'Abre Streckenblitz y elige uno de los tres circuitos: Möwenkap, Mondsenke o Tannenjoch. Debajo eliges «Carrera» contra siete rivales o «Contrarreloj» en solitario, además de 3 o 5 vueltas, y luego «Salir». También va con teclas: Enter arranca, ← → elige el circuito, R y Z el modo, 3 y 5 las vueltas. El juego empieza en silencio, «Sin sonido» o la tecla T activan el sonido.',
        'Aceleras con ↑ o W, frenas con ↓, S o espacio y giras con ← → o A D. Con mando gira el stick izquierdo o la cruceta, el gatillo derecho o A acelera, el gatillo izquierdo o B frena. En el móvil, ponlo en horizontal: a la izquierda está la zona de dirección, donde apoyas el dedo es hacia donde giras, y a la derecha están «Gas», «Freno» y «Turbo». Si entras demasiado rápido en una curva, la fuerza centrífuga te saca a la hierba.',
        'Bajo la velocidad está la batería. Frenar la carga, rodar sin acelerar un poco, acelerar nunca. Desde un cuarto de carga, E o Mayús, RB en el mando o el botón «Turbo» dan tres segundos de empuje. La pausa va con Esc, P, Start o el botón de arriba a la izquierda. Al final ves posición, tiempo y mejor vuelta de cada piloto, y tu mejor tiempo de contrarreloj aparece luego en la elección de circuito.'
      ],
      fr: [
        'Ouvrez Streckenblitz et choisissez l’un des trois circuits : Möwenkap, Mondsenke ou Tannenjoch. En dessous, vous choisissez « Course » contre sept rivaux ou « Contre-la-montre » seul, puis 3 ou 5 tours, et « Départ ». Au clavier aussi : Entrée lance, ← → choisit le circuit, R et Z le mode, 3 et 5 les tours. Le jeu démarre en silence, « Son coupé » ou la touche T active le son.',
        'Vous accélérez avec ↑ ou Z, freinez avec ↓, S ou Espace et dirigez avec ← → ou Q D. À la manette, le stick gauche ou la croix dirige, la gâchette droite ou A accélère, la gâchette gauche ou B freine. Sur téléphone, tenez-le à l’horizontale : à gauche la zone de direction, l’endroit où se pose votre doigt donne la direction, à droite « Gaz », « Frein » et « Turbo ». Qui prend un virage trop vite part dans l’herbe, emporté par la force centrifuge.',
        'Sous la vitesse se trouve la batterie. Freiner la recharge, rouler sans gaz un peu, accélérer jamais. Dès un quart de charge, E ou Maj, RB à la manette ou le bouton « Turbo » donnent trois secondes de poussée. La pause se fait avec Échap, P, Start ou le bouton en haut à gauche. À l’arrivée, vous voyez position, temps et meilleur tour de chaque pilote, et votre meilleur temps en contre-la-montre apparaît ensuite dans le choix du circuit.'
      ],
      it: [
        'Apri Streckenblitz e scegli uno dei tre circuiti: Möwenkap, Mondsenke o Tannenjoch. Sotto scegli «Gara» contro sette avversari o «Prova a tempo» da solo, poi 3 o 5 giri e infine «Via». Funziona anche con i tasti: Invio parte, ← → sceglie il circuito, R e Z la modalità, 3 e 5 i giri. Il gioco parte senza audio, «Suono spento» o il tasto T accendono il suono.',
        'Acceleri con ↑ o W, freni con ↓, S o Spazio e sterzi con ← → o A D. Col gamepad sterzano la levetta sinistra o la croce direzionale, il grilletto destro o A accelera, il grilletto sinistro o B frena. Sul telefono tienilo in orizzontale: a sinistra c’è la zona di sterzo, dove appoggi il dito decide la direzione, a destra ci sono «Gas», «Freno» e «Turbo». Chi entra troppo veloce in curva finisce sull’erba, portato fuori dalla forza centrifuga.',
        'Sotto la velocità c’è la batteria. Frenare la ricarica, andare senza gas un po’, accelerare mai. Da un quarto di carica, E o Maiusc, RB sul gamepad o il pulsante «Turbo» danno tre secondi di spinta. La pausa arriva con Esc, P, Start o il pulsante in alto a sinistra. Alla fine vedi posizione, tempo e miglior giro di ogni pilota, e il tuo miglior tempo nella prova a tempo compare poi nella scelta del circuito.'
      ],
      nl: [
        'Open Streckenblitz en kies in de circuitkeuze een van de drie circuits: Möwenkap, Mondsenke of Tannenjoch. Daaronder kies je ‘Race’ tegen zeven tegenstanders of ‘Tijdrit’ in je eentje, plus 3 of 5 ronden, en dan ‘Start’. Met toetsen gaat het ook: Enter start, ← → kiest het circuit, R en Z de modus, 3 en 5 de ronden. Het spel begint zonder geluid, ‘Geluid uit’ of de toets T zet het geluid aan.',
        'Gas geef je met ↑ of W, je remt met ↓, S of spatie en stuurt met ← → of A D. Op een gamepad sturen de linkerstick of het D-pad, de rechtertrigger of A geeft gas, de linkertrigger of B remt. Op een telefoon houd je hem dwars: links zit de stuurzone, waar je vinger ligt, stuur je heen, rechts zitten ‘Gas’, ‘Rem’ en ‘Turbo’. Wie te snel een bocht in gaat, wordt door de middelpuntvliedende kracht het gras in gedragen.',
        'Onder de snelheid staat de accu. Remmen laadt hem op, uitrollen zonder gas een beetje, gas geven nooit. Vanaf een kwart lading geven E of Shift, RB op de gamepad of de knop ‘Turbo’ drie seconden extra duw. Pauzeren doe je met Esc, P, Start of de knop linksboven. Aan het eind zie je plaats, tijd en snelste ronde van elke coureur, en je beste tijdrit staat daarna in de circuitkeuze.'
      ],
      pl: [
        'Otwórz Streckenblitz i wybierz jeden z trzech torów: Möwenkap, Mondsenke albo Tannenjoch. Pod spodem wybierasz „Wyścig” z siedmioma rywalami albo „Jazda na czas” w pojedynkę, do tego 3 lub 5 okrążeń, a potem „Start”. Klawiszami też się da: Enter startuje, ← → wybiera tor, R i Z tryb, 3 i 5 okrążenia. Gra zaczyna bez dźwięku, „Bez dźwięku” albo klawisz T włącza dźwięk.',
        'Gaz dodajesz ↑ lub W, hamujesz ↓, S lub spacją, a skręcasz ← → lub A D. Na padzie skręca lewa gałka lub krzyżak, prawy spust lub A dodaje gazu, lewy spust lub B hamuje. Telefon trzymaj poziomo: po lewej jest strefa skrętu, tam gdzie położysz palec, tam skręcasz, po prawej są „Gaz”, „Hamulec” i „Turbo”. Kto wjedzie w zakręt za szybko, tego siła odśrodkowa wyniesie na trawę.',
        'Pod prędkością jest bateria. Hamowanie ją ładuje, toczenie bez gazu trochę, gaz nigdy. Od ćwierci naładowania E lub Shift, RB na padzie albo przycisk „Turbo” dają trzy sekundy dodatkowego ciągu. Pauza to Esc, P, Start albo przycisk w lewym górnym rogu. Na końcu widzisz pozycję, czas i najlepsze okrążenie każdego kierowcy, a twój najlepszy czas z jazdy na czas pojawia się potem przy wyborze toru.'
      ],
      pt: [
        'Abra o Streckenblitz e escolha uma das três pistas: Möwenkap, Mondsenke ou Tannenjoch. Logo abaixo você escolhe «Corrida» contra sete rivais ou «Contra o relógio» sozinho, além de 3 ou 5 voltas, e depois «Largar». Com teclas também dá: Enter larga, ← → escolhe a pista, R e Z o modo, 3 e 5 as voltas. O jogo começa sem som, «Som desligado» ou a tecla T ligam o som.',
        'Você acelera com ↑ ou W, freia com ↓, S ou espaço e vira com ← → ou A D. No controle, o analógico esquerdo ou o direcional vira, o gatilho direito ou A acelera, o gatilho esquerdo ou B freia. No celular, segure na horizontal: à esquerda fica a zona de direção, onde o dedo encosta é para onde você vira, e à direita ficam «Acelerar», «Frear» e «Turbo». Quem entra rápido demais na curva é levado para a grama pela força centrífuga.',
        'Abaixo da velocidade fica a bateria. Frear carrega, rodar sem acelerar carrega um pouco, acelerar nunca. A partir de um quarto de carga, E ou Shift, RB no controle ou o botão «Turbo» dão três segundos de empurrão. Pausa com Esc, P, Start ou o botão no canto superior esquerdo. No fim você vê posição, tempo e melhor volta de cada piloto, e seu melhor tempo no contra o relógio aparece depois na escolha da pista.'
      ],
      tr: [
        'Streckenblitz’i açın ve pist seçiminde üç pistten birini alın: Möwenkap, Mondsenke ya da Tannenjoch. Altında yedi rakibe karşı “Yarış” ya da tek başınıza “Zamana karşı” modunu, ayrıca 3 ya da 5 turu seçip “Başla”ya basarsınız. Tuşlarla da olur: Enter başlatır, ← → pisti, R ve Z modu, 3 ve 5 tur sayısını seçer. Oyun sessiz başlar, “Ses kapalı” ya da T tuşu sesi açar.',
        'Gazı ↑ veya W ile verirsiniz, ↓, S veya boşlukla fren yapar, ← → veya A D ile direksiyonu çevirirsiniz. Gamepad’de sol çubuk veya yön tuşları direksiyondur, sağ tetik veya A gaz verir, sol tetik veya B fren yapar. Telefonu yan tutun: solda direksiyon alanı var, parmağınızın durduğu yer yönü belirler, sağda “Gaz”, “Fren” ve “Turbo” bulunur. Viraja fazla hızlı giren, merkezkaç kuvvetiyle çimlere savrulur.',
        'Hızın altında batarya durur. Fren onu şarj eder, gazsız yuvarlanmak biraz, gaz asla. Çeyrek şarjdan itibaren E veya Shift, gamepad’de RB ya da “Turbo” düğmesi üç saniyelik itiş verir. Duraklatmak için Esc, P, Start ya da sol üstteki düğme. Sonunda her sürücünün sırasını, süresini ve en iyi turunu görürsünüz, zamana karşı en iyi süreniz de sonra pist seçiminde görünür.'
      ],
      ru: [
        'Откройте Streckenblitz и выберите одну из трёх трасс: Möwenkap, Mondsenke или Tannenjoch. Ниже выберите «Гонка» против семи соперников или «Заезд на время» в одиночку, затем 3 или 5 кругов и «Старт». С клавиатуры тоже можно: Enter стартует, ← → выбирает трассу, R и Z режим, 3 и 5 число кругов. Игра начинается без звука, «Звук выкл.» или клавиша T включают звук.',
        'Газ ↑ или W, тормоз ↓, S или пробел, руль ← → или A D. На геймпаде рулит левый стик или крестовина, правый курок или A даёт газ, левый курок или B тормозит. Телефон держите горизонтально: слева зона руля, куда положите палец, туда и повернёте, справа кнопки «Газ», «Тормоз» и «Турбо». Кто входит в поворот слишком быстро, того центробежная сила выносит на траву.',
        'Под скоростью показан заряд. Торможение заряжает батарею, накат без газа немного, газ никогда. С четверти заряда E или Shift, RB на геймпаде или кнопка «Турбо» дают три секунды дополнительной тяги. Пауза: Esc, P, Start или кнопка вверху слева. В конце видны место, время и лучший круг каждого гонщика, а ваш лучший результат в заезде на время потом появляется в выборе трассы.'
      ],
      hi: [
        'Streckenblitz खोलें और ट्रैक चुनाव में तीन में से एक ट्रैक लें: Möwenkap, Mondsenke या Tannenjoch। नीचे सात प्रतिद्वंद्वियों के ख़िलाफ़ “रेस” या अकेले “टाइम ट्रायल” चुनें, साथ में 3 या 5 लैप, फिर “चलो”। कुंजियों से भी होता है: Enter शुरू करता है, ← → ट्रैक चुनता है, R और Z मोड, 3 और 5 लैप। गेम बिना आवाज़ के शुरू होता है, “आवाज़ बंद” या T कुंजी आवाज़ चालू करती है।',
        'गैस ↑ या W से, ब्रेक ↓, S या स्पेस से और स्टीयरिंग ← → या A D से। गेमपैड पर बायाँ स्टिक या डी पैड मोड़ता है, दायाँ ट्रिगर या A गैस देता है, बायाँ ट्रिगर या B ब्रेक लगाता है। फ़ोन को आड़ा पकड़ें: बाईं ओर स्टीयरिंग क्षेत्र है, जहाँ उँगली रखते हैं उधर कार मुड़ती है, दाईं ओर “गैस”, “ब्रेक” और “टर्बो” हैं। मोड़ में बहुत तेज़ घुसने पर अपकेंद्री बल कार को घास में ले जाता है।',
        'रफ़्तार के नीचे बैटरी दिखती है। ब्रेक उसे चार्ज करता है, बिना गैस के लुढ़कना थोड़ा, गैस कभी नहीं। एक चौथाई चार्ज से E या Shift, गेमपैड पर RB या “टर्बो” बटन तीन सेकंड का ज़ोर देते हैं। विराम Esc, P, Start या ऊपर बाईं ओर के बटन से। आख़िर में हर ड्राइवर का स्थान, समय और सबसे अच्छा लैप दिखता है, और टाइम ट्रायल का आपका सबसे अच्छा समय बाद में ट्रैक चुनाव में दिखता है।'
      ],
      zh: [
        '打开 Streckenblitz，在赛道选择里挑一条：Möwenkap、Mondsenke 或 Tannenjoch。下面选择对阵七名对手的“比赛”或独自驾驶的“计时赛”，再选 3 或 5 圈，然后点“出发”。用键盘也行：Enter 开始，← → 选赛道，R 和 Z 选模式，3 和 5 选圈数。游戏启动时没有声音，“声音关”按钮或 T 键可以打开声音。',
        '↑ 或 W 加油门，↓、S 或空格刹车，← → 或 A D 转向。手柄上用左摇杆或方向键转向，右扳机或 A 加速，左扳机或 B 刹车。手机请横着拿：左边是转向区，手指放在哪里就往哪边转，右边是“油门”“刹车”和“涡轮”。弯道进得太快，离心力会把你甩到草地上。',
        '速度下面是电量。刹车会充电，不踩油门滑行时充一点，踩油门从不充电。电量达到四分之一后，按 E 或 Shift、手柄上的 RB 或“涡轮”按钮，可获得三秒推力。暂停用 Esc、P、Start 或左上角的按钮。结束后能看到每位车手的名次、时间和最快圈，计时赛的最佳成绩之后会显示在赛道选择里。'
      ],
      ja: [
        'Streckenblitz を開き、コース選択で3つのコースから1つを選びます。Möwenkap、Mondsenke、Tannenjoch です。その下で、ライバル7台と走る「レース」か、ひとりで走る「タイムアタック」、それに3周か5周を選び、「スタート」を押します。キーでも操作できます。Enter でスタート、← → でコース、R と Z でモード、3 と 5 で周回数。最初は音が出ません。「サウンド オフ」ボタンか T キーで音が出ます。',
        'アクセルは ↑ か W、ブレーキは ↓、S かスペース、ハンドルは ← → か A D。ゲームパッドでは左スティックか十字キーでハンドル、右トリガーか A でアクセル、左トリガーか B でブレーキ。スマホは横向きに持ちます。左がハンドル操作エリアで、指を置いた位置の方向に曲がります。右には「アクセル」「ブレーキ」「ブースト」があります。速すぎるままカーブに入ると、遠心力で芝生へ押し出されます。',
        '速度の下にバッテリーがあります。ブレーキで充電され、アクセルを離して転がると少し充電、アクセルでは充電されません。4分の1以上たまると、E か Shift、ゲームパッドの RB、または「ブースト」ボタンで3秒間加速します。ポーズは Esc、P、Start か左上のボタン。最後に全ドライバーの順位、タイム、ベストラップが表示され、タイムアタックのベストタイムはその後コース選択に表示されます。'
      ],
      ko: [
        'Streckenblitz를 열고 트랙 선택에서 세 트랙 중 하나를 고르세요. Möwenkap, Mondsenke, Tannenjoch입니다. 그 아래에서 라이벌 7명과 겨루는 ‘레이스’나 혼자 달리는 ‘타임 트라이얼’, 그리고 3랩이나 5랩을 고른 뒤 ‘출발’을 누릅니다. 키로도 됩니다. Enter로 출발, ← →로 트랙, R과 Z로 모드, 3과 5로 랩 수를 고릅니다. 게임은 소리 없이 시작하고, ‘소리 끔’ 버튼이나 T 키로 소리를 켭니다.',
        '가속은 ↑ 또는 W, 브레이크는 ↓, S 또는 스페이스, 핸들은 ← → 또는 A D입니다. 게임패드에서는 왼쪽 스틱이나 방향 패드로 핸들, 오른쪽 트리거나 A로 가속, 왼쪽 트리거나 B로 브레이크입니다. 휴대폰은 가로로 드세요. 왼쪽이 핸들 영역이고 손가락을 둔 쪽으로 돌며, 오른쪽에 ‘가속’, ‘브레이크’, ‘부스트’가 있습니다. 너무 빠르게 커브에 들어가면 원심력이 차를 잔디로 밀어냅니다.',
        '속도 아래에 배터리가 있습니다. 브레이크를 밟으면 충전되고, 가속 없이 굴러가면 조금, 가속할 때는 전혀 충전되지 않습니다. 4분의 1 이상 차면 E나 Shift, 게임패드의 RB, 또는 ‘부스트’ 버튼으로 3초 동안 힘을 더합니다. 일시정지는 Esc, P, Start 또는 왼쪽 위 버튼입니다. 끝나면 모든 드라이버의 순위, 시간, 최고 랩이 나오고, 타임 트라이얼 최고 기록은 그 뒤 트랙 선택에 표시됩니다.'
      ]
    },
    pitfalls: {
      de: [
        'Der Turbo zündet beim Drücken, Halten zündet nicht nach, und erst ab der Startlinie. Unter einem Viertel Akku passiert nichts, danach ruht er zwei Sekunden.',
        'Hochkant bittet das Spiel darum, das Handy quer zu halten. „Trotzdem spielen“ geht, gebaut ist Streckenblitz aber fürs Querformat, hochkant wird es eng.',
        'Offline geht es erst nach dem ersten Besuch. Bestzeiten liegen nur in diesem Browser: Wer die Websitedaten löscht, löscht auch die Rekorde.',
        'Auf dem iPhone gibt es keinen Knopf „Installieren“. Dort richtest du Streckenblitz in Safari über Teilen und „Zum Home-Bildschirm“ als App ein.'
      ],
      en: [
        'The boost fires when you press, holding does not fire it again, and only from the start line on. Below a quarter battery nothing happens, and afterward it rests for two seconds.',
        'Held upright, the game asks you to turn the phone sideways. “Play anyway” works, but Streckenblitz is built for landscape and upright it gets cramped.',
        'Offline only works after the first visit. Best times live in this browser only: clear the site data and the records go with it.',
        'There is no “Install” button on an iPhone. There you set Streckenblitz up as an app in Safari with Share and “Add to Home Screen”.'
      ],
      es: [
        'El turbo se activa al pulsar, mantenerlo no lo vuelve a activar, y solo a partir de la línea de salida. Con menos de un cuarto de batería no pasa nada, y después descansa dos segundos.',
        'En vertical, el juego te pide girar el móvil. «Jugar igualmente» funciona, pero Streckenblitz está hecho para horizontal y en vertical todo queda apretado.',
        'Sin conexión funciona solo tras la primera visita. Los mejores tiempos se guardan solo en este navegador: si borras los datos del sitio, se van los récords.',
        'En el iPhone no hay botón «Instalar». Allí instalas Streckenblitz como app en Safari con Compartir y «Añadir a pantalla de inicio».'
      ],
      fr: [
        'Le turbo se déclenche à l’appui, le maintenir ne le relance pas, et seulement à partir de la ligne de départ. Sous un quart de batterie, rien ne se passe, et ensuite il se repose deux secondes.',
        'Tenu à la verticale, le jeu vous demande de tourner le téléphone. « Jouer quand même » fonctionne, mais Streckenblitz est conçu pour le paysage, et à la verticale c’est à l’étroit.',
        'Le mode hors ligne ne fonctionne qu’après la première visite. Les meilleurs temps restent dans ce navigateur : effacer les données du site efface aussi les records.',
        'Sur iPhone, il n’y a pas de bouton « Installer ». Vous y installez Streckenblitz comme application dans Safari, avec Partager et « Sur l’écran d’accueil ».'
      ],
      it: [
        'Il turbo parte quando premi, tenerlo premuto non lo riattiva, e solo dalla linea di partenza in poi. Sotto un quarto di batteria non succede nulla, e dopo riposa due secondi.',
        'In verticale il gioco ti chiede di girare il telefono. «Gioca comunque» funziona, ma Streckenblitz è fatto per l’orizzontale e in verticale lo spazio è stretto.',
        'Offline funziona solo dopo la prima visita. I tempi migliori restano solo in questo browser: se cancelli i dati del sito, spariscono anche i record.',
        'Su iPhone non c’è il pulsante «Installa». Lì installi Streckenblitz come app in Safari con Condividi e «Aggiungi alla schermata Home».'
      ],
      nl: [
        'De turbo gaat af bij het indrukken, ingedrukt houden start hem niet opnieuw, en pas vanaf de startlijn. Onder een kwart accu gebeurt er niets, daarna rust hij twee seconden.',
        'Rechtop gehouden vraagt het spel je de telefoon te draaien. ‘Toch spelen’ kan, maar Streckenblitz is gemaakt voor liggend en rechtop wordt het krap.',
        'Offline werkt pas na het eerste bezoek. Beste tijden staan alleen in deze browser: wis je de sitegegevens, dan zijn de records ook weg.',
        'Op een iPhone is er geen knop ‘Installeren’. Daar zet je Streckenblitz als app neer in Safari via Deel en ‘Zet op beginscherm’.'
      ],
      pl: [
        'Turbo odpala się przy naciśnięciu, przytrzymanie nie odpala go ponownie, i dopiero od linii startu. Poniżej ćwierci baterii nic się nie dzieje, a potem odpoczywa dwie sekundy.',
        'Gdy trzymasz telefon pionowo, gra prosi o obrócenie go. „Graj mimo to” działa, ale Streckenblitz jest zrobiony do poziomu, a w pionie robi się ciasno.',
        'Offline działa dopiero po pierwszej wizycie. Najlepsze czasy są tylko w tej przeglądarce: kto usunie dane witryny, usunie też rekordy.',
        'Na iPhonie nie ma przycisku „Zainstaluj”. Tam instalujesz Streckenblitz jako aplikację w Safari przez Udostępnij i „Do ekranu początkowego”.'
      ],
      pt: [
        'O turbo dispara ao apertar, segurar não dispara de novo, e só a partir da linha de largada. Com menos de um quarto de bateria nada acontece, e depois ele descansa dois segundos.',
        'Na vertical, o jogo pede para virar o celular. «Jogar mesmo assim» funciona, mas o Streckenblitz foi feito para a horizontal e na vertical tudo fica apertado.',
        'Offline só funciona depois da primeira visita. Os melhores tempos ficam só neste navegador: quem apaga os dados do site apaga também os recordes.',
        'No iPhone não existe o botão «Instalar». Lá você instala o Streckenblitz como app no Safari, com Compartilhar e «Adicionar à Tela de Início».'
      ],
      tr: [
        'Turbo basınca ateşlenir, basılı tutmak yeniden ateşlemez, ve ancak başlangıç çizgisinden sonra çalışır. Çeyrek bataryanın altında hiçbir şey olmaz, sonrasında iki saniye dinlenir.',
        'Telefon dik tutulunca oyun yan çevirmenizi ister. “Yine de oyna” çalışır, ama Streckenblitz yatay ekran için yapıldı, dik tutunca yer daralır.',
        'Çevrimdışı kullanım ancak ilk ziyaretten sonra çalışır. En iyi süreler yalnızca bu tarayıcıda durur: site verilerini silen rekorları da siler.',
        'iPhone’da “Yükle” düğmesi yoktur. Orada Streckenblitz’i Safari’de Paylaş ve “Ana Ekrana Ekle” ile uygulama olarak kurarsınız.'
      ],
      ru: [
        'Турбо срабатывает при нажатии, удержание не включает его снова, и только после линии старта. При заряде меньше четверти ничего не происходит, а после срабатывания оно две секунды отдыхает.',
        'Если держать телефон вертикально, игра просит повернуть его. «Всё равно играть» работает, но Streckenblitz сделан для горизонтального экрана, а вертикально становится тесно.',
        'Офлайн работает только после первого посещения. Лучшие времена хранятся только в этом браузере: если удалить данные сайта, пропадут и рекорды.',
        'На iPhone кнопки «Установить» нет. Там Streckenblitz устанавливается как приложение в Safari через «Поделиться» и «На экран „Домой“».'
      ],
      hi: [
        'टर्बो दबाते ही चलता है, दबाए रखने से दोबारा नहीं चलता, और सिर्फ़ स्टार्ट लाइन के बाद। एक चौथाई से कम बैटरी पर कुछ नहीं होता, और उसके बाद वह दो सेकंड आराम करता है।',
        'फ़ोन सीधा पकड़ने पर गेम उसे आड़ा करने को कहता है। “फिर भी खेलो” चलता है, पर Streckenblitz आड़ी स्क्रीन के लिए बना है, सीधे में जगह तंग हो जाती है।',
        'ऑफ़लाइन सिर्फ़ पहली विज़िट के बाद चलता है। सबसे अच्छे समय सिर्फ़ इसी ब्राउज़र में रहते हैं: साइट का डेटा मिटाने पर रिकॉर्ड भी मिट जाते हैं।',
        'iPhone पर “इंस्टॉल करें” बटन नहीं होता। वहाँ Safari में शेयर और “होम स्क्रीन में जोड़ें” से Streckenblitz को ऐप की तरह इंस्टॉल करें।'
      ],
      zh: [
        '涡轮在按下时启动，按住不放不会再次启动，而且只有过了起跑线才行。电量不到四分之一时什么也不会发生，启动后会休息两秒。',
        '竖着拿手机时，游戏会请你把它横过来。“仍然开始玩”也可以，但 Streckenblitz 是为横屏做的，竖屏时会很挤。',
        '离线只在首次访问后可用。最佳成绩只保存在这个浏览器里：清除网站数据，纪录也会一起消失。',
        'iPhone 上没有“安装”按钮。在那里请用 Safari 的“分享”和“添加到主屏幕”把 Streckenblitz 安装为应用。'
      ],
      ja: [
        'ブーストは押した瞬間に作動し、押し続けても再作動しません。作動するのはスタートラインを越えてからです。バッテリーが4分の1未満だと何も起きず、作動後は2秒間休みます。',
        '縦向きに持つと、横向きにするよう案内が出ます。「このまま遊ぶ」でも遊べますが、Streckenblitz は横画面向けに作られていて、縦では窮屈になります。',
        'オフラインで使えるのは初回アクセスの後だけです。ベストタイムはこのブラウザにしか残りません。サイトのデータを消すと記録も消えます。',
        'iPhone には「インストール」ボタンがありません。Safari の共有から「ホーム画面に追加」で Streckenblitz をアプリとして追加します。'
      ],
      ko: [
        '부스트는 누르는 순간 켜지고, 계속 누르고 있어도 다시 켜지지 않으며, 출발선을 지난 뒤에만 작동합니다. 배터리가 4분의 1 미만이면 아무 일도 없고, 작동한 뒤에는 2초 동안 쉽니다.',
        '휴대폰을 세로로 들면 게임이 가로로 돌려 달라고 합니다. ‘그냥 할래’로도 할 수 있지만, Streckenblitz는 가로 화면용이라 세로에서는 비좁아집니다.',
        '오프라인은 첫 방문 후에만 작동합니다. 최고 기록은 이 브라우저에만 남습니다. 사이트 데이터를 지우면 기록도 함께 사라집니다.',
        'iPhone에는 ‘설치’ 버튼이 없습니다. 그곳에서는 Safari의 공유 → ‘홈 화면에 추가’로 Streckenblitz를 앱으로 설치합니다.'
      ]
    },
    docs: {
      de: 'https://github.com/Dennismit2n/streckenblitz/blob/main/README.de.md',
      en: 'https://github.com/Dennismit2n/streckenblitz/blob/main/README.md',
      es: 'https://github.com/Dennismit2n/streckenblitz/blob/main/README.md',
      fr: 'https://github.com/Dennismit2n/streckenblitz/blob/main/README.md',
      it: 'https://github.com/Dennismit2n/streckenblitz/blob/main/README.md',
      nl: 'https://github.com/Dennismit2n/streckenblitz/blob/main/README.md',
      pl: 'https://github.com/Dennismit2n/streckenblitz/blob/main/README.md',
      pt: 'https://github.com/Dennismit2n/streckenblitz/blob/main/README.md',
      tr: 'https://github.com/Dennismit2n/streckenblitz/blob/main/README.md',
      ru: 'https://github.com/Dennismit2n/streckenblitz/blob/main/README.md',
      hi: 'https://github.com/Dennismit2n/streckenblitz/blob/main/README.md',
      zh: 'https://github.com/Dennismit2n/streckenblitz/blob/main/README.md',
      ja: 'https://github.com/Dennismit2n/streckenblitz/blob/main/README.md',
      ko: 'https://github.com/Dennismit2n/streckenblitz/blob/main/README.md'
    }
  },
  anagrammaton: {
    purpose: {
      de: 'Für alle, die mit Wörtern spielen: beim Rätseln, beim Scrabble, auf der Suche nach einem Namen oder aus Neugier, was in einem Wort noch steckt. Anagrammaton stellt deine Buchstaben um und zeigt, welche echten Wörter dabei herauskommen, aus einem Wort, aus einem ganzen Satz oder rückwärts gelesen. Jeder Buchstabe ist eine Kachel mit fester Farbe, so siehst du beim Umstellen, wohin jeder wandert. Es läuft im Browser am Rechner, am Handy und am Tablet. Dein Browser merkt sich nur Sprache und Darstellung, das Wort steht im Link.',
      en: 'For anyone who likes playing with words: for puzzles, for Scrabble, when looking for a name, or out of curiosity about what else hides in a word. Anagrammaton rearranges your letters and shows which real words come out of them, from one word, from a whole sentence or read backwards. Every letter is a tile with a fixed color, so when they move you can see where each one goes. It runs in the browser on computers, phones and tablets. Your browser only remembers the language and the appearance. The word lives in the link.',
      es: 'Para quien disfruta jugando con las palabras: con crucigramas, con el Scrabble, buscando un nombre o por curiosidad por lo que esconde una palabra. Anagrammaton reordena tus letras y muestra qué palabras reales salen de ellas, de una palabra, de una frase entera o leyendo al revés. Cada letra es una ficha con un color fijo, así ves adónde va cada una cuando se mueven. Funciona en el navegador del ordenador, del móvil y de la tableta. Tu navegador solo recuerda el idioma y la apariencia. La palabra va en el enlace.',
      fr: 'Pour tous ceux qui aiment jouer avec les mots : pour les grilles, pour le Scrabble, pour chercher un nom ou par curiosité de ce qui se cache encore dans un mot. Anagrammaton réarrange vos lettres et montre quels vrais mots en sortent, à partir d’un mot, d’une phrase entière ou à l’envers. Chaque lettre est une tuile d’une couleur fixe, vous voyez donc où va chacune quand elles bougent. Il tourne dans le navigateur, sur ordinateur, téléphone et tablette. Votre navigateur ne retient que la langue et l’apparence. Le mot est dans le lien.',
      it: 'Per chi ama giocare con le parole: per i cruciverba, per lo Scrabble, per cercare un nome o per curiosità di cosa si nasconde in una parola. Anagrammaton riordina le tue lettere e mostra quali parole vere ne escono, da una parola, da una frase intera o leggendo al contrario. Ogni lettera è una tessera con un colore fisso, così vedi dove va ciascuna quando si spostano. Funziona nel browser su computer, telefono e tablet. Il tuo browser ricorda solo lingua e aspetto. La parola sta nel link.',
      nl: 'Voor iedereen die graag met woorden speelt: bij puzzels, bij Scrabble, bij het zoeken naar een naam of uit nieuwsgierigheid naar wat er nog meer in een woord zit. Anagrammaton zet je letters om en laat zien welke echte woorden eruit komen, uit één woord, uit een hele zin of achterstevoren gelezen. Elke letter is een tegel met een vaste kleur, zo zie je bij het omzetten waar elke letter heen gaat. Het draait in de browser op computer, telefoon en tablet. Je browser onthoudt alleen taal en weergave. Het woord staat in de link.',
      pl: 'Dla każdego, kto lubi bawić się słowami: przy krzyżówkach, przy Scrabble, przy szukaniu nazwy albo z ciekawości, co jeszcze kryje się w słowie. Anagrammaton przestawia twoje litery i pokazuje, jakie prawdziwe słowa z nich wychodzą, z jednego słowa, z całego zdania albo czytane wspak. Każda litera to kafelek o stałym kolorze, więc przy przestawianiu widzisz, dokąd wędruje każda z nich. Działa w przeglądarce na komputerze, telefonie i tablecie. Twoja przeglądarka zapamiętuje tylko język i wygląd. Słowo jest w linku.',
      pt: 'Para quem gosta de brincar com palavras: em palavras cruzadas, no Scrabble, procurando um nome ou por curiosidade sobre o que mais se esconde numa palavra. O Anagrammaton reorganiza suas letras e mostra quais palavras de verdade saem delas, de uma palavra, de uma frase inteira ou lendo ao contrário. Cada letra é uma peça com uma cor fixa, assim você vê para onde cada uma vai quando elas se movem. Funciona no navegador do computador, do celular e do tablet. Seu navegador guarda apenas o idioma e a aparência. A palavra fica no link.',
      tr: 'Kelimelerle oynamayı seven herkes için: bulmacada, Scrabble’da, bir isim ararken ya da bir kelimede başka neler saklı olduğunu merak ettiğinizde. Anagrammaton harflerinizin yerini değiştirir ve bunlardan hangi gerçek kelimelerin çıktığını gösterir: tek bir kelimeden, bütün bir cümleden ya da tersten okuyarak. Her harf sabit renkli bir taştır, böylece yer değiştirirken her birinin nereye gittiğini görürsünüz. Bilgisayarda, telefonda ve tablette tarayıcıda çalışır. Tarayıcınız yalnızca dili ve görünümü hatırlar. Kelime bağlantının içindedir.',
      ru: 'Для всех, кто любит играть словами: в кроссвордах, в Scrabble, в поисках названия или из любопытства, что ещё прячется в слове. Anagrammaton переставляет ваши буквы и показывает, какие настоящие слова из них получаются: из одного слова, из целой фразы или при чтении наоборот. Каждая буква становится плиткой постоянного цвета, поэтому при перестановке видно, куда уходит каждая из них. Работает в браузере на компьютере, телефоне и планшете. Браузер запоминает только язык и оформление, а слово хранится в ссылке.',
      hi: 'उन सबके लिए जिन्हें शब्दों से खेलना पसंद है: पहेलियों में, Scrabble में, कोई नाम ढूँढते हुए या इस जिज्ञासा में कि किसी शब्द में और क्या छिपा है। Anagrammaton आपके अक्षरों को नए क्रम में रखता है और दिखाता है कि उनसे कौन से असली शब्द बनते हैं: एक शब्द से, पूरे वाक्य से या उलटा पढ़कर। हर अक्षर एक तय रंग की टाइल है, इसलिए क्रम बदलते समय आप देख पाते हैं कि कौन सा अक्षर कहाँ जाता है। यह कंप्यूटर, फ़ोन और टैबलेट पर ब्राउज़र में चलता है। आपका ब्राउज़र सिर्फ़ भाषा और रूप याद रखता है, शब्द लिंक में रहता है।',
      zh: '适合喜欢玩文字的人：做字谜、玩 Scrabble、想取个名字，或者好奇一个词里还藏着什么。Anagrammaton 会重新排列你的字母，并显示能组成哪些真正的词：从一个词、从整句话，或者倒着读。每个字母都是颜色固定的方块，所以重新排列时你能看到每个字母去了哪里。它在电脑、手机和平板的浏览器里运行。浏览器只会记住语言和外观，词语保存在链接里。',
      ja: '言葉遊びが好きな人のために。パズルやスクラブル、名前探し、あるいは言葉の中にほかに何が隠れているか気になったときに。Anagrammaton は文字を並べ替え、そこからどんな本物の語ができるかを見せます。1語から、文全体から、あるいは逆から読んで。文字はそれぞれ色の決まったタイルなので、並べ替えるときにどの文字がどこへ行くかが見えます。パソコン、スマホ、タブレットのブラウザで動きます。ブラウザが覚えるのは言語と表示だけで、語はリンクに入ります。',
      ko: '단어로 놀기를 좋아하는 분을 위한 도구입니다. 퍼즐을 풀 때, Scrabble을 할 때, 이름을 찾을 때, 또는 한 단어 안에 또 무엇이 숨어 있는지 궁금할 때 쓰세요. Anagrammaton은 글자의 순서를 바꾸고, 거기서 어떤 진짜 단어가 나오는지 보여 줍니다. 한 단어에서, 문장 전체에서, 또는 거꾸로 읽어서요. 글자마다 정해진 색의 타일이라서, 순서가 바뀔 때 어느 글자가 어디로 가는지 보입니다. 컴퓨터, 휴대폰, 태블릿의 브라우저에서 작동합니다. 브라우저는 언어와 화면 모드만 기억하고, 단어는 링크에 들어 있습니다.'
    },
    shots: [
      {
        files: {
          de: ['anagrammaton-de.webp', 1440, 900],
          en: ['anagrammaton-en.webp', 1440, 900]
        },
        alt: {
          de: 'Anagrammaton am Rechner im Dunkelmodus: oben das Eingabefeld mit „Sterne“, darunter die Bühne, auf der die sechs farbigen Kacheln schon als E, R, N, S, T, E stehen, darunter die Knöpfe Mischen, Invert, Reverse und Ausgangsstellung, ganz unten der Reiter „Ein Wort“ mit sechs Treffern von „ersten“ bis „nester“ in Buchstabenfarben.',
          en: 'Anagrammaton on a computer in dark mode: at the top the input field with “listen”, below it the stage where the six colored tiles already stand as S, I, L, E, N, T, then the buttons Shuffle, Invert, Reverse and Start position, and at the bottom the tab “One word” with four results in letter colors: silent, enlist, tinsel and inlets.',
          es: 'Anagrammaton en el ordenador en modo oscuro: arriba el campo de texto con «listen», debajo el escenario, donde las seis fichas de colores ya forman S, I, L, E, N, T, luego los botones Shuffle, Invert, Reverse y Start position, y abajo la pestaña «One word» con cuatro resultados en los colores de las letras: silent, enlist, tinsel e inlets. La interfaz de la imagen está en inglés.',
          fr: 'Anagrammaton sur ordinateur en mode sombre : en haut le champ de saisie avec « listen », en dessous la scène où les six tuiles colorées forment déjà S, I, L, E, N, T, puis les boutons Shuffle, Invert, Reverse et Start position, et en bas l’onglet « One word » avec quatre résultats aux couleurs des lettres : silent, enlist, tinsel et inlets. L’interface de l’image est en anglais.',
          it: 'Anagrammaton sul computer in modalità scura: in alto il campo di testo con «listen», sotto il palco dove le sei tessere colorate formano già S, I, L, E, N, T, poi i pulsanti Shuffle, Invert, Reverse e Start position, e in basso la scheda «One word» con quattro risultati nei colori delle lettere: silent, enlist, tinsel e inlets. L’interfaccia nell’immagine è in inglese.',
          nl: 'Anagrammaton op de computer in donkere modus: bovenaan het invoerveld met ‘listen’, daaronder het podium waar de zes gekleurde tegels al als S, I, L, E, N, T staan, dan de knoppen Shuffle, Invert, Reverse en Start position, en onderaan het tabblad ‘One word’ met vier resultaten in de kleuren van de letters: silent, enlist, tinsel en inlets. De interface in de afbeelding is Engels.',
          pl: 'Anagrammaton na komputerze w trybie ciemnym: na górze pole tekstowe z „listen”, pod nim scena, na której sześć kolorowych kafelków układa się już w S, I, L, E, N, T, dalej przyciski Shuffle, Invert, Reverse i Start position, a na dole karta „One word” z czterema wynikami w kolorach liter: silent, enlist, tinsel i inlets. Interfejs na obrazku jest po angielsku.',
          pt: 'Anagrammaton no computador no modo escuro: em cima o campo de texto com «listen», abaixo o palco onde as seis peças coloridas já formam S, I, L, E, N, T, depois os botões Shuffle, Invert, Reverse e Start position, e embaixo a aba «One word» com quatro resultados nas cores das letras: silent, enlist, tinsel e inlets. A interface na imagem está em inglês.',
          tr: 'Bilgisayarda koyu modda Anagrammaton: üstte “listen” yazılı giriş alanı, altında altı renkli taşın S, I, L, E, N, T olarak dizildiği sahne, ardından Shuffle, Invert, Reverse ve Start position düğmeleri, en altta harf renklerinde dört sonuçla “One word” sekmesi: silent, enlist, tinsel ve inlets. Görseldeki arayüz İngilizcedir.',
          ru: 'Anagrammaton на компьютере в тёмном режиме: вверху поле ввода со словом «listen», под ним сцена, где шесть цветных плиток уже стоят как S, I, L, E, N, T, затем кнопки Shuffle, Invert, Reverse и Start position, а внизу вкладка «One word» с четырьмя результатами в цветах букв: silent, enlist, tinsel и inlets. Интерфейс на снимке на английском.',
          hi: 'डार्क मोड में कंप्यूटर पर Anagrammaton: ऊपर “listen” वाला इनपुट बॉक्स, उसके नीचे मंच जहाँ छह रंगीन टाइलें पहले से S, I, L, E, N, T बनकर खड़ी हैं, फिर Shuffle, Invert, Reverse और Start position बटन, और सबसे नीचे “One word” टैब, जिसमें अक्षरों के रंगों में चार नतीजे हैं: silent, enlist, tinsel और inlets। चित्र में इंटरफ़ेस अंग्रेज़ी में है।',
          zh: '电脑上深色模式的 Anagrammaton：上方是写着“listen”的输入框，下面是舞台，六个彩色方块已经排成 S、I、L、E、N、T，再往下是 Shuffle、Invert、Reverse 和 Start position 按钮，最下面是“One word”标签页，用字母颜色显示四个结果：silent、enlist、tinsel 和 inlets。图中界面为英文。',
          ja: 'ダークモードのパソコン版 Anagrammaton。上に「listen」と入った入力欄、その下のステージでは6枚の色付きタイルがすでに S、I、L、E、N、T と並び、続いて Shuffle、Invert、Reverse、Start position のボタン、いちばん下の「One word」タブには silent、enlist、tinsel、inlets の4つの結果が文字の色で並んでいます。画像の画面は英語です。',
          ko: '다크 모드의 컴퓨터용 Anagrammaton입니다. 위에는 ‘listen’이 들어간 입력란, 그 아래 무대에는 색깔 타일 여섯 개가 이미 S, I, L, E, N, T로 서 있고, 이어서 Shuffle, Invert, Reverse, Start position 버튼, 맨 아래 ‘One word’ 탭에는 결과 네 개 silent, enlist, tinsel, inlets가 글자 색으로 있습니다. 그림 속 화면은 영어입니다.'
        }
      },
      {
        files: {
          de: ['anagrammaton-handy-de.webp', 780, 1688],
          en: ['anagrammaton-handy-en.webp', 780, 1688]
        },
        alt: {
          de: 'Anagrammaton auf dem Handy: oben „Ein Esel lese nie“ im Eingabefeld, darunter die Bühne mit vierzehn farbigen Kacheln in zwei Reihen, dann die vier Knöpfe Mischen, Invert, Reverse und Ausgangsstellung, ganz unten der Reiter „Rückwärts“ mit dem rückwärts gelesenen Satz und dem Urteil „Ein Palindrom: vorwärts und rückwärts gleich.“',
          en: 'Anagrammaton on a phone: at the top “stressed” in the input field, below it the stage with eight colored tiles, then the four buttons Shuffle, Invert, Reverse and Start position, and at the bottom the tab “Backwards” with the word read backwards, “desserts”, and the verdict “Not a palindrome.”',
          es: 'Anagrammaton en el móvil: arriba «stressed» en el campo de texto, debajo el escenario con ocho fichas de colores, luego los cuatro botones Shuffle, Invert, Reverse y Start position, y abajo la pestaña «Backwards» con la palabra leída al revés, «desserts», y el veredicto «Not a palindrome». La interfaz de la imagen está en inglés.',
          fr: 'Anagrammaton sur téléphone : en haut « stressed » dans le champ de saisie, en dessous la scène avec huit tuiles colorées, puis les quatre boutons Shuffle, Invert, Reverse et Start position, et en bas l’onglet « Backwards » avec le mot lu à l’envers, « desserts », et le verdict « Not a palindrome ». L’interface de l’image est en anglais.',
          it: 'Anagrammaton sul telefono: in alto «stressed» nel campo di testo, sotto il palco con otto tessere colorate, poi i quattro pulsanti Shuffle, Invert, Reverse e Start position, e in basso la scheda «Backwards» con la parola letta al contrario, «desserts», e il verdetto «Not a palindrome». L’interfaccia nell’immagine è in inglese.',
          nl: 'Anagrammaton op een telefoon: bovenaan ‘stressed’ in het invoerveld, daaronder het podium met acht gekleurde tegels, dan de vier knoppen Shuffle, Invert, Reverse en Start position, en onderaan het tabblad ‘Backwards’ met het achterstevoren gelezen woord, ‘desserts’, en het oordeel ‘Not a palindrome’. De interface in de afbeelding is Engels.',
          pl: 'Anagrammaton na telefonie: na górze „stressed” w polu tekstowym, pod nim scena z ośmioma kolorowymi kafelkami, dalej cztery przyciski Shuffle, Invert, Reverse i Start position, a na dole karta „Backwards” ze słowem czytanym wspak, „desserts”, i oceną „Not a palindrome”. Interfejs na obrazku jest po angielsku.',
          pt: 'Anagrammaton no celular: em cima «stressed» no campo de texto, abaixo o palco com oito peças coloridas, depois os quatro botões Shuffle, Invert, Reverse e Start position, e embaixo a aba «Backwards» com a palavra lida ao contrário, «desserts», e o veredito «Not a palindrome». A interface na imagem está em inglês.',
          tr: 'Telefonda Anagrammaton: üstte giriş alanında “stressed”, altında sekiz renkli taşın durduğu sahne, ardından dört düğme Shuffle, Invert, Reverse ve Start position, en altta tersten okunan kelime “desserts” ve “Not a palindrome” kararıyla “Backwards” sekmesi. Görseldeki arayüz İngilizcedir.',
          ru: 'Anagrammaton на телефоне: вверху «stressed» в поле ввода, под ним сцена с восемью цветными плитками, затем четыре кнопки Shuffle, Invert, Reverse и Start position, а внизу вкладка «Backwards» со словом, прочитанным наоборот, «desserts», и ответом «Not a palindrome». Интерфейс на снимке на английском.',
          hi: 'फ़ोन पर Anagrammaton: ऊपर इनपुट बॉक्स में “stressed”, उसके नीचे आठ रंगीन टाइलों वाला मंच, फिर चार बटन Shuffle, Invert, Reverse और Start position, और सबसे नीचे “Backwards” टैब, जिसमें उलटा पढ़ा शब्द “desserts” और फ़ैसला “Not a palindrome” है। चित्र में इंटरफ़ेस अंग्रेज़ी में है।',
          zh: '手机上的 Anagrammaton：上方输入框里是“stressed”，下面是有八个彩色方块的舞台，再往下是 Shuffle、Invert、Reverse 和 Start position 四个按钮，最下面是“Backwards”标签页，显示倒读的词“desserts”和判断“Not a palindrome”。图中界面为英文。',
          ja: 'スマホ版 Anagrammaton。上の入力欄に「stressed」、その下に8枚の色付きタイルが並ぶステージ、続いて Shuffle、Invert、Reverse、Start position の4つのボタン、いちばん下の「Backwards」タブには逆から読んだ「desserts」と判定「Not a palindrome」が表示されています。画像の画面は英語です。',
          ko: '휴대폰의 Anagrammaton입니다. 위에는 입력란에 ‘stressed’, 그 아래 색깔 타일 여덟 개가 있는 무대, 이어서 버튼 네 개 Shuffle, Invert, Reverse, Start position, 맨 아래 ‘Backwards’ 탭에는 거꾸로 읽은 단어 ‘desserts’와 판정 ‘Not a palindrome’이 있습니다. 그림 속 화면은 영어입니다.'
        }
      }
    ],
    steps: {
      de: [
        'Anagrammaton öffnen und oben ein Wort oder einen Satz tippen. Bei „Wörterbuch“ wählst du die Sprache der Wörter, sie darf eine andere sein als die der Oberfläche. Wo es passt, lässt „Akzente gleich“ ä wie a zählen. Jeder Buchstabe erscheint auf der Bühne als Kachel in seiner eigenen Farbe.',
        'Darunter stehen drei Reiter. „Ein Wort“ zeigt alle Wörter aus genau denselben Buchstaben, „Mehrere Wörter“ stellt ganze Sätze um, mit Grenzen für die Wortzahl, einer Mindestlänge und einem Wort, das vorkommen muss. „Rückwärts“ liest deine Eingabe von hinten, sagt, ob sie ein Palindrom ist, und hat eine Liste zum Entdecken. Ein Klick auf einen Treffer lässt die Kacheln an ihren neuen Platz fliegen.',
        'Mit den Knöpfen unter der Bühne spielst du: Mischen würfelt die Kacheln neu, Invert kippt jede Farbe in ihre Gegenfarbe, Reverse stellt die Kacheln rückwärts auf, Ausgangsstellung bringt deine Eingabe zurück. „Link kopieren“ merkt sich Wort, Sprache, Invert und Reverse, jeder Treffer lässt sich einzeln kopieren.'
      ],
      en: [
        'Open Anagrammaton and type a word or a sentence at the top. Under “Dictionary” you pick the language of the words, which can differ from the language of the interface. Where it fits, “Ignore accents” lets é count as e. Every letter appears on the stage as a tile in its own color.',
        'Below it are three tabs. “One word” shows every word made of exactly the same letters, “Several words” rearranges whole sentences, with limits for the number of words, a minimum length and a word that has to be in it. “Backwards” reads your input from the end, tells you whether it is a palindrome and has a list to discover. Click a result and the tiles fly to their new places.',
        'The buttons under the stage are for playing: Shuffle mixes the tiles, Invert flips every color to its opposite, Reverse lines the tiles up backwards, and Start position brings back what you typed. “Copy link” keeps the word, the language, Invert and Reverse, and every result can be copied on its own.'
      ],
      es: [
        'Abre Anagrammaton y escribe arriba una palabra o una frase. En «Diccionario» eliges el idioma de las palabras, que puede ser distinto del de la interfaz. Donde tiene sentido, «Ignorar acentos» hace que á cuente como a. Cada letra aparece en el escenario como una ficha de su propio color.',
        'Debajo hay tres pestañas. «Una palabra» muestra todas las palabras con exactamente las mismas letras, «Varias palabras» reordena frases enteras, con límites para el número de palabras, una longitud mínima y una palabra obligatoria. «Al revés» lee lo que escribiste desde el final, te dice si es un palíndromo y trae una lista para descubrir. Un clic en un resultado y las fichas vuelan a su nuevo sitio.',
        'Los botones bajo el escenario son para jugar: «Mezclar» revuelve las fichas, «Color opuesto» pasa cada color a su opuesto, «Al revés» coloca las fichas de atrás hacia delante y «Posición inicial» recupera lo que escribiste. «Copiar enlace» guarda la palabra, el idioma, el color opuesto y el orden al revés, y cada resultado se puede copiar por separado.'
      ],
      fr: [
        'Ouvrez Anagrammaton et tapez en haut un mot ou une phrase. Sous « Dictionnaire », vous choisissez la langue des mots, qui peut différer de celle de l’interface. Là où c’est utile, « Ignorer les accents » fait compter é comme e. Chaque lettre apparaît sur la scène sous forme de tuile dans sa propre couleur.',
        'En dessous se trouvent trois onglets. « Un mot » montre tous les mots formés exactement des mêmes lettres, « Plusieurs mots » réarrange des phrases entières, avec des limites pour le nombre de mots, une longueur minimale et un mot qui doit y figurer. « À l’envers » lit votre saisie depuis la fin, indique s’il s’agit d’un palindrome et propose une liste à découvrir. Un clic sur un résultat, et les tuiles volent à leur nouvelle place.',
        'Les boutons sous la scène servent à jouer : « Mélanger » brasse les tuiles, « Couleur opposée » fait passer chaque couleur à son opposée, « À l’envers » aligne les tuiles à rebours et « Position de départ » rétablit votre saisie. « Copier le lien » retient le mot, la langue, la couleur opposée et l’ordre inversé, et chaque résultat se copie séparément.'
      ],
      it: [
        'Apri Anagrammaton e scrivi in alto una parola o una frase. In «Dizionario» scegli la lingua delle parole, che può essere diversa da quella dell’interfaccia. Dove ha senso, «Ignora gli accenti» fa contare è come e. Ogni lettera compare sul palco come una tessera del suo colore.',
        'Sotto ci sono tre schede. «Una parola» mostra tutte le parole fatte esattamente delle stesse lettere, «Più parole» riordina frasi intere, con limiti per il numero di parole, una lunghezza minima e una parola che deve esserci. «Al contrario» legge il testo dalla fine, ti dice se è un palindromo e offre un elenco da scoprire. Un clic su un risultato e le tessere volano al loro nuovo posto.',
        'I pulsanti sotto il palco servono per giocare: «Mescola» mette le tessere in disordine, «Colore opposto» porta ogni colore al suo opposto, «Al contrario» allinea le tessere a rovescio e «Posizione iniziale» riporta il tuo testo. «Copia link» ricorda parola, lingua, colore opposto e ordine al contrario, e ogni risultato si copia anche da solo.'
      ],
      nl: [
        'Open Anagrammaton en typ bovenaan een woord of een zin. Bij ‘Woordenboek’ kies je de taal van de woorden, die anders mag zijn dan die van de interface. Waar het past, laat ‘Accenten negeren’ é meetellen als e. Elke letter verschijnt op het podium als tegel in zijn eigen kleur.',
        'Daaronder staan drie tabbladen. ‘Eén woord’ toont alle woorden met precies dezelfde letters, ‘Meerdere woorden’ zet hele zinnen om, met grenzen voor het aantal woorden, een minimale lengte en een woord dat erin moet. ‘Achterstevoren’ leest je invoer van achteren, zegt of het een palindroom is en heeft een lijst om te ontdekken. Klik op een resultaat en de tegels vliegen naar hun nieuwe plek.',
        'Met de knoppen onder het podium speel je: ‘Schudden’ gooit de tegels door elkaar, ‘Tegenkleur’ zet elke kleur om in zijn tegenkleur, ‘Achterstevoren’ zet de tegels in omgekeerde volgorde en ‘Beginstand’ haalt je invoer terug. ‘Link kopiëren’ onthoudt woord, taal, tegenkleur en omgekeerde volgorde, en elk resultaat kun je los kopiëren.'
      ],
      pl: [
        'Otwórz Anagrammaton i wpisz na górze słowo albo zdanie. W polu „Słownik” wybierasz język słów, który może być inny niż język interfejsu. Tam, gdzie to ma sens, „Ignoruj znaki diakrytyczne” sprawia, że ą liczy się jak a. Każda litera pojawia się na scenie jako kafelek we własnym kolorze.',
        'Pod spodem są trzy karty. „Jedno słowo” pokazuje wszystkie słowa z dokładnie tych samych liter, „Kilka słów” przestawia całe zdania, z limitem liczby słów, minimalną długością i słowem, które musi się pojawić. „Wspak” czyta twój tekst od końca, mówi, czy to palindrom, i ma listę do odkrywania. Kliknij wynik, a kafelki przelecą na nowe miejsca.',
        'Przyciski pod sceną służą do zabawy: „Wymieszaj” tasuje kafelki, „Kolor przeciwny” zmienia każdy kolor na przeciwny, „Wspak” ustawia kafelki od tyłu, a „Układ wyjściowy” przywraca twój tekst. „Kopiuj link” zapamiętuje słowo, język, kolor przeciwny i kolejność wspak, a każdy wynik da się skopiować osobno.'
      ],
      pt: [
        'Abra o Anagrammaton e digite uma palavra ou uma frase lá em cima. Em «Dicionário» você escolhe o idioma das palavras, que pode ser diferente do idioma da interface. Onde faz sentido, «Ignorar acentos» faz á contar como a. Cada letra aparece no palco como uma peça da sua própria cor.',
        'Logo abaixo há três abas. «Uma palavra» mostra todas as palavras com exatamente as mesmas letras, «Várias palavras» reorganiza frases inteiras, com limites para o número de palavras, um tamanho mínimo e uma palavra que precisa aparecer. «Ao contrário» lê o que você digitou de trás para frente, diz se é um palíndromo e traz uma lista para descobrir. Um clique em um resultado e as peças voam para o novo lugar.',
        'Os botões abaixo do palco são para brincar: «Embaralhar» mistura as peças, «Cor oposta» leva cada cor ao seu oposto, «Ao contrário» enfileira as peças de trás para frente e «Posição inicial» traz de volta o que você digitou. «Copiar link» guarda a palavra, o idioma, a cor oposta e a ordem invertida, e cada resultado pode ser copiado separadamente.'
      ],
      tr: [
        'Anagrammaton’u açın ve en üste bir kelime ya da cümle yazın. “Sözlük” bölümünde kelimelerin dilini seçersiniz, bu dil arayüzün dilinden farklı olabilir. Uygun olduğu yerde “Aksanları yok say” ç harfini c gibi saydırır. Her harf sahnede kendi renginde bir taş olarak görünür.',
        'Altında üç sekme var. “Tek kelime” tam olarak aynı harflerden oluşan bütün kelimeleri gösterir. “Birden çok kelime” bütün cümleleri yeniden dizer, kelime sayısı için bir sınır, en az uzunluk ve içinde geçmesi gereken bir kelime seçebilirsiniz. “Tersten” yazdığınızı sondan okur, palindrom olup olmadığını söyler ve keşfetmek için bir liste sunar. Bir sonuca tıklayınca taşlar yeni yerlerine uçar.',
        'Sahnenin altındaki düğmeler oyun içindir: “Karıştır” taşları rastgele dizer, “Karşıt renk” her rengi karşıtına çevirir, “Tersine” taşları sondan başa dizer, “Başlangıç” yazdığınızı geri getirir. “Bağlantıyı kopyala” kelimeyi, dili, karşıt rengi ve ters sırayı saklar, her sonuç ayrı ayrı kopyalanabilir.'
      ],
      ru: [
        'Откройте Anagrammaton и введите вверху слово или фразу. В поле «Словарь» выбирается язык слов, он может отличаться от языка интерфейса. Где это уместно, «Не различать ё и е» считает ё за е. Каждая буква появляется на сцене плиткой своего цвета.',
        'Ниже три вкладки. «Одно слово» показывает все слова ровно из тех же букв, «Несколько слов» переставляет целые фразы, с ограничением числа слов, минимальной длиной и словом, которое должно встретиться. «Наоборот» читает ввод с конца, говорит, палиндром ли это, и предлагает список для открытий. Щёлкните по результату, и плитки перелетят на новые места.',
        'Кнопки под сценой нужны для игры: «Перемешать» тасует плитки, «Обратный цвет» меняет каждый цвет на противоположный, «Задом наперёд» выстраивает плитки в обратном порядке, а «Исходный порядок» возвращает введённое. «Копировать ссылку» сохраняет слово, язык, обратный цвет и обратный порядок, а каждый результат можно скопировать отдельно.'
      ],
      hi: [
        'Anagrammaton खोलें और ऊपर कोई शब्द या वाक्य लिखें। “शब्दकोश” में आप शब्दों की भाषा चुनते हैं, जो इंटरफ़ेस की भाषा से अलग हो सकती है। हर अक्षर मंच पर अपने रंग की टाइल बनकर दिखता है। हिंदी में मात्रा वाला अक्षर, जैसे “कि”, एक ही टाइल होता है।',
        'नीचे तीन टैब हैं। “एक शब्द” ठीक उन्हीं अक्षरों से बने सारे शब्द दिखाता है, “कई शब्द” पूरे वाक्यों को नए क्रम में रखता है, शब्दों की संख्या की सीमा, न्यूनतम लंबाई और ज़रूर शामिल होने वाले शब्द के साथ। “उलटा” आपके लिखे को अंत से पढ़ता है, बताता है कि वह पैलिंड्रोम है या नहीं, और खोजने के लिए एक सूची देता है। किसी नतीजे पर क्लिक करें और टाइलें उड़कर नई जगह पहुँच जाती हैं।',
        'मंच के नीचे वाले बटन खेलने के लिए हैं: “फेंटें” टाइलों को मिला देता है, “विपरीत रंग” हर रंग को उलटे रंग में बदल देता है, “उलटा क्रम” टाइलों को पीछे से लगाता है और “शुरुआती क्रम” आपका लिखा वापस लाता है। “लिंक कॉपी करें” शब्द, भाषा, विपरीत रंग और उलटा क्रम याद रखता है, और हर नतीजा अलग से कॉपी हो सकता है।'
      ],
      zh: [
        '打开 Anagrammaton，在上方输入一个词或一句话。在“词典”里选择词语的语言，它可以和界面语言不同。每个字母都会在舞台上变成一个自己颜色的方块。中文里一个汉字就是一个方块，比如“蜂蜜”和“蜜蜂”。',
        '下面有三个标签页。“单个词”显示由完全相同的字母组成的所有词，“多个词”重新排列整句话，可以限制词数、最短长度和必须包含的词。“倒读”从末尾读你的输入，告诉你它是不是回文，还有一份可以探索的列表。点一下结果，方块就会飞到新的位置。',
        '舞台下方的按钮用来玩：“打乱”把方块打乱，“对比色”把每种颜色换成相反的颜色，“倒序”把方块倒着排，“初始顺序”恢复你的输入。“复制链接”会记住词语、语言、对比色和倒序，每个结果也能单独复制。'
      ],
      ja: [
        'Anagrammaton を開き、上の欄に語か文を入力します。「辞書」で語の言語を選びます。画面の言語と違っていてもかまいません。文字はひとつずつ、自分の色のタイルとしてステージに並びます。日本語では1文字が1タイルで、たとえば「会社」と「社会」です。',
        'その下にタブが3つあります。「1語」はまったく同じ文字からできた語をすべて表示し、「複数の語」は文全体を並べ替えます。語数の上限、最小文字数、必ず含む語を指定できます。「逆さ読み」は入力を後ろから読み、回文かどうかを教え、見つけるためのリストもあります。結果をクリックすると、タイルが新しい場所へ飛んでいきます。',
        'ステージの下のボタンで遊べます。「シャッフル」はタイルをばらばらにし、「反対色」は色を反対の色に変え、「逆順」はタイルを後ろから並べ、「元の順番」は入力どおりに戻します。「リンクをコピー」は語、言語、反対色、逆順を覚えていて、結果もひとつずつコピーできます。'
      ],
      ko: [
        'Anagrammaton을 열고 위쪽에 단어나 문장을 입력하세요. ‘사전’에서 단어의 언어를 고릅니다. 화면 언어와 달라도 됩니다. 글자는 하나씩 자기 색의 타일이 되어 무대에 나타납니다. 한국어에서는 음절 하나가 타일 하나입니다.',
        '그 아래에 탭이 세 개 있습니다. ‘한 단어’는 정확히 같은 글자로 된 단어를 모두 보여 주고, ‘여러 단어’는 문장 전체를 다시 배열합니다. 단어 수 제한, 최소 길이, 반드시 들어갈 단어를 정할 수 있습니다. ‘거꾸로’는 입력을 끝에서부터 읽고, 회문인지 알려 주며, 찾아볼 목록도 있습니다. 결과를 클릭하면 타일이 새 자리로 날아갑니다.',
        '무대 아래 버튼으로 놀 수 있습니다. ‘섞기’는 타일을 뒤섞고, ‘반대색’은 모든 색을 반대색으로 바꾸고, ‘거꾸로’는 타일을 뒤에서부터 세우고, ‘처음 순서’는 입력한 순서로 돌아갑니다. ‘링크 복사’는 단어, 언어, 반대색, 거꾸로 상태를 기억하고, 결과도 하나씩 복사할 수 있습니다.'
      ]
    },
    pitfalls: {
      de: [
        'Die Wortlisten kommen aus Häufigkeitslisten echter Texte (wordfreq). Darum stehen auch Namen, Kürzel und seltene Formen drin, und bei langen Sätzen sind unter den Treffern viele davon. Schimpfwörter sind herausgefiltert, ganz dicht ist so ein Filter aber nie.',
        'Bei „Mehrere Wörter“ hört die Suche nach 4 Sekunden auf und zeigt, was sie bis dahin gefunden hat. Bei langen Sätzen hilft eine größere Mindestlänge oder ein Wort, das vorkommen muss.',
        'Offline geht es erst nach dem ersten Besuch und nur mit den Wörterbüchern, die du schon benutzt hast. Jedes ist etwa ein halbes Megabyte groß und kommt erst, wenn du es brauchst.',
        'Auf dem iPhone gibt es keinen Knopf „Installieren“. Dort richtest du Anagrammaton in Safari über Teilen und „Zum Home-Bildschirm“ als App ein.'
      ],
      en: [
        'The word lists come from frequency lists of real texts (wordfreq). That is why names, abbreviations and rare forms are in there too, and long sentences bring up many of them. Swear words are filtered out, but no filter like that is ever watertight.',
        'With “Several words” the search stops after 4 seconds and shows what it has found by then. For long sentences, a higher minimum length or a word that has to be in it helps.',
        'Offline only works after the first visit, and only with the dictionaries you have already used. Each one is about half a megabyte and only comes when you need it.',
        'There is no “Install” button on an iPhone. There you set Anagrammaton up as an app in Safari with Share and “Add to Home Screen”.'
      ],
      es: [
        'Las listas de palabras salen de listas de frecuencia de textos reales (wordfreq). Por eso también hay nombres, abreviaturas y formas raras, y en frases largas aparecen muchas. Las palabrotas están filtradas, pero ningún filtro así es perfecto.',
        'En «Varias palabras» la búsqueda se detiene a los 4 segundos y muestra lo que encontró hasta entonces. Con frases largas ayuda una longitud mínima mayor o una palabra obligatoria.',
        'Sin conexión funciona solo tras la primera visita, y solo con los diccionarios que ya usaste. Cada uno ocupa más o menos medio megabyte y solo se descarga cuando lo necesitas.',
        'En el iPhone no hay botón «Instalar». Allí instalas Anagrammaton como app en Safari con Compartir y «Añadir a pantalla de inicio».'
      ],
      fr: [
        'Les listes de mots viennent de listes de fréquence de vrais textes (wordfreq). C’est pourquoi on y trouve aussi des noms, des abréviations et des formes rares, et les longues phrases en font remonter beaucoup. Les gros mots sont filtrés, mais aucun filtre de ce genre n’est parfait.',
        'Avec « Plusieurs mots », la recherche s’arrête au bout de 4 secondes et affiche ce qu’elle a trouvé jusqu’alors. Pour les longues phrases, une longueur minimale plus grande ou un mot imposé aide.',
        'Le mode hors ligne ne fonctionne qu’après la première visite, et seulement avec les dictionnaires déjà utilisés. Chacun pèse environ un demi-mégaoctet et n’est chargé que lorsque vous en avez besoin.',
        'Sur iPhone, il n’y a pas de bouton « Installer ». Vous y installez Anagrammaton comme application dans Safari, avec Partager et « Sur l’écran d’accueil ».'
      ],
      it: [
        'Gli elenchi di parole vengono da liste di frequenza di testi reali (wordfreq). Per questo ci sono anche nomi, sigle e forme rare, e con le frasi lunghe ne escono molte. Le parolacce sono filtrate, ma nessun filtro del genere è perfetto.',
        'Con «Più parole» la ricerca si ferma dopo 4 secondi e mostra quello che ha trovato fino a quel momento. Con le frasi lunghe aiuta una lunghezza minima maggiore o una parola obbligatoria.',
        'Offline funziona solo dopo la prima visita, e solo con i dizionari che hai già usato. Ognuno pesa circa mezzo megabyte e viene caricato solo quando ti serve.',
        'Su iPhone non c’è il pulsante «Installa». Lì installi Anagrammaton come app in Safari con Condividi e «Aggiungi alla schermata Home».'
      ],
      nl: [
        'De woordenlijsten komen uit frequentielijsten van echte teksten (wordfreq). Daarom staan er ook namen, afkortingen en zeldzame vormen in, en bij lange zinnen zitten daar veel van tussen. Scheldwoorden zijn eruit gefilterd, maar zo’n filter is nooit volmaakt.',
        'Bij ‘Meerdere woorden’ stopt het zoeken na 4 seconden en toont wat er tot dan toe gevonden is. Bij lange zinnen helpt een grotere minimale lengte of een woord dat erin moet.',
        'Offline werkt pas na het eerste bezoek, en alleen met de woordenboeken die je al gebruikt hebt. Elk is ongeveer een halve megabyte en wordt pas geladen als je het nodig hebt.',
        'Op een iPhone is er geen knop ‘Installeren’. Daar zet je Anagrammaton als app neer in Safari via Deel en ‘Zet op beginscherm’.'
      ],
      pl: [
        'Listy słów pochodzą z list frekwencyjnych prawdziwych tekstów (wordfreq). Dlatego są w nich też nazwy, skróty i rzadkie formy, a przy długich zdaniach jest ich wśród wyników sporo. Przekleństwa są odfiltrowane, ale żaden taki filtr nie jest doskonały.',
        'W karcie „Kilka słów” wyszukiwanie kończy się po 4 sekundach i pokazuje to, co znalazło do tej pory. Przy długich zdaniach pomaga większa minimalna długość albo słowo, które musi się pojawić.',
        'Offline działa dopiero po pierwszej wizycie i tylko ze słownikami, które były już używane. Każdy ma około pół megabajta i jest pobierany dopiero wtedy, gdy jest potrzebny.',
        'Na iPhonie nie ma przycisku „Zainstaluj”. Tam instalujesz Anagrammaton jako aplikację w Safari przez Udostępnij i „Do ekranu początkowego”.'
      ],
      pt: [
        'As listas de palavras vêm de listas de frequência de textos reais (wordfreq). Por isso também aparecem nomes, siglas e formas raras, e em frases longas surgem muitas delas. Os palavrões foram filtrados, mas nenhum filtro desse tipo é perfeito.',
        'Em «Várias palavras» a busca para depois de 4 segundos e mostra o que encontrou até então. Em frases longas ajuda um tamanho mínimo maior ou uma palavra obrigatória.',
        'Offline só funciona depois da primeira visita, e só com os dicionários que você já usou. Cada um tem cerca de meio megabyte e só é baixado quando você precisa dele.',
        'No iPhone não existe o botão «Instalar». Lá você instala o Anagrammaton como app no Safari, com Compartilhar e «Adicionar à Tela de Início».'
      ],
      tr: [
        'Kelime listeleri gerçek metinlerin sıklık listelerinden gelir (wordfreq). Bu yüzden içlerinde isimler, kısaltmalar ve nadir biçimler de vardır, uzun cümlelerde sonuçlar arasında bunlardan çok olur. Küfürler ayıklanmıştır, ama böyle bir filtre hiçbir zaman kusursuz değildir.',
        '“Birden çok kelime” sekmesinde arama 4 saniye sonra durur ve o ana kadar bulduklarını gösterir. Uzun cümlelerde daha büyük bir en az uzunluk ya da zorunlu bir kelime işe yarar.',
        'Çevrimdışı kullanım ancak ilk ziyaretten sonra ve yalnızca daha önce kullandığınız sözlüklerle çalışır. Her biri yaklaşık yarım megabayttır ve ancak gerektiğinde indirilir.',
        'iPhone’da “Yükle” düğmesi yoktur. Orada Anagrammaton’u Safari’de Paylaş ve “Ana Ekrana Ekle” ile uygulama olarak kurarsınız.'
      ],
      ru: [
        'Списки слов взяты из частотных списков настоящих текстов (wordfreq). Поэтому в них есть имена, сокращения и редкие формы, и в длинных фразах их среди результатов много. Ругательства отфильтрованы, но такой фильтр никогда не бывает идеальным.',
        'Во вкладке «Несколько слов» поиск останавливается через 4 секунды и показывает то, что успел найти. Для длинных фраз помогает большая минимальная длина или обязательное слово.',
        'Офлайн работает только после первого посещения и только со словарями, которые вы уже открывали. Каждый весит около половины мегабайта и загружается, только когда нужен.',
        'На iPhone кнопки «Установить» нет. Там Anagrammaton устанавливается как приложение в Safari через «Поделиться» и «На экран „Домой“».'
      ],
      hi: [
        'शब्द-सूचियाँ असली लेखों की आवृत्ति-सूचियों से आती हैं (wordfreq)। इसलिए उनमें नाम, संक्षिप्त रूप और दुर्लभ रूप भी हैं, और लंबे वाक्यों के नतीजों में ऐसे बहुत आते हैं। गालियाँ छाँटी गई हैं, पर ऐसा कोई फ़िल्टर कभी पूरा नहीं होता।',
        '“कई शब्द” में खोज 4 सेकंड बाद रुक जाती है और तब तक जो मिला वह दिखाती है। लंबे वाक्यों में ज़्यादा न्यूनतम लंबाई या कोई ज़रूरी शब्द मदद करता है।',
        'ऑफ़लाइन सिर्फ़ पहली विज़िट के बाद चलता है, और सिर्फ़ उन शब्दकोशों के साथ जिन्हें आप पहले इस्तेमाल कर चुके हैं। हर शब्दकोश लगभग आधा मेगाबाइट का है और तभी डाउनलोड होता है जब उसकी ज़रूरत हो।',
        'iPhone पर “इंस्टॉल करें” बटन नहीं होता। वहाँ Safari में शेयर और “होम स्क्रीन में जोड़ें” से Anagrammaton को ऐप की तरह इंस्टॉल करें।'
      ],
      zh: [
        '词表来自真实文本的词频表（wordfreq）。因此里面也有人名、缩写和少见的形式，长句的结果里这类词会很多。脏话已经滤掉，但这种过滤从来不会完美。',
        '在“多个词”里，搜索 4 秒后就会停止，并显示到那时为止找到的结果。句子很长时，提高最短长度或设定一个必须包含的词会有帮助。',
        '离线只在首次访问后可用，而且只限已经用过的词典。每个词典约半兆字节，只在需要时才下载。',
        'iPhone 上没有“安装”按钮。在那里请用 Safari 的“分享”和“添加到主屏幕”把 Anagrammaton 安装为应用。'
      ],
      ja: [
        '語のリストは実際の文章の頻度リストから作っています（wordfreq）。そのため人名、略語、まれな形も入っていて、長い文ではそうした語が結果に多く出ます。汚い言葉は除いていますが、この種のフィルターは完全にはなりません。',
        '「複数の語」では、検索は4秒で止まり、それまでに見つかったものを表示します。長い文では、最小文字数を上げるか、必ず含む語を指定すると絞り込めます。',
        'オフラインで使えるのは初回アクセスの後だけで、使ったことのある辞書に限られます。辞書はそれぞれ約0.5メガバイトで、必要になったときにだけ読み込まれます。',
        'iPhone には「インストール」ボタンがありません。Safari の共有から「ホーム画面に追加」で Anagrammaton をアプリとして追加します。'
      ],
      ko: [
        '단어 목록은 실제 글의 빈도 목록에서 왔습니다(wordfreq). 그래서 이름, 약어, 드문 형태도 들어 있고, 긴 문장에서는 결과에 이런 단어가 많이 나옵니다. 욕설은 걸러 냈지만, 이런 필터가 완벽할 수는 없습니다.',
        '‘여러 단어’에서는 검색이 4초 뒤에 멈추고 그때까지 찾은 결과를 보여 줍니다. 문장이 길면 최소 길이를 늘리거나 반드시 들어갈 단어를 정하면 도움이 됩니다.',
        '오프라인은 첫 방문 후에만, 그리고 이미 쓴 사전으로만 작동합니다. 사전은 하나에 약 0.5MB이고 필요할 때만 내려받습니다.',
        'iPhone에는 ‘설치’ 버튼이 없습니다. 그곳에서는 Safari의 공유 → ‘홈 화면에 추가’로 Anagrammaton을 앱으로 설치합니다.'
      ]
    },
    docs: {
      de: 'https://github.com/Dennismit2n/anagrammaton/blob/main/README.de.md',
      en: 'https://github.com/Dennismit2n/anagrammaton/blob/main/README.md',
      es: 'https://github.com/Dennismit2n/anagrammaton/blob/main/README.md',
      fr: 'https://github.com/Dennismit2n/anagrammaton/blob/main/README.md',
      it: 'https://github.com/Dennismit2n/anagrammaton/blob/main/README.md',
      nl: 'https://github.com/Dennismit2n/anagrammaton/blob/main/README.md',
      pl: 'https://github.com/Dennismit2n/anagrammaton/blob/main/README.md',
      pt: 'https://github.com/Dennismit2n/anagrammaton/blob/main/README.md',
      tr: 'https://github.com/Dennismit2n/anagrammaton/blob/main/README.md',
      ru: 'https://github.com/Dennismit2n/anagrammaton/blob/main/README.md',
      hi: 'https://github.com/Dennismit2n/anagrammaton/blob/main/README.md',
      zh: 'https://github.com/Dennismit2n/anagrammaton/blob/main/README.md',
      ja: 'https://github.com/Dennismit2n/anagrammaton/blob/main/README.md',
      ko: 'https://github.com/Dennismit2n/anagrammaton/blob/main/README.md'
    }
  },
  wingetarium: {
    purpose: {
      de: 'Für alle, die Programme unter Windows mit winget installieren oder wissen wollen, ob es etwas dort überhaupt gibt. Wingetarium zeigt, was im offiziellen Verzeichnis steckt, in welcher Version und mit welchem Befehl es sich installiert. Die Daten liest jeden Morgen ein GitHub-Workflow aus dem Original-Index, dein Browser fragt nur diese Seite ab, nie Microsoft. Installiert wird von hier aus nichts: Du kopierst den Befehl und führst ihn selbst im Terminal aus.',
      en: 'For anyone who installs Windows programs with winget or wants to know whether something is in there at all. Wingetarium shows what the official repository holds, in which version, and which command installs it. A GitHub workflow reads the data from the original index every morning, and your browser only ever asks this site, never Microsoft. Nothing gets installed from here: you copy the command and run it yourself in a terminal.',
      es: 'Para quien instala programas en Windows con winget o quiere saber si algo está ahí siquiera. Wingetarium muestra lo que contiene el repositorio oficial, en qué versión y con qué comando se instala. Un workflow de GitHub lee los datos del índice original cada mañana, y tu navegador solo consulta esta página, nunca a Microsoft. Desde aquí no se instala nada: copias el comando y lo ejecutas tú en una terminal.',
      fr: 'Pour tous ceux qui installent des programmes Windows avec winget ou qui veulent savoir si quelque chose s’y trouve. Wingetarium montre ce que contient le dépôt officiel, dans quelle version et avec quelle commande l’installer. Un workflow GitHub lit les données dans l’index d’origine chaque matin, et votre navigateur n’interroge que ce site, jamais Microsoft. Rien ne s’installe d’ici : vous copiez la commande et l’exécutez vous-même dans un terminal.',
      it: 'Per chi installa programmi Windows con winget o vuole sapere se una cosa c’è. Wingetarium mostra cosa contiene il repository ufficiale, in quale versione e con quale comando si installa. Un workflow di GitHub legge i dati dall’indice originale ogni mattina, e il tuo browser interroga solo questo sito, mai Microsoft. Da qui non si installa niente: copi il comando e lo esegui tu in un terminale.',
      nl: 'Voor iedereen die Windows-programma’s met winget installeert of wil weten of iets er überhaupt in zit. Wingetarium laat zien wat de officiële repository bevat, in welke versie en met welke opdracht je het installeert. Een GitHub-workflow leest de gegevens elke ochtend uit de originele index, en je browser vraagt alleen deze site, nooit Microsoft. Vanaf hier wordt niets geïnstalleerd: je kopieert de opdracht en voert hem zelf uit in een terminal.',
      pl: 'Dla każdego, kto instaluje programy na Windowsie przez winget albo chce wiedzieć, czy coś tam w ogóle jest. Wingetarium pokazuje, co zawiera oficjalne repozytorium, w jakiej wersji i jakim poleceniem to zainstalować. Workflow na GitHubie co rano czyta dane z oryginalnego indeksu, a twoja przeglądarka pyta tylko tę stronę, nigdy Microsoft. Stąd nic się nie instaluje: kopiujesz polecenie i sam uruchamiasz je w terminalu.',
      pt: 'Para quem instala programas no Windows com o winget ou quer saber se algo está lá. O Wingetarium mostra o que o repositório oficial contém, em qual versão e com qual comando instalar. Um workflow do GitHub lê os dados do índice original toda manhã, e o seu navegador só consulta este site, nunca a Microsoft. Daqui nada é instalado: você copia o comando e o executa no terminal.',
      tr: 'Windows’ta programları winget ile kuran ya da bir şeyin orada olup olmadığını bilmek isteyen herkes için. Wingetarium resmî depoda neler olduğunu, hangi sürümde olduğunu ve hangi komutla kurulduğunu gösterir. Bir GitHub workflow’u verileri her sabah orijinal dizinden okur, tarayıcınız yalnızca bu siteye sorar, asla Microsoft’a değil. Buradan hiçbir şey kurulmaz: komutu kopyalar ve terminalde kendiniz çalıştırırsınız.',
      ru: 'Для всех, кто ставит программы в Windows через winget или хочет узнать, есть ли там вообще нужное. Wingetarium показывает, что лежит в официальном каталоге, в какой версии и какой командой это установить. Каждое утро workflow на GitHub читает данные из оригинального индекса, а ваш браузер обращается только к этому сайту, никогда к Microsoft. Отсюда ничего не устанавливается: вы копируете команду и сами запускаете её в терминале.',
      hi: 'उन सबके लिए जो Windows पर winget से प्रोग्राम इंस्टॉल करते हैं या जानना चाहते हैं कि कोई चीज़ वहाँ है भी या नहीं। Wingetarium दिखाता है कि आधिकारिक रिपॉज़िटरी में क्या है, किस संस्करण में और किस कमांड से इंस्टॉल होता है। एक GitHub वर्कफ़्लो हर सुबह मूल इंडेक्स से डेटा पढ़ता है, और आपका ब्राउज़र सिर्फ़ इसी साइट से पूछता है, Microsoft से कभी नहीं। यहाँ से कुछ इंस्टॉल नहीं होता: आप कमांड कॉपी करते हैं और उसे ख़ुद टर्मिनल में चलाते हैं।',
      zh: '适合用 winget 在 Windows 上安装程序、或想知道某个软件到底在不在里面的人。Wingetarium 展示官方仓库里有什么、是什么版本、用哪条命令安装。GitHub 工作流每天早上从原始索引读取数据，你的浏览器只访问本站，从不访问 Microsoft。这里不会安装任何东西：你复制命令，自己在终端里运行。',
      ja: 'winget で Windows のプログラムを入れる人や、そもそも目当てのものがあるのか知りたい人のために。Wingetarium は公式リポジトリに何があり、どのバージョンで、どのコマンドで入れられるかを見せます。毎朝 GitHub のワークフローが元のインデックスからデータを読み込み、ブラウザーはこのサイトにだけアクセスし、Microsoft には一切アクセスしません。ここから何かがインストールされることはありません。コマンドをコピーして、ターミナルで自分で実行します。',
      ko: 'winget으로 Windows 프로그램을 설치하거나, 원하는 것이 거기 있기는 한지 알고 싶은 분을 위한 도구입니다. Wingetarium은 공식 저장소에 무엇이 있는지, 어떤 버전인지, 어떤 명령어로 설치하는지 보여 줍니다. 매일 아침 GitHub 워크플로가 원본 인덱스에서 데이터를 읽고, 브라우저는 이 사이트에만 묻고 Microsoft에는 절대 묻지 않습니다. 여기서 설치되는 것은 없습니다. 명령어를 복사해서 터미널에서 직접 실행합니다.'
    },
    shots: [
      {
        files: {
          de: ['wingetarium-de.webp', 1446, 848],
          en: ['wingetarium-en.webp', 1446, 848]
        },
        alt: {
          de: 'Drei Handy-Ansichten von Wingetarium im Dunkelmodus: links der Überblick mit Index-Stand und 16.365 Paketen, in der Mitte die Auswahl mit Kategorien, Paket-IDs und Namen, rechts die Befehle zum Kopieren, etwa „winget search obsidian“.',
          en: 'Three phone views of Wingetarium in dark mode: on the left the overview with the index date and 16,365 packages, in the middle the picks with categories, package IDs and names, on the right the commands to copy, such as “winget search obsidian”.',
          es: 'Tres vistas de móvil de Wingetarium en modo oscuro: a la izquierda el resumen con la fecha del índice y 16.365 paquetes, en el centro la selección con categorías, IDs de paquete y nombres, a la derecha los comandos para copiar, como «winget search obsidian». La interfaz de la imagen está en inglés.',
          fr: 'Trois vues mobiles de Wingetarium en mode sombre : à gauche l’aperçu avec la date de l’index et 16 365 paquets, au milieu la sélection avec catégories, ID de paquets et noms, à droite les commandes à copier, comme « winget search obsidian ». L’interface de l’image est en anglais.',
          it: 'Tre viste da telefono di Wingetarium in modalità scura: a sinistra la panoramica con la data dell’indice e 16.365 pacchetti, al centro la selezione con categorie, ID dei pacchetti e nomi, a destra i comandi da copiare, come «winget search obsidian». L’interfaccia nell’immagine è in inglese.',
          nl: 'Drie telefoonweergaven van Wingetarium in donkere modus: links het overzicht met de indexdatum en 16.365 pakketten, in het midden de selectie met categorieën, pakket-ID’s en namen, rechts de opdrachten om te kopiëren, zoals ‘winget search obsidian’. De interface in de afbeelding is Engels.',
          pl: 'Trzy widoki telefonu z Wingetarium w trybie ciemnym: po lewej przegląd z datą indeksu i 16 365 pakietami, pośrodku wybór z kategoriami, ID pakietów i nazwami, po prawej polecenia do skopiowania, na przykład „winget search obsidian”. Interfejs na obrazku jest po angielsku.',
          pt: 'Três telas de celular do Wingetarium no modo escuro: à esquerda a visão geral com a data do índice e 16.365 pacotes, no meio a seleção com categorias, IDs de pacote e nomes, à direita os comandos para copiar, como «winget search obsidian». A interface na imagem está em inglês.',
          tr: 'Karanlık modda Wingetarium’un üç telefon görünümü: solda dizin tarihi ve 16.365 paketle genel bakış, ortada kategoriler, paket kimlikleri ve adlarla seçki, sağda kopyalanacak komutlar, örneğin “winget search obsidian”. Görseldeki arayüz İngilizcedir.',
          ru: 'Три вида Wingetarium на телефоне в тёмном режиме: слева обзор с датой индекса и 16 365 пакетами, в середине подборка с категориями, ID пакетов и названиями, справа команды для копирования, например «winget search obsidian». Интерфейс на снимке на английском.',
          hi: 'डार्क मोड में Wingetarium के फ़ोन के तीन दृश्य: बाईं ओर इंडेक्स की तारीख़ और 16,365 पैकेज वाला सारांश, बीच में श्रेणियों, पैकेज ID और नामों वाला चयन, दाईं ओर कॉपी करने वाली कमांड, जैसे “winget search obsidian”। चित्र में इंटरफ़ेस अंग्रेज़ी में है।',
          zh: '深色模式下 Wingetarium 的三个手机界面：左边是带索引日期和 16,365 个软件包的概览，中间是带类别、软件包 ID 和名称的精选，右边是可复制的命令，例如“winget search obsidian”。图中界面为英文。',
          ja: 'ダークモードの Wingetarium、スマホ画面3枚。左はインデックスの日付と 16,365 パッケージの概要、中央はカテゴリー、パッケージ ID、名前が並ぶ厳選、右はコピーできるコマンドで、たとえば「winget search obsidian」。画像の画面は英語です。',
          ko: '다크 모드의 Wingetarium 휴대폰 화면 세 개. 왼쪽은 인덱스 날짜와 패키지 16,365개가 있는 개요, 가운데는 분류, 패키지 ID, 이름이 있는 엄선 목록, 오른쪽은 복사할 수 있는 명령어로, 예를 들면 ‘winget search obsidian’입니다. 그림 속 화면은 영어입니다.'
        }
      }
    ],
    steps: {
      de: [
        'Wingetarium öffnen. Oben stehen der Index-Stand und die Paketzahl von heute, der Reiter „Überblick“ zeigt Manifeste, Versionen, die häufigsten Schlagworte und die Kurve der Paketzahl. Sprache und Darstellung wählst du ganz oben.',
        'Unter „Auswahl“ stehen 108 handverlesene Pakete mit Version, Kosten und wofür sie gut sind. Ein Klick auf einen Spaltenkopf sortiert, die Kategorien filtern, das Suchfeld sucht. Was dort fehlt, findest du unter „Alle Pakete“ (ab zwei Zeichen), was seit gestern dazugekommen ist, unter „Neu“.',
        'Ein Klick auf eine Paket-ID kopiert den fertigen Befehl „winget install --id … -e“, unter „Befehle“ kopiert ein Klick die ganze Zeile. Den Befehl fügst du im Terminal ein und führst ihn selbst aus. „Grenzen“ sagt, was winget nicht kann. Zeigt dein Browser oben „Installieren“, richtet ein Tipp darauf Wingetarium als App ein, nach dem ersten Besuch läuft es auch ohne Netz.'
      ],
      en: [
        'Open Wingetarium. The index date and today’s package count sit at the top, and the “Overview” tab shows manifests, versions, the most common tags and the curve of the package count. Language and appearance are at the very top.',
        '“Picks” lists 108 hand-picked packages with version, cost and what they are good for. Click a column header to sort, use the categories to filter, type in the field to search. Whatever is missing there is under “All packages” (from two characters on), and what came in since yesterday is under “New”.',
        'A click on a package ID copies the ready command “winget install --id … -e”, and under “Commands” a click copies the whole line. Paste it into a terminal and run it yourself. “Limits” tells you what winget cannot do. If your browser shows “Install” at the top, one tap sets Wingetarium up as an app, and after the first visit it also works without a connection.'
      ],
      es: [
        'Abre Wingetarium. Arriba están la fecha del índice y el número de paquetes de hoy, y la pestaña «Resumen» muestra manifiestos, versiones, las etiquetas más comunes y la curva del número de paquetes. El idioma y la apariencia se eligen arriba del todo.',
        'En «Selección» hay 108 paquetes elegidos a mano con versión, coste y para qué sirven. Un clic en la cabecera de una columna ordena, las categorías filtran y el campo de búsqueda busca. Lo que falte ahí lo encuentras en «Todos los paquetes» (a partir de dos caracteres), y lo que ha llegado desde ayer, en «Nuevos».',
        'Un clic en un ID de paquete copia el comando listo «winget install --id … -e», y en «Comandos» un clic copia la línea entera. Pégalo en una terminal y ejecútalo tú. «Límites» te dice lo que winget no sabe hacer. Si tu navegador muestra «Instalar» arriba, un toque instala Wingetarium como app, y tras la primera visita funciona también sin conexión.'
      ],
      fr: [
        'Ouvrez Wingetarium. En haut figurent la date de l’index et le nombre de paquets du jour, et l’onglet « Aperçu » montre les manifestes, les versions, les étiquettes les plus fréquentes et la courbe du nombre de paquets. La langue et l’apparence se choisissent tout en haut.',
        '« Sélection » réunit 108 paquets choisis à la main avec version, coût et usage. Un clic sur un en-tête de colonne trie, les catégories filtrent, le champ de recherche cherche. Ce qui manque se trouve sous « Tous les paquets » (à partir de deux caractères), et ce qui est arrivé depuis hier sous « Nouveautés ».',
        'Un clic sur un ID de paquet copie la commande prête « winget install --id … -e », et sous « Commandes » un clic copie toute la ligne. Collez-la dans un terminal et exécutez-la vous-même. « Limites » indique ce que winget ne sait pas faire. Si votre navigateur affiche « Installer » en haut, un appui installe Wingetarium comme application, et après la première visite il fonctionne aussi hors ligne.'
      ],
      it: [
        'Apri Wingetarium. In alto ci sono la data dell’indice e il numero di pacchetti di oggi, e la scheda «Panoramica» mostra manifesti, versioni, i tag più comuni e la curva del numero di pacchetti. Lingua e aspetto si scelgono proprio in cima.',
        'In «Selezione» ci sono 108 pacchetti scelti a mano con versione, costo e a cosa servono. Un clic sull’intestazione di una colonna ordina, le categorie filtrano, il campo di ricerca cerca. Quello che manca lo trovi in «Tutti i pacchetti» (da due caratteri), quello arrivato da ieri in «Novità».',
        'Un clic su un ID di pacchetto copia il comando pronto «winget install --id … -e», e in «Comandi» un clic copia tutta la riga. Incollalo in un terminale ed eseguilo tu. «Limiti» ti dice cosa winget non sa fare. Se il browser mostra «Installa» in alto, un tocco installa Wingetarium come app, e dopo la prima visita funziona anche senza connessione.'
      ],
      nl: [
        'Open Wingetarium. Bovenaan staan de indexdatum en het aantal pakketten van vandaag, en het tabblad ‘Overzicht’ toont manifesten, versies, de meest voorkomende tags en de curve van het aantal pakketten. Taal en weergave kies je helemaal bovenaan.',
        'Onder ‘Selectie’ staan 108 met de hand gekozen pakketten met versie, kosten en waar ze goed voor zijn. Een klik op een kolomkop sorteert, de categorieën filteren, het zoekveld zoekt. Wat daar ontbreekt, vind je onder ‘Alle pakketten’ (vanaf twee tekens), wat er sinds gisteren bij is gekomen onder ‘Nieuw’.',
        'Een klik op een pakket-ID kopieert de kant-en-klare opdracht ‘winget install --id … -e’, en onder ‘Opdrachten’ kopieert een klik de hele regel. Plak hem in een terminal en voer hem zelf uit. ‘Grenzen’ zegt wat winget niet kan. Toont je browser bovenaan ‘Installeren’, dan installeert één tik Wingetarium als app, en na het eerste bezoek werkt het ook zonder verbinding.'
      ],
      pl: [
        'Otwórz Wingetarium. Na górze widać datę indeksu i dzisiejszą liczbę pakietów, a karta „Przegląd” pokazuje manifesty, wersje, najczęstsze tagi i krzywą liczby pakietów. Język i wygląd wybierasz na samej górze.',
        'W „Wybór” jest 108 ręcznie wybranych pakietów z wersją, kosztem i opisem, do czego się nadają. Kliknięcie nagłówka kolumny sortuje, kategorie filtrują, pole wyszukiwania szuka. Czego tam brakuje, znajdziesz w „Wszystkie pakiety” (od dwóch znaków), a co doszło od wczoraj, w „Nowe”.',
        'Kliknięcie ID pakietu kopiuje gotowe polecenie „winget install --id … -e”, a w „Polecenia” kliknięcie kopiuje cały wiersz. Wklej je w terminalu i uruchom samodzielnie. „Ograniczenia” mówi, czego winget nie potrafi. Jeśli przeglądarka pokazuje na górze „Zainstaluj”, jedno stuknięcie instaluje Wingetarium jako aplikację, a po pierwszej wizycie działa ono też bez sieci.'
      ],
      pt: [
        'Abra o Wingetarium. No topo ficam a data do índice e o número de pacotes de hoje, e a aba «Visão geral» mostra manifestos, versões, as tags mais comuns e a curva do número de pacotes. Idioma e aparência ficam bem no topo.',
        'Em «Seleção» estão 108 pacotes escolhidos a dedo com versão, custo e para que servem. Um clique no cabeçalho de uma coluna ordena, as categorias filtram, o campo de busca busca. O que faltar ali você encontra em «Todos os pacotes» (a partir de dois caracteres), e o que chegou desde ontem, em «Novos».',
        'Um clique em um ID de pacote copia o comando pronto «winget install --id … -e», e em «Comandos» um clique copia a linha inteira. Cole no terminal e execute você mesmo. «Limites» diz o que o winget não faz. Se o navegador mostrar «Instalar» no topo, um toque instala o Wingetarium como app, e após a primeira visita ele funciona também sem conexão.'
      ],
      tr: [
        'Wingetarium’u açın. En üstte dizinin tarihi ve bugünkü paket sayısı durur, “Genel bakış” sekmesi manifestoları, sürümleri, en sık etiketleri ve paket sayısının eğrisini gösterir. Dil ve görünümü en üstte seçersiniz.',
        '“Seçki” bölümünde sürümü, maliyeti ve ne işe yaradığıyla elle seçilmiş 108 paket var. Sütun başlığına tıklamak sıralar, kategoriler süzer, arama kutusu arar. Orada olmayanı “Tüm paketler” altında (iki karakterden itibaren), dünden beri ekleneni “Yeni” altında bulursunuz.',
        'Bir paket kimliğine tıklamak hazır “winget install --id … -e” komutunu kopyalar, “Komutlar” altında tıklamak satırın tamamını kopyalar. Terminale yapıştırıp kendiniz çalıştırın. “Sınırlar” winget’in yapamadıklarını söyler. Tarayıcınız üstte “Yükle” gösteriyorsa, tek dokunuş Wingetarium’u uygulama olarak kurar, ilk ziyaretten sonra bağlantı olmadan da çalışır.'
      ],
      ru: [
        'Откройте Wingetarium. Вверху видны дата индекса и сегодняшнее число пакетов, а вкладка «Обзор» показывает манифесты, версии, самые частые теги и кривую числа пакетов. Язык и оформление выбираются в самом верху.',
        'Во вкладке «Подборка» 108 вручную отобранных пакетов с версией, стоимостью и тем, для чего они нужны. Щелчок по заголовку столбца сортирует, категории фильтруют, поле поиска ищет. Чего там нет, найдётся во вкладке «Все пакеты» (от двух символов), а что появилось со вчерашнего дня, во вкладке «Новое».',
        'Щелчок по ID пакета копирует готовую команду «winget install --id … -e», а во вкладке «Команды» щелчок копирует всю строку. Вставьте её в терминал и запустите сами. «Ограничения» рассказывает, чего winget не умеет. Если браузер показывает вверху «Установить», одно нажатие устанавливает Wingetarium как приложение, а после первого посещения оно работает и без сети.'
      ],
      hi: [
        'Wingetarium खोलें। सबसे ऊपर इंडेक्स की तारीख़ और आज की पैकेज संख्या है, और “सारांश” टैब मैनिफ़ेस्ट, संस्करण, सबसे आम टैग और पैकेज संख्या का ग्राफ़ दिखाता है। भाषा और रूप सबसे ऊपर चुनें।',
        '“चयन” में संस्करण, कीमत और उपयोग के साथ 108 हाथ से चुने पैकेज हैं। कॉलम के शीर्षक पर क्लिक करने से क्रम बदलता है, श्रेणियाँ छाँटती हैं, खोज बॉक्स खोजता है। जो वहाँ नहीं है, वह “सभी पैकेज” में मिलेगा (दो अक्षरों से), और कल से जो जुड़ा है, वह “नया” में।',
        'किसी पैकेज ID पर क्लिक करने से तैयार कमांड “winget install --id … -e” कॉपी होती है, और “कमांड” में क्लिक पूरी पंक्ति कॉपी करता है। उसे टर्मिनल में पेस्ट करें और ख़ुद चलाएँ। “सीमाएँ” बताता है कि winget क्या नहीं कर सकता। अगर ब्राउज़र ऊपर “इंस्टॉल करें” दिखाए, तो एक टैप से Wingetarium ऐप की तरह इंस्टॉल हो जाता है, और पहली विज़िट के बाद यह बिना नेटवर्क के भी चलता है।'
      ],
      zh: [
        '打开 Wingetarium。最上方是索引日期和今天的软件包数量，“概览”选项卡显示清单数、版本数、最常见的标签和软件包数量曲线。语言和外观在最上方选择。',
        '“精选”里有 108 个手工挑选的软件包，附版本、费用和用途。点击列标题排序，用类别筛选，在搜索框里搜索。这里没有的，去“全部软件包”里找（至少输入两个字符），昨天以来新增的在“新增”里。',
        '点击软件包 ID 会复制现成的命令“winget install --id … -e”，在“命令”里点击一行会复制整行。把它粘贴到终端里自己运行。“局限”告诉你 winget 做不到什么。如果浏览器在上方显示“安装”，点一下就能把 Wingetarium 安装为应用，首次访问后没有网络也能用。'
      ],
      ja: [
        'Wingetarium を開きます。いちばん上にインデックスの日付と今日のパッケージ数があり、「概要」タブにはマニフェスト数、バージョン数、よく使われるタグ、パッケージ数の推移が出ます。言語と表示はいちばん上で選びます。',
        '「厳選」には、バージョン、費用、用途つきの厳選 108 パッケージが並びます。列の見出しをクリックすると並べ替え、カテゴリーで絞り込み、検索欄で検索できます。そこにないものは「全パッケージ」で（2文字から）、昨日以降に追加されたものは「新着」で見つかります。',
        'パッケージ ID をクリックすると、そのまま使えるコマンド「winget install --id … -e」がコピーされ、「コマンド」では1行クリックすると行全体がコピーされます。ターミナルに貼り付けて自分で実行します。「制限」には winget にできないことがまとめてあります。ブラウザーの上部に「インストール」が出ていれば、タップ1回で Wingetarium をアプリとして入れられ、初回アクセス後はネットがなくても使えます。'
      ],
      ko: [
        'Wingetarium을 엽니다. 맨 위에 인덱스 날짜와 오늘의 패키지 수가 있고, ‘개요’ 탭은 매니페스트, 버전, 가장 흔한 태그, 패키지 수 곡선을 보여 줍니다. 언어와 화면 모드는 맨 위에서 고릅니다.',
        '‘엄선’에는 버전, 비용, 쓰임새와 함께 엄선한 패키지 108개가 있습니다. 열 제목을 누르면 정렬되고, 분류로 거르고, 검색 칸으로 찾습니다. 거기 없는 것은 ‘모든 패키지’에서(두 글자부터), 어제 이후 새로 들어온 것은 ‘새로 추가’에서 찾습니다.',
        '패키지 ID를 누르면 바로 쓸 수 있는 명령어 ‘winget install --id … -e’가 복사되고, ‘명령어’에서는 한 줄을 누르면 줄 전체가 복사됩니다. 터미널에 붙여 넣고 직접 실행합니다. ‘한계’는 winget이 못 하는 일을 알려 줍니다. 브라우저 위쪽에 ‘설치’가 보이면 한 번 눌러 Wingetarium을 앱으로 설치할 수 있고, 첫 방문 후에는 인터넷 없이도 작동합니다.'
      ]
    },
    pitfalls: {
      de: [
        'Die Daten sind bis zu einen Tag alt. Der Workflow läuft jeden Morgen um 05:17 UTC, was danach ins Verzeichnis kommt, steht erst am nächsten Morgen hier.',
        'Die Versionen sind der Stand im winget-Index, nicht zwingend das, was der Hersteller gerade auf seiner Seite anbietet. Bis ein neues Release im Verzeichnis landet, vergehen manchmal Tage.',
        'Manche Installationen brauchen Adminrechte. Was nach „Program Files“ geht, braucht ein Terminal als Administrator, Pakete, die nur ins Benutzerprofil schreiben, kommen ohne aus.',
        'Wingetarium ist ein Hobbyprojekt und nicht von Microsoft. Es zeigt, was im Verzeichnis steht, und prüft die Programme nicht selbst. Die Texte und Kostenangaben in der Auswahl habe ich geschrieben, sie können veralten.'
      ],
      en: [
        'The data is up to a day old. The workflow runs every morning at 05:17 UTC, so anything that reaches the repository later only shows up here the next morning.',
        'Versions are what the winget index says, not necessarily what the maker offers on their own site right now. A new release sometimes takes days to reach the repository.',
        'Some installs need admin rights. Anything that goes into “Program Files” needs a terminal running as administrator, packages that only write to your user profile do without.',
        'Wingetarium is a hobby project and not made by Microsoft. It shows what the repository lists and does not test the programs itself. I wrote the descriptions and costs in the picks, and they can go out of date.'
      ],
      es: [
        'Los datos tienen hasta un día de antigüedad. El workflow se ejecuta cada mañana a las 05:17 UTC, así que lo que llega al repositorio después aparece aquí a la mañana siguiente.',
        'Las versiones son las del índice de winget, no necesariamente lo que el fabricante ofrece ahora en su web. A veces pasan días hasta que una nueva versión llega al repositorio.',
        'Algunas instalaciones necesitan permisos de administrador. Lo que va a «Program Files» necesita una terminal como administrador, los paquetes que solo escriben en tu perfil de usuario no.',
        'Wingetarium es un proyecto personal y no es de Microsoft. Muestra lo que figura en el repositorio y no prueba los programas. Los textos y los costes de la selección los he escrito yo y pueden quedarse anticuados.'
      ],
      fr: [
        'Les données ont jusqu’à un jour. Le workflow tourne chaque matin à 05:17 UTC, donc ce qui arrive dans le dépôt plus tard n’apparaît ici que le lendemain matin.',
        'Les versions sont celles de l’index winget, pas forcément ce que l’éditeur propose en ce moment sur son site. Il faut parfois quelques jours pour qu’une nouvelle version arrive dans le dépôt.',
        'Certaines installations demandent des droits d’administrateur. Ce qui va dans « Program Files » demande un terminal en administrateur, les paquets qui n’écrivent que dans votre profil utilisateur s’en passent.',
        'Wingetarium est un projet personnel, pas un produit Microsoft. Il montre ce que liste le dépôt et ne teste pas les programmes lui-même. Les textes et les coûts de la sélection sont de moi et peuvent vieillir.'
      ],
      it: [
        'I dati hanno fino a un giorno. Il workflow gira ogni mattina alle 05:17 UTC, quindi ciò che arriva nel repository dopo compare qui solo la mattina seguente.',
        'Le versioni sono quelle dell’indice di winget, non per forza ciò che il produttore offre adesso sul suo sito. A volte passano giorni prima che una nuova versione arrivi nel repository.',
        'Alcune installazioni richiedono i diritti di amministratore. Ciò che va in «Program Files» richiede un terminale come amministratore, i pacchetti che scrivono solo nel tuo profilo utente no.',
        'Wingetarium è un progetto amatoriale e non è di Microsoft. Mostra ciò che il repository elenca e non prova i programmi. Testi e costi della selezione li ho scritti io e possono invecchiare.'
      ],
      nl: [
        'De gegevens zijn tot een dag oud. De workflow draait elke ochtend om 05:17 UTC, dus wat later in de repository komt, staat hier pas de volgende ochtend.',
        'De versies zijn de stand in de winget-index, niet per se wat de maker nu op zijn eigen site aanbiedt. Soms duurt het dagen voor een nieuwe release in de repository staat.',
        'Sommige installaties hebben beheerdersrechten nodig. Wat naar ‘Program Files’ gaat, heeft een terminal als administrator nodig, pakketten die alleen in je gebruikersprofiel schrijven niet.',
        'Wingetarium is een hobbyproject en niet van Microsoft. Het toont wat de repository bevat en test de programma’s niet zelf. De teksten en kosten in de selectie heb ik geschreven, ze kunnen verouderen.'
      ],
      pl: [
        'Dane mają do jednego dnia. Workflow działa co rano o 05:17 UTC, więc to, co trafi do repozytorium później, pojawi się tu dopiero następnego ranka.',
        'Wersje to stan z indeksu winget, niekoniecznie to, co producent oferuje teraz na swojej stronie. Czasem mija kilka dni, zanim nowe wydanie trafi do repozytorium.',
        'Niektóre instalacje wymagają uprawnień administratora. To, co trafia do „Program Files”, wymaga terminala uruchomionego jako administrator, pakiety zapisujące tylko w profilu użytkownika obejdą się bez tego.',
        'Wingetarium to hobbystyczny projekt, nie produkt Microsoftu. Pokazuje, co jest w repozytorium, i nie testuje programów. Opisy i koszty w wyborze napisałem ja i mogą się zestarzeć.'
      ],
      pt: [
        'Os dados têm até um dia. O workflow roda toda manhã às 05:17 UTC, então o que chega ao repositório depois só aparece aqui na manhã seguinte.',
        'As versões são as do índice do winget, não necessariamente o que o fabricante oferece agora no próprio site. Às vezes leva dias até uma nova versão chegar ao repositório.',
        'Algumas instalações precisam de direitos de administrador. O que vai para «Program Files» precisa de um terminal como administrador, pacotes que só gravam no seu perfil de usuário não.',
        'O Wingetarium é um projeto pessoal e não é da Microsoft. Ele mostra o que o repositório lista e não testa os programas. Os textos e custos da seleção fui eu que escrevi, e eles podem ficar desatualizados.'
      ],
      tr: [
        'Veriler en fazla bir günlüktür. Workflow her sabah 05:17 UTC’de çalışır, depoya sonradan gelen şey burada ancak ertesi sabah görünür.',
        'Sürümler winget dizinindeki durumdur, üreticinin şu anda kendi sitesinde sunduğu şey olmayabilir. Yeni bir sürümün depoya girmesi bazen günler sürer.',
        'Bazı kurulumlar yönetici hakları ister. “Program Files” altına gidenler için terminali yönetici olarak açmanız gerekir, yalnızca kullanıcı profilinize yazan paketler bunsuz kurulur.',
        'Wingetarium bir hobi projesidir ve Microsoft’a ait değildir. Depoda olanı gösterir, programları kendisi denemez. Seçkideki açıklamaları ve maliyetleri ben yazdım, eskiyebilirler.'
      ],
      ru: [
        'Данным может быть до суток. Workflow запускается каждое утро в 05:17 UTC, поэтому то, что попало в каталог позже, появится здесь только на следующее утро.',
        'Версии взяты из индекса winget и не обязательно совпадают с тем, что производитель предлагает сейчас на своём сайте. Иногда новый выпуск попадает в каталог только через несколько дней.',
        'Некоторым установкам нужны права администратора. Для всего, что ставится в «Program Files», нужен терминал от имени администратора, пакетам, которые пишут только в профиль пользователя, это не нужно.',
        'Wingetarium сделан как хобби и не является продуктом Microsoft. Он показывает, что есть в каталоге, и не проверяет программы сам. Описания и стоимость в подборке написал я, они могут устареть.'
      ],
      hi: [
        'डेटा एक दिन तक पुराना हो सकता है। वर्कफ़्लो हर सुबह 05:17 UTC पर चलता है, इसलिए जो बाद में रिपॉज़िटरी में आता है, वह यहाँ अगली सुबह ही दिखता है।',
        'संस्करण winget इंडेक्स के हिसाब से हैं, ज़रूरी नहीं कि निर्माता अभी अपनी साइट पर यही दे रहा हो। नया रिलीज़ रिपॉज़िटरी तक पहुँचने में कभी कभी कई दिन लगते हैं।',
        'कुछ इंस्टॉलेशन को एडमिन अधिकार चाहिए। जो “Program Files” में जाता है, उसके लिए टर्मिनल एडमिनिस्ट्रेटर के रूप में चलाना होगा, जो पैकेज सिर्फ़ आपकी यूज़र प्रोफ़ाइल में लिखते हैं, उन्हें नहीं।',
        'Wingetarium एक शौकिया प्रोजेक्ट है और Microsoft का नहीं है। यह दिखाता है कि रिपॉज़िटरी में क्या है, प्रोग्रामों को ख़ुद नहीं जाँचता। चयन के विवरण और कीमतें मैंने लिखी हैं, वे पुरानी हो सकती हैं।'
      ],
      zh: [
        '数据最多晚一天。工作流每天早上 05:17 UTC 运行，之后才进入仓库的内容要到第二天早上才会出现在这里。',
        '版本号是 winget 索引里的状态，不一定是厂商官网此刻提供的版本。新版本有时要过几天才进入仓库。',
        '有些安装需要管理员权限。装到“Program Files”里的程序需要以管理员身份运行终端，只写入用户目录的软件包则不需要。',
        'Wingetarium 是个业余项目，不是 Microsoft 的产品。它只展示仓库里有什么，不会自己检验这些程序。精选里的说明和费用是我写的，可能会过时。'
      ],
      ja: [
        'データは最大で1日古いことがあります。ワークフローは毎朝 05:17 UTC に動くので、それ以降にリポジトリに入ったものは翌朝ここに出ます。',
        'バージョンは winget インデックス上のもので、メーカーがいま自社サイトで出しているものと同じとは限りません。新しいリリースがリポジトリに入るまで数日かかることもあります。',
        'インストールによっては管理者権限が必要です。「Program Files」に入るものは管理者として開いたターミナルが必要で、ユーザープロファイルにだけ書き込むパッケージは不要です。',
        'Wingetarium は趣味のプロジェクトで、Microsoft 製ではありません。リポジトリにあるものを見せるだけで、プログラム自体は検証していません。厳選の説明と費用は私が書いたもので、古くなることがあります。'
      ],
      ko: [
        '데이터는 최대 하루 늦을 수 있습니다. 워크플로는 매일 아침 05:17 UTC에 돌기 때문에, 그 뒤에 저장소에 들어온 것은 다음 날 아침에야 여기에 나옵니다.',
        '버전은 winget 인덱스 기준이며, 제조사가 지금 자기 사이트에서 내놓은 것과 같다는 보장은 없습니다. 새 릴리스가 저장소에 들어오기까지 며칠 걸리기도 합니다.',
        '어떤 설치는 관리자 권한이 필요합니다. ‘Program Files’로 가는 것은 관리자 권한 터미널이 필요하고, 사용자 프로필에만 쓰는 패키지는 필요 없습니다.',
        'Wingetarium은 취미 프로젝트이며 Microsoft 제품이 아닙니다. 저장소에 있는 것을 보여 줄 뿐, 프로그램을 직접 검사하지 않습니다. 엄선 목록의 설명과 비용은 제가 썼고, 시간이 지나면 낡을 수 있습니다.'
      ]
    },
    docs: {
      de: 'https://github.com/Dennismit2n/wingetarium/blob/main/README.de.md',
      en: 'https://github.com/Dennismit2n/wingetarium/blob/main/README.md',
      es: 'https://github.com/Dennismit2n/wingetarium/blob/main/README.md',
      fr: 'https://github.com/Dennismit2n/wingetarium/blob/main/README.md',
      it: 'https://github.com/Dennismit2n/wingetarium/blob/main/README.md',
      nl: 'https://github.com/Dennismit2n/wingetarium/blob/main/README.md',
      pl: 'https://github.com/Dennismit2n/wingetarium/blob/main/README.md',
      pt: 'https://github.com/Dennismit2n/wingetarium/blob/main/README.md',
      tr: 'https://github.com/Dennismit2n/wingetarium/blob/main/README.md',
      ru: 'https://github.com/Dennismit2n/wingetarium/blob/main/README.md',
      hi: 'https://github.com/Dennismit2n/wingetarium/blob/main/README.md',
      zh: 'https://github.com/Dennismit2n/wingetarium/blob/main/README.md',
      ja: 'https://github.com/Dennismit2n/wingetarium/blob/main/README.md',
      ko: 'https://github.com/Dennismit2n/wingetarium/blob/main/README.md'
    }
  },
  followerlog: {
    purpose: {
      de: 'Für alle, die wissen wollen, wer ihnen auf GitHub folgt und wer wieder gegangen ist. GitHub selbst zeigt nur die aktuelle Liste, keine Abgänge. Follower-Log ist eine Vorlage: Du kopierst sie als eigenes privates Repo, ein Workflow vergleicht dort jeden Tag die Liste mit der vom Vortag und schreibt die Unterschiede in ein Logbuch. Die App fürs Handy zeigt dieses Logbuch und startet beim Öffnen einen neuen Abruf. App und Anleitung sind auf Deutsch.',
      en: 'For anyone who wants to know who follows them on GitHub and who has left again. GitHub itself only shows the current list, not who is gone. Follower-Log is a template: you copy it as your own private repo, where a workflow compares the list with the previous day’s every day and writes the differences into a logbook. The phone app shows that logbook and starts a fresh check when you open it. App and guide are in German.',
      es: 'Para quien quiere saber quién le sigue en GitHub y quién se ha vuelto a ir. GitHub solo muestra la lista actual, no las bajas. Follower-Log es una plantilla: la copias como repo privado propio, y allí un workflow compara cada día la lista con la del día anterior y escribe las diferencias en un registro. La app para el móvil muestra ese registro y lanza una consulta nueva al abrirla. La app y la guía están en alemán.',
      fr: 'Pour tous ceux qui veulent savoir qui les suit sur GitHub et qui est reparti. GitHub n’affiche que la liste actuelle, pas les départs. Follower-Log est un modèle : vous le copiez comme dépôt privé à vous, où un workflow compare chaque jour la liste à celle de la veille et écrit les différences dans un journal. L’appli pour téléphone affiche ce journal et lance une nouvelle vérification à l’ouverture. L’appli et le guide sont en allemand.',
      it: 'Per chi vuole sapere chi lo segue su GitHub e chi se n’è andato di nuovo. GitHub mostra solo la lista attuale, non chi è uscito. Follower-Log è un modello: lo copi come tuo repo privato, dove un workflow confronta ogni giorno la lista con quella del giorno prima e scrive le differenze in un registro. L’app per il telefono mostra quel registro e avvia un nuovo controllo all’apertura. App e guida sono in tedesco.',
      nl: 'Voor iedereen die wil weten wie hem of haar op GitHub volgt en wie weer is vertrokken. GitHub zelf toont alleen de huidige lijst, niet wie weg is. Follower-Log is een sjabloon: je kopieert het als eigen privérepo, waar een workflow elke dag de lijst vergelijkt met die van de dag ervoor en de verschillen in een logboek schrijft. De app voor je telefoon toont dat logboek en start bij het openen een nieuwe controle. App en handleiding zijn in het Duits.',
      pl: 'Dla każdego, kto chce wiedzieć, kto obserwuje go na GitHubie i kto znów odszedł. Sam GitHub pokazuje tylko aktualną listę, bez odejść. Follower-Log to szablon: kopiujesz go jako własne prywatne repozytorium, w którym workflow codziennie porównuje listę z wczorajszą i zapisuje różnice w dzienniku. Aplikacja na telefon pokazuje ten dziennik i przy otwarciu uruchamia nowe sprawdzenie. Aplikacja i instrukcja są po niemiecku.',
      pt: 'Para quem quer saber quem o segue no GitHub e quem foi embora de novo. O GitHub só mostra a lista atual, não as saídas. O Follower-Log é um modelo: você o copia como repositório privado seu, onde um workflow compara todo dia a lista com a do dia anterior e escreve as diferenças em um registro. O app para o celular mostra esse registro e inicia uma nova consulta ao abrir. O app e o guia estão em alemão.',
      tr: 'GitHub’da kendisini kimin takip ettiğini ve kimin yeniden ayrıldığını bilmek isteyen herkes için. GitHub yalnızca güncel listeyi gösterir, ayrılanları göstermez. Follower-Log bir şablondur: onu kendi özel deponuz olarak kopyalarsınız, orada bir workflow her gün listeyi bir önceki günküyle karşılaştırır ve farkları bir kayıt defterine yazar. Telefon uygulaması bu defteri gösterir ve açıldığında yeni bir sorgu başlatır. Uygulama ve kılavuz Almancadır.',
      ru: 'Для всех, кто хочет знать, кто подписан на них на GitHub и кто снова ушёл. Сам GitHub показывает только текущий список, без ушедших. Follower-Log это шаблон: вы копируете его как свой приватный репозиторий, где workflow каждый день сравнивает список со вчерашним и записывает различия в журнал. Приложение для телефона показывает этот журнал и при открытии запускает новую проверку. Приложение и руководство на немецком языке.',
      hi: 'उन सबके लिए जो जानना चाहते हैं कि GitHub पर उन्हें कौन फ़ॉलो करता है और कौन फिर चला गया। GitHub ख़ुद सिर्फ़ मौजूदा सूची दिखाता है, जाने वालों को नहीं। Follower-Log एक टेम्पलेट है: आप इसे अपने निजी रेपो के रूप में कॉपी करते हैं, जहाँ एक वर्कफ़्लो हर दिन सूची की तुलना पिछले दिन की सूची से करता है और अंतर लॉगबुक में लिखता है। फ़ोन का ऐप यह लॉगबुक दिखाता है और खोलने पर नई जाँच शुरू करता है। ऐप और गाइड जर्मन में हैं।',
      zh: '适合想知道谁在 GitHub 上关注了自己、谁又离开了的人。GitHub 本身只显示当前名单，不显示离开的人。Follower-Log 是一个模板：你把它复制成自己的私有仓库，那里的工作流每天把名单和前一天的对比，把差异写进日志。手机应用显示这份日志，并在打开时发起一次新的查询。应用和指南为德语。',
      ja: 'GitHub で誰が自分をフォローし、誰がまた去ったのかを知りたい人のために。GitHub 自体は現在のリストしか表示せず、去った人は分かりません。Follower-Log はテンプレートです。自分の非公開リポジトリとしてコピーすると、そこでワークフローが毎日リストを前日のものと比べ、違いをログブックに書きます。スマホ用アプリはそのログブックを表示し、開くと新しい取得を始めます。アプリとガイドはドイツ語です。',
      ko: 'GitHub에서 누가 나를 팔로우하고 누가 다시 떠났는지 알고 싶은 분을 위한 도구입니다. GitHub 자체는 현재 목록만 보여 주고 떠난 사람은 보여 주지 않습니다. Follower-Log는 템플릿입니다. 내 비공개 저장소로 복사하면 그곳에서 워크플로가 매일 목록을 전날 것과 비교해 차이를 기록장에 적습니다. 휴대폰 앱은 이 기록장을 보여 주고, 열면 새 조회를 시작합니다. 앱과 안내서는 독일어입니다.'
    },
    shots: [
      {
        file: 'follower-log.webp', w: 1027, h: 2000,
        alt: {
          de: 'Follower-Log auf dem Handy im Dunkelmodus: oben die Zahl 73 Follower, darunter „Letzter Lauf vor 1 h 16 min. Nächster Abruf ab 02:31.“ und der Knopf „Jetzt abrufen“. Im Verlauf stehen die Tage mit grünen Marken „neu“ und roten Marken „weg“, die Namen sind geschwärzt.',
          en: 'Follower-Log on a phone in dark mode: at the top the number 73 followers, below it the time of the last run, when the next check is possible, and the button “Jetzt abrufen”. The history lists the days with green “neu” (new) and red “weg” (gone) labels, the names are blacked out.',
          es: 'Follower-Log en el móvil en modo oscuro: arriba la cifra de 73 seguidores, debajo la hora de la última ejecución, a partir de cuándo se puede volver a consultar y el botón „Jetzt abrufen“. El historial muestra los días con etiquetas verdes „neu“ (nuevo) y rojas „weg“ (se fue), los nombres están tachados en negro.',
          fr: 'Follower-Log sur téléphone en mode sombre : en haut le nombre de 73 abonnés, en dessous l’heure de la dernière exécution, le moment de la prochaine vérification possible et le bouton « Jetzt abrufen ». L’historique montre les jours avec des étiquettes vertes « neu » (nouveau) et rouges « weg » (parti), les noms sont noircis.',
          it: 'Follower-Log sul telefono in modalità scura: in alto il numero 73 follower, sotto l’ora dell’ultima esecuzione, da quando è possibile il prossimo controllo e il pulsante „Jetzt abrufen“. La cronologia mostra i giorni con etichette verdi „neu“ (nuovo) e rosse „weg“ (andato), i nomi sono anneriti.',
          nl: 'Follower-Log op de telefoon in donkere modus: bovenaan het getal 73 volgers, daaronder het tijdstip van de laatste run, vanaf wanneer de volgende controle kan en de knop „Jetzt abrufen“. De geschiedenis toont de dagen met groene labels „neu“ (nieuw) en rode labels „weg“, de namen zijn zwartgemaakt.',
          pl: 'Follower-Log na telefonie w trybie ciemnym: u góry liczba 73 obserwujących, niżej czas ostatniego uruchomienia, od kiedy możliwe jest następne sprawdzenie, i przycisk „Jetzt abrufen”. Historia pokazuje dni z zielonymi etykietami „neu” (nowy) i czerwonymi „weg” (odszedł), nazwy są zaczernione.',
          pt: 'Follower-Log no celular em modo escuro: no topo o número 73 seguidores, embaixo o horário da última execução, a partir de quando a próxima consulta é possível e o botão “Jetzt abrufen”. O histórico mostra os dias com etiquetas verdes “neu” (novo) e vermelhas “weg” (saiu), os nomes estão cobertos de preto.',
          tr: 'Karanlık modda telefonda Follower-Log: üstte 73 takipçi sayısı, altında son çalışmanın zamanı, bir sonraki sorgunun ne zaman mümkün olduğu ve „Jetzt abrufen“ düğmesi. Geçmişte günler yeşil „neu“ (yeni) ve kırmızı „weg“ (ayrıldı) etiketleriyle listelenir, adlar karartılmıştır.',
          ru: 'Follower-Log на телефоне в тёмном режиме: вверху число 73 подписчика, ниже время последнего запуска, с какого момента возможна следующая проверка, и кнопка «Jetzt abrufen». В истории перечислены дни с зелёными метками «neu» (новый) и красными «weg» (ушёл), имена закрашены чёрным.',
          hi: 'डार्क मोड में फ़ोन पर Follower-Log: ऊपर 73 फ़ॉलोअर की संख्या, उसके नीचे पिछली बार चलने का समय, अगली जाँच कब से हो सकती है, और बटन “Jetzt abrufen”। इतिहास में दिन हरे “neu” (नया) और लाल “weg” (चला गया) लेबल के साथ दिखते हैं, नाम काले किए गए हैं।',
          zh: '深色模式下手机上的 Follower-Log：顶部是数字 73 位关注者，下面是上次运行的时间、下次可以查询的时间和“Jetzt abrufen”按钮。历史记录按天列出，绿色标签“neu”（新增）、红色标签“weg”（离开），名字已涂黑。',
          ja: 'ダークモードのスマホで見た Follower-Log。上にフォロワー数 73、その下に前回の実行時刻、次に取得できる時刻、「Jetzt abrufen」ボタン。履歴には日ごとに緑の「neu」（新規）と赤の「weg」（離脱）のラベルが並び、名前は黒く塗りつぶしてあります。',
          ko: '다크 모드의 휴대폰에서 본 Follower-Log. 맨 위에 팔로워 수 73, 그 아래 마지막 실행 시각, 다음 조회가 가능한 시각, “Jetzt abrufen” 버튼이 있습니다. 기록에는 날짜별로 초록색 “neu”(새로 옴)와 빨간색 “weg”(떠남) 표시가 있고, 이름은 검게 가려져 있습니다.'
        }
      }
    ],
    steps: {
      de: [
        'Auf der GitHub-Seite der Vorlage „Use this template“ wählen und das neue Repo als privat anlegen. Dann unter „Actions“ den Workflow „Follower-Tracker“ einmal von Hand starten. Der erste Lauf legt den Startbestand an, danach läuft er jeden Tag um 09:09 UTC.',
        'In den GitHub-Einstellungen ein Fine-grained Token anlegen, nur für dieses eine Repo, mit genau zwei Rechten: „Actions“ lesen und schreiben, „Contents“ nur lesen. Das Token gleich kopieren, GitHub zeigt es nur einmal.',
        'Die App öffnen, Repo und Token eintragen, speichern. Zeigt dein Browser „Installieren“, legt ein Tipp darauf die App auf den Startbildschirm. Die Anleitung in Bildern führt durch alle zehn Schritte, du findest sie in den Einstellungen der App.'
      ],
      en: [
        'On the template’s GitHub page choose “Use this template” and create the new repo as private. Then start the workflow “Follower-Tracker” once by hand under “Actions”. The first run records your starting list, after that it runs every day at 09:09 UTC.',
        'In your GitHub settings create a fine-grained token for this one repo only, with exactly two permissions: “Actions” read and write, “Contents” read-only. Copy the token right away, GitHub shows it only once.',
        'Open the app, enter repo and token, save. If your browser shows “Installieren”, a tap on it puts the app on your home screen. The picture guide walks through all ten steps, you find it in the app’s settings.'
      ],
      es: [
        'En la página de GitHub de la plantilla elige “Use this template” y crea el nuevo repo como privado. Luego, en “Actions”, lanza una vez a mano el workflow “Follower-Tracker”. La primera ejecución guarda la lista inicial, después se ejecuta cada día a las 09:09 UTC.',
        'En los ajustes de GitHub crea un token fine-grained solo para ese repo, con exactamente dos permisos: “Actions” de lectura y escritura, “Contents” solo de lectura. Copia el token enseguida, GitHub lo muestra una sola vez.',
        'Abre la app, introduce el repo y el token, guarda. Si tu navegador muestra „Installieren“, un toque pone la app en la pantalla de inicio. La guía en imágenes recorre los diez pasos, la encuentras en los ajustes de la app.'
      ],
      fr: [
        'Sur la page GitHub du modèle, choisissez « Use this template » et créez le nouveau dépôt en privé. Puis, sous « Actions », lancez une fois à la main le workflow « Follower-Tracker ». La première exécution enregistre la liste de départ, ensuite il tourne chaque jour à 09:09 UTC.',
        'Dans les paramètres GitHub, créez un jeton fine-grained pour ce seul dépôt, avec exactement deux droits : « Actions » en lecture et écriture, « Contents » en lecture seule. Copiez le jeton tout de suite, GitHub ne l’affiche qu’une fois.',
        'Ouvrez l’appli, saisissez le dépôt et le jeton, enregistrez. Si votre navigateur affiche « Installieren », un appui place l’appli sur l’écran d’accueil. Le guide en images parcourt les dix étapes, vous le trouvez dans les réglages de l’appli.'
      ],
      it: [
        'Nella pagina GitHub del modello scegli “Use this template” e crea il nuovo repo come privato. Poi, sotto “Actions”, avvia una volta a mano il workflow “Follower-Tracker”. La prima esecuzione salva la lista di partenza, poi gira ogni giorno alle 09:09 UTC.',
        'Nelle impostazioni di GitHub crea un token fine-grained solo per quel repo, con esattamente due permessi: “Actions” in lettura e scrittura, “Contents” in sola lettura. Copia subito il token, GitHub lo mostra una volta sola.',
        'Apri l’app, inserisci repo e token, salva. Se il browser mostra „Installieren“, un tocco mette l’app nella schermata iniziale. La guida a immagini percorre tutti i dieci passi, la trovi nelle impostazioni dell’app.'
      ],
      nl: [
        'Kies op de GitHub-pagina van het sjabloon “Use this template” en maak de nieuwe repo privé aan. Start daarna onder “Actions” de workflow “Follower-Tracker” één keer met de hand. De eerste run legt de beginlijst vast, daarna draait hij elke dag om 09:09 UTC.',
        'Maak in de GitHub-instellingen een fine-grained token aan, alleen voor die ene repo, met precies twee rechten: “Actions” lezen en schrijven, “Contents” alleen lezen. Kopieer het token meteen, GitHub toont het maar één keer.',
        'Open de app, vul repo en token in, sla op. Toont je browser „Installieren“, dan zet een tik de app op je beginscherm. De handleiding in plaatjes loopt alle tien stappen door, je vindt haar in de instellingen van de app.'
      ],
      pl: [
        'Na stronie szablonu w GitHubie wybierz „Use this template” i utwórz nowe repozytorium jako prywatne. Potem w „Actions” uruchom raz ręcznie workflow „Follower-Tracker”. Pierwsze uruchomienie zapisuje listę początkową, później działa codziennie o 09:09 UTC.',
        'W ustawieniach GitHuba utwórz token fine-grained tylko dla tego jednego repozytorium, z dokładnie dwoma uprawnieniami: „Actions” do odczytu i zapisu, „Contents” tylko do odczytu. Skopiuj token od razu, GitHub pokazuje go tylko raz.',
        'Otwórz aplikację, wpisz repozytorium i token, zapisz. Jeśli przeglądarka pokazuje „Installieren”, dotknięcie umieszcza aplikację na ekranie głównym. Instrukcja w obrazkach prowadzi przez wszystkie dziesięć kroków, znajdziesz ją w ustawieniach aplikacji.'
      ],
      pt: [
        'Na página do modelo no GitHub, escolha “Use this template” e crie o novo repositório como privado. Depois, em “Actions”, inicie uma vez à mão o workflow “Follower-Tracker”. A primeira execução grava a lista inicial, depois ele roda todo dia às 09:09 UTC.',
        'Nas configurações do GitHub, crie um token fine-grained só para esse repositório, com exatamente duas permissões: “Actions” de leitura e escrita, “Contents” somente leitura. Copie o token na hora, o GitHub o mostra uma única vez.',
        'Abra o app, informe repositório e token, salve. Se o navegador mostrar “Installieren”, um toque coloca o app na tela inicial. O guia em imagens percorre os dez passos, você o encontra nas configurações do app.'
      ],
      tr: [
        'Şablonun GitHub sayfasında “Use this template” seçeneğini seçin ve yeni depoyu özel olarak oluşturun. Sonra “Actions” altında “Follower-Tracker” workflow’unu bir kez elle başlatın. İlk çalışma başlangıç listesini kaydeder, sonrasında her gün 09:09 UTC’de çalışır.',
        'GitHub ayarlarında yalnızca bu depo için, tam iki izinli bir fine-grained token oluşturun: “Actions” okuma ve yazma, “Contents” yalnızca okuma. Token’ı hemen kopyalayın, GitHub onu yalnızca bir kez gösterir.',
        'Uygulamayı açın, depoyu ve token’ı girin, kaydedin. Tarayıcınız „Installieren“ gösteriyorsa, ona dokunmak uygulamayı ana ekrana koyar. Resimli kılavuz on adımın hepsini anlatır, onu uygulamanın ayarlarında bulursunuz.'
      ],
      ru: [
        'На странице шаблона в GitHub выберите «Use this template» и создайте новый репозиторий как приватный. Затем в разделе «Actions» один раз вручную запустите workflow «Follower-Tracker». Первый запуск сохраняет начальный список, дальше он работает каждый день в 09:09 UTC.',
        'В настройках GitHub создайте fine-grained токен только для этого репозитория, ровно с двумя правами: «Actions» на чтение и запись, «Contents» только на чтение. Сразу скопируйте токен, GitHub показывает его лишь один раз.',
        'Откройте приложение, введите репозиторий и токен, сохраните. Если браузер показывает «Installieren», нажатие добавит приложение на главный экран. Руководство в картинках проводит по всем десяти шагам, оно находится в настройках приложения.'
      ],
      hi: [
        'टेम्पलेट के GitHub पेज पर “Use this template” चुनें और नया रेपो निजी बनाएँ। फिर “Actions” में वर्कफ़्लो “Follower-Tracker” को एक बार हाथ से चलाएँ। पहली बार चलने पर शुरुआती सूची सहेजी जाती है, उसके बाद यह हर दिन 09:09 UTC पर चलता है।',
        'GitHub की सेटिंग्स में सिर्फ़ इसी एक रेपो के लिए एक fine-grained टोकन बनाएँ, ठीक दो अनुमतियों के साथ: “Actions” पढ़ना और लिखना, “Contents” सिर्फ़ पढ़ना। टोकन तुरंत कॉपी करें, GitHub उसे सिर्फ़ एक बार दिखाता है।',
        'ऐप खोलें, रेपो और टोकन भरें, सहेजें। अगर आपका ब्राउज़र “Installieren” दिखाता है, तो उस पर टैप करने से ऐप होम स्क्रीन पर आ जाता है। चित्रों वाली गाइड सभी दस चरण समझाती है, वह ऐप की सेटिंग्स में मिलती है।'
      ],
      zh: [
        '在模板的 GitHub 页面选择“Use this template”，把新仓库建为私有。然后在“Actions”里手动运行一次工作流“Follower-Tracker”。第一次运行会保存初始名单，之后每天 UTC 09:09 运行。',
        '在 GitHub 设置里创建一个 fine-grained 令牌，只针对这一个仓库，正好两项权限：“Actions”读写，“Contents”只读。马上复制令牌，GitHub 只显示一次。',
        '打开应用，填入仓库和令牌，保存。如果浏览器显示“Installieren”，点一下就能把应用放到主屏幕。图文指南会带你走完全部十步，它在应用的设置里。'
      ],
      ja: [
        'テンプレートの GitHub ページで「Use this template」を選び、新しいリポジトリを非公開で作ります。次に「Actions」でワークフロー「Follower-Tracker」を一度手動で実行します。最初の実行で開始時点のリストが保存され、その後は毎日 09:09 UTC に実行されます。',
        'GitHub の設定で、このリポジトリだけを対象にした fine-grained トークンを作ります。権限はちょうど2つ、「Actions」は読み書き、「Contents」は読み取りのみです。トークンはすぐにコピーしてください。GitHub は一度しか表示しません。',
        'アプリを開き、リポジトリとトークンを入力して保存します。ブラウザーに「Installieren」が出ていれば、タップするとアプリがホーム画面に入ります。画像のガイドが10の手順すべてを案内します。アプリの設定から開けます。'
      ],
      ko: [
        '템플릿의 GitHub 페이지에서 “Use this template”을 고르고 새 저장소를 비공개로 만듭니다. 그다음 “Actions”에서 워크플로 “Follower-Tracker”를 한 번 직접 실행합니다. 첫 실행이 시작 목록을 저장하고, 그 뒤로는 매일 09:09 UTC에 실행됩니다.',
        'GitHub 설정에서 이 저장소 하나만을 위한 fine-grained 토큰을 만듭니다. 권한은 딱 두 가지, “Actions” 읽기와 쓰기, “Contents” 읽기 전용입니다. 토큰은 바로 복사하세요. GitHub는 한 번만 보여 줍니다.',
        '앱을 열고 저장소와 토큰을 입력한 뒤 저장합니다. 브라우저에 “Installieren”이 보이면 누르면 앱이 홈 화면에 놓입니다. 그림 안내서가 열 단계를 모두 안내하며, 앱 설정에서 찾을 수 있습니다.'
      ]
    },
    pitfalls: {
      de: [
        'Die App startet höchstens einen Abruf alle 178 Minuten, der tägliche Lauf zählt mit. Davor zeigt sie den letzten Stand und sagt, ab wann der nächste Abruf geht.',
        'Das Token liegt nur im Browser deines Geräts und geht ausschließlich an api.github.com. Wer dein Gerät in der Hand hat, kann es aber auslesen. Gib ihm deshalb nur die zwei Rechte für das eine Repo und ein Ablaufdatum.',
        'Läuft das Token ab, meldet die App einen Fehler. Dann ein neues anlegen und in den Einstellungen eintragen.',
        'Das Logbuch sieht nur, was sich zwischen zwei Läufen geändert hat. Wer dir folgt und vor dem nächsten Lauf wieder geht, taucht nicht auf.'
      ],
      en: [
        'The app starts at most one check every 178 minutes, and the daily run counts too. Before that it shows the last state and tells you when the next check is possible.',
        'The token is stored only in your device’s browser and is sent to api.github.com alone. Anyone holding your device can still read it, so give it just the two permissions for the one repo and an expiry date.',
        'When the token expires, the app reports an error. Create a new one and enter it in the settings.',
        'The logbook only sees what changed between two runs. Someone who follows you and leaves again before the next run does not show up.'
      ],
      es: [
        'La app lanza como mucho una consulta cada 178 minutos, y la ejecución diaria también cuenta. Antes muestra el último estado y dice a partir de cuándo se puede volver a consultar.',
        'El token se guarda solo en el navegador de tu dispositivo y se envía únicamente a api.github.com. Quien tenga tu dispositivo en la mano puede leerlo, así que dale solo los dos permisos para ese repo y una fecha de caducidad.',
        'Cuando el token caduca, la app da un error. Crea uno nuevo e introdúcelo en los ajustes.',
        'El registro solo ve lo que cambió entre dos ejecuciones. Quien te sigue y se va antes de la siguiente no aparece.'
      ],
      fr: [
        'L’appli lance au plus une vérification toutes les 178 minutes, et l’exécution quotidienne compte aussi. Avant cela, elle affiche le dernier état et indique à partir de quand la prochaine est possible.',
        'Le jeton n’est stocké que dans le navigateur de votre appareil et n’est envoyé qu’à api.github.com. Quiconque tient votre appareil peut tout de même le lire : donnez-lui donc seulement les deux droits pour ce dépôt et une date d’expiration.',
        'Quand le jeton expire, l’appli signale une erreur. Créez-en un nouveau et saisissez-le dans les réglages.',
        'Le journal ne voit que ce qui a changé entre deux exécutions. Quelqu’un qui s’abonne et repart avant la suivante n’apparaît pas.'
      ],
      it: [
        'L’app avvia al massimo un controllo ogni 178 minuti, e conta anche l’esecuzione quotidiana. Prima mostra l’ultimo stato e dice da quando è possibile il prossimo.',
        'Il token resta solo nel browser del tuo dispositivo e viene inviato soltanto ad api.github.com. Chi ha in mano il dispositivo può comunque leggerlo: dagli quindi solo i due permessi per quel repo e una data di scadenza.',
        'Quando il token scade, l’app segnala un errore. Creane uno nuovo e inseriscilo nelle impostazioni.',
        'Il registro vede solo ciò che è cambiato tra due esecuzioni. Chi ti segue e se ne va prima della successiva non compare.'
      ],
      nl: [
        'De app start hooguit één controle per 178 minuten, en de dagelijkse run telt mee. Daarvoor toont ze de laatste stand en zegt ze vanaf wanneer de volgende kan.',
        'Het token staat alleen in de browser van je apparaat en gaat uitsluitend naar api.github.com. Wie je apparaat in handen heeft, kan het wel uitlezen. Geef het daarom alleen de twee rechten voor die ene repo en een vervaldatum.',
        'Verloopt het token, dan meldt de app een fout. Maak een nieuw aan en vul het in bij de instellingen.',
        'Het logboek ziet alleen wat tussen twee runs is veranderd. Wie je volgt en vóór de volgende run weer vertrekt, verschijnt niet.'
      ],
      pl: [
        'Aplikacja uruchamia najwyżej jedno sprawdzenie na 178 minut, a codzienne uruchomienie też się liczy. Wcześniej pokazuje ostatni stan i mówi, od kiedy możliwe jest następne.',
        'Token leży tylko w przeglądarce twojego urządzenia i trafia wyłącznie do api.github.com. Kto ma twoje urządzenie w ręku, może go jednak odczytać. Daj mu więc tylko te dwa uprawnienia dla jednego repozytorium i datę ważności.',
        'Gdy token wygaśnie, aplikacja zgłosi błąd. Utwórz nowy i wpisz go w ustawieniach.',
        'Dziennik widzi tylko to, co zmieniło się między dwoma uruchomieniami. Kto zacznie cię obserwować i odejdzie przed następnym, nie pojawi się.'
      ],
      pt: [
        'O app inicia no máximo uma consulta a cada 178 minutos, e a execução diária também conta. Antes disso ele mostra o último estado e diz a partir de quando a próxima é possível.',
        'O token fica só no navegador do seu aparelho e vai apenas para api.github.com. Quem estiver com o aparelho na mão ainda pode lê-lo, então dê a ele só as duas permissões para esse repositório e uma data de validade.',
        'Quando o token expira, o app mostra um erro. Crie um novo e informe-o nas configurações.',
        'O registro só vê o que mudou entre duas execuções. Quem segue você e sai antes da próxima não aparece.'
      ],
      tr: [
        'Uygulama en fazla 178 dakikada bir sorgu başlatır, günlük çalışma da sayılır. Öncesinde son durumu gösterir ve bir sonrakinin ne zaman mümkün olduğunu söyler.',
        'Token yalnızca cihazınızın tarayıcısında durur ve sadece api.github.com adresine gider. Yine de cihazınızı elinde tutan biri onu okuyabilir. Bu yüzden ona yalnızca o depo için iki izni ve bir son kullanma tarihi verin.',
        'Token’ın süresi dolduğunda uygulama hata verir. Yenisini oluşturup ayarlara girin.',
        'Kayıt defteri yalnızca iki çalışma arasında değişeni görür. Sizi takip edip bir sonraki çalışmadan önce ayrılan biri görünmez.'
      ],
      ru: [
        'Приложение запускает не больше одной проверки в 178 минут, ежедневный запуск тоже считается. До этого оно показывает последнее состояние и сообщает, когда возможна следующая проверка.',
        'Токен хранится только в браузере вашего устройства и отправляется исключительно на api.github.com. Но тот, у кого в руках ваше устройство, может его прочитать. Поэтому дайте ему только два права для одного репозитория и срок действия.',
        'Когда срок токена истекает, приложение сообщает об ошибке. Создайте новый и введите его в настройках.',
        'Журнал видит только то, что изменилось между двумя запусками. Тот, кто подписался и ушёл до следующего запуска, в нём не появится.'
      ],
      hi: [
        'ऐप ज़्यादा से ज़्यादा हर 178 मिनट में एक जाँच शुरू करता है, रोज़ का रन भी गिना जाता है। उससे पहले वह पिछली स्थिति दिखाता है और बताता है कि अगली जाँच कब से हो सकती है।',
        'टोकन सिर्फ़ आपके डिवाइस के ब्राउज़र में रहता है और केवल api.github.com को जाता है। फिर भी जिसके हाथ में आपका डिवाइस है, वह उसे पढ़ सकता है। इसलिए उसे सिर्फ़ उस एक रेपो की दो अनुमतियाँ और एक समाप्ति तिथि दें।',
        'टोकन की अवधि ख़त्म होने पर ऐप त्रुटि दिखाता है। तब नया बनाकर सेटिंग्स में भरें।',
        'लॉगबुक सिर्फ़ वही देखती है जो दो रन के बीच बदला। जो आपको फ़ॉलो करके अगले रन से पहले चला जाए, वह नहीं दिखता।'
      ],
      zh: [
        '应用最多每 178 分钟发起一次查询，每天的定时运行也算在内。在那之前它显示上次的结果，并告诉你下次什么时候可以查询。',
        '令牌只保存在你设备的浏览器里，只发送给 api.github.com。不过拿到你设备的人仍能读到它，所以只给它这一个仓库的两项权限，并设一个到期日。',
        '令牌过期后，应用会报错。这时新建一个并填进设置。',
        '日志只能看到两次运行之间的变化。关注你又在下次运行前离开的人不会出现。'
      ],
      ja: [
        'アプリが取得を始めるのは多くても 178 分に1回で、毎日の定時実行も数に入ります。それまでは前回の状態を表示し、次に取得できる時刻を知らせます。',
        'トークンは端末のブラウザーの中だけにあり、api.github.com にしか送られません。それでも端末を手にした人は読み取れます。そのため、このリポジトリ向けの2つの権限と有効期限だけを与えてください。',
        'トークンの期限が切れると、アプリはエラーを表示します。新しく作って設定に入力してください。',
        'ログブックに見えるのは、2回の実行の間に変わったことだけです。フォローして次の実行までに去った人は現れません。'
      ],
      ko: [
        '앱은 많아야 178분에 한 번 조회를 시작하고, 매일의 예약 실행도 여기에 포함됩니다. 그 전에는 마지막 상태를 보여 주고 다음 조회가 언제부터 가능한지 알려 줍니다.',
        '토큰은 내 기기의 브라우저에만 있고 api.github.com으로만 전송됩니다. 그래도 기기를 손에 넣은 사람은 읽을 수 있습니다. 그러니 그 저장소 하나에 대한 두 가지 권한과 만료일만 주세요.',
        '토큰이 만료되면 앱이 오류를 알립니다. 새로 만들어 설정에 입력하세요.',
        '기록장은 두 실행 사이에 바뀐 것만 봅니다. 팔로우했다가 다음 실행 전에 떠난 사람은 나타나지 않습니다.'
      ]
    },
    docs: {
      de: 'https://dennismit2n.github.io/follower-log-vorlage/anleitung/',
      en: 'https://dennismit2n.github.io/follower-log-vorlage/anleitung/',
      es: 'https://dennismit2n.github.io/follower-log-vorlage/anleitung/',
      fr: 'https://dennismit2n.github.io/follower-log-vorlage/anleitung/',
      it: 'https://dennismit2n.github.io/follower-log-vorlage/anleitung/',
      nl: 'https://dennismit2n.github.io/follower-log-vorlage/anleitung/',
      pl: 'https://dennismit2n.github.io/follower-log-vorlage/anleitung/',
      pt: 'https://dennismit2n.github.io/follower-log-vorlage/anleitung/',
      tr: 'https://dennismit2n.github.io/follower-log-vorlage/anleitung/',
      ru: 'https://dennismit2n.github.io/follower-log-vorlage/anleitung/',
      hi: 'https://dennismit2n.github.io/follower-log-vorlage/anleitung/',
      zh: 'https://dennismit2n.github.io/follower-log-vorlage/anleitung/',
      ja: 'https://dennismit2n.github.io/follower-log-vorlage/anleitung/',
      ko: 'https://dennismit2n.github.io/follower-log-vorlage/anleitung/'
    }
  }
};
