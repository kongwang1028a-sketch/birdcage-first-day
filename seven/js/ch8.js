/* 番外《七個人的七年》高中篇 第八章：還沒有名字的校舍 */
const CH8=String.raw`
# k1 | 第一天：最後的夏日祭典
@ dress y
@ set festival night
@ who rin mio akane tsumugi reina ruri yoruko
@ bgm title
: 七月二十一日，星期五。第三次的夏日祭典。
akane happy: 今年的浴衣，是玲奈幫大家燙的！
reina cold: 一件，五十圓。……騙妳們的。
: 茜在人群裡面，小跑步地往前跑。跑了十公尺，回過頭，倒退著走回來。
akane happy: 夜子！前面有番茄糖！不是蘋果，是番茄！
yoruko surprise: ……是誰發明的。天才嗎。
: 蘋果糖的攤子前面，兩位老奶奶，並排坐著。一個唱前半段，一個唱後半段。
chizuru smile: 今年，沒有唱錯喔。
? 老奶奶: 騙人。剛剛那裡，錯了一個音。
: 我們站成一排，吃著番茄糖。甜甜的，又有點鹹。
~ 每一次都覺得，明年也會這樣。今年，沒有人說「明年」。
- 「明年的今天，大家在做什麼呢。」
    : 說出來以後，風鈴響了一下。
    tsumugi think: 我，大概在趕稿。
    reina normal: 端麵。
    ruri normal: 整理檔案。
    yoruko smile: 說鬼故事。
    akane happy: 貼貼布！
    mio smile: ……幫人量體溫。
    rin normal: 我，大概在，很涼快的地方。
    : 大家都笑了。說出來以後，好像，就沒有那麼可怕了。
    @ all 2
    @ st word 1
- 「再吃一支吧。」
    akane happy: 贊成！
    : 我們又吃了一支。然後，又一支。夜子說，舌頭變成紅色的了，要拍照。七個人，一起吐了舌頭。
    ruri happy: 珍貴影像。……不刪。
    @ yen -700
    @ all 2
- （不說話，把這個畫面記下來）
    : 燈籠的顏色。糖的味道。玲奈的扇子，今年沒有拿反。
    : 琉璃看著我，把相機放了下來，也跟我一樣，只是看著。
    @ +ruri 4
    @ ask 1

# k1_pm | 第一天：慢一點到的聲音
@ dress y
@ set festfw night
@ who rin mio yoruko akane tsumugi reina ruri
@ bgm heart
: 煙火升上去了。光先到。然後，咚。
yoruko normal: 吶。光跟聲音，在同一個地方出發的喔。
yoruko think: 只是，走得不一樣快。所以，離得越遠，聽到的時間，就差得越多。
mio normal: ……可是，是同一個煙火。
yoruko smile: 嗯。是同一個。
: 北邊，和南邊。中間，隔著一整個國家。
: 下一個煙火升上去的時候，澪數著。一，二，三。咚。
mio smile: 三秒。
rin think: 電話，會慢幾秒？
ruri normal: 零點一秒。
: 我和澪，同時轉過頭看她。
ruri shy: ……查過了。早就查過了。

# k2 | 第二天：四百公尺
@ set field day
@ who rin mio tsumugi reina ruri yoruko
@ bgm title
: 九月八日，星期五。秋季的記錄賽。不是大比賽。看台上，坐不到五十個人。
: 其中六個，拿著一樣的布條。去年寫的「茜！」旁邊，補上了三個字。「慢慢來」。
reina think: 加油布條上寫慢慢來，這樣對嗎？
yoruko smirk: 對的。非常對。
: 女子四百公尺。第五道。茜蹲了下去。右膝蓋上，有一條細細的，白色的疤。
: 她伸手，碰了一下。這一次，我知道那是什麼意思了。是，打招呼。
: 砰！
: 第一個彎道，第七名。第二個彎道，第七名。八個人裡面的，第七名。
: 她的手臂，擺得很穩。頭髮，還是像一團火。
tsumugi shout: 茜同學——！還有兩百公尺——！
: 最後的直線。她的臉皺成一團，手抬不起來了。
rin think: （那個地方，再二十公尺。）
- 「還有二十秒——！」
    rin shout: 還有二十秒——！手抬起來——！很慢沒關係——！
    : 茜的嘴角，動了一下。然後，手，抬起來了。
    @if count_promise
        ~ 說好了的。換我數給妳聽。
        @ +akane 3
    @ +akane 7
- 「茜——！後面有我們——！」
    : 七個，不，六個聲音，一起喊了出去。水野帶著一年級生，在另一邊的看台，也喊了起來。
    @ all 1
    @ +akane 6
- （站起來，一起走到終點線的旁邊）
    : 我們六個人，沿著看台往前走。她往前跑，我們往前走。到終點的時候，剛好，同時到。
    @ +akane 7
: 那個地方，到了。最後的二十公尺。
: 右腳，落地。膝蓋，直直的。沒有折下去。
: 二十公尺。十公尺。五公尺。
: 第七名。茜跑過了終點線。沒有倒下來。

# k2_pm | 第二天：紅土
@ set field eve
@ who rin akane mio yoruko
@ bgm heart
akane blink: 呼……呼……七十二秒！……比以前，慢了十四秒！
: 她坐在跑道旁邊，笑得牙齒都露出來了。眼睛，也在笑。
akane cry: 可是，我跑完了。那二十公尺，跑完了喔。
@if red_soil
    : 我從口袋裡，拿出一個小小的，用手帕包著的東西。她去年寄放在我這裡的。
    akane surprise: 啊。那個土……！
    : 茜把手帕打開。去年的紅土，已經乾掉了。她把它，撒回了跑道上。
    akane smile: 還妳。我用完了。
    @ +akane 4
@else
    : 她用手，摸了摸跑道。手掌上，沾了紅色的土。她看了一會兒，在裙子上擦掉了。
    @ +akane 2
akane think: 這個，是最後一次了。以比賽來說。
rin think: ……不跑了嗎？
akane normal: 會跑喔。早上啊，趕公車啊，看到狗的時候啊。
akane smile: 可是，我想待的地方，是這裡。
: 她拍了拍旁邊的長椅。放碼錶和急救箱的，那張長椅。
yoruko cry: ……妳真的，回頭了呢。
akane happy: 我說過的嘛！

# k3 | 第三天：最後一張同意書
@ set books eve
@ who rin tsumugi
@ bgm calm
: 十月十三日，星期五。舊書店。紬把稿子，整整齊齊地放在櫃台上。五百二十七頁。
tsumugi normal: 除了我自己的那一章，全部，寫完了。
: 她的手上，拿著一張空白的同意書。
tsumugi sad: 我問了大家。大家都說可以。只有這一張，我不知道，要怎麼簽。
rin think: 妳自己的？
tsumugi think: 嗯。……我寫著寫著，發現一件事。
tsumugi sad: 書裡面的「我」，一直都是在哭的，被救的那個人。大家都為了她，做了好多事。
tsumugi sad: 可是，我也有做過，壞的事。
: 她低下頭。眼鏡，滑到了鼻尖上。
tsumugi cry: 那天，她掉下去的時候。我抱著筆記本。……我最先想到的是，「太好了，筆記本拿回來了」。
tsumugi cry: 我聽到了尖叫聲。我知道有人掉下去了。可是，我抱著筆記本，跑走了。
tsumugi cry: 然後，我轉學了。我從來沒有，跟任何人說過。
~ 她塗掉的那三行。原來，最黑的那一行，不是我的。
- 「這個，跟夜子說過嗎？」
    tsumugi cry: ……還沒有。我好怕。她把手帕，給了我耶。
    rin normal: 那，要一起去嗎？
    : 她搖了搖頭。然後，又搖了一次，搖得比較慢。
    tsumugi sad: ……陪我走到門口，就好。
    @ ask 2
    @ +tsumugi 7
- 「寫下來的，都應該是真的。妳說過。」
    tsumugi surprise: ……
    tsumugi cry: 嗯。我說過。……御堂同學，都記得呢。
    @ st word 2
    @ +tsumugi 6
- （把自己的手帕，放在稿子上）
    : 她用那條手帕，擦了眼鏡，擦了眼睛，最後，擦了鼻子。
    tsumugi shy: ……對不起，擤鼻涕了。
    rin normal: 沒關係。洗得掉的。
    @ +tsumugi 6

# k3_pm | 第三天：第十一章
@ set rehab eve
@ who rin tsumugi yoruko
@ bgm calm
: 復健中心的門口。我停在自動門的外面。隔著玻璃，看得見她們兩個，聽不到聲音。
: 紬在說話。說得很慢。手，抱著那疊稿子。夜子坐在球上，一上一下的。
: 然後，球，停了。
: 夜子沒有笑。她看著紬，看了很久。好像在看一個，第一次見面的人。
: 紬低下頭。低得好深。
: 過了好久好久。夜子從球上站了起來。她走到紬的面前，伸出手，敲了一下那疊稿子。叩。
: 自動門開了。她們走了出來。
@ who rin tsumugi yoruko
yoruko cold: 真是的。我當了五年的好人，現在才知道，手帕給錯人了。
tsumugi cry: 對、對不起……
yoruko think: ……
yoruko normal: 騙妳的。沒有給錯。
yoruko sad: 會害怕得跑走的人，才需要手帕啊。
: 紬哭得說不出話。夜子把她的眼鏡拿下來，用自己的袖子擦了擦，又幫她戴了回去。戴歪了。
yoruko smile: 那一章，要寫喔。寫得，超級難看的。
tsumugi cry: 嗯……！
: 那天晚上，紬在同意書上，簽了自己的名字。
@ +tsumugi 4
@ +yoruko 3

# k4 | 第四天：交給妳們了
@ set exhibit day
@ who rin mio akane tsumugi reina ruri yoruko
@ bgm title
: 十月二十七日，星期五。最後一次的文化祭。今年的展覽，不是我們做的。
? 水野: 歡迎光臨！請看左邊！……啊，不對，社長妳們，不可以進來準備區！
: 水野站在門口，張開手臂擋著我們。她的背，還是很直。可是，肩膀放鬆了。
: 展覽的名字，寫在門口。字有點醜，可是很大。
: 「妳問過了嗎？」
: 裡面，是一年級和二年級，花了半年，去問來的東西。她們問自己的奶奶，問校工，問賣麵包的叔叔。「你有沒有，一直沒有說的事？」
: 牆上，貼了一百多張小小的紙。每一張，都是一個人的回答。
ruri surprise: ……格式，不統一。錯字，十一個。
ruri cry: 完美。
: 角落裡，有一個很小的女生，正在幫一個老爺爺搬椅子。去年，在走廊上哭的那個女生。
? 水野: 她叫佐伯。佐伯小春。喜歡草莓牛奶。是現在的副社長。
: 她說完，看著我，好像在等什麼。
- 「妳去問了啊。」
    ? 水野: ……嗯！隔天早上，就去問了。她哭了，我也哭了。
    @ ask 1
    @ all 1
- 「水野。社長，交給妳了。」
    : 她的眼睛，睜得好大。然後，沒有馬上點頭。
    ? 水野: ……可以讓我，跟小春商量一下嗎？
    ~ 一年級的春天，她連想都不會想。
    @ st word 2
    @ all 1
- （蹲下來，看那些小小的紙）
    : 「我偷吃過弟弟的布丁。四十年了。」「我沒有跟她說，我喜歡過她。」「對不起，那天沒有等你。」
    : 我一張一張地看。看到腳都麻了。
    @ all 2

# k4_pm | 第四天：營火的旁邊
@ set field night
@ who rin mio akane tsumugi reina ruri yoruko
@ bgm heart
: 營火。橘色的光，照在七個人的臉上。
akane happy: 今年，我們的訪客是多少？
? 水野: 報告！九百零二人！鬼屋，八百九十五！
: 有一秒，沒有人反應過來。
yoruko shout: 贏了——！
: 夜子跳了起來。真的，兩隻腳都離開了地面。落下來的時候，晃了一下。左右兩邊，同時有人扶住了她。茜，和玲奈。
yoruko cry: 贏過假的鬼了……！
reina think: 妳剛剛，跳了喔。
yoruko surprise: ……咦。
yoruko surprise: ……真的耶。
: 她看著自己的左腳。看了好久。然後，大聲地笑了出來。
: 紬把準備室的鑰匙，放在水野的手心上。鑰匙圈，是那根彎掉的叉子做的。不，是仿製品。真的那一根，在澪那裡。
rin normal: 暖爐，要踢三下。
? 水野: 是！
reina normal: 廁所的門，會卡住。
yoruko think: 番茄，不要澆太多水。
ruri normal: 簿子，用藍黑色的墨水。
tsumugi smile: 申請書的背面，有規則第一條。
akane happy: 沒力氣的時候，要說！
mio normal: 不可以，一個人決定。
: 水野把鑰匙，握在胸口。眼淚，啪嗒啪嗒地掉。
? 水野: ……我會，忘記的。
rin smile: 沒關係。忘記的話，就打電話來問。

# k5 | 第五天：第五年的咖哩
@ set jstair eve
@ who rin yoruko
@ bgm calm
: 十一月二十九日，星期三。放學以後，我們又去了一次，汐見的樓梯。
: 今年，只有我們兩個人。其他人在咖哩店佔位子。
: 夜子走在前面。右腳，左腳。沒有停。
yoruko normal: 吶。我最近，發現一件事。
rin think: 嗯？
yoruko think: 上個星期，我下車站的樓梯。走到一半，才想起來，我沒有停下來。
yoruko sad: 沒有想，後面有沒有人。就只是，下樓梯。
: 她站在第七階。剛好，一半的地方。
yoruko cry: 我嚇了一跳。……然後，有一點點寂寞。
yoruko normal: 御堂同學。我，還沒有原諒妳喔。
rin normal: 嗯。
yoruko think: 可是，我最近，常常忘記這件事。
yoruko sad: 早上起來的時候，忘記。吃飯的時候，忘記。……我想，大概，以後會越來越常忘記吧。
yoruko cry: 這樣，可以嗎？
~ 五年。我一直在等的，也許是「原諒」這兩個字。
~ 可是，她給我的，是比那個，更輕，也更重的東西。
- 「可以。我會幫妳記得。」
    yoruko smile: 那就麻煩妳了。……好重的行李呢。
    rin normal: 我力氣很大。
    @ +yoruko 8
- 「忘記也沒關係。想起來的時候，再打電話罵我。」
    yoruko smirk: 半夜三點也可以？
    rin normal: 可以。
    yoruko cry: ……笨蛋。要好好睡覺啦。
    @ +yoruko 8
- （坐在第八階，跟她一樣高的地方）
    : 我們坐在樓梯的正中間。夕陽從窗戶照進來，照在十四階的每一階上。
    yoruko normal: 坐在這裡，還滿舒服的耶。
    yoruko smile: 早知道，那天就坐下來了。
    @ +yoruko 8
: 手機震了。「咖哩要涼了！！！」。三個驚嘆號。
yoruko happy: 走吧。今年，點中辣。

# k5_pm | 第五天：七個人的帳單
@ set ramen night
@ who rin yoruko reina akane tsumugi mio ruri
@ bgm calm
: 咖哩店的隔壁，是拉麵店。吃完咖哩，不知道為什麼，大家又走了進來。
: 店長把一張紙，放在櫃台上。寫著「餐費：七名」。金額的地方，是空的。
? 店長: 考生餐。考上了，再付。
reina surprise: 店長，這樣會倒閉的。
? 店長: 妳們七個，要是都考上了，我就賺翻了。
: 他說完，走回廚房，把水龍頭開得很大。
akane cry: 店長……你在哭……
? 店長: 洋蔥！
ruri normal: 本店菜單，沒有使用洋蔥。

# k6 | 第六天：完工
@ set newhall day
@ who rin mio akane tsumugi reina ruri yoruko
@ bgm title
: 十二月八日，星期五。山上的新校舍，完工了。
: 大大的窗戶。木頭的地板。陽光，從天花板一直照到地上。
@if b_keep
    : 走廊的盡頭，有一扇舊舊的鐵門。推開它，是鐘塔，和三間牢房，和一間小小的保健室。新的牆，和舊的牆，接在一起。看得見接縫。
@else
    @if b_tear
        : 沒有鐵門了。沒有欄杆了。中央大廳的牆壁上，嵌著一塊切下來的舊牆。三十一道刻痕，和兩道新的。頂樓，掛著那座鐘。
    @else
        : 走廊的盡頭，接著舊的鐘塔。牆壁上，嵌著一塊切下來的舊牆。三十一道刻痕，和兩道新的。
: 四十三個房間的聲音，放在一間小小的圖書室裡。戴上耳機，就聽得見。
akane surprise: 樓梯……
: 新的樓梯，很寬，很緩。兩邊，都有扶手。每一階，都貼著一條亮亮的線。旁邊，還有一條長長的斜坡。
akane cry: 是坡道！輪椅也可以上去！枴杖也可以！
: 她和夜子，手牽著手，一個走樓梯，一個走坡道。在上面，同時到了。
: 校長站在大廳的中間。她的手上，拿著一塊空白的木牌。
chizuru normal: 這棟校舍，還沒有名字。理事會說，請住過這裡的人，來取。

# k6_pm | 第六天：名字
@ set newhall eve
@ who rin mio akane tsumugi reina ruri yoruko
@ bgm heart
: 夕陽。木牌放在地板的正中間。七個人，圍成一圈坐著。
akane happy: 番茄館！
yoruko happy: 贊成。
reina cold: 駁回。
ruri normal: 四百一十七館。
tsumugi think: 有點像，旅館的房間號碼……。
: 討論了一個小時。白板上，寫滿了，又擦掉。最後，剩下三個。
: 大家看著我。然後，六個人，同時把頭轉開了。
yoruko smirk: 不看妳。看了，妳又會問我們。
rin surprise: 可是——
mio smile: 我們，都說完了喔。三個，都喜歡。
mio normal: 所以，凜來選。不是「妳決定就好」。是，「想知道凜選哪一個」。
~ 一樣的一句話。可是，不一樣。
- 「等一下」
    rin normal: 「等一下館」。……有人跑得太快的時候。有人跟不上的時候。說「等一下」，就可以進來。
    yoruko cry: ……好像，在叫誰一樣。
    @ flag name_wait
- 「還有誰」
    rin normal: 「還有誰館」。要出發以前，回頭看一下。……還有誰，沒有到。
    akane cry: 這個名字，會一直一直，在問耶。
    @ flag name_who
- 「早安」
    rin normal: 「早安館」。在這裡，最難說出口的，就是這兩個字。說出口以後，最高興的，也是。
    reina shy: ……幹嘛看我啦。
    @ flag name_morning
: 紬用毛筆，在木牌上，寫下了那幾個字。寫壞了，零張。
tsumugi smile: 練習了三年呢。
: 校長把木牌，掛在大門的上面。有一點點歪。
chizuru think: 要扶正嗎？
yoruko normal: 不用。
yoruko smile: 歪歪的，比較好認。
@ chapter

# jn_focus | 上課：專心聽
@ set class day
@ who rin
: 倒數一百多天。沒有人再把數字寫得小一點了。大家都在寫題目。
: 沙沙，沙沙。三十三支筆的聲音，像下雪。
@ st study 6
@ hp -10

# jn_focus2 | 上課：專心聽
@ set class day
@ who rin akane
: 茜舉手問問題。一個早上，問了七次。
? 老師: 早乙女，妳去年，有這麼多問題嗎？
akane happy: 有！只是，我那時候不知道，那個叫問題！
@ st study 6
@ +akane 2
@ hp -10

# jn_help | 上課：分組討論
@ set class day
@ who rin ruri
: 面試練習。琉璃當考官。
ruri normal: 請說明，妳的缺點。
rin think: 我會一個人決定。
ruri normal: 請說明，改善的方法。
rin normal: 我有六個，會生氣的朋友。
ruri shy: ……合格。
@ st word 4
@ +ruri 3
@ hp -8

# jn_nap | 上課：補眠
@ set class day
@ who rin
: 醒來的時候，全班有一半的人都趴著。老師把音量，調得很小很小，繼續上課。
@ hp 20

# jn_write | 上課：在筆記的角落寫字
@ set class day
@ who rin
: 面試的自我介紹。以前，我背過四百二十個字的稿子。
: 今天，我只寫了一行。「我是御堂凜。我學會了，回頭看。」
@ st word 4
@ hp -4

# js_home | 暑假：寫題目
@ set room day
@ who rin
: 冷氣的聲音，和自動鉛筆的聲音。一天，十二個小時。
~ 寫到第十一個小時的時候，手機亮了一下。「喝水。澪」。
@ st study 7
@ hp -12

# js_sleep | 暑假：睡到中午
@ set room day
@ who rin
: 媽媽沒有叫我。桌子上，放著切好的西瓜。旁邊的紙條寫著：「休息，也算念書。」
@ hp 30

# js_run | 暑假：陪茜慢跑
@ set river day
@ who rin akane
: 茜可以跑二十分鐘了。我也可以。我們沒有說話，跑過了三座橋。
akane happy: 御堂！妳的姿勢，現在不像教科書了！
rin think: 變差了嗎？
akane happy: 變成，御堂的姿勢了！
@ st body 3
@ hp -14
@ +akane 5

# js_doc | 暑假：整理舊資料
@ set library day
@ who rin mio yoruko
: 外公的日記，最後一本。夜子一頁一頁地翻，澪在旁邊，幫忙寫標籤。
: 最後一頁，寫著：「夜子出生了。三千一百公克。哭聲，很大。」
yoruko cry: ……外公的規則裡面，只有這一條，後面有驚嘆號。
@ st word 1
@ hp -8
@ +yoruko 5
@ +mio 3

# kn_ramen | 打工：拉麵店
@ set ramen eve
@ who rin reina
: 我最後一天的班。店長說，考完試，隨時可以回來。
: 玲奈把我的圍裙，折得整整齊齊，放在櫃子的最上層。
reina cold: 放在這裡，占位子而已。……隨時可以拿走。
@ yen 1500
@ hp -20
@ +reina 6

# kn_book | 打工：舊書店
@ set books eve
@ who rin tsumugi
: 角落的書架上，空了一格。老闆說，那是留給紬的書的。
tsumugi shy: 還、還沒有出版社要啦……。
: 老闆說，書架，很會等的。
@ yen 900
@ hp -10
@ +tsumugi 6

# kn_rehab | 打工：復健中心櫃台
@ set rehab eve
@ who rin yoruko
: 田中爺爺，今天出院了。八十七歲。他把第一名的位置，正式交給了夜子。
yoruko cry: 爺爺，你要好好走路喔。
: 老爺爺說，妳也是啊，前輩。
@ yen 1000
@ hp -10
@ +yoruko 6

# kn_lib | 圖書室：念書
@ set library eve
@ who rin mio ruri
: 第三座城堡裡，有人在了。澪從城堡的小洞，遞過來一顆糖。
mio smile: 薄荷的。八重奶奶寄來的。會醒過來喔。
ruri blink: ……好辣。醒了。
@ st study 7
@ hp -10
@ +mio 4
@ +ruri 3

# kn_lib2 | 圖書室：念書
@ set library eve
@ who rin reina tsumugi
: 玲奈跟紬面對面坐著。桌子的中間，放著一盞小檯燈。共用的。
: 有一個人的筆停下來，另一個人，就會把燈往那邊推一點。
@ st study 7
@ hp -10
@ +reina 3
@ +tsumugi 3

# kn_dojo | 道場：揮竹刀
@ set dojo eve
@ who rin
: 五百下。沒有中途停下來。不是咬著牙做的。只是，揮著揮著，就五百下了。
: 水野在旁邊數。數到五百的時候，她說，學姊，妳剛剛回頭了一百零三次。
@ st body 3
@ hp -14

# kn_walk | 閒晃：河堤
@ set river eve
@ who rin ruri
: 琉璃把麥克風，對著河面。跟一年級的秋天，一樣的地方，一樣的時間。
ruri normal: 比較用。……蟲的聲音，少了一種。電車，多了一班。
ruri think: 御堂凜的腳步聲，變慢了。重量，一樣。
@ hp 8
@ +ruri 6

# kn_walk2 | 閒晃：商店街
@ set street eve
@ who rin mio
: 澪在挑行李箱。她打開每一個，把手伸進去，摸裡面的布。
mio normal: 這個，輪子的聲音比較小。……半夜到的時候，才不會吵到別人。
: 我也買了一個。一樣的形狀。她是藍色的，我是紅色的。
mio smile: 這樣，在機場會很好認。
rin think: 我們，不會在同一個機場啊。
mio smile: ……嗯。可是，還是很好認。
@ yen -3000
@ hp 4
@ +mio 6

# kn_walk3 | 閒晃：車站
@ set street eve
@ who rin yoruko akane
: 車站的長椅上，夜子和茜在吃鯛魚燒。看見我，她們把中間的位子空出來。
akane think: 御堂以後，要在這裡搭車喔。
yoruko normal: 第幾月台？
rin normal: 三號。
: 我們三個，看著三號月台。電車來了，走了。吃完鯛魚燒，又看了一班。
@ hp 6
@ +akane 3
@ +yoruko 3

# kn_let | 寫信：四百一十七個人
@ set club eve
@ who rin ruri
: 第三十一個人，回信了。簿子的字，有三種筆跡。
ruri normal: 三百八十六，空白。
ruri smile: 沒關係。……有人，會繼續。
@ st word 1
@ hp -8
@ +ruri 5

# pz_chat1 | 群組：第一天
@ chat
akane: 舌頭還是紅的！！！
yoruko: 番茄糖，十支。帶回家了
reina: 妳買了十支！？
ruri: 本日照片，四百一十二張。沒有刪除任何一張。
tsumugi: 我的眼睛閉著的，也不刪嗎……
ruri: 不刪。閉著眼睛的妳，也只有那一秒。
- 「把全部，都寄給我。」
    rin: 把全部，都寄給我。
    ruri: 容量，八 GB。……已經，在傳了。
    @ +ruri 4
- 「明天開始，要認真念書了。」
    rin: 明天開始，要認真念書了。
    akane: 後天！！後天開始！！
    @ all 1
@ hp 20

# pz_chat2 | 群組：第二天
@ chat
akane: 七十二秒！！第七名！！人生最棒的第七名！！
mio: 冰敷了嗎？
akane: 冰敷了！護理師大人！
mio: 還不是
reina: 遲早是啦
yoruko: 茜，謝謝妳
akane: 咦？謝什麼？
yoruko: 跑完了，還坐在我旁邊
- 「布條，要收好。」
    rin: 布條，要收好。
    tsumugi: 已經，縫好邊了
    @ +tsumugi 2
    @ +akane 2
- 「下次趕公車的時候，叫我。」
    rin: 下次趕公車的時候，叫我。
    akane: 御堂跑得比公車快！
    @ +akane 4
@ hp 20

# pz_chat3 | 群組：第三天
@ chat
tsumugi: 我有一件事，要跟大家說
: 她用了十二則訊息，把那天的事，全部說完了。抱著筆記本，跑走的事。
: 「已讀」。六個。
akane: 紬
akane: 我那時候，是躲在柱子後面。妳是跑走。我們，一起，好不好
reina: 害妳要跑走的人是我。這個，不准忘記寫
ruri: 該告白，已儲存。加密等級，最高。
yoruko: 眼鏡，還是歪的喔
- 「謝謝妳，說出來。」
    rin: 謝謝妳，說出來。
    tsumugi: ……說出來，好像，眼睛變得比較看得清楚了
    @ +tsumugi 5
- 「第十一章，我等著看。」
    rin: 第十一章，我等著看。
    tsumugi: 會很難看的喔
    rin: 那，我會看得很仔細。
    @ +tsumugi 5
@ hp 20

# pz_chat4 | 群組：第四天
@ chat
yoruko: 我跳了
yoruko: 大家有看到嗎
yoruko: 我，跳了
ruri: 滯空時間，零點三一秒。紀錄，存在三個地方。
akane: 夜子前輩！！！！！！！
mio: 晚上，要熱敷喔
yoruko: 好——
- 「三公分。」
    rin: 我看到了。三公分。
    yoruko: 五公分！
    @ +yoruko 4
- 「贏過鬼屋了。」
    rin: 贏過鬼屋了。三年。
    yoruko: 正牌的，不會輸
    @ all 2
@ hp 20

# pz_chat5 | 群組：第五天
@ chat
akane: 肚子好飽！！咖哩跟拉麵！！
reina: 為什麼最後會變成那樣啊
mio: 店長，眼睛還是紅紅的
ruri: 十一月二十九日。第五年。備註：「咖哩，中辣。拉麵，七碗。」
yoruko: 明年的今天
: 好久沒有人說出口的詞，跳了出來。
yoruko: 大家在各自的地方，也要吃咖哩喔。說好了
- 「說好了。」
    rin: 說好了。
    : 五個「說好了」，接在後面。
    @ all 3
- 「中辣？」
    rin: 中辣？
    yoruko: 御堂同學，給我吃大辣
    @ +yoruko 4
@ hp 20

# pz_chat6 | 群組：第六天
@ chat
akane: 名字！！歪歪的名字！！
tsumugi: 今天的字，是我這輩子寫得最好的一次
reina: 歪的是校長掛的，不是妳寫的
yoruko: 我今天，在那個樓梯上，來回走了六次
yoruko: 沒有一次，想起地牢
mio: 保健室的床，換新的了。欄杆是木頭的
- 「我們，真的把它蓋好了。」
    rin: 我們，真的把它蓋好了。
    ruri: 正確來說，是工頭蓋的。
    akane: 第一下是我敲的！！
    @ all 2
- 「剩下的，就是考試了。」
    rin: 剩下的，就是考試了。
    akane: 為什麼要提醒我！！
    @ st study 1
    @ all 1
@ hp 20

# pl_mio | 明信片：給澪
: 「澪。輔導室的老師說，南海的面試，會問『妳為什麼想來』。妳的答案，我聽過。那是我聽過最好的答案。凜」

# pl_akane | 明信片：給茜
: 「茜。七十二秒，我從頭到尾，都沒有眨眼睛。眼睛好乾。凜」

# pl_tsumugi | 明信片：給紬
: 「紬。書架上空著的那一格，我量過了。寬二十三公分。放得下五百二十七頁。凜」

# pl_reina | 明信片：給玲奈
: 「玲奈。換燈泡的時候，梯子我來扶。畢業以前，把所有的燈泡都換一次吧。凜」

# pl_ruri | 明信片：給琉璃
: 「琉璃。零點一秒，謝謝妳先去查了。凜」

# pl_yoruko | 明信片：給夜子
: 「夜子。五公分。好吧，是五公分。凜」

# rl_mio | 回信：澪
mio cry: 「我把它，夾在准考證裡面了。」
@ +mio 6

# rl_akane | 回信：茜
akane happy: 給妳！眼藥水！
@ +akane 6

# rl_tsumugi | 回信：紬
tsumugi shy: 「……我可能，會寫到五百六十頁。二十五公分，可以嗎？」
@ +tsumugi 6

# rl_reina | 回信：玲奈
reina shy: 全部，才兩顆啦。……浴室的，也算的話，三顆。
@ +reina 6

# rl_ruri | 回信：琉璃
ruri shy: 「零點一秒。人類，感覺不到。所以，等於零。」
@ +ruri 6

# rl_yoruko | 回信：夜子
yoruko happy: 「知道就好。」
: 便條紙上，貼著一張尺的影印本。五公分的地方，畫了一顆番茄。
@ +yoruko 6

# pn1 | 幕間：琉璃
@ inter ruri 七月二十一日　四百一十二張
* ruri normal: 整理照片。四百一十二張。預定時間，兩小時。實際時間，六小時。
* ruri think: 原因。每一張，都會停下來看。
* ruri sad: 第三百零八張。御堂凜，看著大家。大家，都在看煙火。
* ruri sad: 她的表情，沒有辦法分類。高興，百分之五十。難過，百分之五十。
* ruri think: ……不對。加起來，不只一百。
* ruri cry: 該檔案，標籤：「百分之兩百」。

# pn2 | 幕間：夜子
@ inter yoruko 九月八日　長椅的另一邊
* yoruko normal: 她跑完了。我也站起來了，跟大家一起喊。喊到喉嚨痛。
* yoruko think: 兩年前，我想過，她好起來的那天，我會說「加油」。真心的，大概。
* yoruko smile: 今天，我說了。沒有「大概」。
* yoruko sad: 然後，我就等著，她跑走。
* yoruko cry: 結果，她滿頭大汗地坐到我的旁邊，說，「前輩，屁股過去一點」。
* yoruko cry: ……好臭喔。汗味。
* yoruko smile: 我沒有過去。就這樣，擠著坐。

# pn3 | 幕間：紬
@ inter tsumugi 十月十三日　五百二十八頁
* tsumugi normal: 第五百二十八頁。
* tsumugi sad: 「那天，我抱著筆記本，跑走了。」
* tsumugi cry: 寫下來了。五年。這一行，我用了五年。
* tsumugi think: 沒有塗黑。墨水，乾得好慢。我一直用手搧，一直搧。
* tsumugi normal: 我想起，第一天在牢房裡，寫的第一行。「我什麼都不知道。」
* tsumugi smile: 騙人的。那時候，我什麼都知道。
* tsumugi cry: 現在，終於可以，從第一行，重新改起了。

# pn4 | 幕間：玲奈
@ inter reina 十月二十七日　扶住的手
* reina normal: 她跳起來的時候，我的手，自己就伸出去了。
* reina think: 沒有想。什麼都沒有想。
* reina sad: 國中的那天，我站在走廊的中間。她掉下去。我的手，舉著筆記本。
* reina sad: 我一直在想，要是那個時候，我把筆記本丟掉，伸出手的話。
* reina cry: 來不及的。我知道，來不及。
* reina normal: 可是今天，來得及了。
* reina shy: ……她的肩膀，好瘦。要叫她，多吃一點蛋。

# pn5 | 幕間：茜
@ inter akane 十一月二十九日　占位子的五個人
* akane think: 大家說，今年讓她們兩個自己去。
* akane normal: 所以，我們五個人，坐在咖哩店裡，占著七個位子。
* akane sad: 每次門打開，大家就一起轉頭。不是。不是。不是。
* akane think: 等人的時候，好久喔。
* akane sad: 以前，都是別人在等我嗎。等我跑回來。
* akane cry: 門，打開了。兩個人，都在笑。鼻子都紅紅的。
* akane happy: 啊——！太好了——！我要大盛——！

# pn6 | 幕間：澪
@ inter mio 十二月八日　木頭的欄杆
* mio normal: 新的保健室。床的欄杆，是木頭的。圓圓的，摸起來不會冰。
* mio think: 我在床邊坐了十分鐘。沒有錄音。只是，坐著。
* mio normal: 櫃子的第三層，我把那本日記，放回去了。
* mio smile: 影印本，在我的行李箱裡。真的那一本，應該在這裡。
* mio think: 最後一頁的後面，還有一張空白的。
* mio shy: 我寫了一行。用鉛筆，小小的。
* mio cry: 「第七床，已經出院了。她走的時候，說謝謝。……這樣，就夠了。」
`;
