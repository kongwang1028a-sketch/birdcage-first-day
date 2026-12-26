/* ============================================================
   story2.js  第三章（地下）、夜晚、第四章（二樓）、新結局與後日談。
   格式與 story.js 相同，另外多了：
     @ stairs b1|f1|f2   換樓層      @ dress 角色|all [s|y]   換裝（空白=囚服制服、s=沒有臂章、y=浴衣）
     @ off 角色|all      退場        @ face 角色 x,z          面向某處
   後日談的場景 id 是 af_結局代號，結局卡片會自動出現「看後日談」。
   ============================================================ */
const STORY2=String.raw`
# c3 | auto | ch==3 & !c3done & day>=11 | once
@ fade
@ bgm tense
@ at rin 5,11
@ at mio 5,12
@ at yoruko 2,11
@ at akane 7,10
@ at tsumugi 7,13
@ at reina 8,11
@ at ruri 9,12
@ face yoruko 6,11
: 七個人，第一次全部站在大門前。
yoruko normal: 關住妳們的人，是我。
yoruko sad: 茶會，就辦在這裡的食堂。妳們是自己走進來的。睡著以後，我用洗衣房的推車，一個一個送進牢房。
yoruko smirk: 花了一整個晚上。我的腳，痛了三天。
ruri think: 失蹤的事呢。家裡會報警。
yoruko normal: 我用外公的信紙，寄了「新生住宿研習，十日」的通知，給妳們每個人的家裡。地點，寫的是很遠的外縣市。
yoruko sad: 學校的那一封，是打字的。……沒有人懷疑。
yoruko sad: ……對不起，紬。第四天的時候，我沒能說出口。
yoruko sad: 廣播也好，番茄湯也好。全部都是我一個人準備的。
reina angry: 妳！妳知道這是什麼行為嗎！
akane sad: ……等一下，九條。讓她說完。
yoruko sad: 我只是想知道，把那天的人全部放在一起，會不會有一個人……願意說真話。
@if day>=12
    yoruko sad: 本來，滿十天就要開門的。……我又偷偷地，多等了幾天。
@else
    yoruko normal: 研習只有十天。本來就打算，今天要把大家還回去的。
yoruko smile: 已經夠了。遊戲結束。我現在就開門。
: 她從口袋裡拿出一把舊鑰匙，插進大門旁的鎖孔，轉動。
: ……什麼事都沒有發生。
yoruko surprise: 咦？
: 柱子上的眼睛，忽然重新睜開了。
@ sfx alarm
pa: 收容人數，七名。確認。
pa: 依收容所規則第一條，啟動永久收容程序。
rin angry: 夜子，這又是什麼？
yoruko surprise: 不是我……我沒有錄過這一句。
ruri think: 聲音不一樣。妳的廣播是合成的。這個，是很舊的錄音帶。
yoruko sad: 外公的……「看守」。他留在這棟房子裡的老系統。我以為它早就壞了，才借用它的喇叭。
pa: 第三十日，放學後的鐘聲響起時，進行最終審查。未完成手續者，鐵捲門將永久降下。
ruri think: 七個人到齊。有人，轉動大門的鑰匙。……那就是，它在等的條件。
rin surprise: 三十日？……不是十天嗎？
yoruko sad: 規則上寫的。這裡以前，每個人都要待滿三十天。……可是那個，早就沒有在用了。
tsumugi sad: 那……媽媽她們，今天，在等我們回家……？
: 夜子張開嘴巴，沒有發出聲音。她的臉，比誰都白。
pa: 祝各位，好夢。
: 咚。腳底下傳來一聲悶響，像有什麼很大的東西醒了過來。
tsumugi surprise: 地板……在震動？
ruri normal: 地下。電是從那裡來的。
yoruko think: 地下一樓有發電室。外公說過，那裡絕對不能去。
akane sad: 御堂，怎麼辦？
: 六雙眼睛，一起看向我。
: 平常的話，我會馬上回答的。
rin sad: ……不要問我。
akane surprise: 咦？
rin sad: 我的判斷，會害到人。
~ 說出來，反而鬆了一口氣。我討厭那個鬆了一口氣的自己。
: 沒有人說話。說出這句話的自己，聽起來像另一個人。
mio normal: 那麼，我們一起決定。
: 不是「妳」，是「我們」。她說得很小聲，但是每個人都聽見了。
ruri normal: 提案。兩個人先下去探路，其他人隨後跟上。
reina cold: 贊成。機關只認得御堂，所以她一定要去。……不是要妳帶頭，是要妳開門。
rin sad: ……嗯。如果只是開門的話。
~ 誰會想和這樣的我，走在一起呢。
: 抬起頭的時候，已經有三隻手舉了起來。
- 「澪。……可以嗎？」
    @if soloend
        rin sad: 第一天，我叫妳不要跟著我。……現在，還來得及嗎？
        : 她眨了眨眼睛，然後笑了。袖口垂在身側，誰也沒有捏著它。
        mio smile: 我一直都跟著喔。只是，走得比較遠。
        @ +mio 6
    @else
        rin sad: 妳怕黑，我知道。可是……可以待在我旁邊嗎？
        mio surprise: ……妳第一次，用問的耶。
        mio shy: 嗯。只要抓著袖子，就不怕。
    @ +mio 6
    @ flag t_mio
- 「茜。」
    rin sad: 如果我又做錯了什麼，妳跑得最快。丟下我，去救別人。
    akane angry: 不要講那種話！真的怎麼樣的話，我揹著妳跑！
    @ +akane 8
    @ flag t_akane
- 「玲奈。」
    rin sad: 妳看得比我清楚。我看漏的東西，請妳告訴我。
    reina surprise: ……妳，拜託我？
    reina shy: 知、知道了啦。鞋子弄髒的話，妳要負責。
    @ +reina 8
    @ flag t_reina
@ open stairdoor
@ flag c3done
@ bgm calm
@ note 夜子打不開門。她外公留下的舊系統「看守」自己醒了過來。電力來自地下一樓。樓梯在鍋爐洗衣房的南邊。

# s_dn1 | obj st_dn | ch==3 | rep
: 樓梯往黑暗裡延伸。冷風帶著鐵鏽和水的味道。
@ stairs b1

# s_dn2 | obj st_dn | ch>3 | rep
@ stairs b1

# s_up1 | obj st_up | ch==3 | rep
: 往二樓的樓梯，被厚重的鐵捲門封住了。旁邊的面板上寫著：「與大鐘同步」。

# s_up2 | obj st_up | ch>3 | rep
@ stairs f2

# s_b | obj st_b | ch>=3 | rep
@ stairs f1

# s_c | obj st_c | ch>=4 | rep
@ stairs f1

# b1_in | auto | ch==3 & c3done & room_b_stair | once
@ flag b1in
: 地下一樓。緊急照明一閃一閃，把影子拉長又縮短。
@if t_mio
    : 袖口被輕輕拉住了。
    mio shy: ……還在嗎？
    rin normal: 在。
    mio shy: 那、那我每走十步問一次，可以嗎？
    - 「每五步也可以。」
        mio smile: ……凜。
        rin shy: 什麼。
        mio smile: 還沒到五步。只是想叫。
        @ +mio 6
    - （直接牽住她的手）
        : 我沒有回答，把手往後伸。
        : 過了三秒，冰涼的手指小心翼翼地放了上來。
        ~ 小時候的她，手是這麼小的嗎。還是，我的手變大了。
        @ +mio 8
        @ flag b1hand
@if t_akane
    akane think: 欸，御堂。妳覺得……等一下如果真的跑出什麼東西來的話。
    rin normal: 妳就跑，去通知大家。
    akane sad: 才不要。
    akane normal: 我決定了。這輩子不會再丟下別人，一個人跑掉了。
    - 「那我們一起跑。」
        akane happy: 嘿嘿，那我會放慢速度等妳的！
        rin cold: 不用。
        @ +akane 8
    - 「不用勉強自己。」
        akane normal: 不是勉強。是重新起跑。
        @ +akane 5
@if t_reina
    reina cold: 蜘蛛網、鐵鏽、不明液體。三樣都是我最討厭的。
    : 但是她走得比我還快，好像在趕著去什麼地方。
    reina sad: ……御堂。我和紬說話的時候，她的手在發抖。
    reina sad: 兩年了，她看到我，還是會發抖。
    - 「妳有看見，這就是第一步。」
        reina surprise: ……妳安慰人的方式，還真是不甜。
        reina shy: 不過，我不討厭。
        @ +reina 9
    - 「那就別讓她再發抖。」
        reina normal: ……嗯。我會用一輩子，記得那雙手。
        @ +reina 6
: 通道往西邊延伸，兩側的電子門全都沒有亮燈。只有發電室的門半開著。
@ note 地下的電子門沒有電。先去發電室看看。

# log1 | obj b_log | ch>=3 | once
: 值班日誌。紙已經發黃了，字跡一筆一劃，非常工整。
: 「今日收容三十一名。無異狀。」
: 「零號今日仍未開口。她每天都在牆上寫字。規定上應該擦掉。我沒有擦。」
: 「每星期四，都有一封寄給零號的信。規定上不得轉交。我把信收進了抽屜。」
: 簽名的地方，寫著「月城」。
~ 夜子的外公。那時候，還只是個年輕的看守。
@ flag s_log
@ note 五十年前的值班日誌：「零號」每週四都會收到一封信，但看守依照規定，沒有轉交。

# log2 | obj b_log | ch>=3 | rep
: 「規定上應該擦掉。我沒有擦。」

# gen0 | obj b_gen | ch>=3 & !b_power | rep
: 發電機沉默著。配線盤裡的線路被轉得亂七八糟，像是有人故意不讓它再動起來。
@ puzzle wires

# wires_ok | sub
@ sfx power
@ flag b_power
@ open d_water
@ open d_arch
: 嗡——。巨大的機器抖落一身灰塵，慢慢轉了起來。
: 通道的燈一盞接一盞亮起。遠處，兩扇電子門發出解鎖的聲音。
@if t_akane
    akane happy: 好耶！御堂妳好聰明！
@if t_reina
    reina normal: 哼，還算有兩下子。
@if t_mio
    mio smile: 亮了。……啊，袖子，已經可以放開了。
    rin shy: ……放不放都行。
    @ +mio 4
@ note 地下恢復供電，舊水道和舊檔案庫的門開了。

# gen1 | obj b_gen | b_power | rep
: 發電機穩穩地轉動著，像巨大的心跳。

# zdoor0 | obj b_zdoor | ch>=3 & !item_zkey & !zero | rep
: 生鏽的鐵門，上面只有一個數字：「０」。沒有電子鎖，是最古老的那種鑰匙孔。
~ 日誌裡寫的，零號牢房。

# zdoor1 | obj b_zdoor | item_zkey & !zero | rep
: 生鏽的鑰匙發出刺耳的聲音，門開了。
: 一股很舊、很舊的空氣，像嘆息一樣流了出來。
@ open d_zero
@ flag zero
@ drop zkey

# zdoor2 | obj b_zdoor | zero | rep
: 「０」。門一直開著。以後，也不會再關上了。

# steps0 | obj b_steps | ch>=3 & !w_done | rep
: 黑色的水面。踏石一塊一塊浮在水上，有些一踩就會沉下去。
: 對岸的箱子上，掛著一把生鏽的鑰匙。
@if t_akane
    akane normal: 我先走一遍！妳看著我的腳！
@else
    @if t_reina
        reina cold: 我學過芭蕾。看清楚我踩的位置。
    @else
        mio normal: 我比較輕，我先走。……妳要看著我喔。
        rin normal: 我在看。
@ puzzle steps

# steps_ok | sub
@ sfx pick
: 最後一步踩上對岸，腳邊的水花濺了起來。
: 箱子裡放著一把鑰匙，用褪色的紅線綁著，線上打了一個蝴蝶結。
rin think: 看守的鑰匙，會綁蝴蝶結嗎？
@ item zkey
@ flag w_done
- （看看水面）
    : 水面映出我的臉，和站在後面的人的臉。
    @if t_mio
        mio normal: 凜，妳小時候說過，水裡的我們是另一個世界的我們。
        rin think: ……妳連這種話都記得。
        mio smile: 我一直在想，那個世界的我們，有沒有吵架。
        rin sad: ……她們一定沒有我這麼笨。
        @ +mio 6
    @if t_akane
        akane sad: 水裡的我，看起來好膽小喔。
        rin normal: 水裡的那個，沒有走過來。妳走過來了。
        akane shy: ……犯規啦，真的是。
        @ +akane 6
    @if t_reina
        reina sad: 頭髮亂得不像話。……但是，好久沒有看到自己這種表情了。
        rin normal: 什麼表情？
        reina shy: 沒有在演的表情。
        @ +reina 6
- （趕快回去）
    ~ 這裡的水太安靜了。不想待太久。
@ note 在舊水道對岸找到一把綁著紅線蝴蝶結的舊鑰匙。

# steps1 | obj b_steps | w_done | rep
: 水面很平靜。踏石乖乖地排成一列。

# wall1 | obj b_wall | zero | once
: 整面牆，從天花板到地板，密密麻麻全是字。
: 最上面的已經模糊了。「我沒有偷。」「我沒有偷。」「是我拿的。這樣就好。」
: 越往下，字變得越平靜。
: 「千鶴有好好吃飯嗎。」「今天是千鶴的生日。」「千鶴的弟弟，應該退燒了吧。」
: 「她沒有寫信來。沒關係。忘了我，她就能往前走。」
mio sad: ……
: 澪伸出手，指尖停在那行字前面。
mio sad: 這個人……和我想的一樣。
rin sad: ……可是，她錯了。
rin sad: 信每個星期都有寄來。只是沒有人交給她。
: 角落裡，還有一行特別小的字。
: 「每天下午四點十七分，陽光會照進來。只有七分鐘。那是我一天裡最喜歡的時間。」
@ flag s_wall
@ note 零號牢房的牆上，寫滿一個叫「小夜」的女孩的話。「每天下午四點十七分，陽光會照進來。只有七分鐘。」

# wall2 | obj b_wall | zero | rep
: 「每天下午四點十七分，陽光會照進來。只有七分鐘。」

# zbed1 | obj b_zbed | zero | once
: 床板的縫隙裡，塞著一張折得很小的紙。
: 「給千鶴。我把祭典的約定寫在牆上了，可是看守先生說牆上不能寫字。所以改寫在紙上。」
: 「月份在妳那裡，日子在我這裡。等我出去，我們再一起去。小夜」
rin surprise: 月份在妳那裡，日子在……
mio surprise: 那是我們牢房牆上的……！
~ 夜子說那句話是她刻的。原來，是從這裡抄來的。
@ item let1
@ flag let1
@ note 小夜沒寄出的信（其一）。五十年前，也有兩個女孩約好要去夏日祭典。

# zbed2 | obj b_zbed | zero | rep
: 薄薄的床墊。中間有一個小小的凹陷，像有人曾經長久地抱著膝蓋坐在那裡。

# test0 | obj b_test | ch>=3 & !l_done | rep
: 桌上攤著四份證詞。「藥品失竊事件」。
: 小夜。千鶴。守衛。藥房老闆。最後一頁有一行鉛筆寫的備註。
@ puzzle liar

# liar_ok | sub
@ sfx unlock
: 把四份證詞疊在一起，答案就很清楚了。
rin think: 拿走藥的人，是千鶴。
rin sad: 為了生病的弟弟。……小夜知道，所以說「是我拿的」。
: 頂罪。兩個女孩。一個進了監獄，一個在外面活著。
@if with
    mio sad: ……
    rin sad: 五十年前，就有人做過一樣的傻事了。
    mio sad: 傻……嗎。
    - 「很傻。但是很溫柔。」
        rin normal: 很傻。但是，沒有比這更溫柔的傻事了。
        mio cry: ……嗯。
        @ +mio 8
    - 「被留下的那個人，最痛苦。」
        rin sad: 千鶴一定，每天都在想她。想到快要發瘋。
        mio surprise: ……妳也是嗎？
        rin shy: ……我是每天都在生妳的氣。
        mio smile: 那，也是每天都在想我呢。
        rin shy: 閉嘴。
        @ +mio 10
@ flag l_done
@ open d_clock
: 備註欄的最後寫著：「真相已知。但零號堅持不改口供。我能做的，只有讓鐘停在她最喜歡的時間。月城」
: 通道對面，鐘房的門開了。
@ note 五十年前的真相：偷藥的是千鶴，小夜替她頂了罪。看守月城知道，卻沒能救她，只把鐘停在「她最喜歡的時間」。

# test1 | obj b_test | l_done | rep
: 四份證詞。只有一份是真的，卻沒有人相信它。

# draw1 | obj b_draw | ch>=3 | once
: 「沒收物品」。髮夾、手帕、半截口紅、一張電影票根。
: 最底下是厚厚一疊信。信封上的字跡很秀氣，寄件人全都是「千鶴」。
: 一封，兩封……五十三封。
rin surprise: 五十三……
~ 和澪寫的明信片，一樣多。
: 每一封都沒有拆開。
- （拿走，一定要交給本人）
    rin normal: 這些信，應該要有人送到。
    @ item let2
    @ flag let2
    @if with
        mio cry: ……謝謝妳。
        rin surprise: 為什麼是妳道謝？
        mio cry: 不知道。……就是，想說。
        @ +mio 6
    @ note 找到千鶴寫給小夜的五十三封信。沒有一封送到。
- （放回去，這是別人的東西）
    ~ 五十年前的信。就算送到了，又能改變什麼呢。
    : 關上抽屜的時候，手指停了一下。
    @ flag let2no
    @if with
        mio sad: ……
        : 澪一直看著那個抽屜，直到我們離開。

# draw3 | obj b_draw | let2no & !let2 | rep
: 五十三封沒有拆開的信。還躺在抽屜裡。
- （果然還是該帶走）
    @ item let2
    @ flag let2
    ~ 沒有人看的信，太可憐了。
    @ note 找到千鶴寫給小夜的五十三封信。沒有一封送到。
- （不碰）
    ~ ……。

# draw2 | obj b_draw | let2 | rep
: 髮夾、手帕、票根。它們的主人，後來都去了哪裡呢。

# radio1 | obj b_radio | ch>=3 | once
: 老舊的盤式錄音機，帶子還在緩緩轉動。
pa: ……收容所規則第七條。罪，無法消失。只能由一個人承擔。……
: 按下倒轉，帶子的最開頭，是一個年輕男人的聲音。比廣播溫柔得多。
pa: ……測試。今天，零號對我說了早安。……這一段，要記得洗掉。
@if yoruko>=20
    ~ 夜子應該會想聽聽這個。
@ flag s_radio
@ note 鐘房的錄音機裡，留著夜子外公年輕時的聲音。

# radio2 | obj b_radio | ch>=3 | rep
pa: ……今天，零號對我說了早安。

# clock0 | obj b_clock | ch==3 & l_done & !k_done | rep
: 巨大的鐘面。指針停在九點半，被人拆下來過，又隨便裝了回去。
: 底座刻著：「請讓她最喜歡的時間，重新走動。」
@ puzzle clock

# clock_ok | sub
@ sfx bell
@ flag k_done
: 四點十七分。
: 鐘擺動了。喀、答。喀、答。五十年沒有走過的時間，一秒一秒地往前。
: 塔上的鐘，沒有響。那一口鐘，要等人去敲。
: 頭頂傳來沉重的轟隆聲。二樓的鐵捲門，升起來了。
pa: ……四點十七分。
pa: ……自由活動時間，開始。
rin surprise: 它的聲音……變了？
yoruko sad: ……外公。
: 不知道什麼時候，夜子站在門邊。她扶著門框，左腳微微發抖。
@ at yoruko 24,50
yoruko sad: 他生病以後，每天到了下午四點，都會望著窗外。我問他在看什麼，他說，在等陽光。
yoruko cry: 我以為，他只是老糊塗了。
- 「他一直都記得她。」
    rin normal: 五十年，一天都沒有忘記。
    yoruko cry: ……嗯。
    @ +yoruko 12
- （把手帕遞給她）
    : 她愣了一下，把臉埋進手帕裡。
    yoruko cry: 不要看。
    rin normal: 沒有看。
    @ +yoruko 10
rin normal: 今天先上去吧。晚餐，大家一起煮。
@ flag b1end
@ note 大鐘重新走動了，二樓的鐵捲門正在升起。二樓第二十二天開放。

# clock1 | obj b_clock | k_done | rep
: 喀、答。喀、答。時間正在往前走。

# akane_b | talk akane | ch==3 & b1in | once
akane think: 吶，御堂。如果妳是那個小夜……被關起來，朋友一封信都沒寄來。妳會恨她嗎？
- 「會。但是會更擔心她。」
    akane surprise: ……
    akane sad: 白瀨會不會也是這樣想的啊。
    rin sad: ……大概。
    @ +akane 6
- 「我會先寫信去罵她。」
    akane happy: 啊哈哈！很像妳！
    akane normal: 那我每天都寄！寄到郵差認識我！
    @ +akane 8

# r_aka | talk akane | ch>=3 & b1in & seen_akane_3 | once
: 通道的盡頭，有一扇沒關好的門。我伸出手，停在半空中。
rin sad: ……如果我碰了，又害到誰呢。
akane normal: 腳動不了，對吧。
rin surprise: 茜。
akane smile: 我很懂喔。那種感覺，我當了兩年的專家。
akane sad: 那天，大家都站著不動。只有妳衝出去了。我那時候，超級羨慕的。「啊，真的有人會動耶」。
: 她伸出手，掌心朝上。
akane normal: 所以，這次換我。我拉妳。妳不用衝，用走的就好。
- 「……如果，又撞到人呢？」
    akane think: 那就停下來，回頭看啊。
    akane happy: 兩個人，有四隻眼睛耶！很夠用了！
    @ +akane 10
- （握住她的手）
    : 掌心有繭，很燙。她一步也沒有催我。
    akane shy: ……以前都是妳拉別人。被拉的感覺，怎麼樣？
    rin shy: ……有點，丟臉。
    akane happy: 習慣就好！
    @ +akane 11
: 我們一起推開了那扇門。裡面什麼都沒有。只有一把掃帚。
~ 這兩年，不，這十五年，我一直以為自己是走在前面拉人的那一個。
~ 被人拉著走，才知道，原來在後面，看得見前面那個人的耳朵。茜的耳朵，紅紅的。她也很害怕。
~ 害怕的人，也可以拉著別人走。
@ flag r_aka
@ note 茜說：不用衝，用走的就好。撞到人的話，就停下來回頭看。

# r_rei | talk reina | ch>=3 & w_done & reina_conf | once
reina cold: 妳那張臉，我看膩了。
rin sad: ……對不起。
reina angry: 我不是要妳道歉！
rin sad: 玲奈。說完「對不起」以後，要怎麼辦？那三個字說完了。然後呢？
: 她難得地，沒有馬上回答。
reina sad: ……我也不知道。所以，我自己定了一條規定。
@if peace
    reina shy: 每天早上，去跟紬說早安。她回不回答，都沒關係。
@else
    reina shy: 等我對紬說出口以後，每天早上，都要去跟她說早安。她回不回答，都沒關係。
reina normal: 道歉是一句話。之後的，是每一天。
reina smirk: 妳該不會以為，低著頭難過一個星期，就算還清了吧？想得美。
- 「……妳好嚴格。」
    reina smirk: 當然。我對同類，特別嚴格。
    ~ 同類。這兩個字，不知道為什麼，讓人稍微喘得過氣。
    @ +reina 11
- 「我也可以，定一條規定嗎？」
    reina surprise: ……說來聽聽。
    rin think: 往前跑之前，先回頭看一眼。
    reina normal: 每天？
    rin normal: 每天。
    reina shy: ……不錯嘛。
    @ +reina 12
~ 之後的，是每一天。
~ 我一直在找一個夠大的懲罰。大到可以一次付清，然後就結束了。
~ 沒有那種東西。只有明天早上，和後天早上。……奇怪的是，這樣想，反而比較能呼吸。
@ flag r_rei
@ note 玲奈說：道歉是一句話，之後的是每一天。低著頭難過，不算還清。

# r_rur | talk ruri | ch>=3 & zero | once
ruri normal: 問妳一件事。
ruri think: ……真的嗎？
rin surprise: 什麼？
ruri normal: 兩年前，沒有人問妳。所以，現在問。
ruri normal: 「御堂凜是壞人」。真的嗎？
: 等了兩年的問題。真的聽到的時候，喉嚨卻乾得說不出話。
- 「……真的。」
    ruri think: 證據不足。
    rin sad: 影片妳也看了。夜子的腳，是我害的。
    ruri normal: 那是，妳做的事。不是，妳。
    ruri sad: 我也剪了影片。如果做錯一件事就是壞人，這裡就沒有好人了。
    @ +ruri 11
- 「不知道。」
    ruri smile: 嗯。誠實。
    ruri normal: 資料不夠的時候，不要急著下結論。對別人，對自己，都一樣。
    @ +ruri 11
- 「那天，我想救紬。可是，我沒有回頭。」
    : 說出口的瞬間，我才發現，這是我第一次把整件事，從頭到尾說給別人聽。
    ruri normal: 四十秒。一秒都沒有剪。
    ruri smile: ……記下來了。這個，才是原始檔。
    @ +ruri 13
~ 兩年前，我最恨的，是沒有人來問我。
~ 可是我自己，也沒有問過自己。真的嗎？那天，妳真的看清楚了嗎？
~ 如果早一點問，就不會讓兩個人，等那麼久了。
@ flag r_rur
@ note 琉璃問我：「真的嗎？」她說，做錯的事是我做的，但那不等於我。

# tsumugi_b | talk tsumugi | ch==3 & b1in | once
tsumugi think: 舊檔案庫的書，有一半是戀愛小說。最後一頁全都被撕掉了。
rin surprise: 為什麼要撕？
tsumugi sad: 我猜……是因為住在這裡的人，不知道自己的最後一頁會是什麼，所以，也不想看別人的。
- 「那就由我們寫新的。」
    tsumugi smile: ……好。我負責文筆，妳負責劇情。
    rin smile: 感覺會變成打鬥場面。
    tsumugi happy: 那也很好看。
    @ +tsumugi 10
- 「紬，妳想要什麼樣的結局？」
    tsumugi shy: ……有人會，在最後一頁等我的那種。
    @ +tsumugi 8

# reina_b | talk reina | ch==3 & b1in | once
reina think: 那個藥房老闆，明明什麼都沒看見，卻一口咬定是小夜拿的。
reina sad: 我知道那種人。只要大家都這麼說，自己就跟著說。……我以前，最擅長讓「大家都這麼說」了。
- 「現在妳會怎麼說？」
    reina normal: 我會說，「我沒看見」。
    reina sad: ……很簡單的四個字。那時候，誰都說不出口。
    @ +reina 9
- 「妳已經不一樣了。」
    reina shy: 少、少自以為是了。……是真的嗎？
    @ +reina 8

# ruri_b | talk ruri | ch==3 & b1in | once
ruri think: 「看守」沒有智慧。只是很多很多錄音帶，照著條件播放。
ruri sad: 但是錄音的人，一定很寂寞。他錄了三百多種「晚安」。
- 「妳聽完了？」
    ruri normal: 嗯。第兩百一十二種最好聽。
    ruri shy: ……下次，放給妳聽。
    @ +ruri 9
- 「妳有對誰說過晚安嗎？」
    ruri surprise: ……沒有。
    ruri shy: 今天，可以試試看嗎。
    rin smile: 嗯。晚安，琉璃。
    ruri happy: 還沒要睡。
    @ +ruri 11

# yoruko_b | talk yoruko | ch==3 & b1in | once
yoruko sad: 我一直以為，外公是個可怕的人。
yoruko sad: 他到最後都不肯告訴我這裡發生過什麼。只留下鑰匙、音樂盒，和一句「對不起」。
@if s_radio
    - 「錄音機裡有他的聲音。去聽聽看吧。」
        yoruko surprise: ……外公的？
        : 她聽了很久。帶子轉完一圈，又倒回去。
        yoruko cry: ……「零號對我說了早安」。他好高興喔。笨蛋外公。
        @ +yoruko 14
        @ flag yo_tape
    - 「他說的對不起，是對誰說的？」
        yoruko think: 我以為是對我。……現在想想，也許是對她。
        @ +yoruko 6
@else
    rin normal: 也許答案就在這一層。
    yoruko normal: ……嗯。如果找到什麼，可以告訴我嗎？
    @ +yoruko 4

# mio_b1 | talk mio | ch==3 & zero & mio>=45 | once
mio sad: 凜。小夜寫的那句話……「忘了我，她就能往前走」。
mio sad: 我兩年前，在日記裡寫過一模一樣的。
- 「我沒有往前走。」
    rin sad: 我一步都沒有往前走。我只是一直回頭，然後裝作在生氣。
    mio surprise: ……
    mio cry: 早知道，我也寫明信片給妳就好了。
    @ +mio 10
- 「不准再寫那種日記。」
    rin angry: 從今天開始，日記要寫高興的事。
    mio smile: 那，今天可以寫嗎？
    rin shy: ……寫什麼？
    mio shy: 秘密。
    @ +mio 9

# mio_b2 | talk mio | ch>=3 & ch<5 & mio>=45 | rep
mio smile: 我在喔。……要去哪裡，都跟妳去。

# mio_b3 | talk mio | ch>=3 & ch<5 & mio<45 | rep
mio normal: ……要走了嗎？我跟著妳。

# o_b1 | obs reina+tsumugi | ch==3 & b_power & peace | once | 21,45;22,46
: 通道的長椅旁，玲奈正蹲在地上，用自己的手帕擦著紬的鞋子。
tsumugi surprise: 九、九條同學？！不用這樣……
reina cold: 別動。妳剛才踩到水了。這種皮革，不馬上擦會留下痕跡。
tsumugi sad: ……以前，妳踩過我的書。
: 玲奈的手停住了。
reina sad: ……嗯。
reina sad: 所以，讓我擦。拜託妳。
: 過了一會兒，紬慢慢蹲下來，把手放在玲奈的手上。這一次，沒有發抖。
tsumugi smile: 那，另一隻也麻煩妳了。
~ 有些話，不是用嘴巴說的。
@ +reina 5
@ +tsumugi 5

# o_b2 | obs akane+ruri | ch==3 & b_power | once | 31,45;32,46
: 發電室門口，茜在原地跳來跳去。琉璃坐在工具箱上，看著她。
ruri normal: 妳的心跳，一百四十二。
akane surprise: 妳聽得到？！
ruri normal: 猜的。
akane sad: ……吶，星野。那支影片的原始檔，為什麼沒有刪掉？
ruri think: 刪掉的話，就沒有人知道原本有四十秒了。
ruri sad: 我沒有勇氣公開。也沒有勇氣刪除。
akane normal: ……我們兩個，好像喔。
ruri surprise: 哪裡像。
akane smile: 都卡在起跑線上。
: 琉璃想了一下，從工具箱上跳下來，站到茜的旁邊。
ruri normal: 預備。
akane happy: ——跑！
: 兩個人跑了三公尺，琉璃就蹲在地上喘氣了。
@ +akane 4
@ +ruri 5

# night | sub
@ fade
@ stairs f1
@ bgm calm
@ at rin 2,17
@ at mio 4,17
: 夜裡。「看守」的燈光，不知道從什麼時候起變成了溫暖的橘色。
: 食堂的鍋子裡，今天的番茄湯是七個人一起煮的。茜把鹽和糖搞錯了。
~ 睡不著。
~ 熄燈以前，還有一點時間。想和誰說說話。
- 去找澪
    @ goto n_mio
- 去找茜
    @ goto n_akane
- 去找紬
    @ goto n_tsumugi
- 去找玲奈
    @ goto n_reina
- 去找琉璃
    @ goto n_ruri
- 去找夜子
    @ goto n_yoruko
@ flag nightb1

# n_mio | sub
@ flag n_mio
: 不用找。她就在對面的床上，也睜著眼睛。
mio shy: ……凜也睡不著？
rin normal: 嗯。
: 沉默。但不是第一天那種沉默了。
mio think: 吶。妳還記得「秘密基地」嗎？
rin smile: 神社後面的大樹。妳爬上去就不敢下來。
mio smile: 妳就在下面張開手，說「跳下來」。
- 「現在也接得住。」
    rin shy: 現在……應該也還接得住。
    mio surprise: ……
    : 她抱著枕頭，光著腳走過來，在我的床邊坐下。
    mio shy: 那，借一下肩膀。只要五分鐘。
    : 白色的頭髮有肥皂的味道。五分鐘過去了，十分鐘過去了。
    ~ ……我沒有叫醒她。
    @ +mio 14
- 「那時候，妳為什麼真的敢跳？」
    mio smile: 因為妳說會接住我。
    mio smile: 妳說過的話，每一次都是真的。
    ~ 被這樣的人恨了兩年，是什麼樣的感覺呢。
    rin sad: ……以後的，也會是真的。
    @ +mio 12

# n_akane | sub
@ flag n_akane
@ at rin 10,12
@ at akane 11,12
: 大廳裡，茜一個人在跑圈。腳步聲很輕，像怕吵醒誰。
akane smile: 啊，被抓到了。
rin normal: 不累嗎？
akane normal: 停下來的話，就會聽到那個聲音。
- 「那我陪妳跑。」
    : 我們並排跑著。一圈、兩圈。我很快就喘不過氣了。
    akane happy: 御堂，妳的跑法好奇怪喔！
    rin angry: 劍道是用滑步的！
    : 她笑得彎下了腰。笑著笑著，抬起袖子擦了擦眼睛。
    akane shy: ……欸，剛剛那一圈，我什麼聲音都沒聽到。
    akane shy: 只聽到妳在喘。
    @ +akane 18
- 「那我陪妳坐著聽。」
    : 我們背靠背坐在冰涼的地板上。
    akane sad: ……有聽到嗎？
    rin normal: 有。妳的心跳。很快。
    akane shy: 那、那是因為剛跑完啦！
    @ +akane 16

# n_tsumugi | sub
@ flag n_tsumugi
@ at rin 13,6
@ at tsumugi 14,6
: 圖書室的檯燈還亮著。紬在本子上寫著什麼，看見我，慌張地用手遮住。
tsumugi shy: 還、還沒寫完！
rin smile: 不看。……在寫小說？
tsumugi smile: 嗯。七個女孩子被關在鳥籠裡的故事。
tsumugi think: 可是，我不知道主角最後該選誰。
- 「主角自己也不知道。」
    tsumugi surprise: ……
    tsumugi shy: 那麼，作者可以……稍微偏心一點嗎。
    : 她的筆尖在紙上停了很久，暈開了一個小小的墨點。
    @ +tsumugi 18
- 「作者想讓她選誰？」
    : 她把臉埋進書頁裡，只露出通紅的耳朵。
    tsumugi shy: ……這種問題，不可以問作者。
    @ +tsumugi 16

# n_reina | sub
@ flag n_reina
@ at rin 31,18
@ at reina 32,18
: 食堂裡，玲奈捲著袖子，在洗七個人的碗。
rin surprise: 妳會洗碗？
reina cold: ……剛學會的。紬教我的。別站在那裡，擦乾。
: 我們並排站著。水聲嘩啦嘩啦。她洗得很慢，但是每一個都亮晶晶的。
reina sad: 在家裡，我連開水龍頭都會被制止。「小姐不必做這種事」。
- 「妳洗得很乾淨。」
    reina surprise: ……就、就這樣？
    rin normal: 就這樣。
    reina shy: ……從來沒有人，因為這種事誇過我。
    : 一滴水從她的下巴滑下來。她說是洗碗水濺到的。
    @ +reina 18
- 「以後到我家來，我教妳做飯。」
    reina surprise: 去、去妳家？！
    reina shy: ……圍裙，我要自己帶。有蕾絲的那種。
    @ +reina 17

# n_ruri | sub
@ flag n_ruri
@ at rin 16,18
@ at ruri 16,17
: 琉璃躺在床上，盯著天花板的攝影機。
ruri normal: 第八支，剛才亮了一下。它在看我們。
rin think: 要遮起來嗎？
ruri think: 不用。它看起來……只是想知道，大家睡著了沒有。
- （躺在旁邊，一起看）
    : 我在旁邊的床躺下。橘色的小燈，一閃，一閃。
    ruri shy: ……我以前，都是一個人看監視畫面睡著的。
    ruri shy: 兩個人看，比較不像在監視。比較像……看星星。
    @ +ruri 20
- 「那妳呢？為什麼不睡？」
    ruri sad: 睡著的話，明天就會變成今天。
    ruri shy: 今天，有人對我說了很多話。捨不得結束。
    @ +ruri 18

# n_yoruko | sub
@ flag n_yoruko
@ at rin 21,18
@ at yoruko 22,18
: 四號牢房。夜子坐在床邊，轉著音樂盒。旋律走到一半，又停了。
yoruko normal: 妳是來審問我的，還是來探病的？
- 「探病。」
    rin normal: 探病。沒帶水果，將就一下。
    : 我把一杯熱水放進她手裡。
    yoruko surprise: ……
    yoruko sad: 住院的時候，我每天都在練習。如果有人來，要用什麼表情。
    yoruko cry: 結果，一次都沒有用到。
    rin normal: 現在用。
    : 她試著笑。試了好幾次，最後還是哭了。
    @ +yoruko 20
- 「都不是。只是睡不著。」
    yoruko smirk: 那麼，我們是同伴了。
    : 她往旁邊挪了一點，拍拍空出來的位置。
    yoruko sad: 我的左腳，下雪之前會痛。今天，不痛。
    @ +yoruko 16

# c4 | sub
@ flag c4done
@ bgm calm
@ at rin 30,17
@ at mio 31,17
@ at akane 32,17
@ at tsumugi 30,18
@ at reina 33,18
@ at ruri 32,19
@ at yoruko 31,20
: ……鐘聲。早上六點半。這一次，是正確的時間。
~ 開學那天，我也是這個時間該起床的。
: 早晨的食堂。喇叭沙沙作響。
pa: 早安。收容人數，七名。
pa: 二樓，開放。第三十日放學後，於舊教室舉行最後的審判。
pa: 六人釋放。一人，留下。
akane shout: 什麼叫一人留下啊！
yoruko sad: ……規則第七條。「罪無法消失，只能由一個人承擔」。以前，真的有過這種制度。
ruri think: 有取消的方法。錄音帶的條件裡有一個例外。「院長的赦免狀」。
yoruko think: 如果有的話，會在外公的院長室。可是那扇門……要聽見某一首歌才會開。
rin think: 歌？
: 夜子打開音樂盒。旋律走到一半，停住了。
yoruko normal: 就是這一首。我只知道前半段都不完整。
tsumugi think: 二樓有音樂室。也許，樂譜還留在哪裡。
rin think: ……可以請大家，分頭找嗎？
: 話才說完，大家都已經站起來了。
~ 以前的我，會說「跟上來」。
~ 原來用問的，也會有人站起來。
@if day>=26
    ~ 期限就快到了。得加快腳步。
@ note 第三十天放學後的審判將釋放六人、留下一人。唯一的例外是「院長的赦免狀」，在二樓院長室。門要聽見完整的旋律才會開。

# f2_in | auto | ch==4 & room_c_stair | once
: 二樓比想像中明亮。木頭地板，花紋壁紙，走廊的窗外飄著雪。
mio surprise: 好像……普通的學校。
yoruko sad: 這一層，是外公後來改建的。他說，至少要讓她們有一間教室。
rin think: 都快五月了，還在下雪。
yoruko normal: 山上的春天，來得比較晚。坡道下面，櫻花應該已經開了。

# cbed1 | obj c_bed | ch>=4 & slot<3 | once
: 窗邊的床。床柱上刻著小小的「小夜」。
: 枕頭套裡有東西沙沙作響。是半張樂譜，背面用鉛筆寫著字。
: 「♪ Mi　Sol　La　Sol」
: 「搬到樓上來了。有窗戶。看守先生變成月城老師了。他教我們彈琴。這是千鶴以前常哼的歌。」
@ item sheet1
@ flag sheet1
@ note 前半段樂譜：Mi Sol La Sol。

# cbed2 | obj c_bed | ch>=4 & slot<3 | rep
: 從這張床看出去，剛好是往學校的那條坡道。

# marks1 | obj c_marks | ch>=4 | once
: 柱子上有好多條橫線，是身高刻度。每一條旁邊都有名字和日期。
: 最上面寫著：「小夜　長高了三公分。月城老師說，出去的時候要告訴千鶴。」
@if with
    mio smile: 我們家的柱子上也有。妳和我的。
    rin smile: 妳踮腳尖，被我抓到。
    mio shy: ……妳知道啊。
    rin normal: 我把線畫高了一點。
    mio surprise: 咦？
    rin shy: 妳看起來，很想長高。
    : 澪張著嘴，半天說不出話來。
    @ +mio 7

# marks2 | obj c_marks | ch>=4 | rep
: 停在某一年的四月，之後就沒有新的線了。

# pots0 | obj c_pots | ch>=4 & !sheet2 | rep
: 溫室裡意外地溫暖。花架上擺著五盆花，底下的凹槽剛好各有一個壓力板。
@ puzzle pots

# pots_ok | sub
@ sfx unlock
: 五個凹槽同時往下沉。花架底部彈出一個扁扁的鐵盒。
: 裡面是另外半張樂譜。
: 「♪ Mi　Re　Do　Re　Mi」
: 背面是同樣的字跡：「後半段，我自己編的。因為想不起來了。千鶴，妳還記得嗎？」
@ item sheet2
@ flag sheet2
@if tsumugi>=30
    @ +tsumugi 3
@ note 後半段樂譜：Mi Re Do Re Mi。

# pots1 | obj c_pots | sheet2 | rep
: 藍、黃、白、紅、紫。像一道小小的彩虹。

# tea1 | obj c_tea | ch==4 & sheet2 | once
: 白色的小圓桌上，放著可可罐和兩個杯子。
@ at yoruko 21,81
yoruko smile: 要喝嗎？這次，沒有放奇怪的東西。
: 熱氣在玻璃屋頂下慢慢散開。外面的雪無聲地落著。
yoruko think: ……其實，有一種可以放。
yoruko sad: 外公留下來的藥。喝了以後，會睡很久很久。醒來的時候，不好的事情，全部都會忘記。
yoruko sad: 妳撞到我的事。白瀨同學替妳頂罪的事。這兩年的事。全部。
yoruko normal: 妳想要的話，我可以給妳。
~ 全部忘記。
~ 早上醒來，去參加開學典禮。澪在旁邊，和以前一樣。什麼都沒有發生過。
- 「……給我吧。」
    yoruko surprise: ……真的嗎？
    - 「我累了。」
        @ goto fin_forget
    - 「……不。果然還是不行。」
        rin sad: 忘了的話，就沒有人對妳說對不起了。
        yoruko surprise: ……
        @ +yoruko 10
- 「我不要。」
    rin normal: 這兩年，我什麼都不知道。
    rin normal: 結果，讓兩個人一直在哭。我不要再變回「不知道」了。
    yoruko sad: ……
    yoruko cry: 如果妳說「好」，我本來打算，跟妳一起喝的。
    rin angry: 夜子！
    yoruko smile: 騙妳的。……現在，已經是騙妳的了。
    @ +yoruko 14
    @ flag noforget
- 「那妳呢？妳想忘記嗎？」
    yoruko surprise: ……我？
    : 她捧著杯子，想了很久很久。
    yoruko sad: 忘記的話，我就不會記得白瀨同學每個星期都來。也不會記得，有人喝完了我煮的湯。
    yoruko smile: ……那樣，有點可惜呢。
    @ +yoruko 16
    @ flag noforget
@ note 夜子說，有一種能忘記一切的可可。我沒有喝。

# tea2 | obj c_tea | ch>=4 | rep
: 可可已經涼了。兩個杯子並排放著。

# stand1 | obj c_stand | ch>=4 & !p_done | rep
: 空空的譜架。上面夾著一張便條：「請把兩個人的部分，連在一起彈。」

# stand2 | obj c_stand | p_done | rep
: 兩張樂譜並排放在譜架上，中間的折痕剛好對齊。

# piano0 | obj c_piano | ch>=4 & !p_done & !(sheet1 & sheet2) | rep
: 平台鋼琴。琴蓋沒有上鎖，每個琴鍵都調得很準。
~ 還不知道要彈什麼。

# piano1 | obj c_piano | sheet1 & sheet2 & !p_done | rep
: 前半段，和後半段。
@ puzzle piano

# piano_ok | sub
@ flag p_done
@ bgm heart
: 最後一個音在木頭牆壁之間繞了一圈，慢慢消失。
: 走廊的喇叭，傳來輕輕的、跟著哼唱的聲音。是那個老舊錄音帶裡的聲音。
pa: ……嗯，嗯嗯，嗯嗯……
yoruko cry: 外公走音了。……他以前，每天晚上都這樣哄我睡覺。
@if with
    mio surprise: 這首歌……我聽過。
    rin surprise: 咦？
    mio think: 夏日祭典。賣蘋果糖的奶奶，一邊攪糖漿，一邊哼的。
    ~ ……對。我也記得。因為妳在旁邊跟著哼，哼得比奶奶還大聲。
    @ flag granny
    @ +mio 4
: 走廊盡頭，院長室的門發出喀的一聲。
@ open d_office
@ note 完整的旋律打開了院長室。澪說，夏日祭典賣蘋果糖的老奶奶，也哼過這首歌。

# piano2 | obj c_piano | p_done & !seen_piano2 | once
@if with
    mio shy: 凜，彈一次嘛。
    : 我彈得斷斷續續。她在旁邊，小小聲地跟著哼。
@else
    : 試著彈了一次。這次，沒有停在中間。
~ 已經不是機關了。想彈什麼，就彈什麼。

# piano3 | obj c_piano | p_done & seen_piano2 & (!trial | ch==5) | rep
@ puzzle free

# piano4 | obj c_piano | p_done & seen_piano2 & trial & !(ch==5) | rep
~ 現在，不是彈琴的時候。

# cat_in | sub
@ flag cat
@ egg cat
: 五個音。很短，像一句說到一半的話。
: 叮鈴。
: 門口，傳來鈴鐺的聲音。
@if with
    @ at mio 18,70
@ cat in
: 一隻黑貓從走廊走進來。脖子上的鈴鐺舊得發黑，嘴裡叼著一張捲起來的紙。
: 牠把紙放在我的腳邊，坐下，看著我。好像在說，妳彈得真慢，我等很久了。
@ puzzle drawing
: 一張很舊的蠟筆畫。四個女孩，手牽著手。
: 角落有一行小小的字。「我們四個人，逃出去了。」
@if with
    mio surprise: 這是，誰畫的……？
@ at yoruko 20,72
yoruko think: ……不是這裡的孩子。
rin surprise: 夜子。
yoruko normal: 外公說過，這座鳥籠，是蓋在一座更舊的監獄上面的。地下的石牆，比外公還要老。
yoruko normal: 剛剛那五個音，是千鶴那首歌的開頭。聽說，她是從地下的舊牆上學來的。牆上只刻了幾個數字，沒有人知道是誰刻的。
rin think: 可是，這四個人……出去了。
yoruko smile: 嗯。上面是這樣寫的。
~ 不知道為什麼，這行字讓人安心了一點。
~ 原來在我們之前，也有人牽著手，從這裡走出去過。
@ item draw4
@ cat out
: 抬起頭的時候，貓已經不在了。只有鈴鐺的聲音，越來越遠。
yoruko think: ……奇怪。這裡，沒有養貓呀。

# photo0 | obj c_photo | p_done & !ph_done | rep
: 牆上的相框裡，照片被撕成了九塊，順序全亂了。
@ puzzle photo

# photo_ok | sub
@ sfx unlock
: 兩個女孩站在櫻花樹下，手牽著手。一個長頭髮，一個短頭髮。
@if with
    mio surprise: ……好像。
    : 她沒有說像誰。我也沒有問。
: 相框往旁邊滑開，露出一個小小的保險箱。門沒有鎖。
: 裡面有一張蓋了印的紙，和一封沒有封口的信。
: 「赦免狀。持有者之罪，由本院全體共同承擔。院長　月城」
@ item pardon
@ flag ph_done
: 信是寫給小夜的。
: 「小夜同學。妳出去的那天早上，我沒有勇氣把五十三封信交給妳。妳以為她忘了妳，頭也不回地走下了坡道。」
: 「我找了妳五十年。只聽說，妳在某個祭典上賣蘋果糖。」
rin surprise: 賣蘋果糖……
@if granny
    mio surprise: 凜！那個奶奶……！
    rin surprise: 小夜，就是那個奶奶？！
@ item let3
@ flag let3
@ open d_class
@ note 拿到赦免狀。院長的信裡寫著：小夜後來在祭典上賣蘋果糖。

# photo1 | obj c_photo | ph_done | rep
: 照片背面寫著：「千鶴與小夜。夏日祭典前一天。」

# diary1 | obj c_diary | p_done | once
: 院長的日誌。最後幾頁，字跡已經抖得很厲害了。
: 「千鶴同學當上了老師。聽說，現在是月見坂高中的校長。」
: 「我應該去見她的。告訴她，信沒有送到，不是她的錯。但是我害怕。規則，原來是膽小鬼用的盾牌。」
~ ……對我來說，正義大概也是一樣的東西。只要舉著它，就不用回頭。
: 「夜子從樓梯上掉下去了。醒來以後，不笑了。我又一次，什麼都做不了。」
: 「如果有一天，她帶著朋友來到這裡。看守啊，請幫我問問她們。問一個，我沒能回答的問題。」
rin think: 校長……就是千鶴。
~ 開學典禮上，站在台上的那個人。
@ flag let4
@ item let4
@ note 院長日誌：千鶴現在是月見坂高中的校長。「看守啊，請幫我問問她們。」

# diary2 | obj c_diary | p_done | rep
: 「規則，原來是膽小鬼用的盾牌。」

# w40a | obj c_board | ch>=4 & slot<2 & film & r_tsu & r_yor & seen_akane_3 & reina_conf & r_rur & !jailed & !trial | once
: 黑板上寫滿了規則。「第七條。罪無法消失，只能由一個人承擔。」
: 我拿著粉筆，在角落那一小塊空白前面，站了很久。
~ 四十秒的影片，在腦子裡重播過幾百次了。手肘往後，撞到一個正好路過的女生。
~ 正好路過。
~ ……是誰告訴我，她是「正好路過」的？
~ 沒有人。是我自己這樣想的。
~ 我恨了兩年，說沒有人來問我「真的嗎」。可是看完影片以後，我也沒有問過任何一個人。
rin normal: 可以，請大家幫我一個忙嗎？
@ fade
@ at rin 30,67
@ at mio 31,68
@ at akane 28,70
@ at tsumugi 30,70
@ at reina 33,69
@ at ruri 27,68
@ at yoruko 34,70
: 六個人都來了。
rin normal: 十一月二十九日。那四十秒，妳們那時候，看見了什麼？
rin normal: 不用替我說話，也不用道歉。只要說，妳自己看見的部分。
: 有好一陣子，沒有人開口。
reina sad: ……筆記本是我搶的。走廊上，只有我和紬。我舉得高高的，一邊笑，一邊往樓梯退。
reina cold: 寫下來。一個字都不用改。
akane sad: 我在轉角。按下錄影的時候，筆記本已經在半空中了。
akane sad: 我一直在想，怎麼都沒有人來。明明，我自己就在那裡。
tsumugi sad: 我在哭，所以看不清楚。有腳步聲從我旁邊跑過去，然後，有人說了「還給她」。
mio sad: 我追著凜跑過來。停下來的時候，凜的手肘正往後。後面的人……一隻手，已經伸在半空中了。
ruri think: 原始檔，最後三秒。筆記本回到紬手上。有人尖叫。畫面開始晃，因為拍的人在跑。
: 最後，大家都看向窗邊。
yoruko think: 我從樓上走下來。有兩個人，正在拉同一本筆記本。旁邊有一個女生在哭。
yoruko normal: 所以，我把手帕拿出來了。
: 粉筆，在我手裡停住了。
@ flag asked40
~ 每個人都只看見一小段。要從哪裡，接到哪裡。
~ 這件事，不能請別人幫忙。這是我欠的，兩年份的「回頭」。
@ puzzle w40

# w40b | obj c_board | asked40 & !w40 & !trial & slot<2 | rep
: 六張證詞，貼在黑板的角落。
@ puzzle w40

# w40_ok | sub
@ flag w40
@ bgm sad
@ at rin 30,67
@ at mio 31,68
@ at akane 28,70
@ at tsumugi 30,70
@ at reina 33,69
@ at ruri 27,68
@ at yoruko 34,70
: 手帕。然後，才是手肘。
: 影片裡的那隻手，伸出來，什麼都沒抓到。我一直以為，那是她掉下去時的手。
rin surprise: 夜子的手……在我撞到她之前，就伸出來了。
yoruko normal: 嗯。
rin sad: 妳不是路過。
yoruko normal: 不是喔。我停下來了。
yoruko sad: 我想把手帕，拿給那個在哭的人。
tsumugi cry: ……對不起。我一直說，那天只有御堂同學來了。我不知道，還有一個人。
yoruko smile: 沒有人知道呀。因為，沒有人問過我為什麼在那裡。大家只問我，痛不痛，是誰推的。
~ 我以為，那天只有我一個人動了。以為我不衝出去，就沒有人會去。所以才跑得那麼急，急到沒有時間回頭。
~ 如果我回了頭，就會看見她。拿著手帕，正要走過來的她。
~ 原來我撞倒的，是和我一樣，想去幫忙的人。
: 這比「路過的人」還要痛。可是，胸口有一個地方，反而鬆開了。
rin sad: 那條手帕，後來呢？
yoruko think: 掉在樓梯上了。大概，被掃掉了吧。
: 我從口袋裡拿出自己的手帕，摺好，放在她的手心裡。
rin normal: 這不是還妳的，也不是道歉。
rin sad: 是，謝謝妳。那天，為了紬停下來。
: 夜子看著手帕，看了很久。
yoruko sad: ……好晚喔。
: 她這樣說。但是，她把手帕收進了口袋。
@ +yoruko 5
@ +tsumugi 2
: 澪在黑板的最上面，用很小的字寫下標題。「六個人的四十秒」。
: 我接過粉筆，把「六」擦掉，改成了「七」。
@ bgm calm
@ note 夜子不是路過。她看見紬在哭，拿著手帕走過來。那天想幫忙的人，不是只有我。……我從來沒有問過她。

# board3 | obj c_board | ch>=4 & !trial | rep
@if w40
    : 規則的旁邊，貼著六張證詞。標題是「七個人的四十秒」。
@else
    : 黑板上寫滿了規則，最後一條被描了好多次。
    : 「第七條。罪無法消失，只能由一個人承擔。」
    : 角落裡，還留著一小塊空白。

# board4 | obj c_board | trial | rep
: 第七條被擦掉了。上面用七種筆跡，寫著七個名字。

# court0 | obj c_desk | ch==4 & day>=30 & item_pardon & !trial | rep
: 講台上放著一把木槌。敲下去，審判就會開始。
- 敲下木槌
    @ goto court
- 還沒準備好
    ~ 再把大家的臉，看一遍。

# court1 | obj c_desk | trial | rep
: 木槌裂成了兩半。大概，不會再用到了。

# court | sub
@ fade
@ bgm tense
@ at rin 32,68
@ at mio 31,68
@ at akane 29,68
@ at tsumugi 28,68
@ at reina 34,68
@ at ruri 35,68
@ at yoruko 30,68
@ sfx bell
pa: 現在開庭。
pa: 罪名。旁觀、逃避、傲慢、漠然、謊言、正義，以及，私自監禁。
pa: 依第七條，七項罪，由一人承擔。其餘六人，釋放。
pa: 請投票。
: 教室裡，沒有人說話。鐘擺的聲音，從腳底下傳上來。
yoruko smile: ……簡單的問題呢。我留下來就好。
yoruko smile: 本來就是我開始的。
mio sad: 不對。說謊的人是我。
akane sad: 要這樣說的話，跑掉的是我……
: 大家一個接一個，開始搶著認罪。
~ ……這樣不對。
- 「夜子留下。這是她做的。」
    rin cold: 把我們關起來的是夜子。這是事實。
    : 夜子點點頭，像是早就知道會這樣。
    yoruko smile: 嗯。謝謝妳，說得這麼清楚。
    mio sad: ……凜。這是妳真正想說的話嗎？
    : 我張開嘴。喉嚨裡，好像有什麼東西卡住了。
    ~ 又來了。我又站在「對」的那一邊，指著別人。
    rin sad: ……不是。對不起。我收回。
    @ -yoruko 12
    @ -mio 4
- 「我留下。」
    rin normal: 一切都是從我的手肘開始的。所以，由我留下。
    mio shout: 不可以！
    akane angry: 開什麼玩笑啊！
    reina angry: 又想一個人耍帥？！
    - 「這樣最公平。讓開。」
        @ goto fin_stay
    - 「……妳們，幹嘛這麼生氣啊。」
        tsumugi cry: 因為，我們不想要那種最後一頁！
        rin sad: ……對不起。我差一點，又做了一樣的事。
        @ +mio 5
        @ +tsumugi 4
        @ +akane 4
        @ +reina 4
- 「我拒絕投票。」
    rin angry: 這個問題本身就是錯的。我不選。
    ruri smile: ……第三個選項。喜歡。
    @ +ruri 5
    @ +yoruko 6
    @ +mio 3
rin normal: 「看守」。我有證據要提出。
pa: 被告，御堂凜。罪名，正義。
pa: 妳的正義，傷害了人。到了現在，妳還要站在前面嗎？
: 腳，輕輕地抖了一下。
- （回過頭）「我不是一個人站在這裡。」 [r_tsu & r_aka & r_rei & r_rur & r_yor & r_mio]
    : 我回過頭。六個人，都在。
    ~ 往前跑之前，先回頭看一眼。
    rin normal: 以前的我，一個人衝在最前面。從來沒有回頭，也從來沒有問。
    rin normal: 我以為，那就是正義。
    rin smile: 現在，我會先回頭，先問，然後，和大家一起走。走錯了，就牽著手走回來。
    yoruko smile: ……腳很痛的人在這裡。請走慢一點。
    rin smile: 嗯。會等妳。
    : 腳，不抖了。
    @ flag newjustice
    @ +yoruko 4
    @ +mio 4
    @ +akane 2
    @ +tsumugi 2
    @ +reina 2
    @ +ruri 2
- 「我不知道自己對不對。所以，請大家看著我。」
    rin sad: 我不知道。也許，又會做錯。所以，如果錯了，請告訴我。
    mio smile: 嗯。一直都在看喔。
    reina smirk: 放心。我挑毛病，是專業的。
    @ +mio 3
    @ +reina 3
- 「我沒有資格。但是，總要有人站出來。」
    rin cold: 我沒有資格。可是，由我一個人來扛的話……
    reina angry: 又來了！那個「一個人」！
    akane angry: 御堂！回頭看一下啦！
    : 我回過頭。大家的表情，都很生氣。
    rin sad: ……對不起。是我們。我們，要提出證據。
    @ +akane 3
    @ +reina 3
pa: ……允許。
pa: 第一問。規則不可違反。妳們有何依據，要求例外？
- 舉起赦免狀
    rin normal: 院長的赦免狀。寫著「由本院全體共同承擔」。
    pa: ……筆跡確認。月城。
    @ flag q1
- 舉起徽章
    rin normal: 我們集齊了三枚徽章！
    pa: 徽章，是開門的條件。不是免罪的理由。
    @ alert 1
    ruri normal: 赦免狀。在妳的口袋裡。
    rin shy: ……知道了啦。
pa: 第二問。被傷害的人，不會原諒。罪，因此無法消失。
- 看向夜子
    yoruko normal: ……我可以回答嗎。
    yoruko normal: 我還沒有原諒。可能，要花很久很久。
    @if w40
        yoruko normal: 但是那天，我也想幫忙的。所以我知道，她不是為了傷害誰才跑的。
        yoruko normal: 這和原諒，是兩件事。兩件，都是真的。
    yoruko smile: 但是，我想在外面，慢慢想這件事。不是在這裡。
    @ +yoruko 8
    @ flag q2
- 「她已經原諒我們了！」
    yoruko cold: 我沒有這麼說過喔。
    pa: 證詞矛盾。
    ~ ……我怎麼可以，替她決定。
    rin sad: 對不起，夜子。請妳，自己說。
    yoruko normal: ……還沒有原諒。但是，想在外面慢慢想。
    @ -yoruko 4
- 拿出五十三張明信片
    mio surprise: 凜……
    rin normal: 不被原諒，也一直道歉的人，就在這裡。五十三次。
    yoruko sad: ……從門縫塞進來的，我每一張都收著喔。
    mio cry: 咦……？我以為，妳都丟掉了……
    @ +mio 6
    @ +yoruko 6
    @ flag q2
pa: ……最後一問。
: 喇叭裡的聲音變了。不再是冰冷的宣告，而是一個老人，小心翼翼地在問。
pa: 罪，如果不能由一個人承擔。那麼，該怎麼辦？
~ 院長沒能回答的問題。
- 「七個人，一人一份。」
    rin normal: 七個人，一人一份。拿不動的時候，就換手。
    akane smile: 我力氣大，可以多拿一點！
    reina smirk: 逞強。一人一份，剛剛好。
    @ +mio 4
    @ +akane 3
    @ +reina 3
- 「不知道。所以，出去之後一起想。」
    rin normal: 不知道。我才十五歲。
    rin smile: 可是，有六個人可以一起想。
    tsumugi smile: 一定，會想出很多很多個版本的。
    @ +tsumugi 4
    @ +ruri 3
    @ +yoruko 3
- （握住身邊的人的手）
    : 我沒有回答。只是伸出手，握住了澪。澪握住了夜子。
    : 一個接一個，七個人連成了一排。
    @ +mio 6
    @ +yoruko 4
: 很長、很長的沉默。
pa: ……是嗎。
pa: 原來，是這麼簡單的事。
: 木槌自己倒了下來，裂成兩半。
pa: 判決。七名，全員釋放。
pa: 請敲響鐘塔的開籠鐘。敲七下。那樣，所有的鎖都會打開。
@ flag trial
@ open d_tower
@ bgm calm
akane shout: 贏了啊啊啊啊！！
: 歡呼聲裡，我回過頭。
: 澪的位置，是空的。
@ at mio 5,74
@ flag miogone
@ note 全員釋放。只要到鐘塔敲響七下「開籠鐘」，所有的鎖都會打開。……澪不見了。

# rope0 | obj c_rope | trial & !stopmio | rep
: 拉繩垂在眼前。旁邊，有人。
@ goto tower

# tower | sub
@ at mio 5,74
@ bgm sad
: 鐘塔裡，澪一個人站在配重桿的前面，兩隻手緊緊抓著它。
mio surprise: ……凜。
rin think: 妳在做什麼？
mio sad: 說明書上寫的。敲鐘的時候，要有人一直壓著這根桿子。
mio sad: 鐘響完，塔的門就會關上。壓著桿子的人……會來不及出去。
rin surprise: ……！
mio smile: 沒關係的。妳們先走，再找人來救我就好。只有一下下。
: 她笑著。左邊的袖口，被捏得皺成一團。
- 「妳在捏袖子。」
    mio surprise: ……啊。
    rin sad: 說好了吧。不准再一個人決定。
    @if promise
        rin cry: 勾過手指的。隔著那扇木格窗。
        mio cry: ……嗚。
        @ +mio 8
    @else
        mio cry: ……可是，這次真的沒有別的辦法……
        @ +mio 5
    rin normal: 有。
    @ goto tower2
- 「那我來壓。妳去敲鐘。」
    mio shout: 不要！那樣就沒有意義了！
    rin angry: 那妳壓就有意義嗎？！
    : 我們瞪著對方。然後，同時愣住了。
    mio smile: ……我們，在吵一樣的架呢。
    rin shy: ……笨死了，兩個人都是。
    @ +mio 7
    rin normal: 一定有兩個人都不用留下的辦法。
    @ goto tower2
- 「……拜託妳了。我一定會回來。」
    mio smile: 嗯。我會等妳。
    : 她點點頭，把臉轉開。
    - （轉身跑下樓）
        @ goto fin_lie
    - （……腳動不了）
        : 走到門口，我停了下來。
        ~ 「我會回來」。五十年前，一定也有人這樣說過。
        rin cry: ……不行。我做不到。
        rin cry: 我不要再有一天，是看不到妳的。
        mio cry: 凜……
        @ +mio 9
        @ goto tower2

# tower2 | sub
@ flag stopmio
~ 以前的我，會把她推開，自己去壓。那樣很帥氣，也很「對」。然後，換她一個人在外面哭。
rin shout: 大家——！！幫我！！把重的東西，全部搬上來！！
@ at akane 3,77
@ at reina 2,76
@ at tsumugi 4,78
@ at ruri 5,77
@ at yoruko 2,78
: 腳步聲從樓梯下面湧上來。
akane happy: 啞鈴！還有另一顆啞鈴！
reina angry: 我的皮箱！真皮的喔！要心懷感激！
tsumugi smile: 辭典、百科全書，還有……戀愛小說全集。
ruri normal: 販賣機的零錢箱。六公斤。
yoruko smile: 那麼，我放這個。
: 她把音樂盒輕輕放在最上面。
: 桿子慢慢地、慢慢地沉了下去。沒有任何人壓著它。
mio cry: ……下去了。
rin smile: 看吧。
rin smile: 一個人壓不動的東西，七個人的行李就夠了。
@ bgm heart
@ puzzle bell

# bell_ok | sub
@ flag b_done
: 第七聲鐘響，在山谷裡傳了很遠很遠。
: 不是喇叭放出來的。是真正的，鐘的聲音。
: 最高的窗打開了。雪停了。陽光照進來的時間，剛好是四點十七分。
: 樓下傳來喀、喀、喀的聲音。一扇接一扇，整座鳥籠的門，全都打開了。
pa: ……收容人數。
pa: 零名。
pa: 大門，於明日早晨開啟。今晚，請好好休息。
pa: 各位，辛苦了。
: 沙沙聲停止了。喇叭的燈，一盞一盞熄滅。
yoruko cry: ……晚安，外公。
ruri normal: 第三百六十六種。
@ fade
@ ch 5
@ goto c5

# rope1 | obj c_rope | b_done | rep
: 繩子還在微微搖晃。

# lever0 | obj c_lever | trial & b_done | rep
: 啞鈴、皮箱、辭典、零錢箱、音樂盒。七個人的重量。

# window1 | obj c_window | trial & b_done | rep
: 從最高的窗看出去，坡道上的櫻花開了一整排。

# r_yor | talk yoruko | ch==4 & seen_f2_in & !trial | once
yoruko think: 御堂同學。妳最近走路，都看著地板呢。
rin sad: ……我沒有臉看妳。
yoruko cold: 那樣，我很困擾。
rin surprise: ……
yoruko sad: 我掉下去的時候，妳沒有看我。現在，妳還是沒有看我。
yoruko sad: 妳一直在看的，是「做錯事的自己」。
: 她的話，輕輕的，卻像針一樣準。
yoruko normal: 先說清楚，我還沒有原諒妳。
yoruko normal: 所以，不准妳躲到「全部都是我的錯」裡面去。那裡面，又沒有我。
yoruko sad: 抬起頭來。看著我，好好地問。
- 「……腳，還會痛嗎？」
    yoruko surprise: ……
    yoruko sad: 會喔。上樓梯的時候。
    : 她笑了一下，眼眶卻紅了。
    yoruko cry: 兩年了。妳是第一個，問了以後，真的等我回答的人。
    @ +yoruko 8
- 「夜子。妳希望我怎麼做？」
    yoruko think: ……不知道。沒有人問過我。
    yoruko smile: 讓我想一想。想到之前，妳要一直抬著頭喔。
    rin normal: ……嗯。我等妳。
    @ +yoruko 8
~ 我看著她的眼睛。紫色的，有一點紅。睫毛很長。右邊的眼角，有一顆很小的痣。
~ 三十天了。我連她眼角有痣，都不知道。
~ 我一直以為，低著頭就是道歉。原來，我只是在看自己的鞋子。
@ flag r_yor
@if !w40
    ~ 我連那天她看見了什麼，都沒有問過。……她們每一個人，我都沒有問過。
    ~ 教室的黑板上，好像還有一小塊空白。
@ note 夜子說：她還沒有原諒我。所以，不准我躲到「全部都是我的錯」裡面去。

# r_mio | talk mio | ch==4 & p_done & !trial & mio>=45 | once
mio think: 凜。妳還記得嗎？小學二年級，我們走去隔壁鎮的那次。
rin think: ……去看煙火的那次？
mio smile: 嗯。妳說「跟在我後面就好」。然後，完全走錯了。走到天都黑了。
rin shy: 那種事，不要記得啦。
mio smile: 妳一邊哭，一邊說「不要怕」。可是，手一直沒有放開。
: 她停下腳步，轉過來看著我。
mio normal: 我會跟在妳後面，不是因為妳永遠是對的。
mio smile: 是因為，妳就算走錯了，也會牽著我，走回來。
@if soloend
    mio shy: 妳叫我不要跟的時候，我也沒有跟丟喔。
~ ……。
~ 這兩年，我弄丟的，到底是什麼呢。是「對」嗎？還是，回頭的方法。
- 「以後，走在我旁邊。」
    rin cry: 後面太遠了。走在我旁邊。走錯的時候，馬上告訴我。
    mio shy: ……嗯。我會很大聲地說。
    rin shy: 不用很大聲。
    @ +mio 6
- 「我的後面，拜託妳看著。」
    rin cry: 我看不到的地方，拜託妳。
    mio smile: 嗯。我最會看妳的背影了。看了九年喔。
    @ +mio 6
~ 我弄丟的，是回頭的方法。她替我保管了兩年。
~ 她沒有藏起來。她一直放在那裡，放在我身後三步的地方。只要我回頭，就看得見。
@ flag r_mio
@ note 澪說：她跟在我後面，不是因為我永遠是對的。是因為我走錯了，也會牽著她走回來。

# akane_c | talk akane | ch==4 | once
akane think: 吶，出去之後，我想去跟田徑社說「請讓我重新入社」。
rin surprise: 妳不是還沒入社嗎？
akane shy: 所以是「重新」開始的重新啦！
- 「我去看妳的第一場比賽。」
    akane surprise: 真的？！那我要跑第一！絕對！
    @ +akane 9
- 「不用跑第一也沒關係。」
    akane surprise: ……第一次有人這樣跟我說。
    akane shy: 那，跑到最後就好？
    rin smile: 嗯。跑到最後就好。
    @ +akane 11

# tsumugi_c | talk tsumugi | ch==4 | once
tsumugi smile: 御堂同學，院長室的書架上，有好多被撕下來的最後一頁。
tsumugi smile: 他全部都收著。每一頁，都夾著書名。
- 「我們把它們貼回去吧。」
    tsumugi happy: 嗯！我已經借了漿糊了！
    : 我們貼了七本。每一本，都是幸福的結局。
    @ +tsumugi 12
- 「妳看了嗎？」
    tsumugi shy: 沒有。……想和妳一起看。
    @ +tsumugi 9

# reina_c | talk reina | ch==4 | once
reina think: 父親一定氣瘋了吧。十天的研習，到現在都沒有回去。他大概，把整個外縣市都翻過來了。
reina sad: 不過，他擔心的大概是股價。
- 「我會擔心妳。」
    reina surprise: ……不要用那種表情，若無其事地說這種話。
    reina shy: 心臟，會不好。
    @ +reina 11
- 「那就告訴他，妳想要什麼。」
    reina sad: ……我想要什麼，連我自己都不知道。
    reina smile: 啊。奶茶。先從奶茶開始好了。
    @ +reina 10

# ruri_c | talk ruri | ch==4 | once
ruri think: 二樓的攝影機，全部是假的。只有外殼。
rin surprise: 為什麼要裝假的？
ruri smile: 大概是，想讓她們覺得有人在看著。又不想真的看。
ruri shy: ……溫柔得很笨拙。跟某個人一樣。
- 「妳在說誰？」
    ruri normal: 不知道。鏡子裡找找看。
    @ +ruri 10
- 「……我才沒有笨拙。」
    ruri happy: 自己承認了。
    @ +ruri 11

# yoruko_c | talk yoruko | ch==4 | once
yoruko sad: 御堂同學。出去之後，我會被抓走吧。
rin think: ……大概，會有很多很多人來問話。
yoruko smirk: 終於有很多人，願意聽我說話了呢。
- 「我會坐在妳旁邊。」
    yoruko surprise: ……
    yoruko cry: 妳這個人，真的……有夠麻煩。
    @ +yoruko 13
- 「好好說清楚。從頭開始，慢慢說。」
    yoruko normal: 嗯。這次，不用猜謎的方式。
    @ +yoruko 9

# mio_c | talk mio | ch==4 & !trial | once
mio think: 凜。如果，只是如果。真的要有一個人留下來的話……
- 「不准說下去。」
    rin angry: 不准說下去。
    mio sad: ……嗯。
    : 她低下頭。左手，捏住了袖口。
    ~ ……她在說謊。可是，說了什麼謊？
    @ +mio 3
- 「那我就把這裡拆了。」
    mio surprise: 咦？
    rin normal: 一片磚、一片磚地拆。反正我很有耐心。
    mio smile: ……騙人。妳等泡麵都等不了三分鐘。
    @ +mio 7

# o_c1 | obs yoruko+mio | ch==4 & c4done & seen_f2_in | once | 20,80;19,80
: 溫室的長椅旁，夜子和澪並排站著，看著玻璃外的雪。
yoruko normal: 妳每次來，都站在走廊的同一個地方。護士小姐還在地上貼了膠帶，寫「白瀨同學的位置」。
mio surprise: ……妳、妳知道？
yoruko sad: 我從門縫裡，看得見妳的鞋子。
yoruko sad: 我知道不是妳。可是我想，只要不說破，妳下個星期就還會來。
mio cry: ……
yoruko sad: 很狡猾吧。
mio cry: 不說破的話，我也可以，繼續去。
mio smile: ……我們，都很狡猾呢。
: 夜子笑了。不是平常那種笑容。
~ 兩個人的五十三個星期。我什麼都不知道。
@ +yoruko 6
@ +mio 4

# o_c2 | obs ruri+tsumugi | ch==4 & seen_f2_in | once | 28,68;27,68
: 舊教室的門縫裡，琉璃把頭靠在桌上，紬坐在旁邊念書給她聽。
tsumugi normal: 「……於是，公主對巨龍說，你的火，可以借我烤麵包嗎。」
ruri normal: 龍怎麼回答。
tsumugi smile: 還沒寫。妳覺得呢？
ruri think: ……「先問我想不想吃」。
tsumugi happy: 啊，這個好！我要寫進去！
ruri shy: ……版稅。
tsumugi smile: 用麵包付。
@ +ruri 4
@ +tsumugi 4

# c5 | sub
@ flag c5done
@ bgm calm
@ at rin 24,12
@ at mio 25,12
@ at yoruko 3,11
@ dress all s
: 那天晚上，誰都沒有回牢房。我們把棉被搬到大廳，七個人睡成歪歪扭扭的一排。
: 醒來的時候，陽光從打開的高窗照進來。第三十一天的早晨。
: 我們把橘色的臂章，一個一個解下來，放在大廳的柱子底下。
akane smile: 總覺得，手臂好輕喔。
reina normal: 留著當紀念也不錯。……才怪。
: 所有的門都開著。只剩下出口的大門，和那兩支隔得很遠的拉桿。
ruri normal: 最後一道，是手動的。
tsumugi smile: 要兩個人，同時拉。
: 大家不約而同地看向我。
rin surprise: ……為什麼看我？
akane happy: 當然是由妳決定，要跟誰一起拉啊！
~ 走出這扇門的方式，由我來選。
@ note 所有的鎖都開了，只剩下大門的兩支拉桿。想好要和誰、用什麼方式離開，就去大門。離開之前，也可以再和大家說說話。

# fin_stay | sub
@ fade
@ bgm sad
@ at rin 32,68
@ at mio 30,68
: 我把大家推出教室，從裡面鎖上了門。
mio cry: 凜！開門！凜！！
: 門板被敲得砰砰作響。七種腳步聲，最後變成了六種。
pa: ……確認。留下一名。其餘六名，釋放。
~ 這樣，就公平了。
: 窗外，六個小小的影子走下坡道。最後面的白色影子，一直一直回頭。
: 我舉起手揮了揮。這麼遠，她應該看不見。
: 牆上有一行舊舊的字。「忘了我，她就能往前走。」
: 我撿起粉筆，在底下加了一行。
~ 「騙人。」
@ end E11

# fin_forget | sub
@ fade
@ bgm sad
: 甜甜的味道。眼皮越來越重。
yoruko cry: 晚安，御堂凜。……這次，換我記得就好。
@ off all
@ dress all s
@ at rin 7,98
@ fade
: ……鬧鐘響了。
: 五月。早上六點半。窗外的櫻花開得很漂亮。
: 牆上的月曆，有一個月是空白的。
: 我燙好制服，提早十五分鐘到了校門口。
@ at mio 9,98
mio smile: 早安，凜。
rin smile: 早，澪。頭髮又睡翹了。
: 她和平常一樣走在我後面，小小聲地跟著。什麼都沒有變。
: ……沒有變嗎？
rin think: 澪，妳怎麼在哭？
mio smile: 沒有喔。……是花粉。
: 她捏著左邊的袖口。
~ 那個動作是什麼意思來著。……想不起來了。
@ end E12

# fin_lie | sub
@ fade
@ bgm sad
@ off all
@ dress all s
@ at rin 8,98
: 七聲鐘響。所有的門都開了。我們跑下坡道，跑進警察局，跑進學校，喊到聲音都啞了。
: 等到大人們終於趕到，已經是第二天早上。
: 鐘塔的門開著。裡面沒有人。
: 配重桿上，綁著一個藍色的御守。繡著「24」的那一個。
: 底下有一張明信片。
: 「凜。說謊是我最拿手的事。所以最後一個謊，也讓我來說。」
: 「我一點都不害怕。」
rin cry: ……騙子。
~ 我會找到妳。不管要找五十年，還是一百年。
: 口袋裡，兩個御守輕輕碰在一起。七月二十四日。
@ end E14

# fin_letters | sub
@ fade
@ at rin 5,11
@ at mio 5,12
@ at akane 7,10
@ at tsumugi 7,12
@ at reina 8,11
@ at ruri 8,13
@ at yoruko 6,10
@ bgm heart
: 書包裡，裝著五十三封信。好重。五十年的重量。
rin normal: 出去之前，我有話要對大家說。
rin normal: 國一那年，把夜子撞下樓梯的人，是我。這件事，我會用自己的名字說清楚。
rin normal: 以前的我，大概會說「我一個人去」。
rin smile: ……現在，我想先問大家。
rin normal: 還有一件事。有兩個人，等一個答案等了五十年。
rin smile: 我想把信，送到她們手上。……大家，可以陪我嗎？
akane happy: 還用問嗎！
reina smirk: 五十三封，一個人拿太重了。分我一點。
tsumugi smile: 這是，最重要的最後一頁呢。
ruri smile: 路線，已經查好了。
yoruko cry: ……外公沒做到的事，讓我也一起。
mio smile: 走吧，凜。
@ goto lever
# fin_letters2 | sub
@ open gate
@ fade
@ off all
@ dress all s
@ at rin 7,98
@ at mio 8,98
@ at yoruko 6,99
@ at akane 10,97
@ at tsumugi 5,97
@ at reina 9,99
@ at ruri 4,98
: 五月的山上，櫻花才剛剛開。坡道的兩邊，全是粉紅色的。
: 坡道的下面，站著一位白髮的女士。是校長。外套的扣子，扣錯了一格。
: 這一個月，她每天早上都站在校門口，等七個還沒來報到的新生。大人們，都往外縣市去找了。
: 昨天傍晚，她聽見了鐘聲。五十年來，那口鐘從來沒有響過。她以為，是自己老了，聽錯了。
: 一整夜，她都沒有睡。天一亮，就走了上來。
rin normal: 校長。……千鶴老師。
: 聽到那個名字的發音，她的眼睛慢慢睜大了。
: 我把信遞過去。五十三封，一封都沒有少。
rin normal: 這些信，沒有送到。所以小夜小姐一直以為，妳忘記她了。
rin normal: 她現在，在夏日祭典上賣蘋果糖。
: 櫻花落在信封上。她摀住嘴巴，很久很久，都說不出話來。
: 然後，那位嚴肅的校長，像十五歲的女孩子一樣，哭了出來。
mio cry: ……送到了。
rin smile: 嗯。送到了。
: 遠處傳來鐘聲。真正的學校的鐘聲。
: 開學典禮，遲到了五十年。但是，現在開始，也不晚。
@ end E13

# af_E3 | sub
@ dress rin y
@ dress mio y
@ at rin 22,99
@ bgm title
: 七月二十四日。夏日祭典。
: 我提早三十分鐘就到了。浴衣是新買的。絕對不是因為期待。
@ at mio 25,98
mio shy: 凜——！對不起，等很久了？
rin surprise: 沒、沒有。剛到。
: 藍色的浴衣。她把頭髮別了起來，露出耳朵。
~ …………。
mio shy: 很、很奇怪嗎？
- 「很好看。」
    rin shy: ……很好看。
    mio surprise: ……！
    : 她整張臉都紅了，連耳朵都是。頭髮別起來，藏不住。
- 「……袖子太長了。」
    rin shy: 袖子太長了。這樣，會牽不到手。
    mio surprise: 咦。……啊。
    : 她慌慌張張地把袖子往上拉，然後把手伸了過來。
: 蘋果糖的攤子前，排著長長的隊伍。
rin normal: 兩支……不，三支。
mio smile: 為什麼是三支？
rin shy: 妳會掉一支。
mio happy: 才不會！
: 她掉了。在走了十一步之後。
mio sad: ……
rin smile: 給妳。我的。
mio shy: ……那，一人一口。
: 第一發煙火升上了天空。她的眼睛裡，也開了一朵。
mio shy: 凜。明年也一起來好嗎？
rin smile: 明年，後年，大後年。
rin shy: ……五十年後也是。
: 她沒有回答。只是把我的手，握得更緊了一點。
: 那天晚上，我們做了新的御守。一紅一藍。
: 這一次，兩個上面都繡著一樣的字。

# af_E5 | sub
@ dress all s
@ at rin 9,97
@ at akane 5,98
@ bgm heart
: 秋天。縣大會，一年級女子組，一百公尺決賽。
: ……結束後的隔天早上。
akane happy: 凜——！再跑一次！最後一次！
rin angry: 「最後一次」已經說了六次了！
: 那條櫻花坡道，成了我們每天早上的跑道。葉子已經開始變黃了。
akane shy: 昨天的比賽啊，起跑的時候，我又聽到那個聲音了。
rin surprise: ……
akane smile: 可是呢，後面還有另一個聲音。「往這邊跑！」有夠大聲，全場都聽到了。
rin shy: ……忘掉。
akane happy: 才不要！我要記一輩子！
: 她從包包裡拿出獎牌。銅色的。第三名。
akane shy: 不是第一名，抱歉。
- 「妳跑到最後了。」
    akane surprise: ……
    akane cry: 嗯。我跑到最後了。
- 「在我這裡是第一名。」
    akane shout: 妳、妳不要突然講這種話啦！腳會軟掉！
: 她把獎牌掛在我的脖子上。還留著她的體溫。
akane shy: 終點線，以後都設在妳站的地方。可以嗎？
rin smile: 那我得找個好一點的位置。
akane happy: 不用找！妳站哪裡，我都跑得到！

# af_E6 | sub
@ dress all s
@ at rin 37,97
@ at tsumugi 38,97
@ bgm heart
: 放學後的教室。文藝社的社團教室，社員兩名。
tsumugi shy: 那個……校刊，印好了。
: 她把一本薄薄的冊子放在桌上。封面畫著一座鳥籠，門是開著的。
rin smile: 作者，一之瀨紬。
tsumugi shy: 請不要念出來！
: 我翻到最後一頁。空白的。
rin surprise: 結局呢？
tsumugi shy: ……作者說，她想和主角商量一下。
: 夕陽把她的眼鏡染成橘色，看不清楚表情。但是耳朵很紅。
- 「主角說，她想要續集。」
    tsumugi surprise: ……續、續集嗎？
    rin smile: 很長的那種。
    tsumugi happy: ……好。我會寫很久很久的。
- （拿起筆，在空白頁寫字）
    : 我寫了兩個字。「待續」。
    tsumugi cry: ……字好醜。
    rin angry: 喂。
    tsumugi happy: 是我看過，最好的一句話。
: 圖書證還夾在我的學生手冊裡。是她的。我的，在她那裡。
: 借書紀錄上，兩個名字整整齊齊地並排著，一直排到了最後一行。

# af_E7 | sub
@ dress all s
@ at rin 37,97
@ at reina 38,97
@ bgm heart
: 五月。家政教室裡飄著一股可疑的焦味。
reina angry: 為什麼會變成黑色的？！食譜上明明寫著「金黃色」！
rin normal: 妳把火開到最大了。
reina cold: 大火比較快。這是常識。
rin cold: 妳的常識，請重新學習。
: 她戴著有蕾絲的圍裙，鼻尖沾了麵粉。
reina shy: ……今天，紬會來吃。所以，不能失敗。
rin smile: 妳練習幾次了？
reina shy: 三次。
: 垃圾桶裡，躺著十一塊黑色的東西。
- 「我幫妳打蛋。」
    reina shy: ……謝謝。
    : 她說得很小聲，但是沒有停頓。像呼吸一樣。
    rin surprise: 變熟練了呢。
    reina shy: 每天都在練習。對著鏡子。
- 「第十二次一定會成功。」
    reina surprise: 妳數了？！
    reina shy: ……真是，討厭的人。
: 第十二塊，邊緣有點焦，中間有點塌。
: 紬吃了一口，過了很久才說：「很好吃。」
: 玲奈轉過身去，說麵粉跑進眼睛裡了。
: 我在三個杯子裡倒了奶茶。瓶子上的金色皇冠，在陽光下閃閃發亮。

# af_E8 | sub
@ dress all s
@ at rin 36,97
@ at ruri 37,97
@ bgm heart
: 暑假前一天。電腦教室的冷氣壞了。
ruri sad: 熱死了。……人類不適合夏天。
rin normal: 是妳說有東西要給我看的。
: 螢幕上是一個很簡單的網站。白色的背景，正中央只有一行字。
: 「真的嗎？」
ruri normal: 有人被放上奇怪影片的時候，可以寫信到這裡。
ruri normal: 我會去找原始檔。看看，有沒有被剪掉的部分。
rin surprise: 妳一個人做的？
ruri shy: ……嗯。管理員兩名。另一個，還沒答應。
: 她把鍵盤推過來。帳號欄裡，已經打好了「リン」。
- 「密碼呢？」
    ruri shy: 妳的生日。
    rin surprise: 妳怎麼會知道？
    ruri smile: 用問的。問了白瀨。……我有在練習，用問的。
- 「薪水呢？」
    ruri think: 能量飲料，一天一罐。
    rin cold: 妳戒掉那個。
    ruri happy: ……管理員好嚴格。
: 叮。收件匣跳出了第一封信。
: 我們對看了一眼，把椅子拉近。
rin smile: 第一句話，要回什麼？
ruri smile: 那還用說。
: 兩個人的手指，同時按下了同一個鍵。

# af_E9 | sub
@ dress all s
@ at rin 8,98
@ at yoruko 5,98
@ bgm heart
: 隔年的四月。櫻花坡道。
yoruko normal: 十七步。休息一下。
rin normal: 昨天是十五步。
yoruko smirk: 御堂凜教練，好嚴格呢。
: 復健的最後一個課題，是自己走完這條坡道。不用拐杖。
: 警察、律師、醫生。這一年，夜子對很多很多人說了話。每一次，我都坐在旁邊。
yoruko think: 吶。妳還在贖罪嗎？
- 「一開始是。」
    rin normal: 一開始，大概是吧。
    yoruko normal: 現在呢？
    rin shy: ……現在，只是想看妳走到上面。
    yoruko surprise: ……
    yoruko smile: 那我得走慢一點。走完，就沒有理由叫妳來了。
- 「早就不是了。」
    rin smile: 早就不是了。是習慣。
    yoruko smile: 習慣啊。……比贖罪，好聽多了。
: 十八步。十九步。她的影子搖搖晃晃，但是沒有停。
: 走到校門口的那一刻，她轉過頭來，滿頭大汗，頭髮亂七八糟。
yoruko happy: 御堂凜！我走到了！
~ 原來她是這樣笑的。
yoruko shy: ……還沒有完全原諒妳喔。
rin smile: 我知道。
yoruko smile: 所以，明天也要來。
: 她哼起了那首歌。前半段，和後半段，都有。

# af_E10 | sub
@ dress all s
@ at rin 37,97
@ at mio 38,97
@ at akane 40,97
@ at tsumugi 35,97
@ at reina 41,96
@ at ruri 34,97
@ at yoruko 42,97
@ bgm heart
: 六月。「鳥籠會」，第一次正式會議。
akane happy: 會長，御堂凜！全場一致通過！
rin angry: 等一下，我沒有答應！
reina cold: 舉手的有六個人。民主主義，節哀。
: 那之後，花了兩個月。
: 我們七個人，一起去道了歉，一起被罵，一起寫了好多好多張紙。
: 夜子每個星期要去和諮商師說話。她說，猜謎的習慣正在戒。
yoruko smirk: 今天的議題，猜猜看是什麼？
ruri normal: 沒戒掉。
yoruko shy: ……啊。
tsumugi smile: 今天的議題是，舊校舍的改建計畫。校長說，想聽聽我們的意見。
: 黑板上貼著一張設計圖。鐵欄杆全部拆掉。圖書室、溫室、音樂室留下來。
: 門口的牌子，還是空白的。
akane happy: 名字名字！要取什麼名字？
mio smile: 我有一個想法。
: 澪走到黑板前面，踮起腳尖，用粉筆寫下兩個字。
: 「鳥巢」。
mio shy: 籠子，是關起來的。巢，是可以回來的地方。
: 安靜了三秒。然後，大家同時舉起了手。
rin smile: ……全場一致通過。
: 窗外，雨停了。澪走回我身邊，手指在桌子底下，悄悄勾住了我的。
mio shy: 會長。散會之後，可以繞遠路回家嗎？
rin shy: ……准了。

# af_E13 | sub
@ dress all s
@ dress rin y
@ dress mio y
@ at rin 21,98
@ at mio 22,98
@ at yoruko 26,97
@ at akane 28,98
@ at tsumugi 27,99
@ at reina 25,99
@ at ruri 29,99
@ bgm title
: 七月二十四日。夏日祭典。
: 蘋果糖的攤子前面，今天沒有排隊。大家不知道為什麼，都自動讓開了一條路。
: 白髮的校長穿著淺紫色的浴衣，手裡抱著一個包袱，站在十步遠的地方。已經站了七分鐘。
akane think: 要、要推她一把嗎？
reina cold: 別多事。……再等三十秒。
: 攤子後面，老奶奶低著頭攪著糖漿，哼著那首歌。
: 前半段。然後，停住了。她總是想不起來後半段。
: 這時候，有人接了下去。
: 用顫抖的、走音的、六十多歲的聲音，把後半段唱完了。
: 攪拌的手停了。老奶奶慢慢地抬起頭。
: 五十年。
: 「……妳的頭髮，白了呢。」
: 「妳也是。」
: 「蘋果糖，要一支嗎？」
: 「……要兩支。有一個人，總是會弄掉。」
mio cry: ……
rin cry: ……
yoruko cry: 外公。看到了嗎。四點十七分的陽光，現在照進來了。
: 煙火升上天空。兩個六十多歲的女孩子，牽著手，抬著頭，張大了嘴巴。
mio shy: 凜。
rin normal: 嗯？
mio shy: 我們不要等五十年喔。
- 「一天都不等。」
    rin shy: 一天都不等。……我喜歡妳。
    mio surprise: ……！
    : 煙火的聲音很大。但是她聽見了。因為她哭著，笑了出來。
    mio cry: 我也是！從七月二十四日開始，每一天都是！
- （牽起她的手）
    : 我牽起她的手，舉得高高的，讓全世界都看得見。
    mio shy: 凜、凜！大家都在看！
    rin smile: 讓她們看。
akane shout: 看到了喔——！！
ruri normal: 已錄影。四十秒。一秒都不會剪。
: 人很多。我牽著澪往前走之前，先回頭看了一眼。大家都跟上了。
: 七個人的笑聲，和煙火一起，散在夏天的夜空裡。
: 鳥籠的故事，到這裡結束。
: 然後，故事外面的每一天，現在開始。
`;
Object.assign(ITEMS,{draw4:['四個人的畫','很舊的蠟筆畫。「我們四個人，逃出去了。」'],zkey:['零號牢房的鑰匙','生鏽的舊鑰匙，用紅線打了蝴蝶結。'],let1:['小夜的紙條','「月份在妳那裡，日子在我這裡。」'],let2:['五十三封信','千鶴寫給小夜的。沒有一封被拆開過。'],let3:['院長的信','寫給小夜，沒有寄出。'],let4:['院長的日誌','「規則，原來是膽小鬼用的盾牌。」'],sheet1:['樂譜（前半）','♪ Mi　Sol　La　Sol'],sheet2:['樂譜（後半）','♪ Mi　Re　Do　Re　Mi'],pardon:['赦免狀','「持有者之罪，由本院全體共同承擔。」']});
Object.assign(ENDINGS,{E11:['粉筆寫下的「騙人」','六個影子走下坡道，一個留在窗邊。'],E12:['溫柔的遺忘','月曆上，有一個月是空白的。'],E14:['最後一個謊','「我一點都不害怕。」'],E13:['五十三封信','遲到了五十年的開學典禮。']});
