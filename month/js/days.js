/* ============================================================
   days.js  天數制（三十天版）
   S.day 第幾天、S.slot 時段（0 早上 1 下午 2 晚餐 3 深夜）、S.half 該時段已用掉幾次行動
   主線日：早上、下午各兩次行動。平常日（QUIET）：各一次。深夜一次。
   機關有開放日（GATE）。早晨、晚餐、深夜由 game.js 依進度挑選：標 late 的重要劇情會等到條件成立才播。
   第 30 天放學後是期限：有赦免狀就開庭，沒有就進 E15。
   ============================================================ */
const LASTDAY=30,QUIET={3:1,5:1,9:1,12:1,14:1,16:1,17:1,19:1,21:1,24:1,27:1,28:1};
/* 各機關（與主線入口）的開放日 */
const GATE={plate:2,valve1:4,med0:6,gate1:7,vent2:8,vent2s:8,breaker0:8,confess0:10,s_dn1:13,gen0:13,steps0:15,zdoor1:18,test0:18,clock0:20,pots0:23,tea1:23,piano1:25,photo0:26};
/* 會花掉一次行動的事件：名稱會出現在最後的回顧 */
const COST={
 o_books:'茜和紬，散落一地的書',mio_1b:'澪說起「同一件事」',yoruko_2:'夜子的外公',ev_mio:'走廊的窗，九年前的遊戲',
 o_reina:'玲奈對著玻璃櫃說話',akane_2:'茜的起跑線',ev_ruri:'第十九支攝影機',ruri_2:'十一秒的影片',
 o_ruri:'琉璃與夜子的祕密對話',tsumugi_2:'拿下眼鏡的紬',ev_reina:'玲奈的午茶',reina_2:'道歉有意義嗎',o_secret:'澪和玲奈，販賣機旁',o_mio:'玻璃上的兩個小人',
 o_sorry:'圖書室裡，玲奈彎下腰',ev3_tsu:'第一號借書證',ev3_aka:'洗衣房的泡泡海',ev4_rei:'塌掉的螺旋捲',ev4_rur:'電量百分之二',
 mio_b1:'小夜寫的那句話',o_b1:'玲奈擦著紬的鞋子',o_b2:'預備，跑',ev5_yor:'一百步的復健',ev5_mio:'窗縫裡的雪兔',
 tea1:'溫室裡的可可',o_c1:'白瀨同學的位置',o_c2:'公主與借火的巨龍',ev6_all:'第一屆鳥籠運動會',ev6_rur:'第兩百一十二種晚安',
 o_n1:'深夜的廚房',o_n2:'深夜的醫務室',o_n2j:'四號牢房的悄悄話',o_n3:'對著空椅子的玲奈',o_n4:'琉璃的每日報告',o_n5:'大門前的夜子',o_n6:'第五十四張明信片',
 o_n7:'跑到樓梯口就停下來的茜',o_n8:'紬劃掉的那一句',o_n9:'半夜漏水的洗衣房',o_n10:'床單後面的兩個影子',
 ev16_rei:'玲奈說夜子太狡猾了',ev16_yor:'夜子第一次吵架',ev17_sheet:'七條床單',ev27_lamp:'三十個燈籠',ev29_floor:'月城典獄長',ev29_mark:'七條新的刻度',ev7_aka:'好的上天堂，壞的下地獄',ev7_tsu:'寫不下去的那一章'};
/* 只在特定日子或時段出現；錯過就看不到了 */
const WIN={ev_mio:'day<=2',o_books:'day>=2 & day<=3',o_mio:'day>=3 & day<=6 & slot==0',akane_2:'day>=3',yoruko_2:'day>=2 & slot==1',mio_1b:'day>=3',reina_2:'day>=4',
 ev_reina:'day>=4 & day<=5',ev_ruri:'day>=4 & day<=6',o_ruri:'day>=5 & slot==1',ruri_2:'day>=5',o_reina:'day>=5 & slot==0',o_secret:'day>=5 & slot==1',tsumugi_2:'day>=6',
 ruri_hack:'day>=8',akane_3:'day>=10',reina_3:'day>=10',o_sorry:'slot<2',tsumugi_3:'day>=13',
 ev3_tsu:'day>=14 & day<=17',ev4_rur:'day>=15 & day<=18',ev3_aka:'day==17',ev5_yor:'day>=20 & day<=21',ev5_mio:'day>=20 & day<=21',o_b1:'slot<2',o_b2:'slot<2',
 ev4_rei:'day>=22 & day<=24 & ch>=3',ev6_rur:'day>=22 & day<=26',ev6_all:'day==27',o_c1:'slot<2',o_c2:'slot<2',
 o_n1:'slot==3',o_n2:'slot==3',o_n2j:'slot==3',o_n3:'slot==3',o_n4:'slot==3',o_n5:'slot==3',o_n6:'slot==3',o_n7:'slot==3',o_n8:'slot==3',o_n9:'slot==3',o_n10:'slot==3'};
/* 夜裡不能碰的機關與主線 */
const NIGHTNO={plate:1,valve1:1,med0:1,gate1:1,vent2:1,breaker0:1,film1:1,confess0:1,gen0:1,steps0:1,test0:1,clock0:1,pots0:1,piano1:1,photo0:1,tea1:1};
const TIME_PZ={books:1,valves:1,rings:1,breaker:1,wires:1,steps:1,liar:1,clock:1,pots:1,piano:1,photo:1};
const CLOCK=[['早上','接近中午'],['下午','接近黃昏'],['傍晚','傍晚'],['深夜','深夜']];
const CNUM=n=>{const d='一二三四五六七八九十';return n<=10?d[n-1]:(n<20?'':d[(n/10|0)-1])+'十'+(n%10?d[n%10-1]:'')},DAYN=['',...Array.from({length:31},(_,i)=>'第'+CNUM(i+1)+'天')];
/* 各時段的光線（乘在整個場景上） */
const TOD=[['#f1f5ff','#ffffff'],['#fff6e4','#ffd2a6'],['#ffc79c','#ffc79c'],['#6f7fc0','#6f7fc0']];

