/* 番外《七個人的七年》高中篇 第一章：晚了一個月的教室
   # id | 標題 | 條件      : 旁白   ~ 凜的內心   * 幕間獨白   ? 路人: 台詞   @ 指令 */
const CH1=String.raw`
# op_true | 開場：七個人一起
@ set gate day
@ who rin mio akane tsumugi reina ruri yoruko
@ bgm title
: 五月十一日，星期一。離開學典禮，已經過了三十三天。
: 校門口的櫻花掉光了，只剩下綠色的葉子。七個人站在門外，誰都沒有先踏進去。
akane think: 大家一起數，一、二、三，再進去？
reina cold: 妳是小學生嗎。
ruri normal: 我同意倒數。同時踏進去，就沒有人是第一個被看的。
~ 上一次走出一扇門，我先回頭看了大家。這一次是走進去。
rin normal: 那就一起。……一、二、
akane shout: 三！
: 七隻腳，踩過同一條線。有一隻慢了半拍，是夜子的左腳。沒有人回頭，可是大家都放慢了。

# op_one | 開場：先熟起來的人
@ set gate day
@ who rin one
@ bgm title
: 五月十一日，星期一。離開學典禮，已經過了三十三天。
one smile: 妳來了。……我等了一下下。
: {one}站在校門口。從舊校舍出來以後，我最常說話的人就是她。
rin normal: 其他人呢？
one think: 剛剛有看到。大家都站得很開，好像不知道能不能一起走。
~ 那三十天，我們明明在同一張桌子上吃飯。出來以後才發現，沒有桌子的時候，要怎麼靠近，沒有人教過。
@ who rin one mio akane tsumugi reina ruri yoruko
: 櫻花樹的後面，公車站牌的旁邊，圍牆的轉角。她們真的都在。
rin normal: 喂。……一起進去吧。
: 聲音有點小。可是六個人，都聽見了。

# op_see | 開場：學校見
@ set gate day
@ who rin mio
@ bgm calm
: 五月十一日，星期一。離開學典禮，已經過了三十三天。
: 那天在坡道上，我們說了「學校見」。然後，真的就只是在學校見到了。
mio normal: ……早。
rin normal: 早。
: 兩個人之間，隔著三步。她沒有走近，我也沒有。
~ 把我們關起來的牆，已經沒有了。剩下的這三步，是自己的。
rin think: ……一班，往哪邊走？
mio surprise: 那、那邊。二樓，走到底。
rin normal: 那妳帶路。
: 她眨了眨眼睛。然後，第一次走在我的前面。

# op_alone | 開場：空著的座位
@ set class day
@ who rin
@ bgm sad
: 五月十一日，星期一。我一個人走進校門，一個人找到教室，一個人坐下來。
~ 那天，我一個人從那扇門走出去。我告訴自己，我是去找人來幫忙的。
~ 後來大人真的來了，大家也都出來了。可是，我沒有等。
: 旁邊的座位空著。再旁邊的，也空著。
: 叩、叩。
@ who rin mio yoruko
: 有人用指節，敲了敲我的桌子。
mio normal: ……這裡，有人坐嗎？
yoruko smile: 我們，也是一班喔。
~ 我張開嘴巴。該說的那句話，已經放了好幾個星期，邊緣都磨圓了。
rin sad: 那天，我沒有等妳們。……對不起。
mio smile: 嗯。那今天放學，等我們一下。

# op_rin | 開場：來接人的六個人
@ set hall eve
@ who rin
@ bgm sad
: 五月十日，星期天。門已經開了很久。我還坐在七號牢房裡。
~ 總要有一個人留下來。規則是這樣寫的。所以我對她們說謊，說我隨後就到。
: 走廊上傳來腳步聲。很多，很亂，有一個跑得特別快。
@ who rin akane mio yoruko tsumugi reina ruri
akane shout: 找到了啦——！
reina angry: 「隨後就到」？妳的隨後，是二十四個小時嗎？
yoruko sad: 規則是我寫的。所以我知道，那一條根本就沒有用。……妳連問都沒有問我。
~ 我又替大家決定了。明明已經學過一次了。
mio normal: 凜。明天，要上學。
rin cry: ……嗯。
: 五月十一日，星期一。七個人一起走進了校門。我的書包，是紬前一天晚上幫我整理的。

# op_mio | 開場：來接人的六個人
@ set hall eve
@ who rin akane tsumugi reina ruri yoruko
@ bgm sad
: 五月十日，星期天。我們又回到了那扇門的前面。
~ 她說「我一點都不害怕」。她說的時候，袖子放在背後。我沒有看見她的手。
rin shout: 澪！
@ who rin mio yoruko akane
: 黑暗裡，有人抱著膝蓋坐著。她抬起頭的時候，我先看她的左手。袖口皺成一團。
mio cry: ……妳怎麼，回來了。
rin normal: 妳在捏袖子。
mio cry: ……
rin normal: 我那天就應該說的。對不起，晚了一天。
: 她伸出手。冰冰的，小小的。我把她拉起來，她站了三次才站穩。
: 五月十一日，星期一。七個人一起走進了校門。

# op_forget | 開場：空白的一個月
@ set gate day
@ who rin mio yoruko
@ bgm calm
: 五月十日，星期天。我的月曆上，有一個月是空白的。
: 校門口站著澪，還有一個我不認識的、紫色頭髮的女生。她抱著一個保溫瓶，抱得很緊。
yoruko sad: 我是月城夜子。……讓妳忘記的人，是我。
yoruko cry: 我以為，那樣比較溫柔。可是她們每個人都哭了。所以，我想還給妳。
: 她打開保溫瓶。是番茄湯。胡蘿蔔切得很整齊，番茄切得很小塊。
~ 我喝了一口。……我認得這個味道。我曾經蹲在一條很冷的走廊上，把它喝完。
rin cry: ……夜子。
yoruko cry: 嗯。
rin cry: 妳的腳，那天，晚上，還是很痛吧。
: 她把保溫瓶抱回懷裡，哭得像個小孩子。澪也是。
@ who rin mio akane tsumugi reina ruri yoruko
: 櫻花樹的後面，躲著四個人。茜第一個衝了出來。
: 五月十一日，星期一。七個人一起走進了校門。

# d1 | 第一天：自我介紹
@ set class day
@ who rin mio yoruko
: 一年一班。三十三個座位，有三個座位空了一個月。
: 我們走進去的時候，教室裡的聲音停了一下。像有人把收音機轉小，又很快地轉大。
? 女同學: ……就是她們？七個一起不見的那個？
? 男同學: 噓，聽得到啦。
: 導師把粉筆遞給我。
? 導師: 請妳們簡單介紹一下自己。不想說的，可以不用說。
~ 那天我背了一篇稿子。新生代表致詞，四百二十個字，一個字都沒有用到。
- 「我是御堂凜。請多指教。」
    rin normal: 我是御堂凜。晚了一個月。請多指教。
    : 很短。可是我說完以後，有抬起頭看大家。
    @ st word 1
- 「這一個月的事，以後會慢慢說。」
    rin normal: 我是御堂凜。這一個月去了哪裡，現在還沒辦法說完整。因為那不只是我一個人的事。
    rin normal: 等問過其他人，能說的部分，我會說。
    : 教室裡安靜了兩秒。最後一排，有人小聲地「喔」了一聲。
    @ st word 3
    @ ask 1
- 「三個人的份，我一起說。」
    rin normal: 我是御堂凜，這是白瀨澪，那是月城夜子。有什麼問題，都來問我。
    : 澪的嘴巴張開了一點點，又合起來。夜子歪著頭，笑了一下。
    ~ 說完才想到，她們可能也準備了自己的那一份。
    @ carry 1
    @ flag spoke_all
mio shy: 白、白瀨澪。……喜歡摺紙。
yoruko smile: 月城夜子。走路很慢，請不要等我。
rin normal: 要等。
yoruko surprise: ……那，請等我。
: 有幾個人笑了。不是壞的那種笑。

# d1_pm | 第一天：放學的樓梯口
@ set corr eve
@ who rin mio yoruko akane tsumugi reina ruri
: 放學的鐘聲響了。二樓的樓梯口，七個人不約而同地停了下來。
akane happy: 二班超熱鬧的！我交到四個朋友了！……其中兩個是紬幫我記名字的。
tsumugi shy: 因為茜同學一直叫人家「那個誰」。
reina cold: 三班？普通。有人問我是不是真的被綁架，我說，是住宿研習，非常高級的那種。
ruri normal: 她說完以後，有三個人問她住宿費多少。
reina angry: 那種事不用報告！
: 大家都笑了。笑完以後，忽然安靜下來。
~ 在裡面的時候，晚餐的鐘會響，大家就會坐到同一張桌子。現在，沒有鐘了。
tsumugi think: 那個……以後，要怎麼見面呢？
- 「開一個群組吧。」
    ruri normal: 建好了。四秒。
    rin surprise: 好快。
    ruri normal: 名稱欄是空的。需要討論。
    @ ask 1
- 「我來排時間表。星期一三五……」
    @if i_roster_bad
        : 我說到一半，自己停了下來。公布欄上那張被撕掉的值日表，好像還在眼前。
    @else
        : 我說到一半，自己停了下來。六個人都看著我，等我說完。
    rin sad: ……等一下。我又來了。
    yoruko smirk: 三十三天。進步了喔，這次只說到星期五。
    ruri normal: 替代方案。群組。建好了。
    @ carry 1
- （等一等，看有沒有人先開口）
    : 我沒有說話。過了一會兒，澪舉起手，舉得很低。
    mio shy: 群組……可以嗎？我想，晚上的時候，跟大家說晚安。
    ruri normal: 建好了。
    @ ask 2
    @ +mio 3
akane happy: 名字名字！叫「鳥籠」怎麼樣！
reina think: 品味真差。……不過，不會跟別的群組搞混。
: 手機震了一下。「早乙女茜 將群組名稱改為：鳥籠」。

# d2 | 第二天：看過影片的人
@ set class day
@ who rin mio yoruko
@ bgm tense
: 五月十四日，星期四。第二節下課，有兩個同學站到了我的桌子前面。
? 女同學: 御堂同學。我們國中不同校，可是……那支影片，我看過。
~ 十一秒。以為已經結束了，原來它只是在別人的手機裡睡著了。
? 女同學: 那個，在走廊抓著別人領子的，是妳吧。
: 旁邊的座位，夜子翻書的手停了下來。澪站了起來，又不知道要往哪裡走。
~ 我可以說出完整的四十秒。可是那四十秒裡，不只有我。
- 「是我。後面還有一段，是我把人撞傷了。」
    : 說出口的瞬間，教室安靜了。
    ? 女同學: 撞傷了……誰？
    : 我聽見旁邊的書，合起來的聲音。
    yoruko cold: 我。
    : 夜子站起來，慢慢地走出了教室。左腳拖在地上，聲音很清楚。
    ~ 我說的是真話。可是那個真話的一半，是她的。我沒有問她。
    @ flag told
    @ carry 1
    @ -yoruko 6
- 「是我。其他的，等我問過一個人再說。」
    ? 女同學: 問過一個人？
    rin normal: 影片裡還有別人。她願不願意被提起，不是我能決定的。
    : 旁邊，翻書的聲音又開始了。翻得比剛才慢。
    ? 女同學: ……這樣啊。抱歉，我只是想說，剪成那樣很奇怪。中間接不起來。
    ~ 我愣了一下。原來，也有人是這樣看的。
    @ ask 2
    @ st word 2
    @ +yoruko 6
- 「不記得了。」
    : 兩個人互相看了一眼，說了聲「打擾了」，就走回去了。
    mio sad: ……
    ~ 說謊的時候，我不會捏袖子。所以沒有人看得出來。除了我自己。
    @ flag lied
@ bgm calm

# d2_pm | 第二天：保健室後面的樓梯
@ set corr eve
@ who rin yoruko
: 放學以後，夜子一個人坐在樓梯的最下面一階，正在把左腳的鞋帶重新綁好。
@if told
    rin sad: 夜子。早上，對不起。
    yoruko cold: 妳道歉的速度變快了呢。
    yoruko sad: ……我不是在生氣妳說出來。我是在生氣，我還沒有想好要用什麼表情。
    rin normal: 下次，我會先問。
    yoruko think: 「下次」啊。這個詞，還滿新鮮的。
    @ +yoruko 4
@else
    @if lied
        yoruko think: 「不記得了」。……妳忘了喔？
        rin sad: 沒有。
        yoruko sad: 我知道。所以才問的。
        yoruko normal: 妳想保護我嗎，還是保護妳自己？
        rin sad: ……後面那個。比較多。
        yoruko smile: 老實說出來就不算太糟。一百分裡面，給妳四十。
        @ +yoruko 2
    @else
        yoruko think: 「等我問過一個人」。……那個人，是我嗎？
        rin normal: 是妳。
        yoruko shy: 害我一整天都在想，妳什麼時候會來問。數學課一個字都沒有聽進去。
        @ +yoruko 3
rin normal: 夜子。那四十秒，妳希望我怎麼說？
: 她綁好了鞋帶。又拆開，再綁了一次。
yoruko normal: 先不要說。等我想說的時候，我自己說。在那之前，有人問，妳就說「有一個人受傷了，她現在很好強」。
rin think: 要說好強嗎？
yoruko smirk: 要。那是重點。

# d3 | 第三天：道歉的順序
@ set hallroom day
@ who rin yoruko mio akane tsumugi reina ruri
@ bgm sad
: 五月二十日，星期三。學校的會議室。桌子的另一邊，坐著六個人的家長。
: 夜子站在最前面。她把一張寫滿字的紙攤開，手指按在第一行上，按到發白。
yoruko sad: 我是……月城夜子。把大家關起來的，是我。
: 沒有人說話。日光燈嗡嗡地響。
yoruko sad: 我……
: 聲音斷了。紙的邊緣，在輕輕地抖。
~ 我知道第二行寫什麼。昨天晚上她傳給我看過。我可以幫她念完。只要往前走兩步。
- （往前走，替她說下去）
    rin normal: 事情的起因，是我。兩年前，我——
    : 夜子回頭看我。那個眼神，我在食堂見過。
    yoruko sad: ……御堂同學。這一行，是我的。
    ~ 我停下來了。往前走的時候，我又沒有回頭看。
    rin sad: ……對不起。妳繼續。
    @ carry 2
    @ flag took_line
- （走到她旁邊，站著）
    : 我走過去，在她左邊站好。左腳的那一邊。
    : 我什麼都沒有說。過了一會兒，右邊也有人站過來。是澪。然後是茜，紬，琉璃。最後是玲奈，抱著手臂，好像只是剛好走過來。
    yoruko cry: ……我，騙了大家的家人十天。然後，讓他們找了二十天。對不起。
    @ ask 2
    @ +yoruko 5
- （在位子上，看著她點頭）
    : 她看見我了。我慢慢地，點了一次頭。
    : 她深深吸了一口氣，把紙翻過來蓋在桌上。沒有再看稿子。
    yoruko sad: 我騙了大家的家人十天。然後，讓他們找了二十天。對不起。
    @ +yoruko 4
    @ ask 1
: 夜子說了七分鐘。然後，輪到我們。每個人都說了自己的那一份。
: 紬的媽媽一直在哭。茜的爸爸站起來，又坐下去。澪的奶奶問，她們晚上有沒有蓋好被子。
: 最後面的位子，坐著一個穿西裝的人。他不是誰的爸爸。
? 律師: 九條家委託我轉達。小姐與本案無關，今後也請各位，不要再提起小姐的名字。
: 玲奈的手，在桌子底下握緊了。
reina cold: ……請你轉告父親。
reina angry: 起因是我。是我先欺負人的。這句話，我會用自己的名字說。每一次都會。
: 西裝的人在筆記本上寫了很久。玲奈的下巴抬得高高的。只有坐在旁邊的紬看見，她的膝蓋在抖。
: 紬把一條折好的手帕，推到她的手邊。

# d3_pm | 第三天：七罐飲料
@ set corr eve
@ who rin mio reina yoruko
@ bgm calm
: 會議室的門關上以後，走廊上只剩下販賣機的聲音。
reina think: 他們說，處分會再討論。諮商要繼續。反省文，每個人十張。
ruri normal: 合計七十張。以平均速度，需要九小時二十分。
akane cry: 十張！我連讀書心得都只寫過兩張！
: 我把口袋裡的零錢全部拿出來。剛好夠買七罐。
@ yen -700
yoruko sad: ……我也有嗎？
rin normal: 為什麼會沒有？
: 她把番茄汁拿在手裡，看了好久。
yoruko cry: 他們沒有原諒我。
rin normal: 嗯。
yoruko sad: 可是，紬的媽媽問我，腳會不會痛。……為什麼啊。明明很生氣，為什麼還要問那種事。
~ 我想起玲奈把番茄切成小塊的那雙手。想起我自己，在走廊上喝完的那碗湯。
rin normal: 我也還不知道。

# d4 | 第四天：期中考
@ set class day
@ who rin mio yoruko
@ bgm tense
: 五月二十七日，星期三。期中考。
: 我們少上了一個月的課。導師說可以補考，但是夜子舉起手說，想跟大家一起考。
@if study>=14
    : 考卷翻過來。第一題，會。第二題，也會。
    ~ 筆尖自己往前走。圖書室裡背過的那些頁數，一頁一頁地回來了。
    @ st word 1
    @ flag exam_a
@else
    @if study>=8
        : 考卷翻過來。會的，和不會的，剛好一半一半。
        ~ 不會的地方，我沒有亂寫。留了一個空格。以前的我，會很討厭那個空格。
        @ flag exam_b
    @else
        : 考卷翻過來。我看著第一題，看了很久。
        ~ 完全不會。原來「完全不會」是這種感覺啊。好像站在一間沒有門的房間裡。
        @ flag exam_c
: 鐘聲響了。隔壁的夜子，把考卷翻過去蓋好，整個人趴在桌子上。
yoruko cry: 二次函數……是壞人。
mio smile: 我也這麼覺得。

# d4_pm | 第四天：互相對答案
@ set library eve
@ who rin mio akane tsumugi reina ruri yoruko
@ bgm calm
: 放學後的圖書室。七個人把考卷攤在同一張桌子上。
@if exam_a
    akane surprise: 御堂好厲害！八十八分！
    rin normal: 茜呢？
    akane shy: ……我們來聊體育吧。
@else
    @if exam_b
        reina think: 六十三分。……普通。
        rin normal: 普通很好。我很久沒有普通過了。
        reina surprise: 妳是在說什麼啊。
    @else
        akane surprise: 御堂，三十一分……？
        rin sad: 嗯。
        akane happy: 我三十二分！贏了！
        ~ 奇怪。考成這樣，我居然笑了出來。
ruri normal: 平均分數，計算完成。七個人合起來，五十八點四分。
tsumugi smile: 合起來，就及格了呢。……如果及格是五十五分的話。
yoruko think: 吶，補課的時候，我發現一件事。大家不會的地方，都不一樣。
: 真的。茜會的歷史，是玲奈空白的那一頁。琉璃的數學，夜子的國文，紬的古文。
- 「那，來輪流當老師吧。」
    rin normal: 七堂課。像那時候一樣。
    tsumugi happy: 那時候的黑板，是綠色的呢！
    @ ask 1
    @ all 2
    @ flag seven_class
- 「我幫大家每人整理一份。」
    : 我已經拿出了筆記本。七份，三天，應該做得完。
    mio normal: 凜。
    : 澪把手，輕輕地放在我的筆記本上。沒有用力。
    mio normal: 那樣的話，凜會變成只有晚上才睡三個小時的人。
    ruri normal: 估計兩小時四十分。
    ~ 她以前，會在半夜偷偷幫我做完。現在，她會說出來。
    rin sad: ……那，兩份就好。剩下的，大家分。
    @ carry 2
    @ +mio 3

# d5 | 第五天：交棒
@ set field day
@ who rin akane mio yoruko
@ bgm title
: 六月二日，星期二。班際接力賽。
: 操場上拉起了彩色的旗子。茜在起跑線旁邊跳來跳去，像一顆紅色的彈力球。
akane happy: 御堂！妳是一班的第三棒對吧！我是二班的第三棒！對手！
rin normal: 不會讓妳的。
akane happy: 就是要這樣！
: 一班的第四棒請假了。體育股長拿著名單，急得團團轉。
? 體育股長: 有沒有人可以幫忙跑最後一棒？誰都可以！
mio think: ……
: 澪的手，在身體旁邊動了一下。只動了一下。
- 「澪。妳想跑嗎？」
    mio surprise: 我、我跑得很慢喔。
    rin normal: 我知道。我是問妳，想不想。
    : 她看著自己的鞋子。白色的，鞋帶綁得很整齊。
    mio shy: ……想。
    @ flag mio_run
    @ ask 2
    @ +mio 6
- 「我跑兩棒。」
    ? 體育股長: 可以嗎？真是幫大忙了！
    : 澪把剛才動過的那隻手，放到了背後。
    ~ 我好像漏看了什麼。可是槍聲快響了。
    @ carry 2
    @ hp -15
- 「誰想跑？不用跑得快。」
    : 我對著全班問。過了幾秒，有兩隻手舉起來。一隻是早上問我影片的那個女生，一隻是澪。
    ? 女同學: 白瀨同學先舉的。讓她跑吧，我幫她加油。
    @ flag mio_run
    @ ask 1
    @ +mio 4
    @ st word 1
: 砰！
@ relay
@if relay_ok
    : 棒子落進手心的那一刻，剛剛好。沒有慢，也沒有急。
@else
    : 棒子差一點掉了。我把它抓住，重新握緊。
    akane shout: 沒關係——！繼續跑——！
    ~ 對手在幫我加油。真是的。
@if mio_run
    : 我看見澪站在前面，手往後伸，整個人都在發抖。
    rin shout: 澪！
    mio shout: 嗯！
    : 她跑出去了。很慢，姿勢也很奇怪，頭髮一晃一晃的。
    ~ 以前都是我走在前面。我第一次，這麼清楚地看著她往前跑的背影。
    : 第五名。六班裡面的第五名。澪跌坐在終點線後面，喘到說不出話。可是她在笑。
    mio happy: 凜……我、我超過了一個人……！
@else
    : 我跑完了第三棒，又跑了第四棒。腿像灌了水泥。
    : 第三名。大家拍著我的背。澪抱著我的外套，站在白線的外面。
    mio smile: 好厲害，凜。
    ~ 她是真的在稱讚我。可是她的鞋帶，為什麼重新綁過了呢。
: 二班是第一名。茜衝過終點以後，沒有停下來，又多跑了半圈，跑到操場的另一邊。
: 那裡，有一個田徑社的學姊，正在收欄架。

# d5_pm | 第五天：三碗拉麵
@ set ramen eve
@ who rin akane mio tsumugi reina ruri yoruko
@ bgm calm
: 車站後面的拉麵店。七個人擠在六個人的位子上。
akane happy: 出去以後要吃三碗！我說過的！今天就是那一天！
@if yen>=4200
    - 「今天我請客。」（4200 圓）
        @ yen -4200
        akane cry: 御堂……！我要一輩子跟著妳……！
        rin normal: 不用一輩子。
        reina think: 下次換我。不要誤會，九條家不欠人情。……是我不欠人情。
        @ all 2
        @ flag treat
    - 「各付各的，加蛋的猜拳。」
        : 猜了十一次才決定。琉璃贏走了三顆蛋，因為她記得每個人出拳的順序。
        ruri happy: 資料，就是力量。
        @ +ruri 3
@else
    : 大家把錢包倒在桌上，一枚一枚地數。
    : 猜拳決定加蛋的人，猜了十一次。琉璃贏走了三顆，因為她記得每個人出拳的順序。
    ruri happy: 資料，就是力量。
    @ +ruri 2
akane think: 那個啊。我跟田徑社的學姊說了。
: 茜把筷子放下來。麵的熱氣，在她的臉前面飄。
akane sad: 我說，國中的時候我退社了，因為我覺得，我不可以再跑了。
akane sad: 可是我想跑。所以，請讓我從撿球開始。
tsumugi think: 田徑社，有球嗎？
akane surprise: ……咦？
yoruko smirk: 鉛球。很重喔。
akane happy: 那我就撿鉛球！
: 大家笑到店長從廚房探出頭來。茜笑得最大聲。笑完以後，她用袖子擦了一下眼睛，說是胡椒。

# d6 | 第六天：設計圖
@ set office day
@ who rin mio yoruko chizuru
@ bgm calm
: 六月五日，星期五。校長室。白頭髮梳得整整齊齊的校長，把一張很大的圖攤在桌上。
chizuru normal: 山上的舊校舍，要改建了。
: 圖上是我們認識的地方。中央大廳，圖書室，鐘塔。有些線是黑的，有些線是紅的。
chizuru normal: 紅色的，是打算拆掉的部分。
~ 牢房，全部是紅色的。
yoruko sad: ……外公的鐘呢？
chizuru sad: 還沒有決定。所以才請妳們來。
chizuru normal: 理事會裡，有人說應該全部拆掉，不要留下不好的回憶。也有人說，忘記才是最不好的。
chizuru normal: 我在那裡，弄丟過一個朋友五十年。所以，我的意見不算公平。我想聽聽，住過那裡的人怎麼想。
- 「有些地方，我想留下來。」
    rin normal: 牆上的字。零號牢房的。如果拆掉，就沒有人知道有人在那裡等過了。
    chizuru sad: ……是啊。
    : 校長把手，放在圖上的某一個小格子上。放了很久。
    @ keep 2
    @ flag say_keep
- 「我希望那些欄杆，一根都不要留。」
    rin normal: 以後會有別的學生在那裡上課。我不想讓她們從欄杆中間看出去。
    yoruko think: ……
    : 夜子沒有反對，也沒有點頭。她在看那條代表鐘塔的線。
    @ keep -2
    @ flag say_tear
- 「我想先回去問大家。」
    chizuru smile: 好。不急。工程要到明年才會開始。
    chizuru normal: 我以前，也應該這樣說的。「讓我先問問她」。
    @ ask 2
    @ flag say_ask
chizuru normal: 可以的話，組一個社團吧。學生的意見，要有一個名字，理事會才聽得見。

# d6_pm | 第六天：全場一致
@ set club eve
@ who rin akane tsumugi reina mio ruri yoruko
@ bgm heart
: 舊社團大樓的三樓，走廊最裡面。校長借給我們的，是一間沒有人用的準備室。
: 七把椅子，顏色都不一樣。是大家從各個地方搬來的。
tsumugi smile: 社團申請書，我寫好了。只剩下兩格。社團名稱，和社長。
akane happy: 名稱是「鳥籠會」！群組就叫鳥籠嘛！
reina cold: 妳就不能多想三秒嗎。……算了，反正我也習慣了。
ruri normal: 社長。候選人，一名。
: 六個人，同時看著我。
rin surprise: 等一下。
yoruko smile: 贊成的人，舉手。
: 六隻手。連玲奈都舉了，舉得很不甘願，可是舉得很高。
~ 這種感覺，我記得。有人看著我，等我說「好，走」。胸口會熱起來，背會挺直。
~ 然後，我就會開始一個人走得很快。
@if carry>=5
    ~ 這一個月，我又扛了好多東西。澪已經拉過我的袖子好幾次了。
- 「我當。所有事情都交給我。」
    : 大家鬆了一口氣。只有澪沒有。
    mio think: ……凜。
    rin normal: 嗯？
    mio normal: 沒事。……不對。有事。
    : 她放開了袖口。
    mio normal: 我想當副社長。凜搬不動的時候，我要第一個知道。
    @ carry 2
    @ flag pres_all
    @ +mio 3
- 「我當。可是，每一件事都要有兩個人。」
    rin normal: 我會想要一個人做完。我自己知道。所以，請妳們規定我。
    ruri normal: 新增規則第一條。社長不得單獨作業。違反者……
    akane happy: 請吃拉麵！
    : 紬把那一條，用很漂亮的字寫在申請書的背面。
    @ ask 2
    @ flag pres_two
    @ all 2
- 「讓我想一個晚上。」
    reina surprise: 想？妳？
    rin normal: 妳們選了我，我很高興。可是高興的時候做的決定，我想再看一次。
    yoruko smile: 好啊。申請書又不會長腳跑掉。
    : 隔天早上，我在那一格裡，寫下了自己的名字。寫得比平常小一點，讓旁邊留下位置。
    @ ask 1
    @ flag pres_wait
    @ st word 2
: 窗戶打開著。從這裡看得見山，看得見山上那座舊校舍的鐘塔。
: 指針還停在四點十七分。鐘塔的影子，慢慢地爬過了操場。
yoruko think: 吶。那座鐘，修好了要讓它走嗎？還是，停在那裡就好？
: 沒有人馬上回答。
rin normal: ……下次開會的議題，就是這個吧。
@ chapter

# am_focus | 上課：專心聽
@ set class day
@ who rin
~ 黑板上的字，一行一行地抄下來。少掉的那一個月，要從哪裡開始補才好呢。
: 老師說到一半，看了我一眼，把剛才那一段又講了一次。講得慢一點。
@ st study 2
@ hp -8

# am_focus2 | 上課：專心聽
@ set class day
@ who rin
: 今天的進度，剛好接上了昨天自己念的地方。
~ 接起來的時候，會有一個很小的「喀」。跟抓到犯人的那種不一樣。這個，不會傷到誰。
@ st study 3
@ hp -8

# am_help | 上課：分組討論
@ set class day
@ who rin mio yoruko
: 分組討論。我們三個人，加上前面兩個不太熟的同學。
yoruko think: 這一題，我覺得答案是「看情況」。
? 男同學: 可以這樣回答嗎？
yoruko smile: 老師沒有說不行喔。
: 我本來要說「不行」。忍住了。結果老師說，這是今天最好的答案。
@ st word 2
@ st study 1
@ +yoruko 2
@ hp -6

# am_help2 | 上課：分組討論
@ set class day
@ who rin mio
? 女同學: 白瀨同學的筆記，好漂亮。可以借我看嗎？
mio surprise: 可、可以……！
: 她把筆記本遞出去以後，偷偷看了我一眼。
mio shy: ……第一次，有人跟我借東西。
@ st word 1
@ st study 1
@ +mio 3
@ hp -6

# am_nap | 上課：補眠
@ set class day
@ who rin yoruko
: 眼皮越來越重。課本上的字，開始排隊走路。
: 醒來的時候，桌上多了一張紙條。「妳說了三次『不行』和一次『番茄』。夜子」
~ ……我夢到什麼了？
@ hp 14

# am_nap2 | 上課：補眠
@ set class day
@ who rin mio
: 我睡著了。整整一節課。
mio normal: 老師有看過來。我說，凜在用力思考。
rin surprise: 妳說謊了？
mio shy: ……只有袖子，一點點。
@ hp 14
@ +mio 1

# am_write | 上課：在筆記的角落寫字
@ set class day
@ who rin
: 筆記本的角落，我試著寫反省文的第一句話。
: 「我以為」。劃掉。「那個時候」。劃掉。「我沒有回頭看。」
~ 最短的那一句，留了下來。
@ st word 3
@ hp -4

# am_write2 | 上課：在筆記的角落寫字
@ set class day
@ who rin
: 我在筆記本的角落，列出六個人的名字。旁邊寫上，今天想問她們的一件事。
: 茜：膝蓋的瘀青怎麼來的。琉璃：有沒有吃早餐。玲奈：昨天的電話。
~ 寫下來才發現，每一件，我都還不知道答案。
@ st word 2
@ ask 1
@ hp -4

# pm_ramen | 打工：拉麵店
@ set ramen eve
@ who rin akane
: 「歡迎光臨！」茜的聲音，大到門口的風鈴都在響。
akane happy: 三號桌，叉燒麵、加蛋、麵硬一點！五號桌……五號桌點了什麼？
rin normal: 味噌，兩碗。小孩的那碗不要蔥。
akane surprise: 御堂好厲害！妳是琉璃嗎！
: 店長說，下次還可以再來。手上的味道，洗了三次才洗掉。
@ yen 1200
@ hp -20
@ st body 1
@ +akane 4

# pm_ramen2 | 打工：拉麵店
@ set ramen eve
@ who rin akane
: 今天客人很少。茜用抹布擦著同一張桌子，已經擦了五分鐘。
akane think: 御堂。跑步的時候，我以前都看前面那個人的背。
akane sad: 因為，看旁邊的話，就會想起來。我旁邊本來站著誰，發生了什麼事。
rin normal: 現在呢？
akane normal: 現在……會看一下下。然後再往前。
: 她把桌子擦完了。亮得可以照出兩個人的臉。
@ yen 1200
@ hp -18
@ st body 1
@ +akane 5

# pm_ramen3 | 打工：拉麵店
@ set ramen eve
@ who rin akane
: 我打破了一個碗。啪的一聲，整間店都安靜了。
rin sad: 對不起！是我打破的。
: 店長揮揮手，說沒關係。茜蹲下來，跟我一起撿碎片。
akane think: 欸，御堂。那個時候的碗，還記得嗎？
rin normal: 記得。
akane smile: 妳剛剛說「是我打破的」，說得好快喔。……好帥。
@ yen 1000
@ hp -18
@ +akane 4
@ st word 1

# pm_book | 打工：舊書店
@ set books eve
@ who rin tsumugi
: 舊書店的角落，紬坐在小凳子上，把書一本一本地擦乾淨。
tsumugi smile: 這一本，扉頁有人寫字。「給明年的自己」。
rin think: 明年的那個人，有看到嗎？
tsumugi think: 不知道呢。可是，書被賣到這裡來了。……也許是，看完以後，覺得可以交給別人了。
: 整個下午只來了三個客人。其中一個，是來躲雨的貓。
@ yen 900
@ hp -10
@ st study 1
@ +tsumugi 4

# pm_book2 | 打工：舊書店
@ set books eve
@ who rin tsumugi
: 紬在櫃台後面寫東西。看見我，用手蓋住了一半。
tsumugi shy: 我想把那三十天，寫下來。
tsumugi sad: 可是寫到第二天，就停住了。那個碗的事。
@if i_bowl_rei
    tsumugi sad: 寫出來的話，大家就會知道，玲奈同學被……
    rin normal: 被我冤枉了。
    tsumugi sad: ……嗯。
    rin normal: 那一段，妳可以寫。寫得難看一點也沒關係。
@else
    tsumugi sad: 打破碗的是我。替我瞞著的，是玲奈同學。她一定不想被寫成好人。
    rin think: 這個，要問她本人。
    tsumugi shy: ……說得也是。
    rin normal: 我的部分，妳可以寫。寫得難看一點也沒關係。
: 她把手移開了一點點。紙上，有好幾個塗黑的地方。
tsumugi think: 御堂同學的部分，問過了。……還有五個人。
@ yen 900
@ hp -10
@ st word 1
@ +tsumugi 6
@ flag book_ask

# pm_book3 | 打工：舊書店
@ set books eve
@ who rin tsumugi reina
: 門上的鈴鐺響了。玲奈站在門口，好像沒有想到我們會在這裡。
reina cold: 我、我只是路過。
tsumugi normal: ……歡迎光臨。
: 她在書架前面走了兩圈，拿了一本，放到櫃台上。是紬昨天擺在最外面的那一本。
reina shy: 這本。……是誰選來放在那裡的？
tsumugi shy: 是、是我。
reina normal: 哼。眼光還可以。
: 門關上以後，紬把那枚硬幣，在手心裡放了很久才收進抽屜。
@ yen 900
@ hp -10
@ +tsumugi 3
@ +reina 3

# pm_rehab | 打工：復健中心櫃台
@ set rehab eve
@ who rin yoruko
: 櫃台的工作是收掛號證，還有把毛巾折好。第二十六號，月城夜子小姐。
yoruko surprise: ……為什麼妳會坐在那裡。
rin normal: 打工。時薪一千。
yoruko think: 騙人。妳是來看我出糗的。
rin normal: 要我轉過去嗎？
: 她想了一下。
yoruko normal: 不用。……毛巾，折漂亮一點。
@ yen 1000
@ hp -12
@ +yoruko 4

# pm_rehab2 | 打工：復健中心櫃台
@ set rehab eve
@ who rin yoruko
: 平衡桿的那一邊，夜子走了十二步，停下來，坐在地板上。
yoruko cold: 上個星期，走了二十步。
~ 我想說「沒關係，慢慢來」。可是她的臉上寫著，今天已經聽過五次了。
- 「退步了呢。」
    yoruko surprise: ……妳這個人，真的很不會安慰人耶。
    : 她說完，自己笑了出來。然後扶著桿子，又站了起來。
    yoruko smile: 十三。……十四。
    @ +yoruko 5
- （在旁邊坐下來）
    : 我也坐到地板上。地板有點冰。
    yoruko sad: 妳不用上班嗎？
    rin normal: 毛巾折完了。
    : 我們看著窗外。有一個老爺爺，用助行器走過了整條走廊。夜子一直看到他轉彎。
    @ +yoruko 5
@ yen 1000
@ hp -10

# pm_rehab3 | 打工：復健中心櫃台
@ set rehab eve
@ who rin yoruko
: 有個小學生坐在等候區，腳上打著石膏，一直在哭。
yoruko think: 小妹妹。要不要聽鬼故事？
rin surprise: 不要吧。
yoruko smile: 從前從前，有一個女鬼，她的腳痛痛的，所以抓人的時候，總是追不上。
: 小學生不哭了。
yoruko smile: 後來，大家都停下來等她。女鬼覺得，好丟臉喔。只好改行，賣番茄湯。
: 那個小妹妹，笑到石膏敲到了椅子。
@ yen 1000
@ hp -10
@ +yoruko 6
@ flag ghost_story

# pm_lib | 圖書室：念書
@ set library eve
@ who rin mio
: 對面的座位，澪也在念書。翻頁的聲音，兩個人的，輪流響。
mio think: 凜。這一題。
rin normal: 嗯。先把括號打開。
mio normal: ……不是。我是要說，這一題，妳寫錯了。
: 我看了一下。真的錯了。她的臉，比我還紅。
@ st study 3
@ hp -10
@ +mio 3

# pm_lib2 | 圖書室：念書
@ set library eve
@ who rin mio
: 志願調查的預備單。才一年級，只是參考用的。
: 澪的那一張，寫著「和凜一樣」。被老師用紅筆圈起來，打了一個問號。
mio shy: 老、老師說，要寫自己的。
rin think: 澪想做什麼？
: 她想了好久。久到圖書室的燈，自動關掉了一半。
mio sad: ……不知道。沒有人問過，我也沒有想過。
~ 我也沒有問過。認識十年了。
rin normal: 那先空著吧。不急。
@ st study 2
@ hp -8
@ +mio 5
@ flag mio_blank

# pm_lib3 | 圖書室：念書
@ set library eve
@ who rin ruri
: 角落的座位上，堆著一座用參考書蓋成的城堡。裡面有人在睡覺。
ruri blink: ……三十七頁。
rin surprise: 醒著啊？
ruri normal: 半睡。妳剛才那一題，答案在三十七頁。
: 翻開。真的在。
ruri think: 御堂凜。妳念書的時候，會用筆敲桌子。每十一秒一次。
rin think: 很吵嗎？
ruri shy: ……不會。很好睡。
@ st study 3
@ hp -8
@ +ruri 4

# pm_dojo | 道場：揮竹刀
@ set dojo eve
@ who rin
: 一個月沒有來，竹刀變重了。五百下，在第兩百七十下的時候，手停了下來。
~ 以前我會咬著牙做完。做完以後，覺得自己又正確了一點。
~ 今天，我在兩百七十下的地方坐下來，喝水。天花板的木紋，我第一次看見。
@ st body 3
@ hp -16

# pm_dojo2 | 道場：揮竹刀
@ set dojo eve
@ who rin akane
: 揮到一半，有人在門口探頭。
akane happy: 御堂在這裡！聽說道場的地板很好滑！
rin normal: 那是用來練習的，不是用來滑的。
: 三分鐘以後，我們兩個人穿著襪子，從道場的這一頭，滑到了那一頭。
: 師父站在門口。我們各揮了一百下。
@ st body 3
@ hp -18
@ +akane 4

# pm_walk | 閒晃：河堤
@ set river eve
@ who rin ruri
: 河堤上，琉璃躺在草地上，把手機舉在臉的正上方。
rin normal: 在拍什麼？
ruri normal: 雲。四十七分鐘。沒有剪輯。
: 我在旁邊躺下來。螢幕裡的雲，和天空裡的雲，一樣慢。
ruri think: 沒有發生任何事。以前，我會刪掉。
rin normal: 現在呢？
ruri normal: 存檔。檔名：「星期四，沒有事」。
@ hp 8
@ +ruri 5

# pm_walk2 | 閒晃：商店街
@ set street eve
@ who rin reina
: 商店街的公布欄前面，玲奈戴著墨鏡，正在看徵人廣告。非常認真。
rin normal: 玲奈？
reina surprise: 妳、妳認錯人了！
rin normal: 捲捲的頭髮，露在外面。
reina angry: ……父親把我的卡停了。他說，等我「想清楚」。
reina think: 時薪一千，是多少？可以買什麼？
rin normal: 拉麵，一碗。加蛋。
reina surprise: 站一個小時，才一碗？
: 她把墨鏡拿下來，把那張廣告從頭到尾又看了一次。
@ hp 4
@ +reina 5
@ flag reina_job

# pm_walk3 | 閒晃：車站
@ set street eve
@ who rin reina ruri
: 夾娃娃機的前面，玲奈的臉貼在玻璃上。
reina angry: 又掉了！這台機器是不是故意的！
ruri normal: 爪子的力道，每二十次變強一次。目前，第十六次。
: 我們三個人，盯著別人夾了四次。然後琉璃投了一枚硬幣。
: 掉下來的，是一隻表情很臭的貓。
ruri normal: 給妳。跟妳很像。
reina shy: 哪裡像了！……我、我就收下了。
@ hp 6
@ yen -100
@ +reina 3
@ +ruri 3

# pm_walk4 | 閒晃：河堤
@ set river eve
@ who rin tsumugi mio
: 紬和澪坐在河堤的階梯上，一個在寫字，一個在摺紙。
mio smile: 凜，過來這邊。風很舒服。
: 我坐在她們中間。沒有要做的事，沒有要解的題目。
tsumugi think: 御堂同學，現在在想什麼？
rin think: ……在想，晚餐。
tsumugi happy: 記下來了。「御堂同學，在想晚餐。」
@ hp 10
@ +tsumugi 3
@ +mio 3

# nt_study | 晚上：念書
@ set room night
@ who rin
: 檯燈底下，把今天不懂的地方，一題一題地重寫。
~ 寫到最後一題的時候，窗外的燈已經都關了。
@ st study 2
@ hp 4

# nt_sleep | 晚上：早點睡
@ set room night
@ who rin
: 九點就躺下來了。被子有太陽的味道。
~ 旁邊沒有別人的呼吸聲。……出來一個多月了，還是不太習慣。
@ hp 34

# nt_chat1 | 群組：第一天
@ set room night
@ chat
akane: 大家到家了嗎！！！
reina: 已讀。
tsumugi: 我把今天的事寫下來了，寫了四頁。
ruri: 茜的訊息，本日第三十一則。
yoruko: 晚安是要說的嗎？還是要等人先說？
mio: 晚安。
mio: ……大家，晚安。
- 「晚安。明天見。」
    rin: 晚安。明天見。
    akane: 明天見！！！
    @ all 1
- 「有誰的作業寫完了？」
    rin: 有誰的作業寫完了？
    ruri: 已讀。
    reina: 已讀。
    akane: 已讀！
    @ st study 1
@ hp 18

# nt_chat2 | 群組：第二天
@ chat
akane: 今天有人問我影片的事
akane: 我說，我當時在旁邊，什麼都沒有做
tsumugi: 茜同學……
akane: 說完有點想吐，可是有睡得著
ruri: 那支影片，現在有四個網站還留著。我在寫信請他們刪掉。
ruri: 不是用以前的方法。是，寫信。
yoruko: 琉璃寫的信，會不會只有一行？
ruri: 兩行。
- 「信，大家一起寫吧。」
    rin: 信，大家一起寫吧。
    tsumugi: 我來改錯字！
    reina: 敬語交給我。妳們寫的，一定很失禮。
    @ ask 1
    @ +ruri 3
- 「謝謝妳，琉璃。」
    rin: 謝謝妳，琉璃。
    ruri: ……已儲存。
    @ +ruri 3
@ hp 18

# nt_chat3 | 群組：第三天
@ chat
reina: 我先說，今天的事誰都不准安慰我
akane: 收到
tsumugi: 收到
yoruko: 收到
ruri: 收到。附件：貓的影片。與安慰無關。
reina: ……
reina: 這隻貓的臉，是怎樣啦
mio: 跟玲奈同學，有點像
- 「妳今天的背，挺得很直。」
    rin: 妳今天的背，挺得很直。
    reina: 說了不准安慰
    rin: 這是報告。
    reina: ……那就，准了
    @ +reina 5
- 「反省文，寫了幾張？」
    rin: 反省文，寫了幾張？
    akane: 半張！
    yoruko: 十四張。停不下來。
    @ +yoruko 2
    @ +akane 1
@ hp 18

# nt_chat4 | 群組：第四天
@ chat
akane: 歷史三十二分！！我的人生最高分！！
reina: 妳的人生到底怎麼過的
tsumugi: 茜同學的歷史，是全班進步最多的喔
yoruko: 二次函數，我們分手了
ruri: 補考在星期五。無法分手。
mio: 我可以陪夜子同學練習
yoruko: ……那，再跟它見一次面
- 「我也一起練。」
    rin: 我也一起練。
    yoruko: 御堂同學來的話，會變成軍隊
    rin: 我會坐著。
    @ +yoruko 2
    @ +mio 2
- 「交給澪了。」
    rin: 交給澪了。
    mio: 嗯！
    ~ 只有一個字，可是有驚嘆號。她很少打驚嘆號。
    @ +mio 4
@ hp 18

# nt_chat5 | 群組：第五天
@ chat
akane: 我的腿！動不了！！
ruri: 早乙女茜。本日步數，三萬一千。
tsumugi: 我只是加油，喉嚨就啞了……
reina: 妳加油的聲音，我在三班的帳篷都聽得到
tsumugi: 對、對不起
reina: 不是在抱怨。
yoruko: 我想跑看看。不是現在。以後。
: 有好幾秒，沒有人打字。然後，六個「已讀」同時跳出來。
- 「等妳。」
    rin: 等妳。
    akane: 等妳！！！
    @ +yoruko 4
- 「從走一百步開始？」
    rin: 從走一百步開始？
    yoruko: 妳真的很像教官耶
    yoruko: ……一百零一步
    @ +yoruko 4
@ hp 18

# nt_chat6 | 群組：第六天
@ chat
: 「一之瀨紬 將群組名稱改為：鳥籠會」。
akane: 正式了！！正式了！！
ruri: 成員七名。經費，零圓。
reina: 零圓的社團，真是前所未聞
yoruko: 吶，山上的鐘，今天晚上看起來好小
mio: 從這裡，也看得到
- （打開窗戶，看一下）
    : 我打開窗戶。山的輪廓黑黑的，鐘塔只有指甲那麼大。
    rin: 我這裡也看得到。
    tsumugi: 我也是。
    akane: 我家看不到！我去頂樓！
    @ all 2
- 「晚安，社員們。」
    rin: 晚安，社員們。
    reina: 妳已經有社長的樣子了嘛。討厭。
    @ +reina 2
@ hp 18

# pc_mio | 明信片：給澪
: 「澪。明天早上，不用等我，先走也可以。凜」
: 寫完以後，我又看了一次。……好像會被誤會。
: 我在下面加了一行。「不過，如果妳想等，我會跑過去。」

# pc_akane | 明信片：給茜
: 「茜。妳今天跟三班的人吵架，是因為她們笑紬對吧。我看見了。下次叫我。凜」
: 貼上郵票的時候，貼歪了。她應該不會介意。

# pc_tsumugi | 明信片：給紬
: 「紬。妳寫的字，比我說的話清楚很多。我也想練習。所以，這是第一張。凜」
: 字很醜。可是是自己寫的。

# pc_reina | 明信片：給玲奈
: 「玲奈。那天在會議室，妳用自己的名字說話。我到現在還記得妳的聲音。凜」
: 要不要加「很帥」兩個字，想了十分鐘。最後，加了。

# pc_ruri | 明信片：給琉璃
: 「琉璃。這是紙。不能複製，不能備份。只有一張。凜」
: 想像她拿到以後的表情，我一個人笑了一下。

# pc_yoruko | 明信片：給夜子
: 「夜子。妳上次說的故事，女鬼後來怎麼樣了。不用急著回答。凜」
: 地址那一欄，她的醫院換成了她的家。

# re_mio | 回信：澪
: 早上，抽屜裡有一顆紙星星。拆開來，裡面寫著小小的字。
mio shy: 「我想等。可是，妳不用跑。」
@ +mio 6

# re_akane | 回信：茜
: 一班的門被用力打開。茜舉著明信片，衝到我的桌子前面。
akane cry: 有人寄信給我！郵差叔叔叫我的全名耶！「早乙女茜小姐」！
@ +akane 6

# re_tsumugi | 回信：紬
: 紬的回信，一共六張，用訂書機釘在一起。最後一行寫著：
tsumugi smile: 「字不醜。因為每一筆，都寫到最後才停。」
@ +tsumugi 6

# re_reina | 回信：玲奈
: 走廊上，玲奈從我旁邊走過去。走過去以後，又倒退了三步。
reina shy: ……「很帥」那兩個字，墨水比較深。妳想了很久吧。
reina shy: 我、我裱起來了。不是，我是說，我收到了！
@ +reina 6

# re_ruri | 回信：琉璃
: 琉璃把明信片裝進了防水的透明袋，掛在脖子上。
ruri shy: 無法備份。所以，隨身攜帶。
@ +ruri 6

# re_yoruko | 回信：夜子
: 夜子遞給我一張便條紙，折成了四折。
yoruko smile: 「女鬼還在找工作。面試的時候，不知道該不該說自己是鬼。」
@ +yoruko 6

# in1 | 幕間：澪
@ inter mio 第一天　晚安之後
* mio normal: 送出去了。「晚安」。
* mio think: 兩個字，刪掉重打了九次。第九次的時候，手指滑了一下，就送出去了。
* mio smile: 有七個人回我。……不對，是六個。我把自己也算進去了。
@if spoke_all
    * mio sad: 今天的自我介紹，我準備了三句。用到了一句。
    * mio think: 凜先幫我說了名字。以前，我會很高興的。她記得我的名字。
    * mio normal: 可是今天，有一點點……想自己說。
@else
    * mio normal: 今天，在全班面前說了話。「喜歡摺紙」。
    * mio smile: 中午，有一個女生走過來，問我會不會摺青蛙。
* mio shy: 我會。會跳的那種。
@if i_solo
    * mio think: 那三十天，她說過，不要跟著我。
    * mio smile: 今天放學，她走到一半，停下來等我。她什麼都沒有說。我也沒有說。

# in2 | 幕間：夜子
@ inter yoruko 第二天　睡不著的時候
* yoruko normal: 書包放在床邊。制服掛在椅子上。明天的課本，也放好了。
* yoruko think: 兩年前的十一月，我也是這樣準備的。隔天，沒有去學校。再隔天，也沒有。
* yoruko sad: 所以，我每天晚上都會看一次書包。怕它不見了。
@if told
    * yoruko cold: 今天，有人把我的事說出來了。說的是真的，一個字都沒有錯。
    * yoruko sad: 真的事情，被別人先說，原來也會痛。
    * yoruko think: 她跑來道歉了。用那條很長的樓梯，跑下來的。……笨蛋。
@else
    * yoruko think: 她問我，「妳希望我怎麼說」。
    * yoruko sad: 我想了好多種漂亮的回答。結果說出來的，是「很好強」。
* yoruko smile: 明天的體育課，要在旁邊看。我已經想好了，要看哪一個人跌倒。

# in3 | 幕間：玲奈
@ inter reina 第三天　很大的房子
* reina cold: 餐桌，可以坐十四個人。今天，坐一個。
* reina normal: 湯是熱的。盤子是溫的。沒有人搶我的蛋。
* reina sad: ……好安靜。
* reina think: 我的膝蓋，從會議室一直抖到現在。父親還沒有打電話來。他不打來，比打來更可怕。
* reina normal: 紬的手帕，還在我的口袋裡。邊邊的線，有一點鬆掉了。
* reina shy: 她居然帶著手帕，坐在欺負過自己的人旁邊。然後，推過來。
* reina cry: 明天要洗乾淨，燙好，還給她。……燙，要怎麼燙啊。
* reina angry: 算了！我自己學！

# in4 | 幕間：琉璃
@ inter ruri 第四天　二十三點四十分
* ruri normal: 平均分數，五十八點四。已記錄。
* ruri think: 我考了九十六分。數學，一百。沒有說。沒有人問。
* ruri normal: ……不對。茜問了。她看完以後，舉著我的考卷，在走廊上跑了一圈。
* ruri shy: 那不是她的分數。心跳率卻上升了，她的，還有我的。
* ruri think: 以前，我一個人的一百分，放在資料夾裡，占用零點二 MB。
* ruri smile: 今天的一百分，占用了整條走廊。

# in5 | 幕間：茜
@ inter akane 第五天　起跑線的旁邊
* akane think: 七點了。操場都沒有人了。
* akane normal: 學姊說，明天早上六點半，先來拔草。社辦後面的。
* akane happy: 拔草！我最會了！……我沒有拔過。
* akane sad: 今天跑第三棒的時候，跑過樓梯口旁邊的那一段，我看了一下。
* akane sad: 只有一下下。那裡沒有人掉下來。有人在喝水，有人在笑。
* akane normal: 我就想，啊，原來那裡，也只是一個樓梯啊。
@if mio_run
    * akane smile: 而且，白瀨跑完的臉，好好看喔。跟我第一次跑完的時候，一樣。
* akane happy: 好！回家！明天，拔草！

# in6 | 幕間：紬
@ inter tsumugi 第六天　申請書的背面
* tsumugi normal: 「社團名稱：鳥籠會。」「活動內容：」
* tsumugi think: 活動內容，要寫什麼呢。我想了很久。
* tsumugi sad: 「討論舊校舍的改建」。對，可是不夠。
* tsumugi sad: 「一起負責」。太重了。老師會嚇到。
* tsumugi smile: 最後，我寫了：「放學以後，待在一起，想一想。」
* tsumugi think: 那座山上的房子，三十天裡，我每天都想著要出去。
* tsumugi cry: 可是今天，看見它在設計圖上變成紅色的線，我的胸口，緊了一下。
* tsumugi normal: 討厭的地方，也會想念。這種話，字典裡找不到。所以，我把它寫下來。

# sick | 發燒
@ set room day
@ who rin
@ bgm sad
: 早上，身體坐不起來。額頭燙得可以煎蛋。
~ 又來了。我以為我還撐得住。
: 迷迷糊糊之中，聽見了按門鈴的聲音。
@ who rin top
top normal: 妳沒有來，也沒有說。所以，我來了。
rin blink: ……怎麼知道，我家……
top think: 大家一起找的。
: {top}把運動飲料放在枕頭旁邊，坐了一會兒。沒有說什麼大道理。
@if i_fever
    ~ 在牢房的時候，是我幫澪擰毛巾。那時候我學會了，毛巾要擰乾一點，才不會滴到眼睛裡。
: 傍晚醒來的時候，桌上多了六個人的筆記。字都不一樣。
@ hp 55
@ +top 4
`;