const STORY3=String.raw`
# dayguide | sub
~ 門外的光線，已經是下午了。
~ 每件事都要花時間。一個下午，大概只夠好好做兩件事。
~ 要找徽章，還是找誰說話……得自己決定。

# spend | sub
: 遠處的鐘，低低地敲了一下。時間過去了。

# dinner1 | sub
@ fade
@ sfx bell
@ bgm calm
@ at rin 29,19
@ sit mio 26.6,17.55,0
@ sit yoruko 28.4,17.55,0
@ sit akane 27.5,19.2,180
@ sit tsumugi 26.6,20.15,0
@ sit reina 28.4,20.15,0
@ sit ruri 27.5,21.85,180
pa: 晚餐時間。請全員到食堂集合。
: 長桌上，七個碗已經擺好了。熱騰騰的番茄湯。
akane surprise: 哇，有飯吃！綁架犯人還滿好的嘛！
reina cold: 毒藥通常都很好喝。
ruri normal: 我喝了。沒死。
: 大家面面相覷，然後，同時拿起了湯匙。
~ 該坐在誰的旁邊呢。
- 澪的旁邊
    @ goto d1_mio
- 茜的旁邊
    @ goto d1_akane
- 紬的旁邊
    @ goto d1_tsumugi
- 玲奈的旁邊
    @ goto d1_reina
- 琉璃的旁邊
    @ goto d1_ruri
- 夜子的旁邊
    @ goto d1_yoruko

# d1_mio | sub
@ flag sat_mio
: 我端著碗，在澪的旁邊坐下。中間隔了一個拳頭的距離。
mio surprise: ……這裡，沒關係嗎？
rin cold: 只是別的位子都滿了。
: 沒有滿。她看了看空著的椅子，什麼都沒說。
: 過了一會兒，一塊胡蘿蔔悄悄地出現在我的碗裡。
rin angry: 妳到現在還挑食？！
mio shy: ……妳、妳喜歡嘛。胡蘿蔔。
~ 我什麼時候說過喜歡。……啊。是小學的時候，看她吃得快哭了，才那樣說的。
- （默默吃掉）
    : 有點甜。
    mio smile: ……
    @ +mio 8
- （夾回去）
    rin cold: 自己吃。
    mio sad: ……好。
    : 她閉著眼睛，一口吞了下去。眼角有一點點淚。
    @ +mio 3

# d1_akane | sub
@ flag sat_akane
akane happy: 坐坐坐！欸，妳那碗的番茄比較多！
rin normal: 要換嗎？
akane surprise: 真的可以？！
: 她吃得很快，忽然又放慢了。
akane sad: ……如果這是最後一餐的話，我會有點後悔。
rin think: 後悔什麼？
akane think: 有一句話，一直沒跟某個人說。
- 「那就不要讓它變成最後一餐。」
    akane happy: ……說得也是！再來一碗！
    @ +akane 8
- 「說給我聽聽看。」
    akane shy: 才、才不要！對妳更不能說！
    ~ 對我？
    @ +akane 6

# d1_tsumugi | sub
@ flag sat_tsumugi
: 紬在喝湯之前，先把眼鏡拿下來，擦掉了霧氣。
tsumugi shy: 熱的東西，會看不見……
rin smile: 妳可以不用戴，我幫妳看。
tsumugi surprise: 咦？
rin normal: 右邊是麵包，左邊是水。前面是九條，她在瞪妳的麵包。
: 紬的肩膀縮了一下。
~ 她在怕玲奈？
- 「跟我換位子吧。」
    tsumugi smile: ……謝謝妳。
    @ +tsumugi 9
- 「妳們認識嗎？」
    tsumugi sad: ……不、不認識。
    : 她的湯匙在碗裡轉了很久。
    @ +tsumugi 4

# d1_reina | sub
@ flag sat_reina
reina cold: 妳的坐姿，很端正。
rin normal: 練劍道的習慣。
reina think: ……哼。這碗湯，鹽放得剛好。煮的人舌頭不差。
rin surprise: 妳在誇獎綁架犯？
reina shy: 我是在誇獎湯！
- 「妳家的湯是什麼味道？」
    reina surprise: ……
    reina sad: 不知道。我總是一個人吃，通常都涼了。
    : 她低頭，把熱湯喝得一滴不剩。
    @ +reina 9
- 「麵包分妳一半。」
    reina surprise: 我、我又沒有說想吃。
    : 她還是接過去了。
    @ +reina 7

# d1_ruri | sub
@ flag sat_ruri
: 琉璃一邊喝湯，一邊打瞌睡。頭髮差點掉進碗裡。
: 我伸手幫她把頭髮撥到耳後。
ruri surprise: ……
ruri normal: 剛才的，請再一次。
rin surprise: 什麼？
ruri shy: 沒什麼。……七個碗，溫度都一樣。
ruri think: 表示煮的人，知道我們幾分幾秒會坐下來。
~ 這個人，看起來在睡覺，其實什麼都看著。
@ +ruri 9
@ note 琉璃說，七碗湯的溫度全都一樣。準備晚餐的人，很清楚我們的行動。

# d1_yoruko | sub
@ flag sat_yoruko
yoruko smile: 哎呀，選了我？
rin normal: 不行嗎？
yoruko think: 只是有點意外。通常，大家不太會坐在我旁邊。
: 她的左手，一直在輕輕按著膝蓋。
- 「腳不舒服？」
    yoruko surprise: ……妳注意到了。
    yoruko smile: 舊傷。下雪之前，會跟我說話。
    @ +yoruko 9
- 「湯，妳不喝嗎？」
    yoruko smirk: 我怕燙。而且，我知道味道。
    ~ 知道味道？
    @ +yoruko 4
    @ flag s_soup

# night1 | sub
@ fade
@ at rin 2,17
@ at mio 4,17
@ bgm tense
: 熄燈。整座鳥籠沉進藍色的黑暗裡。
pa: 晚安。夜間，請待在自己的牢房。
: 可是，牢門沒有鎖。
~ ……沒有鎖？
@if with
    mio shy: ……妳要，出去嗎？
- 躺下來休息
    ~ 明天還有很多事。現在最重要的是體力。
    @ goto sleep1
- 溜出去看看
    ~ 規則說「請」待著。沒有說「必須」。
    @if mio>=20
        mio surprise: 等、等等我。……我也去。
    @else
        mio sad: ……小心一點。
    ~ 夜裡的鳥籠，也許看得到白天看不到的東西。但熬夜的話，明天早上……到時候再說吧。
    @ sneak
    @ note 深夜溜出了牢房。這段時間大概只夠好好看一個地方。想睡的話，回自己的床上。

# sleep1 | sub
: 床很硬，但是意外地睡得著。
@if mio>=20
    : 半夢半醒之間，好像有人替我把滑落的毯子拉好了。
    @ +mio 3
@ sleep

# bed_n | obj bedA | slot==3 | rep
: 自己的床。躺下去，今晚就結束了。
- 睡吧
    @ endnight
- 再逛一下
    ~ 還不想睡。

# bed_d | obj bedA | ch>=1 & ch<5 & !trial & slot<2 & day<30 | rep
: 坐在床上，什麼都不做，時間也會過去。
- 休息到下一個時段
    ~ 有時候，什麼都不做也是一種選擇。
    @ passslot
- 還有事要做
    ~ 對。沒時間發呆。

# gate_d | obj gate | badge1 & badge2 & badge3 | once
: 三個圓形的凹槽，剛好是徽章的大小。
: 旁邊刻著一行字：「第七天的鐘聲之前，此門不會回應。」
~ 今天急也沒有用。

# gate_d2 | obj gate | badge1 & badge2 & badge3 | rep
: 「第七天的鐘聲之前，此門不會回應。」

# ev_mio | talk mio | ch==1 & !jailed & seen_c1 & (seen_mio_1low | seen_mio_1mid) | once
: 走廊的高窗，結了一層薄薄的霜。澪站在窗下，抬頭看著。
mio shy: ……妳還記得「冰的占卜」嗎？
rin think: 冰的占卜？
mio normal: 把手放在結霜的玻璃上，數到十。手印還在的話，願望就會實現。
~ 記得。每年冬天都做。她的手太冰，手印怎麼樣都印不清楚。
- （把手放上玻璃）
    : 一、二、三……冰得發痛。
    : 旁邊，多了一隻小小的手。
    mio smile: ……九、十。
    : 兩個手印並排著。她的那一個，還是淡淡的，看不太清楚。
    rin normal: 許了什麼願？
    mio shy: 說出來，就不會實現了。
    @ +mio 10
    @ flag frost
- 「那種東西，是騙小孩的。」
    mio sad: ……嗯。也是呢。
    : 我走出幾步，回過頭。她還是把手放在玻璃上，一個人數著。
    : 七、八、九……。
    ~ 她的嘴唇動了動。那個口型，好像是我的名字。
    @ +mio 2

# ev_ruri | talk ruri | seen_ruri_1 & ch==1 | once
: 大廳的柱子旁，琉璃趴在地上，耳朵貼著地板。
rin surprise: 妳在做什麼？
ruri normal: 噓。……第十九支攝影機，不在天花板。
: 她指了指柱子的底座。鐵板的縫隙裡，有一顆小小的鏡頭。
ruri think: 它拍的角度，只拍得到腳。
rin think: 腳？為什麼要拍腳？
ruri normal: 腳步。走路的習慣，騙不了人。拖著的、踮著的、想逃跑的。
- 「妳從我的腳步看出什麼？」
    ruri think: 很直。很快。從來不回頭看後面。
    ruri normal: 後面有人在追，妳都不知道。
    ~ 後面有人……？
    @ +ruri 9
- 「裡面有誰的腳步怪怪的嗎？」
    ruri think: 有一個人，左腳比右腳慢零點二秒。
    ruri cold: 是誰，自己看。用說的就不好玩了。
    @ +ruri 7
    @ note 琉璃說，有一個人的左腳比右腳慢一點點。

# ev_reina | talk reina | seen_reina_1 & ch==1 | once
: 食堂的角落，玲奈把販賣機的紙杯擺成一排，倒進熱水。
reina cold: 站著做什麼。坐。
rin surprise: 這是……？
reina shy: 午茶。沒有茶葉，就用想像的。
: 我們喝著白開水。她教我怎麼拿杯子，手腕要放低，不可以出聲音。
reina think: ……從前，每次午茶，都會有七、八個人圍著我。她們笑，我也笑。
reina sad: 後來有一天，我把一個人的東西丟了。只是想看看，會不會有人說「不要這樣」。
rin normal: 有人說嗎？
reina sad: 沒有。她們都笑了。
- 「如果我在，會說的。」
    reina surprise: ……
    reina smirk: 我知道。就是因為知道，才這麼討厭妳。
    ~ 她的杯子裡，水面輕輕地晃著。
    @ +reina 11
- 「那個東西，後來找回來了嗎？」
    reina sad: 有個多管閒事的人，搶回去了。
    ~ ……。
    @ +reina 7
    @ flag reina_sus

# o_n1 | obs yoruko | out & day==1 | once | 33,19
: 食堂的門縫裡，透出一點燭光。
: 有人在爐台前，踮著一隻腳，慢慢地攪動著大鍋子。
yoruko normal: 鹽……再一點點。番茄，要切小一點。白瀨同學不吃大塊的。
: 她嚐了一口，皺起眉頭，又加了一點糖。
yoruko sad: ……外公，這樣可以嗎。
: 攪拌的聲音，還有哼歌的聲音。旋律走到一半，就停了。
~ 夜子？在煮……明天的湯？
~ 她為什麼會知道，澪不吃大塊的番茄？
: 地板發出了吱呀一聲。燭光立刻熄滅了。
yoruko smirk: ……是老鼠嗎？老鼠的話，早點回去睡喔。
~ 我屏住呼吸，退進了黑暗裡。
@ +yoruko 5
@ flag saw_cook
@ note 深夜：夜子一個人在廚房煮湯。她對每個人的口味，瞭若指掌。

# o_n2 | obs mio | out & day==5 & !jailed | once | 22,5
: 醫務室的門，開了一條縫。
: 月光裡，澪一個人站在空病床前面，低著頭。
mio sad: ……今天，也來了。
mio sad: 對不起。這裡不是妳的病房，我知道。可是，已經變成習慣了。
: 她把一顆摺好的紙星星，輕輕放在枕頭上。
@if slept1
    mio sad: 她每天，都對我說早安。
@else
    mio sad: 她今天，收下我的麵包了。
@if dish
    mio smile: 還幫我擦碗。
mio smile: 好開心。……開心到，有點害怕。
mio cry: 如果她知道了，一定不會再對我笑了吧。
~ 「知道了」？知道什麼？
: 我想推開門。手已經放在門把上了。
- （推開門）
    rin normal: 澪。
    mio surprise: ！……妳、妳怎麼……
    rin normal: 被子是空的。我以為，妳被抓走了。
    mio surprise: ……妳是來，找我的？
    rin shy: 不然呢。……回去了。這裡好冷。
    : 她用袖子胡亂擦了擦臉，小跑步跟了上來。那天晚上，她走得比平常近一點。
    @ +mio 10
    @ flag found_mio
- （靜靜離開）
    ~ 有些話，是她還不想讓我聽見的。
    : 我在走廊轉角等了很久。直到看見她平安走回牢房，才跟著回去。
    @ +mio 6
@ note 深夜：澪一個人在醫務室，對著空病床道歉。她害怕我「知道」某件事。

# zz_akane | sub
: 茜抱著枕頭，睡得很熟。
akane blink: ……終點線……還沒到嗎……

# zz_tsumugi | sub
: 紬睡著了，手指還夾在書頁中間。

# zz_reina | sub
: 玲奈的睡姿也很端正。只有眼角，好像有一點濕。

# zz_ruri | sub
ruri blink: ……沒睡……在待機……呼……

# zz_yoruko | sub
: 四號牢房的床，鋪得平平整整。不像有人睡過的樣子。

# zz_mio | sub
mio shy: ……好暗喔。可以，走慢一點嗎？

# noonG | sub
@ sfx bell
: ……鐘聲。上午結束了。
: 走廊的影子換了方向。每個人待的地方，也和早上不一樣了。

# nightno | sub
: 指示燈全都熄了。夜裡，這裡的機關好像也會睡覺。
~ 明天再來吧。

# accuse | sub
@ bgm tense
: 收碗之前，我把口袋裡的東西，排在桌上。幾根淺藍色的毛線。
rin cold: 被撕掉的，被擦掉的，被搬空的。我找到的地方，都留著這個。
rin cold: 白瀨。妳在藏什麼？
: 所有人的視線，都落在她身上。玲奈張開嘴。澪對她輕輕搖頭。
mio normal: ……是我。
: 她抬起頭，笑了。
mio smile: 我就是廣播說的，那個「眼睛」。全部，都是我做的。
: 夜子的湯匙，掉進了碗裡。
akane sad: 御堂，等一下……這樣，不太對吧？
: 澪還在笑。桌子底下，她的右手，捏著左邊的袖口。
- 「背叛過的人，會背叛第二次。」
    ~ 我看見了。她在說謊。……可是，我不想再替她找理由了。
    rin cold: 今天晚上，不要待在我的牢房。
    : 沒有人說話。
    yoruko sad: ……我那邊，還有一張空床。
    : 澪站起來，把自己的碗洗乾淨，放好，然後對大家鞠了一個躬。
    ~ 我找到了證據，揪出了內鬼。我是對的。
    ~ ……那碗湯，我一點味道都嚐不出來。
    @ flag jailed
    @ flag wasjailed
    @ -mio 4
    @ note 澪承認自己是內鬼。我讓她搬去夜子的四號牢房。
- 「妳在捏袖子。」
    rin angry: 妳在捏袖子。
    mio surprise: ……咦。
    rin cold: 妳不是內鬼。說謊的時候，每次都這樣。
    rin think: 可是，妳有事瞞著我。
    mio sad: ……
    rin cold: 不想說就算了。從明天起，待在我看得到的地方。
    mio cry: ……嗯。
    : 夜子低著頭，看著自己的碗，很久都沒有動。
    @ unflag solo
    @ flag sawlie
    @ +mio 11
    @ note 澪說自己是內鬼。她在說謊。她在替誰瞞著什麼？
- 「……證據還不夠。」
    rin think: 證據還不夠。今天，先到這裡。
    : 我把毛線收回口袋。澪的笑容，慢慢地垮了下來。
    ruri normal: ……合理。沒有證明的事，不算事實。
    @ +ruri 4
@ bgm calm

# s_mio | talk mio | ch==1 & solo & !jailed | once
: 澪背對著我，正在看什麼。聽見腳步聲，她把手藏到了身後。
rin cold: 妳在做什麼？
mio surprise: 沒、沒有。……我在，找線索。
: 她的右手，捏著左邊的袖口。
- 「……跟我走。」
    rin cold: 一個人晃來晃去，看了就煩。跟我走。
    mio surprise: ……可以嗎？
    rin cold: 別讓我說第二次。
    mio shy: ……嗯。
    @ unflag solo
    @ +mio 8
- 「妳手上拿著什麼？」
    mio sad: ……什麼都沒有。
    : 她攤開手。真的什麼都沒有。只有外套的口袋，鼓鼓的。
    ~ 她在藏東西。
- 「別礙事。」
    mio sad: ……嗯。對不起。
    @ -mio 2

# s_mior | talk mio | ch==1 & solo & !jailed | rep
mio sad: ……我自己找，沒關係的。
- 「跟我走。」
    rin cold: ……跟我走。
    mio surprise: ……嗯。
    @ unflag solo
    @ +mio 5
- （走開）
    : 我走開的時候，背後傳來很輕、很輕的一口氣。

# s_mioj | talk mio | ch==1 & jailed | rep
mio smile: ……內鬼不可以和偵探說話喔。
: 她笑著，往後退了一步。

# o_s1 | obs mio | ch==1 & solo & !jailed & slot<2 & !arch_open & !mv_archive & at_arch | once | 11,6
: 圖書室的檔案櫃前面，澪一個人站著。標籤上寫著「輔導紀錄　汐見中學」。
: 她回頭看了看，把髮夾插進鎖孔裡，輕輕轉動。
: 抽屜開了。她抽出一個文件夾，飛快地塞進外套裡。
mio sad: ……對不起。
~ 做了虧心事的人，才會道歉。
@ flag mv_archive
@ note 遠遠看見的：澪從圖書室的檔案櫃裡，拿走了什麼。

# o_s2 | obs mio+tsumugi | ch==1 & solo & !jailed & slot<2 & day>=2 & at_notes & seen_tsumugi_1 & !truth_note | once | 10,17;9,17
: 牢房裡，澪和紬面對面站著。中間攤著一本舊筆記本。
mio sad: 拜託妳。那三行，請塗掉。
tsumugi sad: 可是，御堂同學有權利知道……
mio sad: 她只要恨我就好了。這樣，比較輕。
: 紬握著筆，手抖得厲害。過了很久，黑色的墨水蓋住了紙面。
~ 比較輕。……她說的是，她自己的罪嗎？
@ flag sus_note
@ note 遠遠看見的：澪拜託紬，塗掉筆記本裡的三行字。

# o_n2j | obs yoruko+mio | out & day==6 & jailed | once | 21,18;22,18
: 四號牢房裡，兩個人並排坐在床邊。
yoruko sad: 為什麼要承認？妳明明不是。
mio normal: 月城同學，也知道我不是呢。
: 夜子沒有回答。
mio smile: 她問我了。「妳在藏什麼」。兩年來，她第一次，問我問題。
mio shy: 所以，有一點高興。說了謊，卻很高興。我好奇怪喔。
yoruko sad: ……被冤枉的人，應該要生氣的。
mio smile: 那麼，月城同學也可以生氣喔。
~ 「妳明明不是」。夜子為什麼，能說得那麼肯定？
- （走進去）「澪。回去了。」
    rin cold: ……白瀨。回去了。
    mio surprise: ！……可是，我是內鬼喔？
    rin shy: 妳的床空著，很礙眼。
    mio cry: ……嗯。
    : 走出牢門的時候，夜子在背後，小聲說了一句「太好了」。
    @ unflag jailed
    @ unflag solo
    @ +mio 13
- （離開）
    ~ 如果我問了。如果我錯了。那這幾天的我，算什麼呢。
    : 我回到了自己的牢房。
    @ +yoruko 2
@ note 深夜：夜子說，澪明明不是內鬼。她為什麼知道？

# ev3_tsu | talk tsumugi | seen_tsumugi_1 & !(ch==2) & (ch<2 | seen_tsumugi_3) | once
: 紬坐在桌前，面前排著七張小小的卡片，正在寫字。
tsumugi shy: 啊、那個……我在做借書證。
rin surprise: 借書證？在這裡？
tsumugi smile: 有了借書證，就不是「被關著的人」，是「來看書的人」。
: 她遞給我一張。字跡工整得像印刷的。「第一號　御堂凜」。
rin think: 為什麼我是第一號？
tsumugi shy: ……因為是，第一個幫我撿書的人。
~ 她說的是哪一次呢。國中的時候，我好像常常在走廊上撿書。原來，都是她的。
- 「那我要借一本。推薦給我。」
    : 她幾乎是跳起來的，在書架之間跑來跑去，最後抱來一本舊舊的童話。
    tsumugi smile: 還書期限……出去以後，十四天。
    rin smile: 那妳得留聯絡方式給我。
    tsumugi surprise: ……！
    : 她把電話號碼寫在卡片背面，寫得比名字還要工整。
    @ +tsumugi 14
    @ flag libcard
- 「第七張，給我來寫。」
    : 還空著的那一張。我想了想，寫下「月城夜子」。
    tsumugi smile: ……我正在想，該怎麼開口給她。
    rin normal: 就說是圖書委員的規定。
    @ +tsumugi 9
    @ +yoruko 6

# ev3_aka | talk akane | seen_akane_1 & !(ch==2) & (ch<2 | seen_akane_3) | once
@ fade
@ at rin 39,11
@ at akane 40,12
: 鍋爐洗衣房。洗衣機正在吐泡泡。很多泡泡。非常多泡泡。
akane shout: 御堂——！！停不下來！！
rin angry: 妳放了多少洗衣粉？！
akane sad: ……一盒？
: 泡泡已經淹到膝蓋了。茜的頭上，頂著一座白色的小山。
- （找到開關，關掉它）
    : 我在泡泡裡摸索，拔掉了插頭。世界安靜了。
    : 兩個人坐在泡泡海裡，喘著氣。
    akane smile: 御堂，妳有鬍子。
    rin cold: ……妳有兩根角。
    : 我們看著對方，忍了三秒。然後，同時笑出來了。
    akane happy: 妳笑了！大笑耶！我第一次看到！
    @ +akane 13
- （抓起一把泡泡，丟過去）
    akane surprise: 噗哇！
    akane smirk: ……妳完蛋了。
    : 五分鐘後，洗衣房裡沒有一個地方是乾的。
    akane happy: 哈、哈啊……投降！風紀股長好強！
    rin shy: 今天的事，不准說出去。
    akane happy: 絕對要說！
    @ +akane 15
: 說好一起收拾，結果她邊拖地邊滑倒，我們又花了半個小時。

# ev4_rei | talk reina | seen_reina_1 & !(ch==2) & (ch<2 | seen_reina_3) | once
: 玲奈背對著我，用手按著頭。
reina angry: 不准過來！不准看！
rin surprise: 怎麼了？受傷了嗎？
reina sad: ……頭髮。
: 那兩束完美的金色螺旋捲，塌了一半。軟軟地垂在肩上。
reina sad: 平常，都是家裡的人幫我弄的。我……自己不會。
- 「坐下。我幫妳綁。」
    reina surprise: 妳會？！
    rin normal: 以前，每天早上都幫某個人綁。她睡相很差。
    : 我用手指把金色的髮絲分成三股。很細，很軟，像蜂蜜一樣。
    reina shy: ……會痛。
    rin normal: 我還沒開始。
    reina shy: 心、心理準備而已！
    : 編好的辮子有一點歪。她摸了好幾次，沒有拆掉。
    @ +reina 14
    @ flag braid
- 「放下來，也很好看。」
    reina surprise: ……哈？
    rin normal: 比較像妳自己。
    reina shy: 妳、妳又懂什麼是我自己了！
    : 她嘴巴上這樣說，卻把另一邊的捲子，也慢慢拆開了。
    reina think: ……風，吹得到脖子。原來是這種感覺。
    @ +reina 13

# ev4_rur | talk ruri | seen_ruri_1 & !(ch==2) | once
: 琉璃站著不動。非常不動。
rin think: 琉璃？……琉璃。
: 她睜著眼睛睡著了。
: 我在她面前揮了揮手。她直直地往前倒，額頭咚地撞在我的肩膀上。
ruri blink: ……電量……百分之二……
rin sad: 妳到底幾天沒睡了？
ruri blink: 睡著的話……會漏掉……有人叫我的時候……
- （背她回去）
    @ fade
    @ at rin 15,17
    @ at ruri 16,18
    : 她輕得嚇人。走到一半，背後傳來小小的聲音。
    ruri shy: ……御堂凜。走路，三百一十二步。
    rin normal: 醒了就自己走。
    ruri blink: 沒醒。這是，夢話。
    : 她把臉往我的後頸靠了靠。直到最後一步，都沒有「醒來」。
    @ +ruri 15
- （讓她靠著，等她醒）
    : 我就這樣站著，當了一根柱子。
    : 鐘擺的聲音。她的呼吸。遠處，茜好像又打翻了什麼。
    ruri normal: ……充電完畢。
    rin cold: 二十三分鐘。我的肩膀沒有感覺了。
    ruri shy: 記下來了。二十三分鐘。……這是，最好睡的二十三分鐘。
    @ +ruri 14

# ev5_yor | talk yoruko | film & ch>=3 & seen_yoruko_1 | once
@ fade
@ at rin 10,12
@ at yoruko 11,12
: 大廳裡，夜子扶著牆，一步一步地走著。左腳每一次落地，都輕輕地停一下。
yoruko smile: 啊，被看到了。復健。醫生說，每天要走一百步。
rin sad: ……
yoruko normal: 不用露出那種臉。我不是走給妳看的。
- （走到她旁邊，配合她的步伐）
    : 我什麼都沒說，放慢了腳步。左、右。停。左、右。停。
    yoruko think: ……妳走路，明明很快的。
    rin normal: 今天剛好想慢慢走。
    : 走到第八十七步的時候，她的手，輕輕搭上了我的手臂。
    yoruko sad: 只有剩下的十三步。
    rin normal: 嗯。
    : 我們走了一百二十步。兩個人都沒有說破。
    @ +yoruko 15
    @ flag walk100
- 「痛的時候，會恨我嗎？」
    yoruko think: ……會喔。
    yoruko normal: 下雪的日子特別恨。天氣好的時候，就忘記了。
    yoruko smile: 妳來問我的今天，天氣算是普通。
    rin sad: ……以後，下雪的日子，打電話來罵我。
    yoruko surprise: 半夜也可以？
    rin normal: 半夜也可以。
    @ +yoruko 14

# ev5_mio | talk mio | mio>=30 & (ch<2 | film) & !(ch==2) | once
@ fade
@ at rin 24,11
@ at mio 25,11
: 走廊的高窗，不知道什麼時候破了一個小小的角。細細的雪，從那裡飄進來。
: 澪蹲在牆角，兩隻手縮在袖子裡，好像藏著什麼。
rin think: 妳在做什麼？
mio surprise: 啊……再、再等一下。還沒有眼睛。
: 她攤開手掌。是一隻小小的雪兔。耳朵是兩片從溫室飄下來的葉子。
mio shy: 小時候，妳發燒不能出門的那次……
rin surprise: ……窗台上的那隻。那是妳做的？
~ 我一直以為，是冬天自己送來的禮物。
mio smile: 妳那時候說，是雪女來過了。看妳那麼高興，我就……說不出口了。
- 「從那時候開始，妳就在說謊了啊。」
    mio smile: 嗯。最早的，一個謊。
    rin shy: ……這種的話，可以多說一點。
    : 她把紅色的鈕扣按上去，當作眼睛。一顆是她的，一顆是我的。
    @ +mio 14
- 「我也來做一隻。」
    : 我做的那隻，看起來比較像一顆長了耳朵的飯糰。
    mio happy: 噗……好強壯的兔子。
    rin angry: 不准笑！
    : 我們把兩隻並排放在窗縫旁。飯糰的那隻，稍微靠著小的那隻。
    @ +mio 15
: 等我們的手指都凍紅了，她很自然地把手伸進我的口袋裡。誰也沒有說話。
@ flag snowbunny

# ev6_all | talk akane | seen_akane_1 & !(ch==2) & (ch<2 | seen_akane_3) | once
@ fade
@ at rin 10,11
@ at akane 12,11
@ at mio 9,12
@ at tsumugi 13,13
@ at reina 15,12
@ at ruri 14,10
@ at yoruko 16,11
akane happy: 全員集合——！第一屆，鳥籠運動會！
reina cold: 我可沒有說要參加。
akane happy: 項目是，湯匙運番茄！
: 不知道為什麼，大家都乖乖拿起了湯匙。
ruri normal: 計算好了。每秒零點四公尺，番茄不會掉。
tsumugi surprise: 啊、啊啊，要掉了……！
: 起跑線是粉筆畫的。終點，是我。
- 「不要急。慢慢走過來。」
    : 茜走在最前面。離終點還有三步的時候，後面傳來啪嚓一聲。
    : 夜子的番茄掉了。她扶著左腳，停在原地。
    akane normal: ……
    : 茜轉過身，跑了回去。自己的番茄飛到了天花板上。
    akane smile: 走吧。最後一名，一起！
    yoruko cry: ……番茄，好可惜。
    : 紀錄是全員，七分四十秒。沒有第一名。
    @ +akane 9
    @ +yoruko 7
    @ +tsumugi 3
    @ +ruri 3
- 「輸的人，洗今天的碗！」
    reina angry: 誰會輸啊！
    : 玲奈一路領先，直到她發現紬的番茄快要掉了，伸手去接。
    : 兩顆番茄，一起砸在她的裙子上。
    tsumugi surprise: 對、對不起！！
    reina think: ……
    reina happy: 噗、哈哈哈！什麼啊，這個！
    : 她笑起來的聲音，原來這麼大。
    @ +reina 10
    @ +tsumugi 7
    @ +akane 5
    @ +mio 3

# ev6_rur | talk ruri | seen_ruri_1 & ch>=3 | once
: 琉璃拉著我的袖子，走到柱子後面，遞給我半邊耳機。
ruri normal: 約好的。第兩百一十二種。
@if !seen_ruri_b
    rin think: 第兩百一十二種……什麼？
    ruri think: 「看守」的晚安。三百多種裡面，最好聽的一種。
: 沙沙的底噪。然後，是一個年輕男人有點緊張的聲音。
pa: 晚安。……今天的雪很大。妳的窗戶，我用報紙塞起來了。所以，不會冷。
pa: 啊，這樣就不是廣播了。……重錄。
: 只有這樣。可是，我們兩個都沒有把耳機拿下來。
- 「再聽一次。」
    : 我們聽了十一次。
    ruri shy: 我也錄了一個。……不可以現在聽。
    : 她把一張小小的記憶卡，塞進我的手心。
    ruri shy: 出去以後，睡不著的時候再聽。
    @ +ruri 15
    @ flag memcard
- 「妳也可以錄一個，給大家。」
    ruri surprise: 我？
    ruri think: ……晚安。這裡是，星野琉璃。電量，充足。
    ruri shy: 這樣，可以嗎？
    rin smile: 滿分。
    @ +ruri 13

# o_n3 | obs reina | out & day>=13 & day<=14 & ch>=3 | once | 12,5
: 圖書室裡，點著一盞小小的檯燈。玲奈對著一張空椅子，站得筆直。
@if peace
    reina think: 「早、早安，紬」。……太硬了。
    reina shy: 「早安啊，紬」。……太親熱了，會嚇到她。
    reina sad: 「早安」。……為什麼光是說早安，就要練習一個晚上啊。
    : 她對著椅子，又鞠了一次躬。
    ~ 明天早上，某個人大概會收到一句很奇怪的早安。
@else
    reina cold: 「我是來道歉的」。……不對。這樣像在下命令。
    reina sad: 「那個時候，我」……
    : 她說到一半，聲音就斷掉了。
    reina cry: ……練習的時候都說不出口，還談什麼本人。
    ~ 她在跟誰道歉呢。那張空椅子，剛好是紬每天坐的位子。
- （輕輕敲一下門，然後走開）
    reina surprise: 誰、誰？！
    : 我沒有露面。只是在門口，留下了一杯熱水。
    : 隔天，杯子洗得乾乾淨淨，放在我的牢房門口。
    @ +reina 9
- （安靜地聽她練完）
    : 第十四次的時候，她終於，一個字都沒有停地說完了。
    ~ ……說得很好。我在心裡，對她鼓了掌。
    @ +reina 7
@ note 深夜：玲奈在圖書室，對著空椅子練習說話。

# o_n4 | obs ruri | out & day==4 | once | 16,11
: 大廳的柱子前，琉璃抱著膝蓋坐在地上，對著那顆橘色的眼睛說話。
ruri normal: 今天的報告。早乙女茜，跌倒四次。一之瀨紬，笑了九次。
ruri normal: 九條玲奈，偷看一之瀨紬，十二次。
ruri think: 白瀨澪，捏袖口……七次。比昨天多。
: 眼睛一閃一閃，好像真的在聽。
ruri sad: 御堂凜，嘆氣的次數，數不完。……她把所有人的事，都放在自己的肩膀上。
ruri sad: 那樣，會壞掉的。
- （走過去，坐在她旁邊）
    rin normal: 那妳呢？妳的報告。
    ruri surprise: ……沒有人，問過我的。
    ruri think: 星野琉璃。說話，一百零四句。是平常的，三十倍。
    ruri shy: 狀態……良好。
    @ +ruri 11
- （悄悄回去，少嘆一次氣）
    : 我把已經到嘴邊的那口氣，吞了回去。
    ~ ……原來，有人在數啊。
    @ +ruri 6
@ note 深夜：琉璃說，澪捏袖口的次數變多了。那是她說謊時的習慣。

# o_n5 | obs yoruko | out & day>=23 & day<=26 | once | 5,10
@if ch>=3
    : 大門前，夜子把額頭靠在冰涼的喇叭上。
    yoruko sad: 外公。……是你吧。那個很慢的聲音。
    yoruko sad: 我把大家騙進來，你在生氣嗎？
    : 喇叭只有沙沙的雜音。
    yoruko sad: 我本來想，只要她們把真話說出來，我就可以恨得乾乾淨淨。
    yoruko cry: 可是她們把湯喝完了，還說好喝。……這樣，我要怎麼恨啊。
    pa: ……晚安。今天，沒有下雪。
    : 只是照著條件播放的，錄音帶。夜子卻像被摸了頭一樣，慢慢地蹲了下來。
@else
    : 大門前，夜子從柱子的暗門裡，拿出一支小小的麥克風。
    yoruko think: 「早安。今日的菜單是……」。嗯，太有精神了。
    : 她按下一個按鈕。喇叭裡，傳出那個冰冷的廣播聲。
    pa: 早安。
    ~ ……是她。一直都是她。
    yoruko sad: 可是，今天晚餐時的那句話……不是我錄的。
    yoruko sad: 外公，是你嗎？
- （走出去）
    yoruko surprise: ……御堂同學。妳聽到，多少？
    rin normal: 全部。
    yoruko smirk: 那麼，要告訴大家嗎？
    rin normal: 由妳自己說。我等妳。
    yoruko sad: ……妳真的，很會挑人的弱點。
    @ +yoruko 12
- （不出聲，回去睡）
    ~ 這是，她和她外公的時間。
    @ +yoruko 7
@ note 深夜：夜子對著大門前的喇叭，叫了一聲「外公」。

# o_n6 | obs mio | out & day==29 | once | 30,19
: 食堂的桌子前，澪一個人坐著，就著燭光在寫字。是一張明信片。
mio think: 「凜。這是第五十四張。第一次，寫給妳」。
mio think: 「如果明天，只有一個人不能出去的話」……
: 她停下筆，把那一行，慢慢塗掉了。
mio smile: 「明天的早餐，想吃妳煎的蛋。邊邊焦掉的那種」。
: 筆尖又動了一下。塗掉。再寫。再塗掉。
: 燭光底下，她捏著左邊的袖口。
- 「想吃的話，每天都煎給妳。」
    mio surprise: 凜？！不、不要看！
    : 她用整個上半身蓋住明信片。只露出通紅的耳朵。
    rin normal: 五十四張，不用寄了。直接給我。
    mio shy: ……還沒寫完。
    rin normal: 那我等。
    : 蠟燭燒掉一半的時候，她才把明信片推過來。上面，只剩下一行字。
    : 「凜，明天見。」
    @ +mio 14
    @ flag card54
- （從她手中，輕輕拿走筆）
    rin sad: 妳又在想，一個人留下來的事。
    mio sad: ……為什麼，會知道。
    rin normal: 袖子。
    : 她低頭看著自己的手。然後，把那隻手，放進了我的手心。
    mio cry: ……抓好喔。不然我又會跑掉。
    @ +mio 13
@ note 深夜：澪在寫第五十四張明信片。她塗掉了一行：「如果只有一個人不能出去的話」。

# c4b | sub
@ ch 4
@ flag c4done
@ bgm tense
: 樓梯間的鐵捲門，轟隆隆地升了起來。沒有時間休息了。
pa: 二樓，開放。最終審查，於舊教室進行。六人釋放。一人，留下。
yoruko sad: 有例外的。「院長的赦免狀」。在二樓的院長室。門要聽見一首完整的歌才會開。
tsumugi normal: 二樓有音樂室。樂譜一定還在那附近！
rin normal: 走。用跑的。
akane happy: 就等妳這句話！
@ note 最後一天。鐘聲響起之前，要在二樓找齊兩張樂譜、打開院長室，拿到赦免狀。

# bed_7 | obj bedA | day==30 & ch<5 & !trial | rep
: 自己的床。今天，沒有辦法在這裡睡到明天了。
- （坐下來，等待下一個鐘聲）
    ~ ……閉上眼睛，聽得見大家的腳步聲。
    @ passslot
- 還有事要做
    ~ 站起來。還沒有結束。

# court0b | obj c_desk | ch==4 & day<30 & !trial | rep
: 講台上放著一把木槌，底下壓著一張紙條：「第三十日，放學後開庭。」
@if item_pardon
    ~ 赦免狀已經在手上了。在那之前，還有時間。
@else
    ~ 在那之前，得先找到赦免狀。

# court7 | sub
@ sfx bell
: 放學後的鐘聲，響了。
: 一聲，又一聲。整座鳥籠都在震動。
pa: 第三十日。放學後。最終審查，開始。
: 口袋裡，赦免狀的紙角輕輕刺著手指。
rin normal: ……走吧。大家都在等。
@ goto court

# timeup | sub
@ sfx bell
@ bgm sad
: 放學後的鐘聲，響了。
: 一聲。
rin surprise: ……等一下。
: 兩聲。
rin shout: 等一下！再一下就好，再給我一點時間——！
: 三聲。
@ fade
@ at rin 5,11
@ at mio 5,12
@ at akane 7,10
@ at tsumugi 7,13
@ at reina 8,11
@ at ruri 9,12
@ at yoruko 3,13
pa: 第三十日。手續，未完成。
pa: 鐵捲門，降下。
@ sfx alarm
: 沉重的聲音，從四面八方落下來。高窗的光，一格、一格，變窄了。
: 最後一道光落在大廳的地板上，細得像一條線。澪伸出手，想要接住它。
: 線，斷了。
akane cry: ……騙人的吧。
reina sad: 誰都不准哭。……不准，哭。
: 說這句話的人，第一個哭了出來。
rin sad: 對不起。是我，沒有趕上。
mio sad: 不是妳一個人的錯。
rin sad: 可是，機關只認得我。只有我能……
mio normal: 凜。
: 她在黑暗裡，準確地找到了我的手。
mio normal: 不要又一個人，全部拿走。
@ fade
@ bgm calm
: 第三十一天的早晨，沒有鐘聲。
: 番茄罐頭，一個都沒有了。茜在走廊畫了新的跑道。紬開始寫第二本筆記本。
: 我在牆上，刻下第三十一道刻痕。
: 到了夜裡，一直沉默的喇叭，忽然自己響了起來。那個很慢、很舊的聲音，像在念給誰聽。
pa: ……未送達郵件，清冊。
pa: 零號牢房，床板之下。一件。
pa: 舊檔案庫，沒收物品之抽屜。五十三封。
pa: 院長室，相片之後。一件。書桌之上。一件。
pa: 以上四處，皆未送達。……逾期五十年。
: 停了很久。
pa: 若有人願意代為送達。……第二十二日之前，請告訴我。
: 沙沙聲消失了。
rin think: 第二十二日……。
~ 如果，能回到某一天的早上。
~ 這一次，我知道時間要用在哪裡了。
: 黑暗裡，握著我的那隻手，輕輕地晃了晃。
mio smile: ……去吧。我會在那裡，叫妳起床的。
@ end E15


# gated | sub
: 機關旁邊的小燈，是紅色的。
: 底下釘著一塊鐵牌：「本設備，{gate}開放。」
~ 今天急也沒有用。先做別的事吧。

# nightask | sub
@if nightev
    ~ 走廊那邊，好像有什麼動靜。
    - 躺下來休息
        ~ 有什麼事，明天再說。
        @ sleep
    - 溜出去看看
        ~ 大概只夠好好看一個地方。想睡的話，再回到自己的床上。
        @ sneak
@else
    @ sleep

# tired | sub
: ……有人在搖我的肩膀。
~ 頭好重。早上的時間，已經過去一半了。

# tiredq | sub
~ 睡過頭了。還好，今天沒有急著要做的事。

# unjail | sub
: 醒來的時候，對面的床上有人。夜子趁我睡著，把她送了回來。
: 澪縮成一團，睡得很沉。手背上的擦傷，貼好了紗布。

# dawnE1 | sub
pa: 收容，{day}。
mio normal: 早。……今天，也很冷呢。
rin normal: 早。

# dawnE2 | sub
pa: 收容，{day}。
: 我比鐘聲早醒了一點點，躺著數天花板的裂縫。
~ 離期限還有 {left} 天。

# dawnE3 | sub
pa: 收容，{day}。
: 對面的床，棉被已經摺好了。邊角對得整整齊齊。

# dawnM1 | sub
pa: 收容，{day}。
mio smile: 早安，凜。頭髮，翹起來了。
rin shy: ……哪裡？
: 她踮起腳，用手指幫我壓平。壓了三次才平。

# dawnM2 | sub
pa: 收容，{day}。
: 走廊傳來茜的腳步聲，還有玲奈喊「不要在走廊跑」的聲音。
~ 不知道從什麼時候開始，這就是早上的聲音了。

# dawnM3 | sub
pa: 收容，{day}。
: 牢房門口放著一杯熱水。杯子底下壓著一張紙：「喝完再出門」。字很漂亮。
~ ……是玲奈吧。

# dawnM4 | sub
pa: 收容，{day}。
: 我在牆上刻下今天的一道。離期限，還有 {left} 天。

# dawnL1 | sub
pa: 收容，{day}。
: 真正的床墊，真正的暖氣。隔壁床的夜子，把臉埋在枕頭裡。
yoruko blink: ……再五分鐘。
rin smile: 典獄長也會賴床啊。

# dawnL2 | sub
pa: 收容，{day}。
: 醒來的時候，窗戶上結了一層霜。有人在外側畫了七個圓圓的臉。
~ 哪一個是我？……大概是，眉毛皺在一起的那個。

# dawnL3 | sub
pa: 收容，{day}。
: 二樓的走廊，傳來哼歌的聲音。還是走音了。

# dinnerE1 | sub
@ seats
: 晚餐。番茄湯。
akane think: 今天的胡蘿蔔，形狀是不是比昨天整齊？
yoruko smile: 是嗎。大概是，廚師進步了。
- 「很好吃。」
    : 夜子低下頭，把自己的湯攪了很多圈。
    @ +yoruko 4
- 「茜，嘴角沾到了。」
    akane shy: 欸、哪裡哪裡！
    @ +akane 4

# dinnerE2 | sub
@ seats
: 晚餐。番茄湯。湯匙碰到碗的聲音，今天聽起來比較整齊。
tsumugi shy: 大家，喝湯的速度變得一樣了。
ruri normal: 平均誤差，十二秒。
- 「再來一碗吧。」
    @ +tsumugi 4
- 「連這個也在記啊。」
    ruri shy: ……習慣。
    @ +ruri 4

# dinnerM1 | sub
@ seats
: 今天的晚餐是輪到茜煮。湯是紅的，飯是紅的，連茶都有點紅。
reina sad: ……我開始懷念普通的番茄湯了。
yoruko smile: 謝謝誇獎。
- 「我覺得很有活力。」
    akane happy: 對吧！！
    @ +akane 4
- 「……水，給我水。」
    : 六個人同時把杯子推過來。
    @ +reina 3
    @ +mio 2

# dinnerM2 | sub
@ seats
: 今天的晚餐是紬煮的。照著書做的，每一塊蔬菜都一樣大。
tsumugi shy: 味、味道怎麼樣？
- 「有家裡的味道。」
    tsumugi happy: 真的嗎……！
    @ +tsumugi 5
- 「書上有寫幫忙洗碗的人嗎？」
    rin normal: 沒有的話，加一行。今天我洗。
    @ +tsumugi 3
    @ +reina 2

# dinnerM3 | sub
@ seats
: 今天的晚餐是琉璃煮的。七碗湯，每一碗的溫度都不一樣。
ruri normal: 依照，每個人喝湯的速度。調整過。
mio surprise: ……好剛好。
- 「妳記得每個人的？」
    ruri shy: 記得。不用，特別記。
    @ +ruri 5
- 「夜子的那碗呢？」
    ruri normal: 最燙。她會，等到最後才喝。
    yoruko surprise: ……妳連這個都知道。
    @ +yoruko 4
    @ +ruri 2

# after2 | sub
: 湯喝完了，卻沒有人先站起來。
~ 睡覺之前，再和誰坐一會兒吧。
- 澪 [!jailed & !solo]
    : 她把自己的椅子往旁邊挪了一點，空出一個人的位子。什麼都沒有說。
    rin cold: ……我只是坐在這裡而已。
    mio smile: 嗯。只是坐著。
    @ +mio 7
- 茜
    akane think: 吶，御堂。如果明天門開了，妳第一件事要做什麼？
    rin think: ……去學校道歉。開學典禮的致詞，我放鴿子了。
    akane happy: 好認真！我要吃三碗拉麵！
    @ +akane 7
- 紬
    : 她在燈下補一本掉了頁的書。手很巧。
    tsumugi smile: 書啊，受了傷，只要有人願意慢慢補，就還能再讀很久。
    @ +tsumugi 7
- 玲奈
    reina think: 我從來沒有，和這麼多人一起吃過飯。
    reina shy: ……很吵。但是，不壞。
    @ +reina 7
- 琉璃
    ruri normal: 妳今天，走了一萬一千四百步。
    rin surprise: 妳數了？
    ruri shy: ……腳步聲，我分得出來。
    @ +ruri 7
- 夜子
    yoruko think: 妳覺得，門會開嗎？
    rin normal: 會。
    yoruko smile: 好有自信。……萬一打開以後，外面什麼都沒有呢？
    rin normal: 那就再找下一扇。
    @ +yoruko 7

# dawn2 | sub
@ open infirmary
: 鐘聲。藍色的光從高窗落下來。第二天了。
rin normal: 早。
mio surprise: 早、早安。
~ ……習慣性地說出口了。戒了兩年，一覺醒來就破功了。
pa: 早安。圖書室的設備，今日開放。

# dinner2 | sub | ch==1
@ seats
: 第二天的晚餐。湯喝完了，大家輪流洗碗。玲奈從頭到尾都在抱怨水太冰。
: 我去放抹布的時候，在大鍋子後面，找到了一個碗。
: 碗口缺了一角。碎片用餐巾紙包著，塞在碗裡，藏得很裡面。
rin think: 誰打破的？
: 沒有人說話。茜看看左邊，又看看右邊。紬低著頭，兩隻手都收在桌子底下。琉璃睡著了。
rin normal: 打破東西不是錯。藏起來才是。說出來就好了。
: 還是沒有人說話。
~ 碎屑落在水槽的右邊。今天站在右邊的是玲奈。她洗到一半就走了。她的椅子底下，還有一小塊碎片。
~ 位置，順序，碎片。每一項都對得上。
~ 心裡的什麼地方，喀的一聲扣上了。每次找到答案的時候，都會有這個聲音。
~ 我喜歡這個聲音。它一響，就不用再想了。
- 「九條同學。是妳吧。」
    rin cold: 九條同學。是妳吧。
    reina think: ……有什麼根據？
    : 我一項一項講給她聽。講完之後，食堂裡很安靜。
    : 玲奈看了看那個碗，又看了看桌子對面。
    reina smirk: 既然御堂同學已經決定了，那就是我吧。
    rin cold: 什麼叫「那就是我吧」。做了就說做了。
    reina cold: 好啊。做了。然後呢？要停我的學嗎？
    rin cold: 從明天起，碗由妳洗三天。這樣就扯平了。
    reina smirk: 扯平。……真是方便的詞。
    @ -reina 5
    @ flag bowl_rei
    : 大家很快就散了。做錯的人負責，事情就結束了。很公平。
    @if !solo
        mio sad: 御堂同學。我覺得，不是九條同學。
        rin cold: 有證據嗎？
        mio sad: ……沒有。
        ~ 她沒有捏袖口。我過了很久，才注意到這件事。
- 「有誰看到什麼嗎？」
    rin normal: 有誰看到什麼嗎？什麼都可以。
    : 紬的肩膀動了一下。玲奈忽然站起來，椅子腳刮過地板，聲音很大。
    reina cold: 不過是一個碗。難道明天要用它喝湯嗎？
    : 話題就這樣被切斷了。她離開之前，往桌子對面看了一眼。
    ~ ……她是不是，知道什麼？
    @ +reina 6
    @ flag bowl_ask
- 「……沒受傷就好。」
    rin normal: 沒有人割到手吧？那就好。這個，明天我來磨平。
    akane happy: 御堂，妳會磨碗？！
    rin think: 刀都會磨了。
    : 紬抬起頭，嘴巴動了動，最後還是什麼都沒有說。
    @ +tsumugi 6
    @ +akane 3
    @ flag bowl_ask
@ note 第二天晚餐：有人打破了碗，藏在鍋子後面。
@ goto after2

# dawn3 | sub | ch==1
: 食物從倉庫的窗口送出來。每天七個罐頭，不多也不少。
~ 不多也不少的東西，就需要管理。
: 我拿著一張白紙，站在大廳的公布欄前面。
rin think: 值日表。照這個做，十天都不會亂。
- （照自己的判斷，排好每個人的工作）
    : 茜，鍋爐房。紬，在大廳中央大聲點名。玲奈，洗碗。琉璃，六點起床檢查電燈。澪，倒垃圾。夜子，擦走廊。
    ruri normal: 六點，是晚上的六點嗎。
    rin normal: 早上。
    ruri sad: ……世界末日。
    rin normal: 有問題嗎？……沒問題的話就開始。
    : 沒有人反對。我覺得我排得很好。
    : 走廊那邊，夜子跪在地上，一格一格地擦著磁磚。擦完一段，就扶著牆，慢慢站起來。
    rin normal: 月城同學。可以再快一點。
    yoruko smile: 是。御堂典獄長。
    @ flag roster_bad
    @ -yoruko 2
- （先問大家想做什麼）
    rin normal: 先說說看，想做什麼。
    : 大家愣了一下，好像沒想過會被問。
    tsumugi shy: 那、那個……我想，負責把書擦乾淨。
    akane happy: 我要跑腿！哪裡都可以！
    ruri normal: 夜班。
    yoruko think: ……可以坐著做的，比較好。
    rin think: 坐著？……好，那妳削胡蘿蔔。
    : 夜子眨了眨眼睛，笑了一下。那個笑容，和平常的不太一樣。
    @ +yoruko 7
    @ +tsumugi 4
    @ +ruri 4
    @ +akane 3
    @ flag roster_ok
@ note 大廳的公布欄，多了一張值日表。

# dinner3 | sub | ch==1
@ seats
@if roster_bad
    : 傍晚，值日表的格子全都打了勾。走廊發亮，燈也檢查了，連點名簿都寫得整整齊齊。
    rin normal: 看吧。有規則，事情就會順利。
    ~ 這兩年，我也是這樣過來的。六點半起床，道場，功課，明天的準備。每一個格子都填滿，就不會有空的地方，讓別的東西跑進來。
    @if !solo
        mio smile: ……嗯。
        : 澪打了一個很大的呵欠，慌慌張張地用袖子遮住。她的膝蓋上，沾著一圈灰色的水漬。
        ~ 倒垃圾，會弄濕膝蓋嗎？
@else
    : 傍晚，值日表的格子打勾了一半。另一半，寫著「明天」。
    akane happy: 垃圾倒了！順便跑了三圈！
    ~ 沒有全部做完。可是，沒有人看起來很累。
: 缺角的那個碗，今天是紬在用。
rin think: 碗口會割到嘴巴。還有別的。
tsumugi shy: 沒、沒關係。我用這個就好。
- 「那，喝的時候小心一點。」
    @ +tsumugi 5
- （把她的碗，跟自己的交換）
    tsumugi surprise: 御、御堂同學！
    rin normal: 我的嘴巴比較硬。
    : 她把臉埋進湯的熱氣裡，很久都沒有抬起來。
    @ +tsumugi 7
@ goto after2b

# after2b | sub
: 收完碗，離熄燈還有一點時間。
~ 去誰的旁邊呢。
- 茜
    : 她把兩張椅子排在一起，躺在上面看天花板。
    akane think: 吶，御堂。妳跑步的時候，都在想什麼？
    rin think: ……姿勢。
    akane happy: 好像會這樣說！
    @ +akane 7
- 紬
    tsumugi shy: 我在記今天的菜單。……番茄湯，番茄湯，番茄湯。
    rin smile: 作家的日記，還真是樸素。
    tsumugi smile: 可是，每一天旁邊坐的人都不一樣喔。
    @ +tsumugi 8
- 玲奈
    reina think: 妳的手。伸出來。
    : 她拿出護手霜，塗在我長繭的手掌上。
    reina shy: ……粗糙成這樣，看不下去而已。
    @ +reina 8
- 琉璃
    ruri normal: 今天，被叫名字的次數，十九次。
    rin surprise: 這也要數？
    ruri shy: 平常，一天零次。
    rin normal: 琉璃。……二十次。
    @ +ruri 9
- 夜子
    : 她在擦桌子，連桌腳都擦得很仔細。
    yoruko think: 吃完飯的桌子，要趁還溫溫的時候擦。這樣才擦得乾淨。
    rin normal: 是誰教妳的？
    yoruko smile: ……外公。
    @ +yoruko 8
- 澪 [!solo]
    : 她坐在窗台上，對著玻璃呵氣，畫了一隻圓滾滾的魚。
    rin think: ……鯨魚？
    mio sad: 是金魚。
    rin cold: 太胖了吧。
    mio smile: 很像喔。鼓起臉的時候。
    ~ 像誰？……我決定不問。
    @ +mio 8

# o_n7 | obs akane | out & day==3 & seen_akane_1 | once | 24,12
: 走廊上，有很規律的腳步聲。從這一頭到那一頭，停一下，再跑回來。
: 是茜。她脫了鞋子，外套綁在腰上，額頭上都是汗。
: 真的很快。頭髮在後面拉成一條紅色的線。
: 可是跑到走廊盡頭，通往樓下的樓梯口前面，她忽然停住了。像撞到一面看不見的牆。
akane sad: ……又不行。
- （走出去）「怎麼了？」
    akane surprise: 哇！嚇死我了！……沒有啊，就、煞車練習。
    akane sad: 我不喜歡樓梯。從前開始就是。
    rin think: 扭傷過？
    akane sad: ……不是我。
    : 說完，她自己先移開了眼睛，光著腳跑回牢房去了。
    @ +akane 9
- （安靜地看她再跑一次）
    : 她又跑了四次。每一次，都停在同一個地方。
    ~ 我站到她停下來的地方，往前看。只是普通的樓梯而已。
    @ +akane 5
@ note 深夜：茜在走廊跑步。每次跑到樓梯口前面，就會停下來。

# dawn4 | sub | ch==1
pa: 收容，第四日。鍋爐房的設備，今日開放。
: 第四道刻痕。
mio normal: 早。……今天，要去鍋爐房嗎？
rin think: 那裡很暗。怕的話不用跟。
mio shy: ……不怕。
@if !solo
    : 她捏住了左邊的袖口。

# dinner4 | sub | ch==1
@ seats
: 第四天的晚餐。
reina think: 早乙女。妳被分到哪一班？……我只是隨口問問。
akane happy: 二班！我連二班的教室在哪裡都還沒看過耶！
tsumugi shy: 我也是，二班……
akane happy: 真的假的！那我們是同班同學！
ruri normal: 三班。最後一排，靠窗。算過了，那裡睡覺最不容易被發現。
reina smirk: 妳休想。我也是三班，我會叫醒妳。
rin normal: 我是一班。
mio surprise: ……我也是。
rin think: 剛好？
mio smile: 嗯。剛好。
: 她捏住了左邊的袖口。
~ 這種謊，沒有必要拆穿。
yoruko smile: 我也是一班喔。不過，可能會跟不上。國中的時候，有一段時間沒有去學校。
akane sad: ……
: 茜用湯匙攪著已經沒有料的湯，攪了很多圈。
tsumugi sad: 家裡的人……一定在找我們了吧。都四天了。
- 「再等一下就好。不用十天。」
    rin normal: 邀請函，舊校舍，七個同一天不見的新生。線索這麼明顯，很快就會有人找來的。
    akane normal: 嗯！
    : 夜子沒有點頭。她看著自己的碗，好像有一句話已經到了嘴邊，又跟著湯一起喝了下去。
    @ +tsumugi 4
    @ +akane 3
- 「想家嗎？」
    tsumugi cry: ……有一點。
    : 玲奈把自己的餐巾紙，折好，放到她手邊。
    reina shy: 看什麼。我有兩張。
    @ +tsumugi 7
    @ +reina 3
mio smile: 制服，大家都很適合。
: 七個人互相看了看。本來應該在四天前，在櫻花下面，穿著它拍照的。
reina smirk: 那當然。我穿什麼都適合。
: 大家都笑了。

# dawn5 | sub | ch==1
: 早上起來，走廊的高窗是白的。
rin surprise: 都四月了。
yoruko normal: 山上嘛。春天，會來得比較晚。
rin think: 妳怎麼知道這裡是山上？
yoruko smile: ……下雪了，所以是山上。
pa: 收容，第五日。本日，無開放之設備。
~ 沒有事情可以做。
: 平常的星期天，我會去道場。揮竹刀，擦地板，把下個星期的東西準備好。一格一格填滿，中間沒有空的地方。
~ 原來沒有事情做的時候，會這麼安靜。
~ 安靜的時候，會聽見一些平常聽不見的東西。
~ 例如，國一的走廊。「我不認識她。」那句話的尾音，有一點點往上揚。
~ 我一直以為，那是嘲笑。……現在想起來，好像不是。
~ 我甩甩頭。沒有事情做，果然不好。
@ note 今天沒有能解的機關。早上和下午，各找一個人說說話吧。

# ev5_cup | talk reina | day>=5 & day<=6 & bowl_rei & seen_ev_reina & !badge3 | once
: 玲奈把用過的紙杯，一個一個疊起來。
reina think: 御堂。那個碗的事。妳那天，沒有問過我。
rin normal: 我問了。
reina cold: 沒有。妳說的是「是妳吧」。
: 我想了一下。她說得對。
rin think: 可是妳沒有否認。
reina normal: 否認的話，妳會信嗎？
~ 我想說會。話已經到了喉嚨，卻沒有出來。
- 「……那，是妳嗎？」
    reina smirk: 現在才問，水都涼了。
    @ +reina 5
    @ flag bowl_doubt
- 「證據都對得上。」
    reina normal: 是啊。都對得上呢。
    : 她站起來，把紙杯抱在懷裡走了。沒有發出一點聲音。
    @ -reina 2

# dinner5 | sub | ch==1
@ seats
: 第五天的晚餐。外面還在下雪。
@if bowl_rei
    : 玲奈的三天，今天剛好結束。她把手舉到燈下看了很久，什麼都沒有說。
: 輪到我洗碗。捲起袖子的時候，旁邊已經有人拿著抹布在等了。
@if solo
    akane happy: 我來擦！
    : 我洗一個，她擦一個。水真的很冰。洗到第四個碗，手指就沒有感覺了。
    @ +akane 5
@else
    mio shy: 我來擦。
    : 我們並排站著。我洗一個，她擦一個。水真的很冰。洗到第四個碗，手指就沒有感覺了。
    mio smile: 小時候，妳打破了三個盤子。
    rin shy: 兩個。
    mio smile: 第三個，是我幫妳藏起來的。
    rin surprise: ……藏在哪裡？
    mio normal: 鋼琴後面。現在，應該還在。
    - 「為什麼不告訴我？」
        mio smile: 因為，妳那天已經哭過兩次了。
        @ +mio 9
    - 「……我以為是我數錯了。」
        mio smile: 妳數得很對喔。數學，一直都是妳比較好。
        @ +mio 8
    @ flag dish
    : 最後一個，是缺角的碗。她擦得特別慢。
    mio normal: 藏東西的人……有時候，不是在藏自己的。
    ~ 我以為她還在說盤子。

# night5 | sub | ch==1 & !solo
@ room
@ bgm tense
@ off mio
: 熄燈。雪停了，月光很亮。
: 對面的床是空的。棉被整整齊齊。
rin surprise: ……澪？
- 躺下來等她
    : 過了很久，門邊傳來很輕的腳步聲。她站了一會兒，幫我把毯子拉好。
    ~ 我閉著眼睛，什麼都沒有問。
    @ +mio 3
    @ sleep
- 去找她
    @ sneak
    @ note 深夜，澪不在牢房裡。

# dawn6 | sub | ch==1
pa: 收容，第六日。醫務室的設備，今日開放。
@if badge1 & badge2
    ~ 只剩最後一枚。今天，把它拿到手。
@else
    ~ 還差好幾枚。沒解完的，現在都還能補。

# dinner6 | sub | ch==1
@ seats
: 晚餐。桌上，只有六個碗。
akane surprise: ……咦？少一碗？
: 缺角的那一個，不見了。
pa: 今日的配給，六人份。請自行分配。
: 誰都沒有伸手。湯的熱氣，在沉默裡慢慢變淡。
- 「我不餓。大家吃吧。」
    rin normal: 我不餓。大家吃吧。
    : 說完的瞬間，肚子發出了很大的聲音。
    akane happy: 噗、哈哈哈哈！
    : 結果，每個人都從自己的碗裡，倒了一點點給我。鍋蓋倒過來當碗，滿到快要溢出來。
    @ +mio 5
    @ +akane 4
    @ +tsumugi 4
    @ +reina 2
    @ +ruri 2
    @ flag share_self
- 「七個人平分。一口都不能少。」
    rin normal: 倒回鍋子裡，重新分成七份。
    ruri normal: 每份一百七十一毫升。
    : 茜從牆上拿下鍋蓋，倒過來擦一擦，說這個給她。她捧著鍋蓋喝湯，灑了一半在袖子上。
    : 夜子看著自己的碗，露出有點困惑的表情。
    yoruko think: ……六碗，也可以變成七碗啊。
    rin normal: 當然可以。一開始就是七個人。
    @ +ruri 5
    @ +tsumugi 4
    @ +yoruko 6
    @ flag share_all
- 「為了整體，應該抽籤。」
    rin cold: 抽籤最公平。輸的人忍耐一晚。
    : 抽到短籤的人，是澪。
    mio normal: 沒關係。我本來就吃得少。
    ~ ……公平。明明是公平的。為什麼這碗湯，一點味道都沒有。
    - （把自己剩下的一半，推給她）
        rin cold: 吃不下了。浪費。
        mio shy: 妳的「吃不下」，跟以前一樣，都是騙人的。
        @ +mio 8
    - （什麼都沒說）
        @ -mio 6
: 過了一會兒，夜子起身去添柴火。左腳落地的時候，輕輕地頓了一下。
@if solo & sus>=2
    @ goto accuse
@if badge1 & badge2 & badge3
    : 我把三枚徽章，在桌上排成一列。
    akane happy: 齊了！御堂，妳一個人全解開了！
    rin think: 大門上寫著，第七天的鐘聲之前，不會回應。
    rin normal: ……那就，明天。
    ~ 大家回家，去學校，把遲到六天的典禮補回來。我是這樣想的。
@else
    pa: 補充說明。機關，只回應最先打開牢門的人。
    : 所有人的視線，一起落在我身上。
    rin normal: ……我知道了。剩下的，我會解完。
    @ note 機關只回應最先打開牢門的我。沒解完的，之後還可以繼續。

# dawn7 | sub | ch==1
pa: 收容，第七日。
@if badge1 & badge2 & badge3
    pa: 大門，已經準備好了。
    : 掌心裡，三枚徽章微微發熱。
    akane happy: 出去以後，我要先吃拉麵！三碗！
    reina shy: ……出去的時候，頭髮要整齊一點。
    @ note 第七天。大門開始回應了。把三枚徽章嵌進去看看。
@else
    pa: 大門，會等待徽章到齊。但是，日子不會等待。
    @ note 第七天。徽章還沒有到齊，得趕快補上。

# dinner7 | sub | ch==2 & !film | once | late
@ seats
@if mioin
    @ off mio
    : 澪沒有來吃晚餐。她的位子，空著。
: 沒有人吃得下。剛才的廣播，好像還留在每個人的耳朵裡。
: 旁觀、逃避、傲慢、漠然、謊言。……正義。
@if !ctrl_open
    ruri normal: 監控室的門，有獨立電源。從通風口接線。最快，明天早上。
- 「正義，為什麼會是罪？有人知道嗎？」
    : 六支湯匙，同時停住了。
    : 茜看著桌子。紬把臉藏在眼鏡後面。玲奈張開嘴，澪對她輕輕搖頭。
    reina sad: ……明天，妳自己去看吧。
    ~ 原來大家都知道。只有我不知道。
    @ +reina 4
    @ +mio 3
- 「不管是什麼罪，飯還是要吃。」
    rin normal: 吃飽了再煩惱。這是劍道社的規矩。
    akane smile: ……好像歐巴桑喔。
    : 緊繃的空氣，稍微鬆了一點點。可是，沒有人看我。
    @ +akane 5
    @ +tsumugi 4
~ 第一天，夜子問過我。如果有人做錯了事，自己卻不知道呢？
~ 「那就該有人告訴她。」我說得那麼快，連想都沒有想。
~ 她那時候看了我很久。她在等什麼？
~ 不會的。我把這兩年，從頭到尾想了一遍。我沒有說過謊，沒有欺負過人，沒有逃走過。
~ 我一項一項檢查，每一項都是對的。可是，手心一直在冒汗。

# night7 | sub | ch==2 & !film | once | late
@ room
@ bgm tense
@if mioin
    @ off mio
: 熄燈以後，我在日記上寫了幾行字。
@if roster_bad
    : 「第一週。徽章，三枚。值日表，全部打勾。」
@else
    : 「第一週。徽章，三枚。值日表，打勾了一半。」
: 「早乙女睡不著的時候會跑步，一之瀨用缺角的碗，九條會泡沒有茶葉的茶，星野聽得出每個人的腳步，月城半夜煮湯。」
~ 一個星期前，她們都是陌生人。
@if !jailed & !solo
    : 「白瀨，還是不吃大塊的番茄。」
    mio sad: ……御堂同學。明天，如果妳看完之後，覺得很難受的話……
    mio sad: 可不可以，先不要一個人待著。
    - 「我不會怎麼樣的。我沒有做錯事。」
        : 黑暗裡，她很久都沒有出聲。
        mio sad: ……嗯。晚安。
        @ flag sure
    - 「……知道了。晚安。」
        mio smile: 嗯。晚安。
        @ +mio 5
@ goto nightask

# dawn8 | sub | ch==2 & !film
pa: 收容，第八日。
@if mioin
    @ off mio
    : 對面的床，整晚都是空的。洗衣房的方向，通風口的蓋子掉在地上。
@if !ctrl_open
    : 琉璃坐在監控室的門口，眼睛下面有兩個黑眼圈。
    ruri normal: 線，接好了。剩下的，開門就可以。
~ 今天，就會知道了。

# dinner8 | sub | film & ch==2 | once | late
@ room
@ bgm sad
: 晚餐的鐘聲響了。我沒有去。
~ 左腿骨折。一年沒有去學校。左腳比右腳慢零點二秒，站久了，會變成零點四。
@if roster_bad
    ~ 幾天前，我叫她跪在地上擦走廊，從一頭擦到另一頭。我還對她說，可以再快一點。
    ~ 「是。御堂典獄長。」她笑著回答我。
@if sure
    ~ 「我沒有做錯事。」昨天晚上，我是這樣說的。
~ 救了紬的手，寫值日表的手。都是同一隻。
~ 「做錯了事，就該負責。」
~ 我對多少人說過這句話？對遲到的同學，對說謊的學妹，對澪。說的時候，背都挺得很直。
~ 怎麼負責？要負多少？負到什麼時候？……從來沒有人問我，我也從來沒有想過。
~ 原來，我一直拿著一句，自己都沒有讀完的話。
: 門外有人放下了什麼，站了一會兒，又走開了。我沒有去看是誰。

# night8 | sub | film & ch==2 | once | late
~ 一閉上眼睛，就是那段四十秒的影片。
@if wasjailed | solo
    ~ 對面的床上，傳來小小的呼吸聲。我數著它，一直數到天亮。
@else
    mio normal: ……睡不著的話，可以數我的呼吸喔。
    ~ 一、二、三……。數到四十七的時候，我就睡著了。
    @ +mio 4
@ sleep

# dawn9 | sub | film & ch==2 | once | late
@ room
@ bgm sad
: 早上，我沒有刻今天的刻痕。
: 澪出去的時候，在我的枕頭邊放了一杯水，說她會在外面。她沒有說不要難過，也沒有說沒關係。
@ off mio
: 牢房的門關著。
@ sfx knock
: 咚咚咚咚咚。很大聲。
akane shout: 御堂！是我！妳、妳不用開門！我只是，呃，路過！
: 她在門外站了很久，腳尖一直在踢地板。
- （打開門）
    akane surprise: 欸、欸！妳開了！我、我還沒想好要說什麼！
    : 她手忙腳亂地把一瓶運動飲料塞給我，臉紅得像番茄。
    akane sad: ……明天，我有話要跟妳說。明天一定來。
    @ +akane 8
    @ flag open_akane
- 「……我沒事。」
    akane sad: 騙人！……可是，好。明天，我再來。明天一定來。
    @ +akane 4
- （不出聲）
    akane sad: ……今天說的話，好像很狡猾。所以我明天再來。明天一定來。
    @ +akane 2
@ sfx knock
: 叩、叩。小小聲的。
tsumugi sad: 那個……我念一頁書給妳聽。不想聽的話，也沒關係。
: 是一本童話。念到公主醒來以前，就停了。
- （打開門）「……後面呢？」
    tsumugi surprise: ！……後面的，明天再念。這樣，妳明天就會想聽。
    @ +tsumugi 9
    @ flag open_tsumugi
- 「謝謝。」
    tsumugi smile: ……嗯。後面的，等妳想聽的時候再念。
    @ +tsumugi 5
- （不出聲）
    : 書被輕輕地放在門口。
    @ +tsumugi 2
: 有人用鞋跟踢了一下門。
reina cold: 御堂。妳要躲到什麼時候，我不管。但是妳的手，裂開了吧。
: 門縫底下，滑進來一條小小的護手霜。
- （打開門）
    reina surprise: 哇！妳、不要突然開！
    reina shy: ……擦一擦。難看死了。
    @ +reina 8
    @ flag open_reina
- 「……謝謝。」
    reina shy: 哼。我只是，剛好有兩條。
    @ +reina 5
- （不出聲）
    reina sad: ……會好的。手也是。
    @ +reina 2
: 中午過後，門外多了一個人的呼吸聲，很平穩，很慢。
rin sad: ……星野？妳在做什麼？
ruri normal: 充電。妳不用開門。這裡剛好，很安靜。
- （靠著門坐下來）
    : 隔著一扇門，我們背靠著背。她在那裡坐了一整個下午，什麼都沒有說。
    ~ 不知道為什麼，那是我那天唯一睡著的一段時間。
    @ +ruri 11
    @ flag open_ruri
- （回到床上）
    : 她在那裡坐了一整個下午。我聽著那個呼吸聲，睡著了一會兒。
    @ +ruri 6
: 傍晚，走廊上又有腳步聲。
: 右腳，左腳。右腳，左腳。左腳落下去的時候，慢了一點點。
~ 零點四秒。
~ 我把呼吸停住了。
: 影子停在我的門前。沒有敲門，也沒有說話。
~ 我知道是她。她大概也知道，我知道。
- （站起來，走到門邊）
    : 手放在門上，卻推不下去。對不起。那三個字太輕了，輕得連我自己都說不出口。
    : 隔著一塊木板，兩個人都沒有出聲。很久以後，右腳，左腳，慢慢地走遠了。
    @ +yoruko 9
- （坐在床上，看著那道影子）
    : 影子停了很久。右腳，左腳，慢慢地走遠了。
    @ +yoruko 4
@ fade
: 天黑以後，我打開了門。
: 地上排著六樣東西。運動飲料。夾著書籤的童話。繡著金色皇冠的毛巾。裝了電池的小燈。一顆紙星星。
: 最旁邊，是一碗已經涼掉的番茄湯。番茄切得很小塊。
: 沒有一樣寫著名字。
~ 番茄很小塊，胡蘿蔔切得很整齊。是她切的。被我推下去的人，每天晚上，站著，切給我吃。
~ 我不知道自己有沒有資格喝。可是，倒掉的話，就又是一次，沒有回頭了。
: 我蹲在走廊上，把那碗湯喝完了。
@ on mio
@ note 門外放著六樣東西，沒有署名。
@ skipday

# dawn10 | sub | film & ch==2 | once | late
@ room
: 我把昨天和今天的刻痕，一起補上了。
: 早上六點，牢房的門口站著一個人。眼睛腫腫的。
akane sad: ……我來了。說好的。
~ 該出去了。她們每一個人，都來敲過我的門。
@ note 告解室的門開著。也該聽聽茜和玲奈想說的話。

# dinner10 | sub | film
@ seats
: 晚餐。鍋蓋掀開的瞬間，七個人一起嘆了口氣。
akane sad: 番茄湯。
reina cold: 番茄湯。
ruri normal: 番茄湯。連續，{n}次。
tsumugi think: 那個……如果，加一點別的東西呢？
: 她指了指廚房的櫃子。裡面有起司粉、玉米罐頭、不知道誰藏的餅乾，還有一整排調味料。
rin think: 誰來決定要加什麼？
: 六個人的眼睛，不約而同看向我。
~ 我現在，連湯要加什麼，都不敢決定。
reina cold: 只是湯而已。選錯了，頂多難喝。
- 玉米和起司
    : 熱熱甜甜的味道，一下子散開來。
    akane happy: 好吃！這個可以賣！
    @ +akane 5
    @ +tsumugi 5
- 「……一人選一樣，全部丟進去。」
    : 餅乾、胡椒、糖、起司、玉米、醬油，還有琉璃堅持要放的薄荷糖。
    reina angry: 這是犯罪！這才是真正的犯罪！
    : 味道非常可怕。可是每個人都喝了兩碗，一邊喝一邊笑到流眼淚。
    @ +ruri 5
    @ +reina 5
    @ +mio 3
    @ flag hellsoup
- 照原樣就好
    rin normal: 有人花時間煮的。照原樣就好。
    : 夜子的湯匙，停了一下。
    yoruko shy: ……鹽，明天會少放一點的。
    @ +yoruko 8
    @ +mio 2
tsumugi smile: 從明天開始，大家輪流煮，怎麼樣？
: 沒有人反對。

# o_n8 | obs tsumugi | out & day==10 & seen_tsumugi_1 | once | 15,5
: 圖書室的燈還亮著。紬趴在桌上寫字，寫得很快，好像怕忘記。
tsumugi think: 「她蹲在走廊上，把那碗湯喝完了。」……嗯。
tsumugi sad: 「沒有人知道，門外的六個人，其實都躲在轉角。」
~ ……都躲在轉角？
: 她把筆放下，揉了揉眼睛，又把最後那一句劃掉了。
tsumugi shy: 這個，還是不要寫好了。她會害羞的。
- （退後三步，用力地踏著地板走過去）
    : 等我走到門口，她已經把筆記本闔上，坐得端端正正。
    tsumugi surprise: 御、御堂同學！還、還沒睡啊？
    rin normal: 嗯。……昨天的湯，很好喝。
    : 她愣了一下，然後把臉整個藏到筆記本後面。
    @ +tsumugi 10
- （悄悄地離開）
    ~ 我摸了摸自己的臉。燙的。
    @ +tsumugi 6
@ note 深夜：紬在寫小說。原來那天，大家都躲在轉角。

# dinner11 | sub | c3done & ch==3 | once | late
@ seats
@ at yoruko 31,21
: 晚餐。湯鍋冒著熱氣。桌邊，空著一個位子。
: 夜子端著自己的碗，站在爐台旁邊。
yoruko smirk: 我在這裡吃就好。犯人和人質同桌，有點奇怪吧。
akane think: ……嗯——
reina cold: 說得沒錯。是很奇怪。
: 沒有人動。湯匙碰到碗的聲音，特別大聲。
~ 她把重量放在右腳上，左腳輕輕地踮著。
~ 那隻腳，是我的手肘。我每看一次，就想把眼睛移開。可是移開，就跟那天一樣了。
- 「坐下來。湯會涼。」
    rin normal: 坐下來。湯會涼。
    yoruko surprise: ……妳不生氣嗎？
    rin sad: 我沒有資格生氣。
    rin sad: ……可是，讓人站著吃飯。這種事，我看不下去。
    : 話說出口，我自己也愣住了。
    mio smile: ……是凜。
    @ sit yoruko 28.4,17.55,0
    : 她猶豫了很久，才把椅子拉開。只坐了前面三分之一。
    @ +yoruko 10
    @ flag yo_seat
- （把椅子搬到她旁邊，一起站著吃）
    @ at rin 30,21
    yoruko surprise: ……妳在做什麼？
    rin cold: 吃飯。
    : 過了一會兒，澪也端著碗走過來。然後是茜。然後是紬。
    reina angry: 妳們這樣很沒規矩耶！……等、等我一下！
    : 最後，七個人全都站在爐台旁邊，擠成一團喝湯。
    @ +yoruko 11
    @ +mio 4
    @ +akane 3
    @ flag yo_seat
- 「大家的心情，還需要時間。」
    rin sad: 夜子。給大家一點時間。
    yoruko normal: 嗯。我最擅長的，就是等。
    ~ 她說得那麼輕鬆，反而讓人胸口悶悶的。
    @ +reina 4
    @ +akane 3

# dawn12 | sub | c3done & ch==3 & !b1in
@ room
pa: 收容，第十二日。地下之設備，明日起開放。
@ at rin 29,18
@ at akane 28,17
@ at reina 30,17
tsumugi sad: 研習的通知，只寫到第十天。……媽媽，應該已經去報警了吧。
: 夜子低著頭，把自己的那一碗湯，推開了。
akane think: ……今天，要做什麼？
: 沒有人回答。過了幾秒，視線又一個一個飄到我這邊來。
rin sad: 妳們決定就好。
tsumugi think: 那，要不要先去看看樓梯？
reina think: 還是先弄清楚規則？
ruri blink: 睡覺。
akane think: 御堂覺得呢？
rin sad: ……都可以。
: 於是，什麼都沒有開始。

# dinner12 | sub | c3done & ch==3 | once | late
@ seats
: 洗衣房的水管漏了水，沒有人去修。爐子上的湯沒有人顧，燒焦了。整條走廊都是苦的味道。
reina sad: 要是平常，早就有人在那裡大呼小叫了。
: 我聽見了。我把鍋子拿去泡水，沒有說話。
~ 我以為只要我不做決定，就不會有人受傷。
~ 可是今天一整天，每個人都餓著肚子，而且沒有人笑。
~ 什麼都不選，原來也是一種選擇。而且，是把代價丟給別人去付的那一種。
- 「……對不起。」
    akane sad: 不是要妳道歉啦。就是……有點寂寞。
    @ +akane 4
- （默默地分餅乾）
    : 一人兩片。茜把自己的第二片，折成一半，放回我手裡。
    @ +akane 3
    @ +mio 3

# o_n9 | obs yoruko | out & c3done & seen_dinner12 | once | 40,11
: 洗衣房的燈亮著。夜子蹲在地上，用布條一圈一圈纏著漏水的接頭。旁邊放著刷得發亮的鍋子。
yoruko normal: ……習慣了。這棟房子老了，到處都會壞。
: 她沒有回頭，卻好像知道是我。
rin sad: 我來。
yoruko think: 妳會嗎？
rin sad: ……不會。
yoruko smile: 那，幫我拿著燈。
: 我拿著燈，蹲在她旁邊。兩個人都看著水管，沒有看對方。這樣比較容易。
@if roster_bad
    rin sad: 走廊……那個時候。我不知道妳的腳。
    yoruko normal: 嗯。我知道妳不知道。
    rin sad: 知道的話，妳應該要說。
    yoruko smirk: 說了，就不好玩了呀。我想看看，妳會不會自己發現。
    : 我說不出話。
    yoruko think: 不過，那條走廊，我只擦了一半喔。
    rin surprise: 什麼？
    yoruko normal: 後面的那一半，半夜有人來擦。點名簿也是，鍋爐房的灰也是，六點的燈也是。
    yoruko normal: 有一個人，連自己的份都沒有做完，就跑去做大家的。我還以為，是妳叫她做的呢。
    ~ 全部打勾的格子。很小很小的字。膝蓋上，一圈灰色的水漬。一個大大的呵欠。
    ~ 「看吧。有規則，事情就會順利。」那天，我是這樣對她說的。
    @ flag roster_known
@else
    yoruko think: 妳那天，讓我坐著削胡蘿蔔。
    rin think: ……妳說坐著比較好。
    yoruko smile: 嗯。我嚇了一跳。我本來都準備好，要更討厭妳一點的。
- 「以後，壞掉的東西，叫我一起修。」
    yoruko surprise: ……妳不是不會嗎？
    rin normal: 我會拿燈。
    @ +yoruko 11
- 「為什麼要一個人修？」
    yoruko think: 因為，以前也只有一個人。
    yoruko sad: 外公半夜都在修東西。我一直不知道，他是在修給誰住的。
    @ +yoruko 9
@if roster_bad
    : 我回到大廳，把值日表撕了下來。
@ note 深夜：夜子一個人，把壞掉的東西全部補好了。

# roster_mio | talk mio | roster_known & !(ch==2) & !jailed | once
rin sad: 走廊。點名簿。鍋爐房的灰。……是妳做的吧。
mio surprise: ……咦。
: 她捏住了左邊的袖口。看見我在看，又慢慢地鬆開了。
mio shy: ……嗯。因為，妳排得很高興。
mio sad: 說做不來的話，妳會覺得，是自己排錯了。
- 「就是排錯了。妳應該告訴我。」
    mio surprise: ……可以嗎？
    rin normal: 可以。錯的時候，馬上說。
    mio smile: 嗯。……那，今天的妳，襪子穿反了。
    rin shy: 那種的也要說？！
    @ +mio 11
- 「……謝謝。還有，對不起。」
    mio smile: 我比較喜歡，前面那句。
    @ +mio 10

# dawn13 | sub | c3done & ch==3 & !b1in
@ room
pa: 收容，第十三日。地下，開放。
: 去地下的樓梯口，紬抱著什麼東西，站在那裡。
~ 是那個，缺角的碗。
@ at tsumugi 38,14
@ note 地下開放了。先去跟紬說說話，再下去看看。

# reina_bowl | talk reina | bowl_known & ch>=3 | once
: 玲奈踮著腳，想把歪掉的窗簾掛好。
rin sad: 碗的事。……不是妳。
: 她的手停在半空中。
@if bowl_rei
    reina normal: 現在知道了？
    rin sad: 我沒有問妳。我說的是「是妳吧」。
    rin sad: 兩年前，沒有一個人來問我是不是真的。我一直覺得，那是最過分的事。
    rin sad: 結果，我對妳做了一模一樣的事。對不起。
    reina think: ……一句對不起，要抵三天的碗？
    rin normal: 不夠。所以，接下來的碗我洗。
    reina cold: 不要。妳洗的碗，油都沒有沖乾淨。
    : 她轉過去，繼續掛那片窗簾。過了一會兒，背對著我開口了。
    reina sad: 那時候不否認，不是在護著她。只是想看看，被人那樣說，是什麼感覺。我以前，常常對別人那樣說。
    - 「什麼感覺？」
        reina normal: 水很冰。
        @ +reina 14
    - （幫她把窗簾的另一邊掛好）
        : 兩個人一起，窗簾一下子就掛直了。
        reina shy: ……早點來幫忙就好了嘛。
        @ +reina 15
@else
    rin think: 妳那天就看出來了，對吧。所以才故意打斷我。
    reina shy: ……她的手抖成那樣，看不出來的人才奇怪。
    reina sad: 我沒有立場護著她。所以，只能踢椅子。
    - 「踢得很好。」
        reina smirk: 那當然。
        @ +reina 11
    - 「下次，也告訴我。」
        reina normal: ……下次，妳要自己看出來。
        @ +reina 10

# dinner13 | sub | ch==3
@ seats
: 晚餐。燈比昨天亮了一點點。
@if b_power
    ruri normal: 發電機。五十年，還會動。
    reina think: 比某些人耐用。
@ goto after3

# after3 | sub
: 收完碗，離熄燈還有一點時間。
~ 去誰的旁邊呢。
- 澪
    : 她在縫補一條襪子。針腳很小，很整齊。
    rin think: 那是……我的襪子。
    mio smile: 破了一個洞。走路的時候，會冷吧。
    @ +mio 8
- 茜
    akane think: 吶，御堂。妳有想過「如果那天沒有……」這種事嗎？
    rin sad: ……每天。
    akane smile: 我也是。原來不是只有我啊。
    @ +akane 8
- 紬
    tsumugi smile: 今天的日記，寫了三頁。
    rin think: 發生了那麼多事嗎？
    tsumugi shy: 沒有。只是，想記得久一點。
    @ +tsumugi 8
- 玲奈
    : 她在燈下磨那個缺角的碗。磨得很慢，很仔細。
    reina shy: ……看什麼。會割到嘴巴，很危險。
    @ +reina 8
- 琉璃
    ruri normal: 御堂凜。今天，嘆氣，十一次。比昨天，少九次。
    rin shy: ……不要數那個。
    @ +ruri 9
- 夜子
    : 我們並排坐著削胡蘿蔔。她削的皮，可以一直連著不斷。
    yoruko smile: 削斷的話，要重來喔。
    rin angry: 哪有這種規則。
    @ +yoruko 8

# dawn14 | sub | ch==3
@ room
pa: 收容，第十……四……
: 廣播的聲音，斷斷續續的。燈也一閃一閃。
ruri think: 發電機，不穩。今天，不要用太多電。
~ 今天沒有急著要做的事。

# dinner14 | sub | c3done & ch==3 | once | late
@ fade
@ sfx alarm
@ bgm calm
@ tint dark
: 傍晚，整棟鳥籠忽然黑了下來。
ruri normal: 明天再修。它也，沒電了。
: 暖氣停了，牢房冷得像冰箱。不知道是誰先抱著棉被走到大廳的。等我發現的時候，柱子旁邊已經鋪了七床被子，圍成一圈，中間放著一盞小燈。
@ at rin 18,14
@ at mio 17,14
@ at akane 20,14
@ at tsumugi 21,13
@ at reina 16,13
@ at ruri 15,12
@ at yoruko 21,11
akane smirk: 既然這樣——當然要講鬼故事吧！
reina cold: 幼稚。
: 她坐在最靠近燈的位置。
: 茜的鬼故事，講到一半自己先笑場。紬的講得太好了，沒有人敢出聲。
tsumugi normal: 「然後，門後面的那個人，也在數她的心跳」。
: 玲奈忽然站了起來。
reina sad: 我去洗手間。
: 她站了十秒鐘，又坐了下來。
reina shy: ……有沒有人，剛好也要去？
: 五個人同時舉手。大家都笑了。
yoruko smile: 換我了。
yoruko normal: 從前，有一個女孩子，在樓梯上走路。有人撞到她。她伸手想抓住什麼，什麼都沒抓到。
: 茜的手電筒，喀的一聲關掉了。
yoruko normal: 她躺在很白的房間裡，躺了一年。每天都在想，等我能走路了，要去找她們。每一個人。
yoruko sad: 她把這件事，當成早餐吃，當成晚餐吃。慢慢地，就變成鬼了。
~ 我看著自己放在膝蓋上的手。
yoruko think: 可是，很奇怪。每個星期，門縫底下都會有人塞東西進來。一張紙。
yoruko sad: 女鬼不能開門。一開門，鬼就做不成了。所以她躲在門後面，等那個人的腳步聲走遠，再把紙撿起來。五十三次。
mio surprise: ……
tsumugi sad: 後來呢？
yoruko sad: 不知道。這個故事，我還沒有想好結局。
- 「……不用急著想。」
    rin sad: 等妳想好了，再講給我們聽。
    yoruko surprise: ……會很久喔。
    rin normal: 嗯。會等妳。
    @ +yoruko 11
- （什麼都沒說，把手放到她旁邊的被子上）
    : 沒有碰到她。只是放在那裡。
    : 過了很久，她的小指，往我這邊移動了一公分。
    @ +yoruko 12
- 「那個把她撞下去的人呢？」
    yoruko think: 那個人啊。聽說，現在每天晚上都會說夢話。
    rin surprise: ……咦？
    yoruko smirk: 秘密。
    @ +yoruko 8
~ 五十三次。每個星期，有一個人在門外，有一個人在門裡。
~ 而我，在那條走廊的另一頭，每個星期都去道場，揮五百下竹刀，相信自己是最委屈的那個人。
: 澪從被子裡爬出來，抱著枕頭，走到夜子旁邊，把自己的被子拉過去，和她的疊在一起。
mio shy: 這裡……比較冷。所以。
: 夜子愣愣地看著她。過了很久，才往旁邊挪了一點位置。
@ +mio 4
@ flag blackout
@ note 停電的晚上，七個人第一次睡在同一個地方。

# night14 | sub | blackout | once | late
: 七個人擠在一起睡著了。茜踢被子，玲奈說夢話。我躺在最邊邊，聽著七種呼吸聲。
: 我在黑暗裡摸到日記，寫得歪歪扭扭的。
@if bowl_rei
    : 「第二週。我推了一個人，罰了一個人，累壞了一個人。都是在我覺得自己是對的時候。」
@else
    : 「第二週。我推了一個人，沒有回頭。那時候，我覺得自己是對的。」
: 「她們還是，把被子鋪在我旁邊。」
@ sleep

# dawn15 | sub | ch==3
@ room
pa: 收容，第十五日。舊水道，開放。
: 琉璃和茜一早就去踢了發電機一腳。燈亮了。
akane happy: 修好了！
ruri normal: 不算，修理。但是，亮了。

# dinner15 | sub | c3done & reina_conf & ch>=3 | once | late
@ seats
: 晚餐。今天輪到夜子煮。
yoruko smile: 九條同學的，多放了一點胡蘿蔔。最近很辛苦呢。
reina cold: 不用妳來稱讚。
: 玲奈放下了湯匙。
reina angry: 妳為什麼可以這麼輕鬆？坐在這裡，跟大家一起喝湯，好像什麼事都沒有。
reina angry: 妳把我們關起來了！十天早就過了！紬的媽媽，現在一定到處在找她！
tsumugi sad: 玲奈同學……
yoruko smile: 是呢。
yoruko smile: 那麼，九條同學丟掉別人的筆記本以後，有好好睡覺嗎？
: 空氣一下子裂開了。
reina angry: 我道歉了！
yoruko cold: 我也道歉了呀。
reina shout: 妳那個才不叫道歉！妳只是說「遊戲結束」！
: 椅子往後倒，發出很大的聲音。夜子站了起來。
yoruko shout: 因為我不知道要怎麼說啊！
yoruko cry: 躺在那裡一整年，沒有人來，我每天都在想妳們的臉！我本來只想恨妳們的！我準備了好久！
: 我第一次聽見她大叫。她自己好像也是。
reina cry: ……那妳就恨啊。
reina cry: 不要一邊恨，一邊把我的番茄切成小塊。我會不知道，該拿什麼臉看妳。
~ 茜看我，紬看我。以前的我，早就站到她們中間了。各退一步，互相道歉，明天起一切照舊。很公平。
- （留在座位上，什麼都不說）
    : 我把手放在膝蓋上，用力握住。
    @ flag quiet15
    @ +mio 3
- 「夠了。兩個人都坐下。」
    rin angry: 夠了。兩個人都坐下。
    reina angry: 不要用那種口氣！妳又要判誰對誰錯了嗎！
    yoruko cold: 御堂典獄長。這個，不是妳的案子喔。
    ~ ……。
    @ -reina 3
    @ -yoruko 3
- （撿起倒下的椅子，放回去）
    : 兩個人都看了我一眼，又把臉轉開。
    @ +tsumugi 3
    @ flag quiet15
~ 我想找出誰是對的。手指在膝蓋上，已經開始排證據了。可是排著排著，兩邊的每一項，都是真的。
~ 沒有喀的一聲。原來，有些事情是扣不上的。
: 玲奈先走了。然後是夜子。兩碗湯都還剩一半，慢慢地涼掉。
@ flag quarrel
@ note 玲奈和夜子大吵了一架。這一次，我不知道誰對。

# dawn16 | sub | quarrel & !madeup & ch==3
@ room
pa: 收容，第十六日。本日，無開放之設備。
: 早餐，她們坐在桌子的兩端。誰要拿鹽，都得繞過整張桌子。
akane sad: 御堂……不去勸一下嗎？
rin sad: 我不知道誰對。
akane think: 咦，要知道誰對，才能勸嗎？
~ 我愣住了。我一直以為，是這樣的。
@ note 玲奈和夜子，今天都還沒有說話。也許，可以去聽聽看。

# ev16_rei | talk reina | quarrel & !madeup & !(day==15) | once
: 玲奈一坐下來就開始說。說夜子太狡猾了，說她每次都笑，說生氣的時候看到那種笑臉，拳頭都不知道要往哪裡放。
: 說了好久，然後忽然停下來。
reina think: ……妳不說點什麼嗎？
rin think: 說什麼？
reina cold: 誰不對啊。妳不是最喜歡講這個。
- 「我在聽。」
    rin normal: 我在聽。
    : 她瞪了我很久，臉慢慢紅了起來。
    reina sad: 其實……她說得沒錯。我丟了筆記本以後，睡得很好。每天都睡得很好。
    reina sad: 我一直到看見紬的臉，才開始睡不著。
    : 我沒有說沒關係，也沒有說妳錯了。我把護手霜遞給她。那本來就是她的。
    @ +reina 13
- 「我覺得，兩邊都有道理。」
    reina cold: ……那種話，跟什麼都沒說一樣。
    reina sad: 算了。至少，妳聽完了。
    @ +reina 6
@ flag heard_rei

# ev16_yor | talk yoruko | quarrel & !madeup & !(day==15) | once
: 夜子靠在牆邊，看著自己的手。
yoruko think: 御堂同學。我吵架了。
rin normal: 嗯。我看到了。
yoruko sad: 我是第一次吵架。在醫院，沒有人可以吵。
yoruko think: 原來是這種感覺。胸口好痛，肚子也好餓。
- 「湯還有。」
    yoruko think: 她把番茄吃完了。
    rin surprise: ？
    yoruko normal: 她剩了半碗湯。可是番茄，全部都吃完了。我收碗的時候，看見的。
    : 她低著頭站了一會兒，肩膀輕輕地抖。我以為她在哭，走近才發現，她在笑。
    yoruko cry: 好奇怪喔。我明明，還在生氣。
    @ +yoruko 13
- 「想和好嗎？」
    yoruko sad: ……不知道。和好，要怎麼做？
    rin think: 我也不知道。我以前，都是叫別人和好的。
    yoruko smile: 妳這個人，真的一點用都沒有呢。
    : 可是，她沒有走開。我們就這樣，一起靠著牆站了很久。
    @ +yoruko 11
@ flag heard_yor

# dinner16 | sub | quarrel & !madeup
@ seats
@ sit reina 26.6,20.15,0
@ sit yoruko 28.4,17.55,0
: 晚餐。她們還是坐在桌子的兩端。
: 玲奈的湯裡，番茄還是切成小塊的。她看了一眼，沒有說話，把它吃掉了。
@if heard_rei & heard_yor
    ~ 兩邊的話，我都聽過了。還是不知道誰對。
    ~ 可是，好像沒有那麼急著想知道了。
: 茜在桌子底下，對我比了一個「加油」的手勢。
~ 加什麼油？我什麼都沒有做啊。

# dawn17 | sub | quarrel & !madeup
@ room
pa: 收容，第十七日。本日，無開放之設備。
: 走廊的盡頭，傳來茜的慘叫聲。
akane shout: 御堂——！！
~ ……洗衣房？
@ note 洗衣房那邊，好像出事了。

# ev17_sheet | obs reina+yoruko | quarrel & !madeup & !(day==15) & !(day==16) & slot==1 | once | 40,12;41,13
: 洗衣房的床單，還有七條，全部濕透了。洗衣機已經陣亡，只能用手擰。
: 茜把兩個人推到了一起，自己很大聲地說了一句「一個人擰不動」，然後就跑掉了。
: 玲奈看著床單，夜子也看著床單。
: 過了一會兒，玲奈抓起一頭，把另一頭往旁邊一甩。夜子接住了。
reina cold: 妳那邊太鬆了。
yoruko cold: 是九條同學太用力了。
reina cold: 不用力怎麼會乾。
yoruko normal: 會破喔。
reina think: ……這樣？
yoruko normal: 嗯。那樣。
: 水嘩啦啦地流下來。一條，兩條，三條。
: 到了第五條的時候，玲奈忽然開口了。
reina normal: 妳站那邊。那邊有箱子可以靠。
: 夜子看了看自己的左腳。沒有笑，乖乖地走過去靠著。
- （走過去，一起擰）
    : 三個人擰，有一個人是多出來的。兩個人都嫌我礙事。
    ~ ……被同時嫌棄，不知道為什麼有點高興。
    @ +reina 8
    @ +yoruko 8
- （不打擾她們）
    ~ 沒有人說對不起，也沒有人說沒關係。可是，七條床單都擰乾了。
    @ +reina 6
    @ +yoruko 6
    @ +akane 4
@ flag madeup
~ 我以為和好，需要有人判斷對錯。原來，有時候只需要七條濕掉的床單。
~ 如果是以前，我會覺得這樣很不乾脆。誰都沒有認錯，誰都沒有原諒誰。
~ 可是，箱子就在那裡。她說了，另一個人聽了。
~ 也許，負責的意思，不是把帳算完。是明天，還會一起擰床單。
@ note 玲奈和夜子，一起擰了七條床單。

# o_n10 | obs reina+yoruko | out & madeup & heard_rei & heard_yor | once | 20,12;22,12
: 走廊從這一頭到那一頭，晾滿了白色的床單。燈光透過來，影子在上面慢慢地走。
: 最後一條床單後面，有兩個影子並排站著，隔著一個人的距離。
reina normal: ……我每天早上，都跟紬說早安。
yoruko think: 嗯。我聽到了。妳的聲音很大。
reina shy: 從明天開始，也跟妳說。先說清楚，我還沒有原諒妳。
yoruko smile: 我也還沒有喔。
reina normal: 那，就這樣。
yoruko normal: 嗯。就這樣。
: 兩個影子都沒有走開。
~ 我沒有再聽下去。踮著腳，從床單的另一邊走掉了。
@ +reina 7
@ +yoruko 7

# dawn18 | sub | ch==3
@ room
pa: 收容，第十八日。零號牢房、舊檔案庫，開放。
@if quarrel & !madeup
    : 走廊上，晾滿了白色的床單。玲奈和夜子並排站著，把最後一條拉平。
    ~ ……什麼時候和好的？
    @ flag madeup
@if madeup
    reina shy: 早、早安！
    : 紬回答了。夜子也回答了。玲奈的耳朵紅得發亮。

# dinner18 | sub | ch==3
@ seats
: 晚餐。
@if zero
    : 今天，沒有什麼人說話。每個人好像都還在想著，那面寫滿字的牆。
    tsumugi sad: 五十三封信……一封都沒有送到。
    mio sad: ……
    yoruko sad: 五十三。……好巧呢。
@ goto after4

# after4 | sub
~ 肚子飽了，人就會開始想說話。
- 和澪一起收碗
    mio smile: 妳負責高的架子，我負責低的。
    rin normal: 以前是反過來的。小學三年級之前，妳比我高。
    mio shy: ……有一年，我很努力不要長高喔。
    rin surprise: 為什麼？
    mio smile: 因為妳說，想要保護比較小的人。
    @ +mio 9
- 和茜比腕力
    : 三秒。我輸了。
    akane happy: 贏了！再來！……咦，御堂？手在抖喔。
    rin angry: 再來一次！
    : 輸了七次之後，她偷偷放了水。我看得出來，但是沒有說。
    @ +akane 8
- 聽琉璃和紬聊天
    ruri think: 書的味道，是木質素分解的味道。
    tsumugi smile: 我以為，是回憶的味道。
    ruri normal: ……也可以是。
    @ +ruri 5
    @ +tsumugi 5
- 陪玲奈和夜子喝熱水
    reina normal: 溫度太高了。八十五度才對。
    yoruko smile: 是。大小姐。
    reina shy: ……明天再讓妳試一次。
    ~ 「明天」。聽起來，不像是在說討厭的人。
    @ +reina 6
    @ +yoruko 6

# dawn19 | sub | c3done & ch==3 & !solo | once | late
@ room
: 早上，我說了三次「早」，對面的床都沒有回答。
: 澪的額頭燙得嚇人。
mio blink: ……沒事。今天，輪到我煮……
: 她捏住了左邊的袖口。
rin angry: 躺好。
: 琉璃找來溫度計。三十八度二。
: 茜送來冰塊，紬送來書，夜子送來切得很小的蘋果。玲奈把大家趕走，十分鐘後自己又繞回來，說只是剛好路過。
- （今天哪裡都不去，守著她）
    : 我擰乾毛巾，放在她的額頭上。毛巾很快就變溫了，我就再擰一次。
    ~ 小時候，發燒的都是我。她會坐在床邊，什麼都不說，只是在毛巾變溫以前換好。
    ~ 我一直以為，毛巾本來就是涼的。
    : 換到第二十次，我的手指已經凍得發紅。
    ~ 她那時候，才七歲。
    ~ 我記得的童年，都是我在保護她。我爬樹，我走前面，我把大狗趕走。
    ~ 我不記得毛巾。不記得筆記。不記得雪兔。不記得，是誰把第三個盤子藏起來的。
    ~ 原來我的記憶裡，也有一大塊，沒有回頭看過的地方。她一直都在那裡。
    @ fade
    : 下午，她燒得更厲害了，開始說夢話。
    mio blink: ……老師，拜託您。
    mio blink: 座號……請讓我，在她後面。我不會說話的。不會打擾她的。只要看得到，就好……
    ~ 「我也是一班。剛好。」那天，她說完就捏住了袖口。
    rin shy: 什麼剛好。……妳這個騙子。
    : 她的眉頭皺起來，手在被子外面摸索，像在找什麼東西。
    mio blink: 凜……不要，走那麼快。
    : 我握住了那隻手。
    rin sad: 不走了。在這裡。
    : 她的手指慢慢地鬆開，又握緊。眉頭平了下去。
    @ fade
    : 那天晚上，我沒有睡。沒有人叫我去休息。她們只是在門邊放下水和毛巾，再輕輕地走開。
    : 天快亮的時候，燒退了。
    mio normal: ……早。
    : 她看見我們的手，愣住了。
    mio surprise: 我、我有沒有說什麼奇怪的話？
    rin shy: 沒有。
    : 說完，我發現自己的另一隻手，正捏著左邊的袖口。
    : 她也發現了。臉一點一點地紅起來，把整個人埋進了被子裡。
    @ +mio 22
    @ flag fever
    @ note 澪發燒的時候，說了兩句真話。
    @ skipday
    @ sleep
- （請大家輪流照顧，自己先去做該做的事）
    mio smile: 嗯。去吧。……我沒事的。
    : 她又捏住了袖口。
    reina normal: 去吧。這裡有我們。……妳那張臉，待在這裡她也不會好好睡。
    @ off mio
    @ +mio 3
    @ +reina 3

# dawn20 | sub | ch==3
@ room
pa: 收容，第二十日。鐘房，開放。
@if fever
    mio shy: 早、早安。
    : 她從早上開始，就一直不敢看我的眼睛。

# dinner20 | sub | c3done & ch>=3 | once | late
@ seats
: 晚餐的時候，琉璃一直盯著我看。
rin think: 怎麼了？
ruri normal: 九百九十九。
rin surprise: 什麼？
ruri normal: 進來以後，被叫名字的次數。
ruri think: 平常，一天零次。家裡，叫「喂」。學校，叫「那個誰」。
ruri normal: 這裡，早上有人叫，吃飯有人叫，睡著了，還有人叫。九百九十九次。
: 她把帽兜往後推開，露出整張臉。我好像是第一次看清楚，她的眼睛是什麼顏色。
ruri shy: 一千……要留給誰，我想了一整天。計算不出來。
: 我們互相看了看。茜用口型數著。一、二、三。
- 「琉璃！」（和大家一起）
    akane shout: 琉璃！
    : 六個聲音疊在一起，連夜子都喊得很大聲。
    ruri surprise: ……這樣，算一次，還是六次。
    rin smile: 妳說呢？
    ruri cry: ……一千。算一次。因為，是一起的。
    @ +ruri 16
    @ +akane 2
- （先把第一千次，讓給別人）
    : 我看向玲奈。她清了清喉嚨。
    reina shy: ……琉璃。胡蘿蔔，不可以挑出來。
    ruri surprise: ……一千。
    ruri happy: 是，很普通的一次。……普通的，最好。
    @ +ruri 13
    @ +reina 5
@ flag thousand

# night20 | sub | b1end & ch==3 | once | late
@ goto night
@ flag slepthere
@ sleep

# dawn21 | sub | ch==3
@ room
pa: 收容，第二十一日。本日，無開放之設備。
: 走廊的高窗外，雪小了一點。
~ 今天沒有急著要做的事。大廳那邊，有人在扶著牆慢慢走。

# dinner21 | sub | b1end & ch==3 | once | late
@ seats
yoruko normal: 明天，二樓會開。之後的事，我就不知道了。
: 大家都沒有說話，也沒有人看我。過了這麼多天，她們已經習慣不看我了。
: 湯匙碰到碗。叮、叮。茜張開嘴，又閉上。
~ 燒焦的湯。那一整天，誰都沒有笑。
~ 我怕。怕得手指都是冰的。如果我又錯了呢。如果又有誰，在我看不見的地方掉下去呢。
~ 可是，那天的我不怕。一點都不怕。所以才沒有回頭。
~ 也許，會怕，才是對的。
~ 往前跑之前，先回頭看一眼。我一個一個看過去。六個人，都在。
rin normal: ……我有一個想法。
: 六支湯匙停住了。
rin normal: 二樓很大。我想，大家分成三組，各自去看想看的地方，中午回到樓梯口，說給彼此聽。想休息的人，就休息。
- 「我想這樣做。……妳們覺得呢？」
    rin shy: 我想這樣做。……妳們覺得呢？
    : 好安靜。我開始後悔了。
    ruri normal: 駁回。
    ~ ……。
    ruri normal: 中午，要改成十一點半。不然，會餓。
    tsumugi happy: 我、我想跟琉璃同學一組！
    reina shy: 我要去有窗戶的地方。
    @ +ruri 4
    @ +tsumugi 4
    @ +reina 4
- 「只是提議。不好的話，馬上告訴我。」
    rin sad: 只是提議。不好的話，馬上告訴我。
    yoruko think: 嗯——有一個地方不好。
    rin surprise: 哪裡？
    yoruko smile: 妳的手，在發抖。先喝口湯吧。
    @ +yoruko 6
    @ +mio 3
: 茜趴在桌子上，臉埋在手臂裡，聲音聽起來怪怪的。
akane cry: 御堂。……歡迎回來。
rin shy: ……還沒有。還在路上。
: 澪沒有說話。她在桌子底下，輕輕地碰了一下我的手背。
@ +akane 4
@ +mio 4
@ flag proposal

# night21 | sub | proposal & ch==3 | once | late
@ room
: 那天的日記，我寫了很久。
: 「第三週。茜拉我走，玲奈教我怎麼走，紬替我記著，琉璃問我了，夜子放慢了，澪說我走太快。」
: 「我想，正義大概不是走在最前面的那個人。」
: 「明天，要去二樓。大家一起決定的。」
@ goto nightask
# dinner19 | sub | c3done & ch==3 & !fever & seen_dawn19
@ seats
@ off mio
: 晚餐，少了一個人。大家吃得很安靜。
akane normal: 燒退了一點！她喝了半碗湯！
tsumugi smile: 睡著的時候，一直在說夢話。
rin think: 說了什麼？
tsumugi shy: ……這個，還是請妳自己問她吧。
~ 她們四個人都知道的事，只有我不知道。

# dinner22 | sub | ch==4 & !moved | once | late
@ seats
: 晚餐。
akane happy: 二樓有床墊！真的床墊！會彈的那種！
reina shy: 還有暖氣。……還有，鏡子。
: 沒有人想再回牢房睡。房間有三間，人有七個，所以抽籤。
reina think: 又是琉璃！……她會說夢話耶。
ruri normal: 會。二進位的。
: 茜、紬和澪，抽到了三人房。澪看著手裡的籤，又看看我，嘴巴動了動。
: 剩下的那一支，在我手上。另一支，在夜子手上。
yoruko surprise: ……哎呀。
@ flag moved
@ note 大家搬到二樓的寢室睡了。我和夜子一間。

# night22 | sub | moved & ch==4 | once | late
@ room
@ bgm calm
: 熄燈以後，我躺在離她兩公尺遠的床上，睜著眼睛。她也沒有睡。我聽得出來。
yoruko normal: 御堂同學。妳睡著以後，會說對不起。
yoruko normal: 茜同學告訴我的。停電的那個晚上，說了一整夜。
rin shy: ……抱歉，吵到妳們了。
yoruko smirk: 又說了。
: 我閉上嘴巴。黑暗裡傳來翻身的聲音。
~ 我想跟她說，我也想聽妳罵我。罵得越兇越好。可是，那又是為了讓我自己好過一點。
~ 所以我沒有說。我只是躺著，聽她翻身。
yoruko think: 我以前，好想聽妳說對不起。想到睡不著。
yoruko sad: 現在妳連睡著都在說，我反而睡不著了。真是的，這是什麼報應啊。
- 「……我可以嘴巴貼膠帶。」
    : 安靜了三秒。然後，她把臉埋進枕頭裡，笑到床都在晃。
    @ +yoruko 11
- （什麼都沒說，把自己的枕頭丟過去）
    yoruko surprise: 哇！……這是做什麼？
    rin shy: 塞耳朵用的。
    yoruko smile: ……謝謝。那，妳要睡什麼？
    rin normal: 竹刀。
    @ +yoruko 11
yoruko normal: 晚安，御堂同學。
rin normal: 晚安，月城同學。
@ sleep

# dawn23 | sub | moved
@ room
pa: 收容，第二十三日。溫室，開放。
yoruko normal: 早安。……昨天晚上，只說了兩次。
rin shy: 妳還真的數了？！

# dinner23 | sub | c3done & ch>=3 | once | late
@ seats
: 晚餐。湯剛端上桌，喇叭忽然響了。很舊，很慢，像從很深的地方傳上來。
pa: 通知。第三十日，放學後的鐘聲響起時，進行最終審查。
pa: 屆時未完成手續者——鐵捲門將永久降下。不再開啟。
: 紬的湯匙掉在地上，發出很清脆的聲音。沒有人去撿。
ruri normal: 剩下，{left}天。
yoruko sad: ……外公以前說過。「鐘響之後才想到要道歉，就太晚了」。
- 「夠了。{left}天很多。」
    rin normal: 夠做很多事。先吃飯。
    akane normal: ……嗯。御堂說夠，就是夠！
    @ +akane 5
    @ +tsumugi 4
- 「我也會怕。」
    rin sad: 老實說，我也會怕。
    : 大家都露出了意外的表情。
    mio smile: ……凜說出來了。
    reina sad: 妳也會怕，這樣反而，讓人比較安心。
    @ +mio 6
    @ +reina 5
    @ +ruri 3
- 「誰都不會被留下來。」
    rin normal: 七個人進來的，就七個人出去。
    yoruko sad: ……七個人，嗎。
    @ +yoruko 8
    @ +ruri 3
: 撿起湯匙的人是玲奈。洗好、擦乾，放回紬的手裡。

# dawn24 | sub | moved & ch==4 & day<28 | once | late
@ fade
@ at rin 28,68
@ at mio 29,69
@ at akane 26,69
@ at tsumugi 27,70
@ at reina 30,70
@ at ruri 25,70
@ at yoruko 31,69
@ bgm calm
tsumugi shy: 教室都有了……不上課的話，好可惜。
: 於是大家決定，今天不解機關。一人當一節課的老師，教自己最會的事。
~ 早上的課，想聽誰的呢。
- 茜的「起跑」
    : 課桌全部推到旁邊，七個人蹲在走廊上。
    akane normal: 槍聲響的時候，不要想終點！只要想第一步！
    akane shy: ……這個，是我最近才學會的。
    : 夜子的起跑，慢了零點二秒。茜把她的起跑線，往前畫了兩步。
    @ +akane 9
- 紬的「故事的開頭」
    tsumugi normal: 寫一件，妳不敢跟別人說的小事。然後假裝，那是別人的。
    : 教室裡安靜了很久。只有鉛筆的聲音。
    ~ 我寫的是：「有一個女孩，把鄰居的身高刻度，偷偷畫高了一公分。」
    @ +tsumugi 9
- 玲奈的「把背挺直」
    reina normal: 頭頂有一條線。想像有人，輕輕地拉著它。
    : 她繞到每個人後面，用指尖點一下背。走到紬後面的時候，停了一會兒。
    reina shy: ……妳現在這樣，就很好了。
    @ +reina 9
@ fade
: 午餐是抹茶凍。下課鐘是琉璃用湯匙敲的。
~ 下午的課呢。
- 琉璃的「三十秒內睡著」
    ruri normal: 第一步。關掉，不重要的東西。
    ruri normal: 第二步。關掉，重要的東西。明天，它還會在。
    : 下課的時候，有四個人沒有醒來。
    ~ 重要的東西，明天還會在。……我把這一句抄了下來。
    @ +ruri 9
- 夜子的「番茄怎麼切」
    yoruko normal: 刀子要先問番茄，從哪裡開始比較不痛。
    reina think: ……番茄不會回答吧。
    yoruko smile: 會喔。只是，要等一下。
    @ +yoruko 9
- 澪的「補御守」
    : 她說話太小聲了，大家只好圍成一圈，頭碰著頭聽。
    mio shy: 鬆掉的地方，不要用力拉。從旁邊，一針一針，把它帶回來。
    ~ 藍色的御守，每年都補一次。她補了九年。
    @ +mio 9
@ fade
: 第七堂，是我。
: 我本來想教竹刀的握法。站上講台，看見六張臉，忽然想起另一件事。
rin normal: 新生代表致詞。
: 大家都坐正了。
rin normal: 「在這個櫻花盛開的季節，我們懷抱著希望，踏入月見坂高中的大門。我們將以正直的心，明辨是非，成為……」
: 我停了下來。
~ 每一個字我都還記得。可是，它們聽起來像是別人寫的。
rin sad: 「成為」……對不起。後面的，我現在不會唸了。
: 沒有人笑。我轉過身，拿起粉筆。黑板很大，我想了很久，只寫了三個字。
: 「為什麼？」
rin normal: 這是我最不會的一題。所以，我不會教。
rin normal: 只是，想先把題目寫下來。以後每次覺得自己是對的，就要先問這個。問別人，也問自己。
: 講台下面，傳來沙沙沙的聲音。
~ 沒有答案的題目，寫在黑板上，看起來好小。
~ 以前的我，會覺得這樣很丟臉。可是現在，肩膀很輕。好像有什麼一直舉著的東西，終於放下來了。
: 她們在抄筆記。六個人，都在寫那三個字。茜一邊寫一邊吸鼻子，連琉璃都醒著。
yoruko smirk: 老師。這個，考試會考嗎？
rin smile: 會。每天都考。
@ +mio 4
@ +akane 3
@ +tsumugi 3
@ +reina 3
@ +ruri 3
@ +yoruko 4
@ flag lesson
@ note 七堂課。我在黑板上寫了「為什麼？」。
@ skipday

# dinner24 | sub | lesson
@ seats
: 晚餐。大家的筆記本，都攤在桌子上。
ruri think: 今天，學會的事。七件。
akane happy: 我會切番茄了！
reina cold: 妳切到手指了。
- 「明天，還想上課。」
    tsumugi happy: ……我也是。
    @ +tsumugi 5
    @ +akane 2
- 「真正的學校，也會這樣嗎？」
    yoruko think: 會吧。……大概，桌子會多一點。
    @ +yoruko 5
    @ +mio 2

# dawn25 | sub | moved
@ room
pa: 收容，第二十五日。音樂室，開放。
@if sheet1 & sheet2
    : 夜子比我還早醒。她坐在床邊，手指在膝蓋上，輕輕地彈著什麼。
@else
    ~ 樂譜應該有兩張。一張在寢室，一張在溫室。

# dinner25 | sub | p_done | once | late
@ seats
: 晚餐吃到一半，夜子忽然放下了湯匙。
yoruko shy: 那個……後半段。我想，教大家。
yoruko sad: 只有我一個人會的話，總有一天，又會忘記的。
: 我們把桌子當成鋼琴，跟著她的手指，一個音一個音地敲。
: 那天晚上，整個鳥籠有七個人在哼歌。每個人走音的地方，都不一樣。
- 「茜，妳走音走得最遠。」
    akane happy: 我是在跑步嘛！
    @ +akane 5
    @ +yoruko 4
- （閉上眼睛，聽大家唱）
    ~ 如果看守真的在聽。現在，它應該知道後半段了吧。
    @ +yoruko 7
@ flag sing7

# dawn26 | sub | moved
@ room
pa: 收容，第二十六日。院長室，開放。
yoruko think: 外公的房間。……我小時候，從來沒有進去過。門一直鎖著。

# dinner26 | sub | ch==4
@ seats
@if item_pardon
    : 赦免狀放在桌子的中央。大家都不敢碰，怕弄髒。
    ruri normal: 最後的，審查。成功率，上升。
@ goto after5

# after5 | sub
~ 剩下的晚上，不多了。今天，想待在誰的旁邊？
- 澪
    : 我們坐在食堂的門檻上，一人披一半的毯子。
    mio think: 吶。出去之後，第一個早上要做什麼？
    rin think: 去妳家門口，叫妳起床。
    mio surprise: ……以前，每天都是這樣呢。
    rin shy: 以後也是。
    @ +mio 10
- 茜
    akane think: 我啊，最怕的不是出不去。
    akane sad: 是到了最後，自己又先跑掉。
    - 「妳不會。」
        rin normal: 妳不會。因為妳已經回來過好幾次了。
        akane cry: ……不要突然說這種話啦。
        @ +akane 10
    - 「那就抓著我的袖子。」
        akane shy: ……借、借我抓一下下就好。
        @ +akane 9
- 紬
    tsumugi shy: 我把七個人的名字，寫在同一頁了。
    tsumugi normal: 這樣的話，不管書翻到哪裡，都不會少掉誰。
    rin smile: ……很好的一頁。
    @ +tsumugi 10
- 玲奈
    reina sad: 御堂。我不擅長「等」。從來都是別人等我。
    reina shy: 所以……最後那天，不准讓我等太久。
    rin normal: 知道了。大小姐。
    reina angry: 不准那樣叫！
    @ +reina 10
- 琉璃
    ruri think: 計算過了。成功率，百分之三十一。
    rin think: ……滿低的。
    ruri shy: 可是，把妳算進去的話，算不出來。程式說「無法預測」。
    ruri smile: 我喜歡這個答案。
    @ +ruri 11
- 夜子
    : 她在數剩下的番茄罐頭。
    yoruko normal: 還有很多呢。……不，已經不多了。
    rin think: 妳準備的時候，一個一個數過嗎？
    yoruko smile: 兩百一十個。每放一個，就想一次，妳們喝湯的臉。
    @ +yoruko 11

# dawn27 | sub | moved
@ room
pa: 收容，第二十七日。本日，無開放之設備。
: 走廊上，已經有人在用粉筆畫線了。
akane shout: 全員，等一下集合！
@ note 茜好像準備了什麼。去大廳看看。

# ev27_lamp | talk tsumugi | day==27 & slot==1 & c3done | once
: 紬和琉璃坐在一堆舊報紙中間。地上滾著十幾個歪歪扭扭的燈籠。
tsumugi shy: 錯過了開學典禮，錯過了賞花……不可以，再錯過了。
tsumugi smile: 所以，明天，我們來辦一個祭典。「鳥籠祭」。
ruri normal: 燈籠。目標，三十個。一天，一個。
- （一起摺燈籠）
    : 我摺的第一個，看起來像被踩過的便當盒。
    ruri think: 有個性。
    tsumugi happy: 掛在最前面吧！
    @ +tsumugi 11
    @ +ruri 7
- 「我去找繩子。」
    : 我把倉庫翻了一遍，找到一捆紅線。和水道裡那把鑰匙上的蝴蝶結，是同一種紅。
    tsumugi smile: ……好像，連五十年前的人也一起來了。
    @ +tsumugi 9
    @ +ruri 5

# dinner27 | sub | c3done
@ seats
ruri normal: 剩，三天。
tsumugi normal: 那個！明天晚上，要辦鳥籠祭！
akane happy: 我負責攤位！
reina cold: 我負責不讓妳負責食物。
yoruko smile: 祭典啊。……我，沒有去過。
: 大家都安靜了一下。
- 「那明天，就是第一次。」
    yoruko shy: ……嗯。
    @ +yoruko 8
- 「歌，拜託妳了。」
    yoruko surprise: 我？……只會一首喔。
    rin normal: 一首就夠了。
    @ +yoruko 7

# night27 | sub | moved
@ room
: 那天晚上，我的門被敲了好多次。
akane shy: 御、御堂！明天晚上，有空嗎？沒有啦！就、就問問！
tsumugi shy: 那個……明天，我會在圖書室。只是，告訴妳一聲。
reina cold: 我可沒有在等妳。只是，茶具剛好有兩個。
ruri normal: 明天。電量，預定，百分之百。
: 夜子躺在旁邊的床上，看著天花板笑。
yoruko smirk: 好受歡迎呢。
rin shy: ……妳呢？
yoruko shy: 我？……音樂室，明天應該是空的吧。
: 我去走廊倒水的時候，在轉角看見了澪。她手裡拿著剪刀和報紙，慌慌張張地藏到背後。
mio surprise: 沒、沒什麼！
: 她捏住了左邊的袖口。
@ sleep

# dawn28 | sub | c3done
@ room
pa: 收容，第二十八日。本日，無開放之設備。
: 報紙做的燈籠，從大廳的柱子，一直掛到二樓。
~ 今天晚上，是鳥籠祭。

# dinner28 | sub | c3done
@ fade
@ stairs f1
@ bgm heart
@ at rin 18,14
@ at mio 16,13
@ at akane 21,13
@ at tsumugi 14,12
@ at reina 23,12
@ at ruri 20,14
@ at yoruko 15,14
@ tint fest
: 鳥籠祭。燈籠一盞一盞亮起來。看守的燈，不知道什麼時候變成了溫暖的橘色。
akane happy: 來來來！撈番茄！一次一分鐘！撈到的當場喝掉！
: 玉米湯。用番茄雕成的金魚。只有一首曲子的演奏會，彈了三次，每一次都有人哭。
rin think: 罐頭，還剩幾個？
yoruko normal: 十四個。剛好，兩天份。
rin think: 妳本來，不是只打算關十天嗎？
yoruko normal: 倉庫要放滿三十天份，輸送帶才會動。所以，就全部放滿了。
yoruko smile: 那時候覺得，好重，好多。……現在，覺得有點不夠呢。
: 燈暗下來的時候，每個人都散開了，往自己喜歡的地方去。
: 我站在大廳的中間。
~ 這一次，我知道該往哪裡走。
- 我們的牢房（澪） [mio>=45]
    @ goto fest_mio
- 走廊的跑道（茜） [akane>=35]
    @ goto fest_akane
- 圖書室（紬） [tsumugi>=35]
    @ goto fest_tsumugi
- 食堂的角落（玲奈） [reina>=35]
    @ goto fest_reina
- 大廳的柱子（琉璃） [ruri>=35]
    @ goto fest_ruri
- 音樂室（夜子） [yoruko>=35 & p_done]
    @ goto fest_yoruko
- 留在大廳，等大家回來
    : 我在柱子旁邊坐下來，看著燈籠慢慢地轉。
    : 過了一會兒，茜回來了。然後是紬。玲奈端著茶具。琉璃抱著毯子。夜子哼著歌。最後是澪，手裡拿著一顆紙星星。
    reina smirk: 什麼嘛。大家都沒有地方去嗎？
    tsumugi smile: 不是喔。是，都想來這裡。
    @ +mio 6
    @ +akane 6
    @ +tsumugi 6
    @ +reina 6
    @ +ruri 6
    @ +yoruko 6
    @ flag fest_all

# fest_mio | sub
@ flag fest_mio
@ flag n_mio
@ fade
@ at rin 3,18
@ at mio 4,18
: 七號房。兩張床中間，用床單搭了一個歪歪扭扭的帳篷，裡面透出小小的光。
mio shy: 祕密基地。……樹，沒有辦法搬進來。所以，用這個代替。
: 我彎著腰鑽進去。裡面很小，膝蓋碰著膝蓋。頭頂上，掛滿了紙星星。
rin surprise: 妳摺了多少？
mio smile: 三十個。一天一個。想說，出去的那天，要給妳。……可是，等不及了。
: 我們像小時候那樣並排躺下來，看著紙星星慢慢地轉。
@if fever
    rin normal: 座號。老師答應了嗎？
    mio surprise: 妳、妳聽到了？！
    rin smile: 發燒的人，話很多。
    : 她用兩隻手蓋住臉。過了好久，指縫裡傳來很小的聲音。
    mio shy: ……答應了。
    rin normal: 不要在後面。去跟老師說，要坐旁邊。
@else
    mio shy: 其實……同一班，不是剛好。是我去拜託老師的。
    rin normal: 我知道。妳那天捏袖子了。
    mio surprise: ……咦！
    rin normal: 下次，去跟老師說，要坐旁邊。
: 她的手，慢慢地從臉上移開，放在我們中間。我把我的放了上去。
- 「告解室的時候，妳後面說了什麼？」
    mio shy: ……等出去以後，我再說一次。
    rin shy: 不用鐘聲，也不用煙火。我都會聽見的。
    @ +mio 18
- （什麼都不說，數紙星星）
    : 數到二十七的時候，她睡著了。我沒有把手抽回來。
    @ +mio 17

# fest_akane | sub
@ flag fest_akane
@ flag n_akane
@ fade
@ at rin 10,11
@ at akane 12,11
: 茜在走廊畫了一條新的跑道。接力賽，兩個人，一根湯勺。
akane normal: 御堂。妳看著喔。
: 她蹲下來，起跑。紅色的線穿過整條走廊。
: 跑到樓梯口的時候，她沒有停下來。直接衝下去，又衝了上來，站在最上面一階大叫。
akane shout: 看到了嗎——！御堂——！我過來了——！
~ 那面看不見的牆，不見了。
: 她跑到終點，轉過身，張開雙手。
akane happy: 這次換我等妳！妳慢慢跑，我哪裡都不去！
- （用全力跑過去）
    : 我們一起摔在地板上，笑到肚子痛。湯勺飛到了天花板上。
    @ +akane 18
- （慢慢地走過去）
    : 我一步一步地走。她一直張著手，沒有催我。手臂抖了，也沒有放下來。
    akane cry: ……歡迎。
    @ +akane 18

# fest_tsumugi | sub
@ flag fest_tsumugi
@ flag n_tsumugi
@ fade
@ at rin 13,5
@ at tsumugi 14,5
: 圖書室。紬遞過來幾張稿紙，手在抖。
tsumugi shy: 小說的第七章。前面六章，都給大家看過了。只有這一章……我說寫壞了。
: 我讀得很慢。裡面有一個女孩，每次撿起別人的書，自己的手上就會多一道傷。她自己沒有發現。
: 最後一行，是空白的。
tsumugi sad: 我不知道該怎麼寫結局。所以，想先問本人。
- 「有人幫她貼了OK繃。」
    rin normal: 有人發現了。然後，幫她貼了OK繃。
    tsumugi cry: ……是誰？
    rin shy: 一個，字寫得很工整的人。
    @ +tsumugi 18
- 「先空著吧。還沒發生。」
    tsumugi surprise: ……嗯。
    tsumugi smile: 那，等發生的時候，妳要第一個告訴我喔。
    @ +tsumugi 18

# fest_reina | sub
@ flag fest_reina
@ flag n_reina
@ fade
@ at rin 27,19
@ at reina 28,20
: 食堂的角落。兩個茶杯。這一次，真的有茶葉。
reina normal: 院長室的櫃子裡找到的。過期三十年。
reina shy: ……今天，由妳來泡。
: 水太燙，泡太久。苦得要命。
: 玲奈皺著眉頭，一口一口地喝完了。把杯子放下的時候，沒有發出聲音。
reina cold: 難喝死了。
- 「那，不用勉強喝完。」
    reina shy: 我有說不好嗎？
    reina smile: ……有人為我泡的茶，這是第一杯。
    @ +reina 18
- 「再練習的話，會變好喝。」
    reina smirk: 當然要練習。出去以後，每個星期都要。
    reina shy: 我會監督妳的。每個星期。……聽到了沒有。
    @ +reina 18

# fest_ruri | sub
@ flag fest_ruri
@ flag n_ruri
@ fade
@ at rin 18,14
@ at ruri 19,14
: 琉璃站在柱子前面，把攝影機一支一支地關掉。
: 最後一支，是拍腳步的那一支。
ruri normal: 一個小時。什麼都，不記錄。
rin surprise: 可以嗎？
ruri shy: 不用記。……想，記得的，自己會記得。
: 她在我旁邊坐下來，肩膀靠著我的肩膀。帽兜，沒有戴上。
- 「想說什麼都可以喔。」
    : 那一個小時裡說了什麼，只有兩個人知道。
    : 我只能說，她笑了四次。……是我數的。
    @ +ruri 19
- （一起安靜地坐著）
    ruri blink: ……電量，滿的。可是，還想，再充一下。
    @ +ruri 18

# fest_yoruko | sub
@ flag fest_yoruko
@ flag n_yoruko
@ fade
@ stairs f2
@ at rin 20,69
@ at yoruko 21,69
: 音樂室。夜子往旁邊挪了挪，空出半張椅子。
yoruko normal: 左手給妳，右手給我。後半段，一個人彈不完的。
: 我按錯了很多次。每按錯一次，她就停下來等。
: 彈到最後一個音，手指輕輕地碰在一起。
yoruko normal: ……我還是，沒有原諒妳喔。
rin normal: 嗯。
yoruko shy: 所以，明年的今天，要再來跟我彈一次。
- 「後年也來。」
    yoruko surprise: ……
    yoruko cry: 妳這個人，真的很會得寸進尺呢。
    @ +yoruko 18
- 「到妳原諒為止？」
    yoruko think: 不對。
    yoruko smile: 原諒了以後，也要來。
    @ +yoruko 18

# night28 | sub | c3done
@ room
@if moved
    : 第四週的日記，只寫了一行。
    : 「這個星期，沒有一天想快點過完。」
@ sleep

# dawn29 | sub | c3done
@ room
pa: 收容，第二十九日。
yoruko normal: 要走的人，要把房間收乾淨。
: 沒有人排值日表。大家自己拿了抹布和掃帚，從二樓開始，一間一間地掃下來。
@if item_pardon
    @ note 第二十九天。把房間恢復原狀，和鳥籠說再見。
@else
    ~ 赦免狀還沒拿到。明天的鐘聲之前，一定要趕上。
    @ note 第二十九天。明天放學後的鐘聲之前，要拿到院長室的赦免狀。

# ev29_floor | talk yoruko | day==29 & slot<2 & c3done | once
: 走廊，這次是我擦的。從一頭，到另一頭。
: 夜子坐在旁邊的箱子上，晃著腳。
yoruko smirk: 可以再快一點喔。
- 「是。月城典獄長。」
    : 她笑到差點從箱子上掉下來。
    @ +yoruko 13
- （停下來，回頭看她）
    rin normal: ……那時候，對不起。
    yoruko smile: 嗯。所以，擦乾淨一點。
    : 擦到一半，她拿著另一條抹布，在我旁邊坐了下來。
    @ +yoruko 13

# ev29_mark | talk mio | day==29 & slot<2 & moved | once
@ fade
@ stairs f2
@ at rin 33,80
@ at mio 34,81
: 寢室的柱子。別的地方都擦乾淨了，只有這裡，我們沒有擦。
: 最舊的那條線旁邊，多了七條新的。
akane think: 欸，御堂。澪的這條，是不是畫太高了？
- 「沒有。」
    rin normal: 沒有。
    : 澪什麼都沒說，低著頭笑。
    @ +mio 13
- 「……一公分而已。」
    mio smile: 又來了。
    rin shy: 妳看起來，還想長高。
    @ +mio 13

# dinner29 | sub | c3done
@ seats
: 第二十九天的晚餐。也許是在這裡的，最後一頓。
: 湯裡有玉米，有起司，還有一片一片切成星星形狀的胡蘿蔔。
akane happy: 星星！誰切的？！
yoruko shy: ……有一點歪。
mio surprise: ……好可愛。這樣的話，我吃得下。
: 她真的把胡蘿蔔吃掉了。我差點站起來鼓掌。
tsumugi shy: 那個，我有一個提議。每個人，把最重要的東西放在桌上。然後約好，明天出去以後，再各自拿回家。
: 茜的獎牌緞帶。紬的筆。玲奈的胸針。琉璃的髮夾。夜子的音樂盒。
: 澪放下藍色的御守。然後，所有人看著我。
- （放下紅色的御守）
    : 紅色和藍色，並排在桌子中央。
    : 「7」和「24」。
    mio smile: ……
    @ +mio 10
- （解下頭髮上的紅色緞帶）
    mio surprise: 凜，那個是……
    rin shy: 最重要的東西。不是說好了嗎。
    : 她把臉埋進碗裡，很久都沒有抬起來。
    @ +mio 12
- 「我的，還坐在這裡。」
    rin normal: 我的東西太大了，放不上去。
    rin shy: ……就是妳們。
    : 三秒鐘的沉默。然後，整張桌子都炸開了。
    akane shout: 御堂——！！
    reina shy: 妳、妳知不知道自己在說什麼！
    ruri happy: 錄下來了。
    @ +akane 5
    @ +tsumugi 5
    @ +reina 5
    @ +ruri 5
    @ +yoruko 5
    @ +mio 4
@if r_tsu & r_aka & r_rei & r_rur & r_yor & r_mio
    : 笑聲停下來的時候，我站了起來。
    rin normal: 大家。我有話想說。
    rin sad: 看完那支影片以後，我以為，我的正義，從頭到尾都是錯的。
    ~ 我一個一個看過去。
    ~ 紬，幫我記著。茜，拉我走。玲奈，教我之後的每一天。琉璃，問了我。夜子，叫我抬起頭。澪，一直都在。
    rin normal: 可是，妳們一個一個，把它還給我了。……有點不一樣的形狀。
    rin normal: 明天，我想站在前面。不是因為我是對的。
    rin smile: 是因為，我錯的時候，妳們會告訴我。
    : 沒有人說話。然後，六支湯匙，一起敲響了碗。叮、叮、叮。
    yoruko smile: ……敲得真難聽。
@else
    @if film
        rin sad: 明天……老實說，我還是不知道，自己能不能做對。
        akane normal: 做錯了，就一起重來啊。
        mio smile: 嗯。一起。
@if item_pardon
    rin normal: 赦免狀已經有了。明天放學後，舊教室。
    ruri normal: 遲到的人，要請全員喝飲料。
@else
    rin think: 明天的鐘聲之前，還有得忙。
    akane normal: 我們解不開，但是可以幫妳跑腿、幫妳拿燈、幫妳加油！
@ flag table7

# night29 | sub | c3done
@ room
@ off mio
@if table7
    : 食堂的桌上，七樣東西還排在一起。
: 熄燈。最後一個夜晚。
@if moved
    yoruko think: 御堂同學。食堂的燈，還亮著呢。
    yoruko blink: 我什麼都沒看到。晚安。
- 躺下來休息
    rin normal: ……晚安。明天見。
    @ +mio 3
    @ sleep
- 去看看
    @ sneak
    @ note 最後一晚，食堂的燈還亮著。

# dawn30 | sub
@ room
: 第三十天。我比鐘聲還早醒來。
pa: 收容，第三十日。放學後的鐘聲響起時，進行最終審查。
mio normal: 今天，就是最後了呢。
rin normal: 嗯。
: 我摸了摸牆上的刻痕。三十道。前面幾道刻得又深又直，像在生氣。中間有幾道，歪歪扭扭的。
~ 最後這幾道，是大家輪流刻的。有一道旁邊，還畫了一隻貓。
~ 三十天前，我背了一篇稿子，要去當新生代表。我想告訴所有人，什麼是對的。
~ 今天，我什麼稿子都沒有準備。可是，好像比那天，更知道該說什麼。
@if item_pardon
    rin normal: 該有的東西都有了。準備好，就去舊教室。
    mio smile: ……嗯。
    @ note 第三十天。帶著赦免狀去二樓的舊教室。也可以先和大家說說話。
@else
    ~ 還沒有拿到赦免狀。鐘聲響起之前，只剩下今天了。
    @ note 第三十天。放學後的鐘聲之前拿不到赦免狀的話，一切就結束了。

# ev7_aka | obs akane+yoruko | ch==4 & r_aka & day>=22 & day<=27 & slot<2 | once | 11,11;12,11
: 大廳。茜用粉筆在地上畫了很多條斜線，夜子站在第一條的前面。
akane normal: 上斜坡的時候，好的腳先走！下來的時候，痛的腳先走！「好的上天堂，壞的下地獄」，我們教練說的！
yoruko think: ……好可怕的口訣。
akane sad: 出去以後，有一段很長的坡道。我查過了。
akane sad: 那時候，我跑掉了。所以……這次，想陪妳走完。
yoruko surprise: ……
yoruko shy: 會很慢喔。
akane happy: 我最近，很會等！
- （加入她們，一起練習）
    : 三個人排成一排，慢慢地走。好的上天堂，壞的下地獄。
    yoruko smile: 御堂同學，妳兩隻腳都是好的，不用一跛一跛的。
    rin shy: ……陪妳們而已。
    @ +akane 10
    @ +yoruko 9
- （在旁邊看著）
    : 走到第七條線的時候，夜子沒有扶牆。她自己好像沒有發現。茜發現了，卻摀住嘴巴，沒有說。
    @ +akane 8
    @ +yoruko 7

# ev7_tsu | talk tsumugi | ch==4 & r_tsu & day>=22 & day<=27 & slot<2 | once
: 紬對著稿紙，寫一行，劃掉，再寫一行，又劃掉。
tsumugi sad: 寫不下去了……寫到，妳的那一章。
rin surprise: 我也在裡面？
tsumugi shy: 大家都在。茜同學的，三天就寫完了。玲奈同學的，寫了五天。
tsumugi sad: 可是妳的……寫得太帥的話，就變成騙人的。寫得太可憐的話，也是。
- 「寫難看的地方就好。」
    tsumugi surprise: 難看的地方？
    rin shy: 我綁鞋帶，永遠綁不好。小時候被貓追過。還有，怕鬼屋。
    tsumugi happy: ……等、等一下！我記下來！
    @ +tsumugi 14
- 「不用急。等我長大一點再寫。」
    tsumugi smile: ……那，要一直待在妳看得到的地方才行呢。
    : 說完，她自己先臉紅了，把稿紙舉起來擋住。
    @ +tsumugi 14

# nightX | sub
: 熄燈。
@ goto nightask

# bed_c | obj c_bed | slot==3 & moved | rep
: 窗邊的床。躺下去，今晚就結束了。
- 睡吧
    @ endnight
- 再逛一下
    ~ 還不想睡。

# in1 | sub | !solo
@ inter mio 4,17 第一天　熄燈以後
* mio normal: 她的呼吸，變慢了。睡著了。
* mio think: 兩公尺。中間隔著一塊地板，和一個洗手台。
* mio smile: 這兩年，我離她最近的一次，是隔著一整條走廊。所以，兩公尺，近得有點可怕。
* mio sad: 她說「隨便妳」。
* mio normal: 我把這三個字，翻過來，再翻過去。聽了好多遍。
* mio smile: 沒有「不要」。沒有「滾開」。只有隨便我。
* mio shy: 那，我可以隨便地，跟在後面嗎。可以隨便地，看著她的背影嗎。
* mio normal: 小時候，她睡著以後會踢被子。左腳先踢，然後是右腳。
: 黑暗裡，棉被滑下來的聲音。
* mio smile: ……你看。
* mio shy: 只有一下下。不會吵醒她的。
: 她光著腳，走過那兩公尺，把滑落的毯子，輕輕地拉回去。
* mio sad: 她的眉頭，連睡著的時候都皺著。以前，不會這樣的。
* mio sad: 是我，把它弄皺的。

# in1b | sub | solo & day<=2
@ inter mio 4,17 第一天　熄燈以後
* mio normal: 她說，不要跟著我。
* mio smile: 嗯。這樣也好。
* mio think: 跟在後面的話，我會一直看她的背影，看到忘記自己該做什麼。
* mio sad: 公布欄上的名冊。圖書室的抽屜。牆上的病歷。這裡到處都是，會讓她想起那一天的東西。
* mio normal: 一個人走的話，就可以比她早一步到。
* mio sad: 我很會藏東西的。盤子也是，信也是，喜歡的東西也是。
* mio smile: 藏了兩年，她一次都沒有發現。
* mio cry: ……有時候，也會有一點點希望，她發現就是了。

# in2 | sub | bowl_rei
@ inter reina 15,18 第二天　熄燈以後
* reina cold: 「是妳吧」。
* reina smirk: 真好聽。乾脆，俐落，一點都不拖泥帶水。
* reina normal: 她把證據一項一項念出來的時候，我差點要鼓掌了。位置、順序、碎片。說得比我自己知道的還清楚。
* reina think: 我從前，也是用那種聲音說話的。「是妳吧。」「那又怎樣。」說完，大家就會笑。
* reina sad: 被說的那個人，是什麼表情？
* reina cold: ……不記得了。我根本沒有看。
* reina sad: 今天，換我站在那裡。水很冰，燈很亮，六個人都在看我的手。
* reina think: 原來是這樣啊。喉嚨會變得很緊，明明想說的話有一百句，卻一句都挑不出來。
* reina normal: 桌子的對面，有一雙手在發抖。我看見了。
* reina sad: 我認得那種抖法。因為……是我教會她的。
* reina cold: 所以才不是在護著誰。別誤會了。
* reina sad: 只是，有些帳，該從最小的開始還。

# in2b | sub | bowl_ask
@ inter reina 15,18 第二天　熄燈以後
* reina think: 御堂凜。她今天，沒有生氣。
* reina cold: 我還以為她會當場開庭呢。那個人，不是最喜歡把事情分成對的和錯的嗎。
* reina sad: 「有誰看到什麼嗎」。「沒受傷就好」。……說得那麼輕。
* reina think: 桌子的對面，有一雙手在發抖。只要我說一句「我看到了」，就結束了。
* reina normal: 我踢了椅子。聲音很大，大家都看我，沒有人看她了。
* reina shy: ……做得真差勁。九條玲奈的人生，第一次幫人，居然是踢椅子。
* reina sad: 我認得那種抖法。因為，是我教會她的。

# im3 | sub | seen_akane_1
@ inter akane 24,12 第三天　中午
* akane normal: 九十八、九十九、一百。原地抬腿，一百下。
* akane think: 數數字的時候，腦袋就會空空的。空空的最好。
* akane happy: 御堂今天也好有精神！背挺得好直！走路咚咚咚的！
* akane sad: ……她看到我，會笑。會問我手有沒有受傷。
* akane sad: 她什麼都不知道。
* akane think: 說吧。現在就去說。只要跑過去，十五步。我最快了嘛。
: 她往前跨了一步。然後，又把那隻腳收了回來。
* akane cry: 我的腳，到底是為了什麼長得這麼快的啊。

# in3 | sub | roster_bad
@ inter yoruko 21,18 第三天　熄燈以後
* yoruko smirk: 從前從前，有一座監獄。監獄裡，來了一位新的典獄長。
* yoruko normal: 她正直，公平，每一個格子都畫得筆直。她說，照這個做，就不會亂。
* yoruko smile: 她叫一個囚犯，去擦走廊。囚犯跪在地上，擦了一半，腳就不聽話了。
* yoruko think: 典獄長說，可以再快一點。
* yoruko cold: ……呵呵。好好笑喔。真的，好好笑。
* yoruko normal: 我等著她發現。等了一整天。我想，只要她低頭看一眼就好了。只要一眼。
* yoruko sad: 她沒有看。她的眼睛，一直在看那張表。
* yoruko think: 可是，半夜我起來，想把剩下的一半擦完。走廊上，已經有人了。
* yoruko normal: 那個人的袖子太長，一直掉進水桶裡。她就把袖子擰乾，再擦。擰乾，再擦。
* yoruko sad: 這個故事裡，本來沒有這個人的。
* yoruko cry: 不要這樣。妳這樣，我的故事，會講不下去的。

# in3b | sub | roster_ok
@ inter yoruko 21,18 第三天　熄燈以後
* yoruko think: 「說說看，想做什麼。」
* yoruko smirk: 真奇怪。她拿著那張白紙的時候，我連怎麼笑都準備好了。
* yoruko normal: 她應該自己決定的。應該叫我去擦走廊，叫我快一點。然後我就可以在心裡說：看吧，她從來不回頭看。
* yoruko sad: 結果，我坐在椅子上，削了二十根胡蘿蔔。坐著。腳一點都不痛。
* yoruko think: 外公。壞人要是一開始就對妳好，該怎麼辦呢。
* yoruko cry: ……不可以喔。才三天。妳等了兩年，不可以三天就輸掉。

# in4 | sub | ch==1
@ inter tsumugi 9,17 第四天　熄燈以後
* tsumugi normal: 今天的日記。四月十一日。晴。……大概。這裡看不到天空。
* tsumugi smile: 「大家說起了自己的班級。茜同學和我同班。」
* tsumugi shy: 寫到這裡，我停下來，把這一行又看了一次。同班。同學。
* tsumugi sad: 國中的時候，我每天都在數，還有幾天可以不用再去那間教室。
* tsumugi think: 可是今天，我居然在數，還有幾天可以走進新的教室。
* tsumugi smile: 而且，玲奈同學，把餐巾紙折好，放到我的手邊了。
* tsumugi sad: 我的手，還是抖了一下。它比我記得還清楚。
* tsumugi normal: 我沒有把餐巾紙丟掉。夾在這一頁了。
* tsumugi think: 以後翻到這裡的時候，我會想起什麼呢。是害怕，還是別的。
* tsumugi shy: 先空著吧。這一格，還不用填。

# im5 | sub | seen_ruri_1
@ inter ruri 14,13 第五天　中午
* ruri normal: 十二點零七分。雪，繼續下。電量，百分之四十一。
* ruri think: 記錄。御堂凜，在大廳中央，站了四分鐘。沒有目標。第一次觀測到。
* ruri normal: 沒有事情做的時候，她的腳，會往廚房走三步，停下來，再往圖書室走三步，停下來。
* ruri sad: 像迷路的掃地機器人。
* ruri think: 我們很像。她沒有事情做，就不知道自己是誰。我有事情做的時候，從來不去想，那是什麼事。
* ruri sad: 「妳做這個，會不會有人難過」。……沒有人問過我。所以，我也沒有問自己。
* ruri blink: 這一段，不存檔。刪除。
* ruri sad: ……刪除失敗。

# in5 | sub | !solo & ch==1
@ inter mio 4,17 第五天　熄燈以後
* mio shy: 三個盤子。我說出來了。
* mio smile: 她嚇了一跳的臉，和六歲的時候一模一樣。嘴巴會先張開，然後才是眼睛。
* mio think: 藏在鋼琴後面的盤子。白色的，上面有一隻藍色的小鳥。
* mio normal: 那天，她已經哭過兩次了。我想，今天的份，已經用完了。所以第三次，就由我收起來。
* mio sad: 從那時候開始，我就知道了。她哭的時候，我會變得什麼都做得到。
* mio sad: 會說謊。會爬樹。會在全班面前，說不認識她。
* mio think: 她今天，每天早上都對我說「早」。五次。
* mio smile: 我把它們放在同一個地方。和盤子，和小鳥，和那句「隨便妳」。
* mio cry: 如果有一天，她知道了。知道我藏的，不只有盤子。
* mio cry: 那五次「早」，她會不會，想要收回去。

# im6 | sub | badge2 & seen_reina_1
@ inter reina 29,13 第六天　中午
* reina think: 三分二十秒。
* reina cold: 我站在圖書室的門口，站了三分二十秒。不是我數的。是那個星野，路過的時候說的。
* reina normal: 門的另一邊，她在看書。頭低低的，一隻手按著書角。
* reina sad: 以前，她也是這樣坐著的。那時候我在想，好無聊的人啊，連生氣都不會。
* reina think: 對不起。三個字。從小到大，我學過法文，學過鋼琴，學過怎麼在八種場合敬禮。
* reina angry: 沒有人教過我這個！
* reina sad: ……不對。是我自己，從來沒有舉手問過。

# in6 | sub | seen_tsumugi_2 & ch==1
@ inter tsumugi 9,17 第六天　熄燈以後
* tsumugi sad: 她說，「不是妳的錯」。
* tsumugi cry: 和兩年前，說了一樣的話。蹲下來的角度，也一樣。
* tsumugi sad: 御堂同學。妳知道嗎。這句話，讓我活下來了。
* tsumugi sad: 所以，我才沒有辦法說。那三行。
* tsumugi think: 我是寫東西的人。寫下來的，都應該是真的。可是，我用最黑的墨水，把最真的三行，塗掉了。
* tsumugi cry: 塗的時候，我對自己說，這是為了保護她。
* tsumugi sad: 騙人。我只是害怕。害怕她知道以後，再也不會對任何人，蹲下來了。
* tsumugi normal: 今天，我也有話沒說。第二天的，那件小事。
* tsumugi sad: 我這本筆記本，黑色的地方，越來越多了。

# in7 | sub | ch==2 & !film & !mioin | once | late
@ inter ruri 14,13 監控室的門口　凌晨三點
* ruri normal: 三點十四分。通風口，接線作業。剩下，兩條。
* ruri think: 紅色接紅色。藍色接藍色。很簡單。我閉著眼睛，也不會接錯。
* ruri sad: ……所以。如果，接錯的話。
* ruri sad: 如果接錯，門就不會開。她就不會看到。明天早上，她還是會大步大步地走過來，說「早」。
* ruri think: 我可以說，線太舊了。沒有人會懷疑。
* ruri normal: 我的手指，拿著紅色的線，停了十一秒。
* ruri sad: 十一秒。……又是，十一秒。
* ruri cry: 上一次，我用十一秒，把一個人的事情，剪成了別的樣子。
* ruri normal: 這一次，不剪了。
: 喀。小小的綠燈，在黑暗裡亮了起來。
* ruri sad: 對不起。御堂凜。明天，會很痛。

# in7b | sub | ch==2 & !film & mioin | once | late
@ inter mio 40,11 通風口的前面　半夜
* mio sad: 好黑。
* mio sad: 裡面更黑。而且，很窄。
* mio think: 我怕黑。也怕窄的地方。她知道的。以前，她會走在前面，說，沒有鬼，有的話我揍它。
* mio normal: 今天，沒有人走在前面。
* mio smile: 沒關係。我知道，要在天亮以前，走到監控室。把那捲帶子拿走。她就不會看見了。
* mio cry: 只要她看不見，就可以繼續恨我。恨我，比較輕。
* mio sad: 恨自己的話……那個人，會把自己恨到，什麼都不剩的。
: 她把外套的袖子拉長，蓋住手背，爬進了黑暗裡。
* mio blink: 一、二、三。數到一百，就會到了。……凜教我的。

# in8 | sub | film & ch==2 | once | late
@ inter mio 4,17 第八天　熄燈以後
* mio normal: 她在發抖。
* mio sad: 兩年。我每一天都在想，不可以讓她看到。
* mio think: 學校說只要不再說話。我說好。同學問我是不是我推的。我說是。她問我，妳認識她嗎。我說，不認識。
* mio normal: 一個一個，都說對了。像考試一樣。
* mio cry: 可是今天，她看見了。全部。
* mio sad: 我花了兩年蓋起來的牆，四十秒就倒了。
* mio sad: 我以為我會很難過。我是很難過。可是……
* mio cry: 可是，我抱住她的時候，她沒有推開我。
* mio cry: 我居然，有一點點高興。她在哭，我居然高興。
* mio sad: 我這個人，真的很壞。
* mio think: 她睡不著。我知道。她在數我的呼吸。
* mio smile: 那，我要呼吸得很慢、很慢。慢到，可以讓她數一整個晚上。

# in9 | sub | seen_dawn9 & ch==2 | once | late
@ inter akane 7,13 第九天　走廊的轉角
: 走廊的轉角，擠著六個人。誰都沒有出聲。
* akane think: 開了。門，開了！
* akane shy: 我用手摀住自己的嘴巴。因為我知道，我一定會叫出來。
: 紬抓著茜的外套。玲奈假裝在看牆壁。琉璃躺在地上。澪站在最前面，兩隻手緊緊地握在一起。
* akane normal: 御堂蹲下來了。她看著地上的東西，看了好久好久。
* akane sad: 她拿起了那碗湯。
* akane sad: 大家都偷偷看向月城。月城沒有笑。她看著御堂喝湯，看得好認真，好像在等一個分數。
: 走廊上，傳來小小的，喝湯的聲音。
* akane cry: ……喝完了。
* akane cry: 我想起來了。那天，我也是這樣，躲在角落看。她一個人衝出去，我一個人躲著。
* akane think: 可是這次，有一點不一樣。
* akane normal: 這次，我沒有想要逃走。我想要，走過去。
* akane happy: 明天。早上六點。我自己跟自己，打了勾勾。

# im10 | sub | seen_akane_3 & ch>=2 | once | late
@ inter akane 30,13 午休的時候
* akane think: 她跟我說，謝謝。
* akane cry: 不對啦。那裡應該要罵我的。我連要怎麼低頭，都練習好了。
* akane sad: 被罵的話，就扯平了。我就可以說「對不起」，然後鬆一口氣，然後變回那個，很有精神的茜。
* akane normal: 可是她說，謝謝妳留著它。
* akane sad: ……好重。比被罵，重一百倍。
* akane think: 教練說過，跑步的時候，重的不是腳，是心裡想著「好重」的那個地方。
* akane normal: 那，我要怎麼辦？背著跑嗎？
* akane smile: 嗯。背著跑。反正我，力氣很大嘛。

# in10 | sub | peace | once | late
@ inter reina 15,18 圖書室回來以後
* reina think: 地板的木紋，從左邊數來第三塊，有一個圓圓的節。
* reina sad: 彎下腰的時候，我一直看著它。我想，要看到她說話為止。
* reina normal: 好久。久到頭髮都碰到地上了。平常的話，我絕對不會讓頭髮碰到地上。
* reina sad: 「我不能說沒關係。因為真的，很有關係。」
* reina cry: 好奇怪。我明明聽到了最壞的回答，胸口卻，終於能吸到空氣了。
* reina think: 如果她說「沒關係」，我大概會說「那就好」，然後明天就忘記。我就是那種人。
* reina normal: 她沒有讓我忘記。
* reina shy: 還借了我一本書。……要還的。意思是，明天，後天，我都可以去找她。
: 她把書放在枕頭旁邊，躺下來，又坐起來，把書挪到不會壓到的地方。
* reina smile: 早安。……早安，紬。……早、早安。
* reina angry: 啊啊，真是的！到底要用哪一種啊！

# in11 | sub | c3done | once | late
@ inter yoruko 21,18 說出來以後的夜晚
* yoruko normal: 外公。我說了。
* yoruko think: 練習過好多次的。要笑著說。要說得很漂亮，讓她們哭，讓她們發抖。
* yoruko sad: 結果，說到一半，我一直在看紬的裙角。她捏得好皺。
* yoruko sad: 那是我害的。……我一直以為，我是來收帳的人。什麼時候，變成欠帳的人了呢。
* yoruko cold: 門打不開。鑰匙轉了，什麼都沒有發生。
* yoruko think: 奇怪的是，那個瞬間，我第一個想到的，不是「糟糕了」。
* yoruko cry: 是「太好了」。……太好了，可以再多待一會兒。
@if yo_seat
    * yoruko sad: 「坐下來。湯會涼。」
    * yoruko normal: 那張椅子，我只坐了前面三分之一。坐滿的話，好像就會，再也站不起來了。
@else
    * yoruko normal: 晚餐，我是站著吃的。腳很痛。痛的時候，比較安心。
* yoruko think: 她最近，都不看我的臉。她看我的腳。
* yoruko sad: 御堂同學。我花了兩年，想讓妳看見我的腳。
* yoruko cry: 為什麼妳終於看見了，我卻這麼寂寞呢。

# im12 | sub | c3done & ch==3 & !b_power
@ inter tsumugi 12,3 第十二天　中午
* tsumugi sad: 「於是，誰都沒有開口。」
* tsumugi think: 寫到這裡，寫不下去了。因為，我也是「誰」裡面的一個。
* tsumugi sad: 早上，我說，要不要去看看樓梯。說得很小聲。御堂同學說，都可以。然後大家就安靜了。
* tsumugi normal: 如果是以前，她會說「好，走」。我就會覺得，太好了，有人決定了。
* tsumugi sad: 我好像，一直都是這樣。躲在會決定的人後面。書包，班級，討厭的事情，都讓別人決定。
* tsumugi think: 她現在，把那個位子空出來了。
* tsumugi sad: ……好可怕。原來，她一直都站在這麼可怕的地方。
* tsumugi normal: 我不敢站上去。可是，我可以站在旁邊。明天，在樓梯口等她吧。
* tsumugi shy: 帶著，那個碗。

# in12 | sub | roster_known | once | late
@ inter mio 4,17 值日表不見了的晚上
* mio surprise: 公布欄，空空的。
* mio think: 值日表，被撕下來了。撕得很急，圖釘上還留著一個小角。
* mio sad: 她知道了。
* mio shy: 我本來想，不要讓她知道的。半夜的走廊，很安靜，水桶會發出咚的一聲，我就會停下來，等心跳變慢。
* mio smile: 其實，我很喜歡那個時間。因為，做完以後，早上她會說「看吧，都很順利」。
* mio smile: 她高興的時候，右邊的眉毛，會抬高一點點。
* mio sad: 可是……那個「順利」，是假的。我又，做了一個假的東西給她。
* mio think: 小時候的雪兔。鋼琴後面的盤子。「我不認識她」。打勾的格子。
* mio cry: 我一直在幫她，把世界擦得很乾淨。乾淨到，她不知道自己踩到了誰。
* mio sad: ……也許，害她的人，是我。
* mio normal: 明天，她襪子穿反的話，要告訴她。從那個開始。

# in13 | sub | bowl_known | once | late
@ inter tsumugi 9,17 說出來以後的夜晚
* tsumugi normal: 今天的日記。
* tsumugi shy: 「我說了。」
: 她寫下這三個字以後，把筆放下，看了很久。
* tsumugi smile: 只有三個字。可是，這是我寫過的，最長的一句話。
* tsumugi sad: 說的時候，聲音一直在抖。鼻水也流下來了。一點都不帥。
* tsumugi think: 國中的那個走廊。我抱著筆記本，看見有人掉下去。我張開嘴，沒有聲音。然後，我轉學了。
* tsumugi normal: 逃走的時候，世界會變得很小、很安全。小到，只放得下我一個人。
* tsumugi smile: 今天，我把一個碗的大小，還給它了。
* tsumugi cry: 御堂同學說，謝謝妳告訴我。
* tsumugi normal: 下一次，要說更大的事。說給更多人聽。那三行，我會用自己的聲音，念出來的。

# in14 | sub | blackout | once | late
@ inter yoruko 21,13 停電的夜晚
@ tint dark
* yoruko blink: ……好擠。
* yoruko think: 左邊是茜同學的膝蓋。右邊，是白瀨同學的手肘。
* yoruko normal: 她把被子，跟我的疊在一起。她說，這裡比較冷。
* yoruko sad: 五十三次。我每一次，都躲在門後面，聽她的腳步聲。來的時候，慢慢的。走的時候，更慢。
* yoruko sad: 她會在門口站一會兒。有時候，會說「今天，外面的花開了」。有時候，什麼都不說。
* yoruko cry: 我一直很生氣。妳為什麼要來。妳又沒有推我。妳來的話，我就會開始等下一個星期。
* yoruko think: 等一個人，就沒有辦法好好地恨了。
* yoruko sad: 現在，她就在旁邊，睡得很熟。只要伸出手，就碰得到。
* yoruko normal: ……外公。我的鬼故事，後面不知道該怎麼辦了。
* yoruko cry: 女鬼，好像，有點不想當鬼了。

# in15 | sub | quarrel & !madeup | once | late
@ inter reina 15,18 吵架以後的夜晚
* reina angry: 什麼嘛！什麼嘛什麼嘛！
* reina angry: 「有好好睡覺嗎」？她怎麼敢！她把我們關起來耶！
: 她把枕頭丟出去，過了一會兒，自己走過去撿了回來。
* reina sad: ……睡了喔。
* reina sad: 丟掉筆記本的那天晚上，我睡得很好。做了一個在海邊的夢。
* reina sad: 出事的那天晚上也是。我想，反正影片剪掉了，沒有我的臉。然後，就睡著了。
* reina cry: 我討厭她，是因為她說中了。
* reina think: 御堂沒有來勸。她坐在那裡，手放在膝蓋上，握得好緊。
* reina normal: 如果是以前，她會判我輸，或者判那傢伙輸。不管哪一個，我都可以恨她，然後就結束了。
* reina sad: 沒有人判。所以，只好自己想。
* reina shy: ……番茄。切成那麼小塊，要花多久時間啊。
* reina cry: 笨蛋。明明很恨我，幹嘛切那麼小塊啊。

# im16 | sub | quarrel & !madeup
@ inter akane 24,13 第十六天　中午
* akane sad: 鹽。要拿鹽，得繞過整張桌子。
* akane think: 我今天已經繞了四圈了。這樣算運動嗎？
* akane normal: 御堂說，我不知道誰對。她說的時候，看起來好累。可是……
* akane smile: 可是，不知道為什麼，我覺得現在的她，比以前近。
* akane think: 以前的她，像終點線。很直，很亮，跑再快都碰不到。
* akane smile: 現在的她，像旁邊跑道的人。會喘，會跌倒，會問妳，我們跑到哪裡了。
* akane normal: 好！我也來想想看！不用知道誰對，也可以做的事！
* akane think: 把兩個人，放在同一個地方。給她們一樣，一個人做不到的東西。……床單？

# in17 | sub | madeup | once | late
@ inter yoruko 21,18 床單晾乾的夜晚
* yoruko normal: 「妳站那邊。那邊有箱子可以靠。」
* yoruko think: 就只有這樣。沒有看我，也沒有問我痛不痛。
* yoruko sad: 醫院的人都會問。痛嗎？幾分痛？從一到十。我每次都說，三。因為說三，他們就會走開。
* yoruko smile: 九條同學沒有問。她只是看到了，然後告訴我，那裡有箱子。
* yoruko think: 她說，她還沒有原諒我。我也說，我還沒有。
* yoruko cry: 好奇怪喔。明明誰都沒有原諒誰，可是，明天早上，她會跟我說早安。
* yoruko normal: 恨一個人，和等一個人說早安。原來，可以放在同一天裡面。
* yoruko smile: 外公，這個，規則上沒有寫呢。

# im18 | sub | zero & ch==3 | once | late
@ inter mio 24,45 零號牢房回來以後
* mio normal: 「忘了我，她就能往前走。」
* mio sad: 牆上的字，和我寫在心裡的，一模一樣。連標點的位置，都一樣。
* mio think: 小夜小姐。妳也是這樣想的呀。只要自己不見了，那個人就會變輕。
* mio sad: 可是凜說，她錯了。
* mio cry: 她說「好重」。千鶴小姐的信上，也寫著好重。
* mio sad: 我以為，我是把石頭從她身上拿走。原來，我只是把它藏到她的背後，她看不見的地方。她每天背著走，還以為，是自己沒有力氣。
* mio normal: 五十三封信，一封都沒有送到。我的五十三張，也沒有人回。
* mio think: 替別人決定「這樣比較好」的時候，那個別人，在哪裡呢。
* mio shy: 下次，要問。……好難喔。可是，要問。

# in18 | sub | r_rur | once | late
@ inter ruri 14,13 第十八天　熄燈以後
* ruri normal: 二十三點五十二分。今日記錄。一件。
* ruri think: 兩年前，下載數，兩千一百四十。留言，兩千三百零六。我全部看完了。
* ruri sad: 看的時候，我在數。有沒有人，問一句「真的嗎」。零。
* ruri sad: 我沒有留言。我也是，零。
* ruri normal: 今天，問了。
* ruri think: 她的眼睛，張大了零點五公分。喉嚨動了兩次。說話的速度，是平常的三分之一。
* ruri sad: 很重要的東西，搬出來的時候，會變慢。
* ruri cry: 她從頭說到尾。沒有剪掉的地方。難看的地方，也沒有剪。
* ruri normal: 結論。原始檔，不是影片。是人。
* ruri shy: 要去問，才會有。……這個，寫進系統核心。不可覆寫。

# in19 | sub | fever | once | late
@ inter mio 4,17 發燒的那一天
* mio blink: 熱。……好熱。
* mio blink: 水的聲音。毛巾擰乾的聲音。涼涼的，放上來。
* mio think: 這個聲音，我知道。可是，不對呀。擰毛巾的，應該是我才對。
* mio blink: 小學的教室。老師，拜託您。我想坐在她後面。……不對，那是上個月的事。
* mio sad: 凜。不要走那麼快。
* mio blink: 每次都這樣。她走在前面，頭髮會一晃一晃的。我一直跟著。跟著很快樂。可是，有時候，會喘不過氣。
* mio sad: 這種話，不可以說。說了，她就會停下來。她停下來的話，就不是她了。
: 有一隻手，握了過來。
* mio surprise: 「不走了。在這裡。」
* mio cry: ……是夢吧。一定，是夢。
* mio cry: 那，再一下下就好。不要叫醒我。
* mio smile: 她停下來了。可是，她還是凜。
* mio smile: 原來，停下來，也沒有關係。

# im19 | sub | !fever & seen_dawn19 & ch==3
@ inter reina 3,17 第十九天　中午
* reina think: 三十七度九。退了一點。
* reina normal: 白瀨澪。睡著的時候，也規規矩矩的，兩隻手放在被子上面。
* reina sad: 那天，我也在。妳說「是我推的」的時候，我就站在妳旁邊。
* reina sad: 我看見御堂的手肘。我看見是誰。只要我開口，妳就不用說那句話了。
* reina cry: 我在想的是，太好了，不是我。
* reina think: 妳後來，從來沒有怪過我。只說，不要告訴她。
* reina cold: 妳這個人，把別人的錯都當成自己的在收集。很讓人火大，妳知道嗎。
: 她把變溫的毛巾拿起來，重新擰過，放回去。邊角對得很整齊。
* reina sad: ……御堂會來的。她只是，還不太會回頭而已。等她一下。

# in20 | sub | k_done | once | late
@ inter yoruko 24,50 第二十天　鐘房
* yoruko normal: 喀、答。喀、答。
* yoruko sad: 外公的房間，也有一個不會走的鐘。我問他，為什麼不修。他說，它在等人。
* yoruko think: 我一直以為，外公是壞人。他有鑰匙。有鑰匙的人，為什麼不開門呢。
* yoruko sad: 所以，我用他的喇叭，用他的規則，用他的監獄。我想，反正，這裡本來就是做壞事的地方。
* yoruko cry: 可是他把鐘停在四點十七分。因為有一個女孩子說，她最喜歡那個時間。
* yoruko sad: 他什麼都做不了。所以，做了一件最沒有用的事。做了五十年。
* yoruko think: ……我也是呢。每天煮湯，把番茄切成小塊。最沒有用的事。
* yoruko cry: 外公。我好像，比較像你。我一直以為，我比較像那個，掉下去的自己。

# im20 | sub | fever & ch==3
@ inter mio 12,3 第二十天　中午
* mio shy: 我說了什麼。
* mio shy: 我到底，說了什麼。
* mio think: 她說「沒有」。可是，她捏了袖子。左邊的。是我的動作。
* mio surprise: 什麼時候，學會的？
* mio shy: 五歲到現在，我一直以為，只有我在看她。
* mio smile: 她也，看著我嗎。看到連說謊的樣子，都會學起來。
: 她把臉埋進書裡。那本書，拿反了。

# in21 | sub | proposal | once | late
@ inter akane 9,18 第二十一天　熄燈以後
* akane cry: 「我想這樣做。……妳們覺得呢？」
* akane cry: 笨蛋，笨蛋御堂。聲音抖成那樣。
* akane sad: 兩年前，她衝出去的時候，我覺得，好帥。像會發光。我拿著手機，一直拍，一直拍。
* akane think: 可是現在想起來，那個時候，她好像也不是不怕。
* akane sad: 只是，沒有人問她怕不怕。她自己，也沒有問。
* akane normal: 今天，她怕得要命，還是說出來了。說完以後，還等我們回答。
* akane happy: 比兩年前，帥一百萬倍啦！
* akane smile: 歡迎回來。……不對，她說還在路上。
* akane happy: 那，我去路上接她！

# im22 | sub | ch==4 & day<=23
@ inter akane 27,68 二樓的走廊
* akane happy: 五十公尺！直的！還有窗戶！
* akane think: 我站在走廊的這一頭，看著那一頭。盡頭，是樓梯。
* akane normal: 腳，沒有抖。……有一點點啦。
* akane sad: 每天晚上，我還是會夢到。四十秒。可是昨天的夢，有一點不一樣。
* akane sad: 夢裡的我，還是站在那裡，拿著手機。還是一步都沒有動。
* akane smile: 可是，有人站在我旁邊。她說，還有二十秒，加油。
* akane think: 我想，總有一天，在夢裡，我也會跑過去的。
* akane normal: 然後，伸出手。

# in22 | sub | seen_night22 | once | late
@ inter yoruko 29,80 兩公尺外的床
* yoruko normal: 「對不起。」
* yoruko think: 看，又說了。這是今天晚上的，第一次。
* yoruko sad: 她睡著的臉，很普通。眉毛鬆開來了，嘴巴有一點開。不像典獄長，也不像正義的夥伴。
* yoruko sad: 我想像過好多次。她知道以後的臉。要哭得很醜。要跪在地上。要一輩子，都睡不好。
* yoruko cry: 她真的，都做到了。一個都沒有少。
* yoruko think: 可是，我沒有比較好睡。腳，也沒有比較不痛。
* yoruko sad: 外公，原來是這樣啊。她的那一份痛，和我的這一份，不會互相抵消。只是變成，兩份而已。
: 隔壁的床上，棉被滑了下來。
* yoruko cold: ……。
: 過了很久，她坐起來，用右腳踩著地板，走過那兩公尺。
* yoruko shy: 只是，看了很礙眼而已。

# in23 | sub | r_yor | once | late
@ inter yoruko 29,80 第二十三天　熄燈以後
* yoruko think: 「腳，還會痛嗎？」
* yoruko sad: 五個字。連標點，一共七個。
* yoruko sad: 醫生問過。媽媽問過。諮商的老師，每個星期都問。我每次都說，不會了。
* yoruko cry: 今天，我說，會喔。
* yoruko think: 說完以後，我一直在等。等她低下頭，等她說對不起，等她又躲回去。
* yoruko normal: 她沒有。她看著我。紅色的眼睛，濕濕的，可是沒有移開。
* yoruko cry: 原來，被看見，是這種感覺。
* yoruko sad: 我掉下去的時候，伸出手，什麼都沒有抓到。
* yoruko cry: 今天，好像有人，把那隻手，接住了。晚了兩年。
* yoruko smile: ……還沒有原諒喔。這個，要說清楚。

# im25 | sub | moved & day==25
@ inter reina 14,75 第二十五天　中午
* reina think: 還有五天。
* reina cold: 大家都在說，出去以後要做什麼。拉麵。田徑社。明信片。
* reina sad: 出去以後，會有很多人問我。九條家的女兒，做了什麼事。
* reina sad: 爸爸大概會說，交給律師。媽媽會說，把頭抬高。
* reina think: 以前的我，會照做。頭抬得高高的，什麼都不承認。
* reina normal: 可是我現在，知道自己有幾顆頭了。一顆。它可以抬高，也可以低下去。
* reina shy: ……我在說什麼啊。跟琉璃待太久了。
* reina normal: 起因是我。這句話，我要自己說。用我自己的嘴巴。
* reina smile: 說完以後，去跟紬說早安。這個順序，不錯。

# in24 | sub | lesson | once | late
@ inter tsumugi 27,80 上完七堂課的夜晚
* tsumugi normal: 我的筆記本，最新的一頁，只有三個字。
* tsumugi smile: 「為什麼？」
* tsumugi think: 御堂同學寫這三個字的時候，粉筆斷了一次。她撿起來，用剩下的那半截，把它寫完了。
* tsumugi sad: 以前的她，是句點。啪，寫完了，對的，下一題。站在她旁邊，會覺得很安心。
* tsumugi smile: 現在的她，是問號。彎彎的，下面有一個小小的點，站得不太穩。
* tsumugi shy: 我比較喜歡，問號。
* tsumugi think: 因為句點的後面，就沒有我的位置了。可是問號的後面，要有人回答。
* tsumugi normal: 我想回答。慢慢地，用好幾百頁，回答她。

# in25 | sub | sing7 | once | late
@ inter ruri 25,75 第二十五天　熄燈以後
* ruri normal: 音訊檔。七個人。走音，合計，一百三十二處。
* ruri think: 可以修正。三分鐘，就可以讓它變得完美。
* ruri normal: ……不修正。
* ruri sad: 以前，我覺得，錯的地方是雜訊。把它拿掉，剩下的才是資料。
* ruri think: 可是，把茜的拿掉，就聽不出是茜了。把九條玲奈的拿掉，就聽不出，她很認真。
* ruri shy: 我自己的，在最旁邊。很小聲。慢了半拍。
* ruri smile: 第一次，錄到自己的聲音，沒有想要刪掉。
* ruri happy: 檔名。「七個人，第一版」。備註。會有，第二版。

# in26 | sub | item_pardon & ch==4 | once | late
@ inter mio 18,80 第二十六天　熄燈以後
* mio normal: 鐘塔的門後面，有一塊銅牌。我找溫室的剪刀時，看到的。
* mio think: 「敲鐘之時，須有一人留於下方，壓住配重。」
* mio sad: ……須有一人。
* mio normal: 我看了三遍。然後，用袖子，把上面的灰塵擦掉，又把灰塵，抹了回去。
* mio think: 赦免狀，是給審判用的。門，是鐘開的。她們都很高興，沒有人想到，鐘要怎麼敲。
* mio sad: 要說嗎。說好了的。要問。不可以一個人決定。
* mio cry: 可是，凜今天，笑得好開心。
* mio smile: 還有幾天。到時候再說，也可以吧。
: 她的右手，捏住了左邊的袖口。旁邊沒有人。
* mio sad: ……啊。
* mio cry: 我連對自己，都在說謊。

# in27 | sub | moved & day==27
@ inter akane 28,80 祭典的前一天晚上
* akane happy: 明天是祭典！祭典祭典祭典！睡不著！
* akane shy: ……我問她有沒有空了。然後說沒有啦。然後就跑掉了。我在做什麼啊！
@ who tsumugi
* tsumugi shy: 圖書室的燈，要留一盞。不可以太亮，稿子上的墨水漬，會被看到。
@ who reina
* reina cold: 茶杯，兩個。擺成對稱。……不對，太刻意了。歪一點。再歪一點。
* reina angry: 為什麼連歪都這麼難啊！
@ who ruri
* ruri normal: 攝影機，十九支。明天，關掉的順序，已經排好了。最後一支，留給腳步聲。
@ who yoruko
* yoruko sad: 祭典啊。病房的窗戶，每年都看得見煙火。只有光，沒有聲音。
* yoruko smile: 明天，會有聲音呢。
@ who mio
* mio smile: 二十八、二十九、三十。摺完了。
* mio normal: 三十天。每一天，都有一個角，摺得特別尖。那是她對我笑的日子。
* mio shy: 數了一下。……好多個。

# in28a | sub | fest_mio
@ inter mio 4,18 祭典結束以後
* mio shy: 紙星星，還在轉。
* mio smile: 她睡著了。在秘密基地裡。以前也是，每次都是她先睡著的。明明說，要守夜的人是她。
@if fever
    * mio shy: 「不要在後面。要坐旁邊。」
@else
    * mio shy: 「下次，要坐旁邊。」
* mio think: 後面，是我自己選的位置。看得見她，她看不見我。很安全。她回頭的時候，我就低下頭。
* mio sad: 旁邊，就沒有辦法低頭了。會被看見。睡翹的頭髮，不好看的字，還有，捏袖子的手。
* mio cry: 好可怕喔。
* mio smile: 可是，我想被看見。
* mio cry: ……一直，一直，都想。

# in28b | sub | fest_akane
@ inter akane 9,18 祭典結束以後
* akane happy: 跑過去了。我，跑過去了耶。
* akane sad: 樓梯口的那面牆，我一直以為，是樓梯的錯。
* akane think: 不是。那面牆，是我自己。是那個拿著手機，一步都不敢動的我。她一直站在那裡，等我回去接她。
* akane cry: 今天，我跑過去的時候，好像牽到她的手了。小小的，都是汗。
* akane smile: 然後，御堂在另一邊。
* akane shy: 張開手等一個人，手臂會好痠喔。可是，我可以再等一百年。

# in28c | sub | fest_tsumugi
@ inter tsumugi 27,80 祭典結束以後
* tsumugi shy: 給她看了。第七章。
* tsumugi sad: 最害怕的，不是她說寫得不好。是她說，這不是我。
* tsumugi smile: 她看完以後，摸了摸自己的手。好像真的在找，那道傷。
* tsumugi cry: 御堂同學。我寫了六個人，都是用「她」。只有妳的那一章，寫著寫著，就變成了「妳」。
* tsumugi shy: ……這個，被發現了怎麼辦。

# in28d | sub | fest_reina
@ inter reina 14,75 祭典結束以後
* reina cold: 難喝。
* reina normal: 泡太久，太燙，茶葉過期三十年。舌頭到現在都是苦的。
* reina think: 我喝過很多好茶。銀色的壺，白色的手套。倒茶的人，從來不會抬頭看我。
* reina sad: 她一直在看。看我皺眉頭，看我吞下去。看得那麼緊張，連自己的茶都忘了喝。
* reina cry: ……一滴都不想剩下。
* reina shy: 每個星期。我說了每個星期。她說好。她說好的時候，都是認真的。

# in28e | sub | fest_ruri
@ inter ruri 25,75 祭典結束以後
* ruri normal: 記錄。二十一點到二十二點。
* ruri shy: ……無。
* ruri think: 空白的一個小時。沒有檔案，沒有備份。
* ruri sad: 以前，沒有記錄下來的東西，我會很不安。好像，從來沒有發生過。
* ruri smile: 今天的，沒有記錄。可是，肩膀，還是熱的。
* ruri happy: 結論。有些東西，存在別的地方。

# in28f | sub | fest_yoruko
@ inter yoruko 29,80 祭典結束以後
* yoruko normal: 她的左手，好笨。
* yoruko smile: 握竹刀的手，又硬，又慢。每一個音，都像在道歉。
* yoruko sad: 我等她。她按錯，我就等。等著等著，我忽然想到，我是在教，推我下去的那隻手。
* yoruko cry: 那隻手，今天，在彈外公的歌。
* yoruko think: 「明年的今天」。我說出口了。
* yoruko cry: 兩年來，我第一次，說了明年的事。

# in28g | sub | fest_all
@ inter yoruko 18,14 祭典結束以後
@ tint fest
* yoruko normal: 七個人，擠在一根柱子旁邊。
* yoruko think: 茶會的那天，我也讓她們坐在一起。七把椅子。我一個一個看她們的臉，想著，等一下就會睡著了。
* yoruko sad: 那天，椅子之間，都隔得好遠。
* yoruko smile: 今天，沒有椅子。茜同學的頭，靠在我的肩膀上，好重。
* yoruko cry: 外公。我收集到了喔。我真正想要的那個，茶會。

# in29 | sub | table7 & seen_in26
@ inter mio 30,19 最後一個晚上　食堂
* mio normal: 第五十四張。
* mio think: 前面的五十三張，開頭都是對不起。寫到後來，那三個字，手自己就會寫了。
* mio smile: 這一張，開頭是「凜」。只有一個字。我寫了五次，都覺得不夠好看。
* mio sad: 「如果明天，只有一個人不能出去的話」。
: 筆尖停了下來。墨水，慢慢地暈開了。
* mio sad: 銅牌的事，還是沒有說。
* mio think: 我想了好幾天。不說的理由，我找到十一個。說的理由，只有一個。
* mio cry: 因為，說好了。
* mio normal: ……把這一行塗掉吧。塗黑一點。
* mio sad: 明天，在鐘塔，如果她問我。如果她，看見我的袖子。
* mio cry: 拜託妳，要看見喔。

# im30 | sub | item_pardon & ch==4
@ inter yoruko 16,75 第三十天　中午
* yoruko normal: 再過幾個小時，鐘就會響。
* yoruko think: 六人釋放，一人留下。規則第七條。
* yoruko sad: 三十天前，我看著這一條的時候，在想的是，要留下誰好呢。
* yoruko smile: 現在，我只想得到一個人。
* yoruko normal: 沒關係的。外公在這裡。鐘在這裡。番茄，也還剩一點點。
* yoruko sad: 七個人進來的，就七個人出去。她是這樣說的。
* yoruko cry: ……御堂同學。妳說這種話的時候，都是認真的，對吧。
* yoruko cry: 我可以，相信一次嗎。

# hg_mio1 | talk mio | ch==1 & seen_c1 & !solo & day>=2 | once | 澪的第三顆紙星星
: 澪坐在角落摺紙星星。旁邊已經有兩顆。
rin cold: ……妳還在摺那個。
mio shy: 嗯。手，不知道要做什麼的時候。
- （拿起一顆看看）
    : 角摺得很尖，一點都沒有歪。
    rin think: 以前的，都是扁的。
    mio smile: 練習過了。……有很多時間，可以練習。
    @ +mio 7
- 「教我。」
    mio surprise: 咦？……好、好！
    : 我摺出來的東西，比較像一顆石頭。她把它和自己的放在一起，排成一排。
    @ +mio 9

# hg_mio2 | talk mio | ch==1 & seen_c1 & !solo & day>=4 | once | 澪的麵包邊
: 澪把麵包的邊，一條一條撕下來，排在手帕上。
rin cold: 又挑食。
mio surprise: 不、不是！這個……妳以前說，最喜歡邊邊。
~ 是小學的時候，她吃不完，我才那樣說的。
- 「……給我吧。」
    : 我把麵包邊全部吃掉了。有點硬。不難吃。
    @ +mio 9
- 「一人一半。」
    mio shy: ……嗯。一人一半。
    : 她咬了一口，皺起眉頭，還是慢慢地吃完了。
    @ +mio 8

# hg_mio3 | talk mio | ch==3 | once | 看得見背影的位置
rin think: 澪。妳為什麼老是走在我後面？
mio think: 因為……看得見。
rin normal: 看得見什麼？
mio smile: 頭髮翹起來的地方。鞋帶鬆掉的時候。還有，累了的時候，左邊的肩膀會低一點。
- 「……現在呢？」
    mio normal: 低了，兩公分。
    : 她把手放在我的左肩上，輕輕地，往上托了一下。
    @ +mio 10
- 「那，換我走後面。」
    : 走了十步。她的頭髮後面，也有一撮翹起來的。
    ~ 我以前，從來都不知道。
    @ +mio 11

# hg_mio4 | talk mio | ch==3 & day>=11 | once | 兩年份的話
mio shy: 凜。那個……兩年份的話，可以慢慢說嗎？
rin normal: 說吧。
mio think: 國二的春天，學校的貓生了三隻小貓。國二的夏天，妳換了書包。國三的冬天，妳感冒了三天，我把筆記放在妳的鞋櫃裡。
rin surprise: 那份筆記……是妳？
- 「我還以為是老師。」
    mio smile: 因為，我學了老師的字。
    @ +mio 11
- 「……小貓，後來呢？」
    mio happy: 有一隻，在妳家附近。橘色的那隻。
    rin surprise: 我每天早上都會遇到牠！
    @ +mio 11

# hg_mio5 | talk mio | ch==3 & day>=17 | once | 借一下耳朵
: 澪的耳朵凍得發紅。我把手搓熱，蓋了上去。
mio surprise: ……！
rin shy: 小時候，妳都這樣幫我弄的吧。
mio shy: 嗯……。現在，什麼都聽不見了。
- 「聽不見最好。……謝謝妳，一直都在。」
    mio think: 妳剛才，說了什麼？
    rin shy: 沒什麼。
    : 她捏住了左邊的袖口。
    ~ ……她聽見了。
    @ +mio 12
- （再蓋久一點）
    : 鐘聲響了，我們才想起來要去吃飯。
    @ +mio 11

# hg_mio6 | talk mio | ch==4 | once | 窗戶上的線
: 二樓的窗戶結了霜。澪畫了兩個小人，一個長頭髮，一個短頭髮。
: 她在兩個小人的手中間，補上了一條線。這一次，沒有擦掉。
- （再畫五個小人）
    : 七個小人，手牽著手，一直畫到窗框的邊邊。
    mio happy: 夜子的腳，要畫站得穩一點。
    @ +mio 10
    @ +yoruko 2
- （在旁邊畫一把傘）
    mio surprise: ……這個，是那個意思嗎？
    rin shy: 下雪了。所以，要撐傘。只是這樣。
    @ +mio 12

# hg_mio7 | talk mio | ch==4 & day>=24 | once | 袖口
: 我發現，她今天一次都沒有捏袖口。
rin normal: 左邊的袖子，都皺了。脫下來，我幫妳燙。
mio shy: ……可是，沒有了的話，我說謊的時候，手要放哪裡？
- 「放這裡。」
    : 我把手伸出去。她想了很久，輕輕地放了上來。
    mio smile: 這樣，就說不出謊了呢。
    @ +mio 13
- 「那就不要說。」
    mio think: ……「胡蘿蔔很好吃」，也不行嗎？
    rin normal: 不行。
    mio sad: 好嚴格。
    @ +mio 11

# hg_aka1 | talk akane | ch==1 & seen_akane_1 | once | 茜的熱身操
akane happy: 御堂！來做體操！不動的話，身體會生鏽喔！
rin think: ……一、二、三、四。
akane surprise: 妳的動作好標準！像教育影片！
- 「妳的，像章魚。」
    akane happy: 哈哈哈！隊上的學姊也這樣說！
    @ +akane 8
- 「膝蓋再低一點。」
    : 十分鐘後，躺在地上的人是她。
    akane sad: 教練……饒了我吧……
    @ +akane 7

# hg_aka2 | talk akane | ch==1 & seen_akane_1 & day>=4 | once | 茜的獎牌
: 茜的口袋裡，掉出一條褪色的緞帶。
akane shy: 啊，這個。國中最後一次比賽的。獎牌弄丟了，只剩下緞帶。
rin think: 第幾名？
akane sad: 第四。……跑到最後，回頭看了一眼。
- 「回頭看什麼？」
    akane think: ……不知道。覺得，後面好像有人。
    @ +akane 8
- 「第四名，也有緞帶嗎？」
    akane happy: 沒有！是第三名的人送我的！說我「回頭的樣子很帥」！什麼嘛！
    @ +akane 9

# hg_aka3 | talk akane | ch==3 & seen_akane_3 | once | 茜的六十秒
akane think: 御堂。幫我計時，一分鐘。
rin normal: 要跑？
akane normal: 不是。站著不動，一分鐘。我想練習，不跑掉。
: 她閉上眼睛，站在樓梯口前面。二十秒的時候，手開始抖。
- （站到她旁邊）
    : 四十秒。她的手，抓住了我的袖子。六十秒。
    akane cry: ……到了？
    rin normal: 到了。
    @ +akane 13
- 「還有二十秒。加油。」
    akane shout: 二十秒！我可以！
    : 整條走廊都聽得見她在數。
    @ +akane 11

# hg_aka4 | talk akane | ch==3 & day>=11 | once | 茜的飯糰
akane happy: 看！飯糰！我捏的！
: 有拳頭那麼大。海苔貼成一張臉，眉毛皺在一起。
rin think: ……這是誰？
akane smirk: 妳說呢？
- 「眉毛沒有這麼粗。」
    akane happy: 有喔。
    : 我一口咬掉了眉毛。
    @ +akane 9
- 「捏一個妳的給我。」
    : 我們交換了臉。她吃掉生氣的我，我吃掉大笑的她。
    @ +akane 11

# hg_aka5 | talk akane | ch==3 & day>=18 | once | 茜不敢寄的訊息
akane sad: 我啊，國一的冬天，寫過一封訊息給妳。
akane sad: 「我有完整的影片」。只有七個字。寫好了，沒有按送出。每天打開看一次。
rin sad: ……後來呢？
akane cry: 手機壞掉了。我居然，鬆了一口氣。
- 「現在，我收到了。」
    akane cry: 遲到兩年耶……
    rin normal: 有送到就好。
    @ +akane 13
- 「回到家，再寄一次。」
    akane surprise: 欸？
    rin normal: 我會回覆的。
    @ +akane 12

# hg_aka6 | talk akane | ch==4 | once | 茜的二樓探險
akane happy: 二樓的走廊，剛好五十公尺！我量過了！
reina angry: 早乙女！不要在走廊跑！
akane shout: 對不起——！
: 她跑掉了。然後，又跑了回來，慢慢地走。
akane smile: ……對喔。這裡，不用逃。
- 「想跑的時候，跑就好。」
    akane happy: 那，一起！
    : 兩個人一起被玲奈罵了。
    @ +akane 11
- 「慢慢走，也不錯吧。」
    akane think: 嗯。窗戶外面，原來長這樣啊。
    @ +akane 10

# hg_aka7 | talk akane | ch==4 & day>=24 | once | 茜的約定
akane normal: 出去以後，我想再參加一次田徑社。
akane shy: 然後……比賽的時候，妳可不可以站在終點？
- 「可以。我會帶毛巾。」
    akane happy: 真的？！那我會跑很快喔！
    @ +akane 12
- 「如果妳又回頭看呢？」
    akane smile: 沒關係。因為這次，前面也有人。
    @ +akane 13

# hg_tsu1 | talk tsumugi | ch==1 & seen_tsumugi_1 | once | 紬的修書時間
: 紬在幫一本舊書換書背。漿糊、紙、壓書的石頭，排得整整齊齊。
- （幫忙壓著書）
    tsumugi shy: 不、不用那麼用力……書會喘不過氣。
    : 我把手放輕。她說這樣剛好。
    @ +tsumugi 8
- 「丟掉換一本不是比較快？」
    tsumugi sad: ……可是，寫在邊邊的字，新的書裡沒有。
    : 我湊過去看。五十年前的誰，在頁角寫著：「這裡好好笑」。
    @ +tsumugi 7

# hg_tsu2 | talk tsumugi | ch==1 & seen_tsumugi_1 & day>=3 | once | 紬小聲的朗讀
tsumugi shy: 那個……我可以，念一段給妳聽嗎？念錯的話，請不要笑。
: 她的聲音很小，可是念到對白的時候，就變成了另一個人。騎士，巫婆，會說話的門。
- 「再念一段。」
    tsumugi happy: ……嗯！
    @ +tsumugi 9
- 「門的聲音，學得好像。」
    tsumugi shy: 是、是學牢門的……吱——呀——。
    : 兩個人都笑了出來。
    @ +tsumugi 9

# hg_tsu3 | talk tsumugi | ch==3 | once | 紬幫忙記著的事
tsumugi normal: 御堂同學。今天的份。
rin think: 今天的份？
tsumugi smile: 我說過，會幫妳記著。所以每天，寫一件。
: 她把筆記本轉過來。「今天，她把最後一片餅乾，留給了最晚來的人。」
- 「……我自己都忘了。」
    tsumugi smile: 所以，才要有人記著呀。
    @ +tsumugi 11
- 「也寫一件妳自己的。」
    : 她想了很久，寫下：「今天，我大聲說話了。兩次。」
    @ +tsumugi 12

# hg_tsu4 | talk tsumugi | ch==3 & day>=11 | once | 紬的媽媽
: 紬拿著一張空白的信紙，坐了很久。
tsumugi sad: 媽媽，現在一定在找我。……出門的時候，她一直在擔心，我能不能交到朋友。
- 「寫吧。出去以後，親手交給她。」
    : 她低下頭開始寫。第一行是：「媽媽，我交到朋友了。有六個。」
    @ +tsumugi 12
- 「我幫妳寫一張證明。」
    rin normal: 「茲證明，一之瀨紬有六個朋友。御堂凜。」
    tsumugi happy: ……蓋個章吧！
    : 我們用番茄汁，蓋了一個拇指印。
    @ +tsumugi 13

# hg_tsu5 | talk tsumugi | ch==3 & day>=17 | once | 紬的眼鏡
: 紬把眼鏡拿下來擦。沒有眼鏡的她，瞇著眼睛找我在哪裡。
tsumugi shy: 御堂同學……是那團，黑色的嗎？
- （站近一點）「現在呢？」
    tsumugi surprise: ……！看、看見了。很清楚。太清楚了。
    : 她手忙腳亂地把眼鏡戴回去，戴反了。
    @ +tsumugi 12
- 「其實我是澪。」
    tsumugi think: 不對。澪同學，不會站得這麼直。
    @ +tsumugi 10

# hg_tsu6 | talk tsumugi | ch==4 | once | 紬的窗邊座位
tsumugi happy: 這裡！陽光剛剛好，椅子也剛剛好！
: 她坐在二樓的窗邊，把腿收起來，書放在膝蓋上，像一隻找到箱子的貓。
- （坐在旁邊，一起看書）
    : 誰都沒有說話。翻頁的聲音，一左，一右。
    @ +tsumugi 11
- 「國中的時候，妳都坐哪裡看書？」
    tsumugi normal: ……廁所。最後一間。
    tsumugi smile: 所以，這裡好亮喔。
    @ +tsumugi 11

# hg_tsu7 | talk tsumugi | ch==4 & day>=24 | once | 紬舉起的手
tsumugi normal: 我有一個目標。上高中以後，第一天，要舉手發問。
rin normal: 問什麼？
tsumugi sad: ……還沒想好。
- 「現在練習。這位同學，請說。」
    tsumugi shy: 老、老師！請問……明天，也可以坐在妳旁邊嗎？
    rin smile: 可以。
    @ +tsumugi 13
- 「妳已經問過很多問題了。」
    tsumugi surprise: 咦？……啊。真的耶。
    @ +tsumugi 11

# hg_rei1 | talk reina | ch==1 & seen_reina_1 | once | 玲奈的行李箱
: 玲奈坐在行李箱上，用力地壓。扣不起來。
reina angry: 看什麼看！東西多一點而已！
rin think: ……這是什麼？
: 掉出來的，是一隻舊舊的布熊。
- 「很可愛。」
    reina shy: ……不准告訴任何人。它叫伯爵。
    @ +reina 9
- （默默塞回去，幫她扣上）
    reina shy: ……妳倒是，很識相嘛。
    @ +reina 8

# hg_rei2 | talk reina | ch==1 & seen_reina_1 & day>=3 | once | 玲奈摺的餐巾
: 玲奈把餐巾紙摺成一隻天鵝，擺在桌子正中央。
reina normal: 就算是喝番茄湯，也要有餐桌的樣子。
- 「教我摺。」
    : 我的天鵝，脖子斷了。
    reina smirk: 這是鴨子。
    @ +reina 8
- 「大家會捨不得用。」
    reina shy: ……那就，每天摺新的啊。
    @ +reina 8

# hg_rei3 | talk reina | ch==3 & reina_conf | once | 玲奈的早安紀錄
reina think: 今天，紬回了我「早安」。後面還加了一句「天氣好冷」。
rin normal: 進步了。
reina sad: 可是我只回了「嗯」。……為什麼是「嗯」啊！我練習了那麼多種！
- 「明天，回她『多穿一點』。」
    reina think: 「多穿一點」……會不會太像命令？
    : 我們練習了二十三種說法。
    @ +reina 12
- 「『嗯』也很好。」
    reina cold: 妳這個人，安慰人的水準真的很差。
    reina shy: ……謝謝。
    @ +reina 11

# hg_rei4 | talk reina | ch==3 & day>=11 | once | 玲奈洗的碗
: 沒有輪到玲奈，她卻在洗碗。動作已經很熟練了。
reina normal: 手閒著而已。……水冰，腦袋會清楚。
- （站到旁邊擦碗）
    : 她洗，我擦。她洗過的碗，真的比我洗的乾淨。
    reina smirk: 看到了嗎？這才叫洗碗。
    @ +reina 11
- 「我燒一點熱水。」
    reina surprise: ……早說有熱水啊！
    @ +reina 10

# hg_rei5 | talk reina | ch==3 & day>=17 | once | 玲奈的朋友
reina think: 御堂。朋友，要怎麼開始？
rin surprise: ……咦？
reina sad: 以前圍著我的那些人，出事以後，一個都沒有再聯絡。我才發現，我連她們喜歡吃什麼都不知道。
- 「紬喜歡什麼，妳知道嗎？」
    reina normal: 抹茶。書的味道。靠窗的位子。被叫名字的時候，會先看一下左邊。
    rin smile: ……那，已經開始了吧。
    @ +reina 13
- 「我喜歡煎蛋。」
    reina surprise: 誰問妳了！
    reina shy: ……邊邊焦一點的那種？
    @ +reina 12

# hg_rei6 | talk reina | ch==4 | once | 玲奈的窗戶
: 玲奈打開二樓的窗戶，讓雪飄在手心上。
reina smile: 在家裡，窗戶都是別人開的。
- （打開另一扇）
    : 冷風灌進來，紙飛得到處都是。我們兩個手忙腳亂地關窗，笑個不停。
    @ +reina 11
- 「會感冒。」
    : 我把圍巾掛到她脖子上。她嘴上嫌醜，卻沒有拿下來。
    @ +reina 12

# hg_rei7 | talk reina | ch==4 & day>=24 | once | 玲奈的邀請函
reina normal: 出去以後，我要辦一場茶會。真正的茶會。
reina shy: 沒有安眠藥的那種。
yoruko surprise: ……我聽到了喔。
reina cold: 就是要讓妳聽到。妳負責端茶。
- 「我負責洗杯子。」
    reina smirk: 不准。妳是客人。
    @ +reina 12
    @ +yoruko 3
- 「邀請函，我要紙的。」
    reina surprise: 那種東西，早就寫好了。……啊。
    @ +reina 13

# hg_rur1 | talk ruri | ch==1 & seen_ruri_1 | once | 琉璃的藏身處
: 琉璃睡在大廳柱子後面的縫隙裡，只露出兩隻腳。
rin think: ……不難受嗎？
ruri blink: 這裡，兩支攝影機的死角。面積，零點六平方公尺。
- （拿毯子蓋住她的腳）
    ruri shy: ……溫度，上升，兩度。
    @ +ruri 9
- 「借我躲一下。」
    ruri surprise: 超過，載重。
    : 可是，她往裡面擠了擠。
    @ +ruri 9

# hg_rur2 | talk ruri | ch==1 & seen_ruri_1 & day>=3 | once | 琉璃的猜腳步
ruri normal: 測驗。這是誰。
: 叩、叩叩、叩。走廊傳來腳步聲。
- 「茜。」
    ruri normal: 答對。拖鞋，左右穿反了。
    @ +ruri 8
- 「……有兩個人？」
    ruri surprise: ……合格。後面，是紬。她，踩著茜的影子走。
    @ +ruri 10

# hg_rur3 | talk ruri | ch==3 | once | 琉璃刪掉的檔案
ruri normal: 十一秒的檔案。原始檔，備份，雲端，全部，刪掉了。
ruri sad: 可是，別人存的，刪不掉。
- 「沒關係。我有四十秒的了。」
    ruri sad: ……對不起。
    rin normal: 嗯。
    ruri think: 妳沒有說「沒關係」。……這樣，比較好。
    @ +ruri 12
- 「以後，剪影片之前會問嗎？」
    ruri normal: 會。「這是什麼」「剪掉的部分，誰會難過」。兩個問題。
    @ +ruri 12

# hg_rur4 | talk ruri | ch==3 & day>=11 | once | 琉璃的薄荷糖
: 琉璃把薄荷糖排成一條線，從我的腳邊，一直排到她的藏身處。
rin think: ……這是什麼？
ruri shy: 陷阱。
- （沿路撿起來，走過去）
    ruri normal: 捕獲。
    : 陷阱的盡頭，有兩個坐墊。
    @ +ruri 11
- （從反方向繞過去）
    ruri surprise: ！……沒有，計算到。
    @ +ruri 10

# hg_rur5 | talk ruri | ch==3 & day>=17 | once | 琉璃的耳機
: 她分給我半邊耳機。裡面沒有音樂。
rin think: ……沒有聲音。
ruri normal: 有。仔細聽。
: 很小很小的聲音。切菜聲。翻書聲。有人在走廊笑。有人說「不要跑」。
ruri normal: 昨天，錄的。標題，「普通的一天」。
- 「給我一份。」
    ruri smile: 已經，準備好了。
    @ +ruri 12
- 「今天的也要錄嗎？」
    ruri think: 今天，不用。因為，在裡面。
    @ +ruri 13

# hg_rur6 | talk ruri | ch==4 | once | 琉璃的陽光
: 琉璃躺在二樓的地板上，躺在一塊四方形的陽光裡。
ruri blink: 太陽能，充電中。
- （一起躺下來）
    : 陽光慢慢地移動。我們也跟著，一點一點地移動。
    @ +ruri 11
- （幫她把帽兜拉開）
    ruri shy: ……好亮。……不，不用，拉回去。
    @ +ruri 12

# hg_rur7 | talk ruri | ch==4 & day>=24 | once | 琉璃的聯絡人
ruri normal: 出去以後，手機會有訊號。聯絡人，要填幾個。
rin normal: 現在有幾個？
ruri normal: 一個。外送。
- （拿過來，輸入七個名字）
    ruri think: ……七個？我自己，也算？
    rin normal: 算。睡過頭的時候，自己打給自己。
    @ +ruri 13
- 「第一個，留給我。」
    ruri shy: 已經，留了。名稱，「真的嗎」。
    @ +ruri 14

# hg_yor1 | talk yoruko | ch==1 & seen_yoruko_1 | once | 夜子的撲克牌
yoruko smirk: 御堂同學，來玩牌嗎？抽鬼牌。
: 五局。我輸了五局。
yoruko smile: 妳拿到鬼牌的時候，眉毛會動喔。
- 「再一局。」
    yoruko surprise: ……好勝心，好強。
    @ +yoruko 8
- 「妳拿到的時候呢？」
    yoruko think: 我啊。一直都拿著呀。
    @ +yoruko 8

# hg_yor2 | talk yoruko | ch==1 & seen_yoruko_1 & day>=3 | once | 夜子的胡蘿蔔
: 夜子在削胡蘿蔔。皮連成長長的一條，一直垂到地板。
yoruko normal: 削斷的話，願望就不會實現。
rin think: 誰說的？
yoruko smile: 我說的。
- 「許了什麼願？」
    yoruko think: 希望有人，把湯喝完。
    @ +yoruko 9
- （也拿起一根）
    : 三公分就斷了。
    yoruko smile: 哎呀。妳的願望，太急了。
    @ +yoruko 8

# hg_yor3 | talk yoruko | ch==3 & c3done | once | 夜子的不習慣
yoruko think: 妳們，為什麼還跟我說話？
rin think: ……什麼意思？
yoruko sad: 我準備好了，會被罵，會被討厭。可是早乙女同學，早上還分我一半的麵包。這個，我沒有準備。
- 「我也沒有準備好。」
    rin sad: 我也不知道，該用什麼臉跟妳說話。
    yoruko smile: ……那，我們一樣呢。
    @ +yoruko 12
- 「麵包好吃嗎？」
    yoruko surprise: ……嗯。
    rin normal: 那就好。
    @ +yoruko 11

# hg_yor4 | talk yoruko | ch==3 & c3done & day>=11 | once | 夜子病房的天花板
yoruko normal: 病房的天花板，有四十八塊板子。左邊數來第七塊，有一個像兔子的污漬。
yoruko sad: 我每天，都跟牠說早安。
- 「牠叫什麼名字？」
    yoruko surprise: ……沒有人，問過。
    yoruko shy: ……「凜」。因為，想要每天罵牠。
    rin sad: ……
    yoruko smile: 可是後來，捨不得罵了。牠都有在聽。
    @ +yoruko 14
- 「這裡的天花板呢？」
    yoruko think: 還沒數。……最近，睡得太好了。
    @ +yoruko 12

# hg_yor5 | talk yoruko | ch==3 & c3done & day>=17 | once | 夜子的樓梯
: 夜子站在樓梯前面，一隻手扶著欄杆，沒有動。
yoruko sad: 上去可以。下來的時候，會想起來。
- 「我走前面。」
    : 我走在她前面一階，倒著走，面對著她。
    rin normal: 掉下來的話，會先撞到我。
    yoruko cry: ……笨蛋。那樣，兩個人都會掉下去的。
    : 可是，她把手放在我的肩膀上，一階一階地走下來了。
    @ +yoruko 14
- 「今天，走三階就好。」
    yoruko smile: 三階啊。……四階，也可以喔。
    @ +yoruko 12

# hg_yor6 | talk yoruko | ch==4 | once | 夜子的溫室
: 溫室裡，夜子在幫枯掉的花換土。
yoruko normal: 外公種的。五十年，沒有人澆水，根還活著。
- （幫忙搬花盆）
    : 換到第五盆的時候，她在土裡找到一片很小的綠葉。兩個人蹲在那裡，看了好久。
    @ +yoruko 12
- 「植物也會生氣嗎？」
    yoruko think: 會吧。氣了五十年，現在，想開花了。
    @ +yoruko 12

# hg_yor7 | talk yoruko | ch==4 & day>=24 | once | 夜子的以後
yoruko think: 出去以後，我大概，會有很長一段時間不能見妳們。
yoruko sad: 要去很多地方，跟很多人說清楚。應該的。
- 「那我寫明信片。」
    yoruko surprise: ……
    rin normal: 一個星期一張。這次，會貼郵票。
    yoruko cry: ……那樣的話，我會開門的。
    @ +yoruko 15
- 「我陪妳去。」
    yoruko smile: 不行喔。有些話，要一個人說。
    yoruko shy: ……可是，可以在門外等我嗎？
    @ +yoruko 14
`.replace(/^@ seats$/gm,`@ fade
@ sfx bell
@ bgm calm
@ at rin 29,19
@ sit mio 26.6,17.55,0
@ sit yoruko 28.4,17.55,0
@ sit akane 27.5,19.2,180
@ sit tsumugi 26.6,20.15,0
@ sit reina 28.4,20.15,0
@ sit ruri 27.5,21.85,180`);
Object.assign(ENDINGS,{E15:['第三十一道刻痕','鐘聲響完的那天，光線斷了。']});
