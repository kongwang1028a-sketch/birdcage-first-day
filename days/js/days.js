/* ============================================================
   days.js  天數制（七天版）
   S.day 第幾天、S.slot 時段（0 早上 1 下午 2 晚餐 3 深夜）、S.half 該時段已用掉幾次行動
   早上、下午各有兩次行動；深夜一次。走動、閒聊、調查不花時間。
   機關只有凜能解，解開一個花一次行動。第 7 天放學後是期限：有赦免狀就開庭，沒有就進 E15。
   ============================================================ */
/* 會花掉一次行動的事件：名稱會出現在最後的回顧 */
const COST={
 o_books:'茜和紬，散落一地的書',mio_1b:'澪說起「同一件事」',yoruko_2:'夜子的外公',ev_mio:'走廊的窗，九年前的遊戲',
 o_reina:'玲奈對著玻璃櫃說話',akane_2:'茜的起跑線',ev_ruri:'第十九支攝影機',ruri_2:'十一秒的影片',
 o_ruri:'琉璃與夜子的祕密對話',tsumugi_2:'拿下眼鏡的紬',ev_reina:'玲奈的午茶',reina_2:'道歉有意義嗎',o_secret:'澪和玲奈，販賣機旁',o_mio:'玻璃上的兩個小人',
 o_sorry:'圖書室裡，玲奈彎下腰',ev3_tsu:'第一號借書證',ev3_aka:'洗衣房的泡泡海',ev4_rei:'塌掉的螺旋捲',ev4_rur:'電量百分之二',
 mio_b1:'小夜寫的那句話',o_b1:'玲奈擦著紬的鞋子',o_b2:'預備，跑',ev5_yor:'一百步的復健',ev5_mio:'窗縫裡的雪兔',
 tea1:'溫室裡的可可',o_c1:'白瀨同學的位置',o_c2:'公主與借火的巨龍',ev6_all:'第一屆鳥籠運動會',ev6_rur:'第兩百一十二種晚安',
 o_n1:'深夜的廚房',o_n2:'深夜的醫務室',o_n2j:'四號牢房的悄悄話',o_n3:'對著空椅子的玲奈',o_n4:'琉璃的每日報告',o_n5:'大門前的夜子',o_n6:'第五十四張明信片'};
/* 只在特定時段出現；錯過就看不到了 */
const WIN={o_books:'day==1 & slot==1',ev_mio:'day==1 & slot==1',yoruko_2:'slot==1',
 o_reina:'day==2 & slot==0',ev_ruri:'day==2 & slot==0',akane_2:'day==2 & slot==0',ruri_2:'day==2 & slot==0',
 o_ruri:'day==2 & slot==1',ev_reina:'day==2 & slot==1',tsumugi_2:'day==2 & slot==1',reina_2:'day==2 & slot==1',o_secret:'day==2 & slot==1',mio_1b:'day==2 & slot==1',o_mio:'day==2 & slot==0',
 o_n1:'day==1 & slot==3',o_n2:'day==2 & slot==3',o_n2j:'day==2 & slot==3',
 ev3_tsu:'day==3',ev3_aka:'day>=3 & day<=4 & slot==1',ev4_rei:'day==4 & slot==0',ev4_rur:'day>=4 & day<=5 & slot==1',ev5_yor:'day==5 & slot==0',ev5_mio:'day==5 & slot==1',
 ev6_all:'day==6 & slot==0',ev6_rur:'day==6 & slot==1',o_n3:'day==3 & slot==3',o_n4:'day==4 & slot==3',o_n5:'day==5 & slot==3',o_n6:'day==6 & slot==3',
 o_sorry:'slot<2',o_b1:'slot<2',o_b2:'slot<2',o_c1:'slot<2',o_c2:'slot<2'};
/* 夜裡不能碰的機關與主線 */
const NIGHTNO={plate:1,valve1:1,med0:1,gate1:1,vent2:1,breaker0:1,film1:1,confess0:1,gen0:1,steps0:1,test0:1,clock0:1,pots0:1,piano1:1,photo0:1,tea1:1};
const TIME_PZ={books:1,valves:1,rings:1,breaker:1,wires:1,steps:1,liar:1,clock:1,pots:1,piano:1,photo:1};
const CLOCK=[['早上','接近中午'],['下午','接近黃昏'],['傍晚','傍晚'],['深夜','深夜']];
const DAYN=['','第一天','第二天','第三天','第四天','第五天','第六天','第七天'];
/* 各時段的光線（乘在整個場景上） */
const TOD=[['#f1f5ff','#ffffff'],['#fff6e4','#ffd2a6'],['#ffc79c','#ffc79c'],['#6f7fc0','#6f7fc0']];

const STORY3=String.raw`
# dayguide | sub
~ 門外的光線，已經是下午了。
~ 每件事都要花時間。一個下午，大概只夠好好做兩件事。
~ 要找徽章，還是找誰說話……得自己決定。

# spend | sub
: 遠處的鐘，低低地敲了一下。時間過去了。

# noon2 | sub
@ sfx bell
: ……鐘聲。上午結束了。
pa: 醫務室，關閉。下午的時間，請自由使用。
@ close infirmary
: 走廊的影子換了方向。每個人待的地方，也和早上不一樣了。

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
    @ flag sneak1
    @ note 深夜溜出了牢房。這段時間大概只夠好好看一個地方。想睡的話，回自己的床上。

# sleep1 | sub
: 床很硬，但是意外地睡得著。
@if mio>=20
    : 半夢半醒之間，好像有人替我把滑落的毯子拉好了。
    @ +mio 3
@ flag slept1

# dawn2 | sub
@ fade
@ sfx bell
@ bgm calm
@ at rin 2,17
@ at mio 4,17
@ open infirmary
@if sneak1
    : ……有人在搖我的肩膀。
    mio sad: ……起床了。已經，很晚了喔。
    rin surprise: 現在幾點？！
    mio normal: 早餐都收走了。……妳叫不醒。
    ~ 頭好重。早上的時間，已經過去一半了。
    mio shy: 這個，幫妳留的。
    : 她從外套口袋裡，拿出用手帕包著的半塊麵包。
    @if mio>=20
        rin shy: ……謝謝。
        mio smile: 嗯。
        @ +mio 5
    @else
        rin cold: ……放著吧。
        : 她放下麵包就出去了。我等腳步聲聽不見，才咬了一口。
    @ late
@else
    : 鐘聲。藍色的光從高窗落下來。第二天了。
    rin normal: 早。
    mio surprise: 早、早安。
    ~ ……習慣性地說出口了。
    ~ 睡得很好。腦袋很清楚。
pa: 早安。今日，醫務室僅於上午開放。
rin think: 只有上午……。

# dinner2 | sub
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
: 第二天的晚餐。
: 桌上，只有六個碗。
akane surprise: ……咦？少一碗？
reina cold: 數量錯了吧。
ruri think: 不會錯。它知道我們有七個人。
pa: 今日的配給，六人份。請自行分配。
: 誰都沒有伸手。湯的熱氣，在沉默裡慢慢變淡。
- 「我不餓。大家吃吧。」
    rin normal: 我不餓。大家吃吧。
    : 說完的瞬間，肚子發出了很大的聲音。
    akane happy: 噗、哈哈哈哈！
    mio smile: ……我的，分妳一半。
    : 結果，每個人都從自己的碗裡，倒了一點點給我。第七個碗，滿到快要溢出來。
    @ +mio 5
    @ +akane 4
    @ +tsumugi 4
    @ +reina 2
    @ +ruri 2
    @ flag share_self
- 「七個人平分。一口都不能少。」
    rin normal: 倒回鍋子裡，重新分成七份。
    ruri normal: 每份一百七十一毫升。
    reina surprise: 妳用看的？！
    tsumugi smile: 這樣，就公平了呢。
    : 夜子看著自己的碗，露出有點困惑的表情。
    yoruko think: ……六碗，也可以變成七碗啊。
    @ +ruri 5
    @ +tsumugi 4
    @ +yoruko 6
    @ flag share_all
- 「為了整體，應該抽籤。」
    rin cold: 抽籤最公平。輸的人忍耐一晚。
    : 籤是紬做的。抽到短籤的人，是澪。
    mio normal: 沒關係。我本來就吃得少。
    : 她安靜地坐著，看大家吃完。
    ~ ……公平。明明是公平的。為什麼這碗湯，一點味道都沒有。
    - （把自己剩下的一半，推給她）
        rin cold: 吃不下了。浪費。
        mio surprise: ……
        mio shy: 妳的「吃不下」，跟以前一樣，都是騙人的。
        @ +mio 8
    - （什麼都沒說）
        @ -mio 6
@if solo & sus>=2
    @ goto accuse
@if badge1 & badge2 & badge3
    : 我把三枚徽章，在桌上排成一列。
    akane happy: 齊了！御堂，妳一個人全解開了！
    rin think: 大門上寫著，第三天的鐘聲之前，不會回應。
    rin normal: ……那就，明天。
    @ note 三枚徽章都到齊了。大門要到第三天的早上才會有反應。
@else
    akane sad: 欸，剩下的機關，我偷偷去試過了。完全沒反應！
    reina cold: 我也是。……只是剛好路過，順手碰了一下。
    ruri think: 不是壞掉。它在認人。
    pa: 補充說明。機關，只回應最先打開牢門的人。
    : 所有人的視線，一起落在我身上。
    rin surprise: ……我？
    mio smile: 那個密碼，是妳解開的呀。
    rin normal: ……我知道了。剩下的，明天早上我會解完。
    @ note 機關只回應最先打開牢門的我。沒解完的，第三天早上還可以繼續。
@ goto after2

# after2 | sub
: 湯喝完了，卻沒有人先站起來。
~ 睡覺之前，再和誰坐一會兒吧。
- 澪 [!jailed]
    : 她在洗碗，袖子濕了一大截。我站到旁邊，拿起抹布。
    mio surprise: ……不用幫忙啦。
    rin normal: 妳洗，我擦。小時候也是這樣。
    mio smile: 小時候，妳打破了三個盤子。
    rin shy: 兩個。
    mio smile: 第三個，是我幫妳藏起來的。
    @ flag dish
    @ +mio 9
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
    yoruko think: 妳覺得，明天門會開嗎？
    rin normal: 會。
    yoruko smile: 好有自信。……萬一打開以後，外面什麼都沒有呢？
    rin normal: 那就再找下一扇。
    @ +yoruko 7

# night2 | sub
@ fade
@ at rin 2,17
@if jailed
    @ at mio 22,18
@else
    @ at mio 4,17
@ bgm tense
: 熄燈。第二個夜晚。
@if jailed
    : 對面的床是空的。枕頭邊，放著一顆紙星星。
@if sneak1
    ~ 昨晚的疲倦還沒完全消掉。眼皮好重。
@if with
    mio think: ……今天晚上，好安靜。
- 躺下來休息
    @if jailed
        ~ 我是對的。……我是對的。為什麼，睡不著。
        @ flag slept2
    @else
        @ goto sleep2
- 溜出去看看
    @if with
        : 走出牢門之前，我回頭看了一眼。
        : 澪的床，是空的。棉被整整齊齊。
        rin surprise: ……澪？
        @ off mio
    @ flag sneak2
    @if jailed
        : 走廊的另一頭，四號牢房裡，有很小的說話聲。
        @ note 第二天深夜，四號牢房裡有人在說話。
    @else
        @ note 深夜，澪不在牢房裡。這段時間大概只夠好好看一個地方。

# sleep2 | sub
: 閉上眼睛之後，過了很久。
: 對面的床，傳來輕輕的、掀開棉被的聲音。腳步聲往外走，停了一下，又繼續走遠。
~ 澪……？
: 想睜開眼睛，身體卻不聽話。
: 再醒來的時候，她已經好好地躺在床上了。鞋底，沾著一點醫務室的消毒水味。
@ flag slept2
@ note 夜裡，澪好像出去過。

# bed_n | obj bedA | slot==3 | rep
: 自己的床。躺下去，今晚就結束了。
- 睡吧
    @ endnight
- 再逛一下
    ~ 還不想睡。

# bed_d | obj bedA | ch>=1 & ch<5 & !trial & slot<2 & day<7 | rep
: 坐在床上，什麼都不做，時間也會過去。
- 休息到下一個時段
    ~ 有時候，什麼都不做也是一種選擇。
    @ passslot
- 還有事要做
    ~ 對。沒時間發呆。

# gate_d | obj gate | badge1 & badge2 & badge3 | once
: 三個圓形的凹槽，剛好是徽章的大小。
: 旁邊刻著一行字：「第三天的鐘聲之前，此門不會回應。」
~ 今天急也沒有用。

# gate_d2 | obj gate | badge1 & badge2 & badge3 | rep
: 「第三天的鐘聲之前，此門不會回應。」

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

# o_n1 | obs yoruko | sneak1 & !slept1 | once | 33,19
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
@ note 第一天深夜：夜子一個人在廚房煮湯。她對每個人的口味，瞭若指掌。

# o_n2 | obs mio | sneak2 & !jailed | once | 22,5
: 醫務室的門，開了一條縫。
: 月光裡，澪一個人站在空病床前面，低著頭。
mio sad: ……今天，也來了。
mio sad: 對不起。這裡不是妳的病房，我知道。可是，已經變成習慣了。
: 她把一顆摺好的紙星星，輕輕放在枕頭上。
@if slept1
    mio sad: 她今天，對我說早安了。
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
@ note 第二天深夜：澪一個人在醫務室，對著空病床道歉。她害怕我「知道」某件事。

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

# dawn3 | sub
@ fade
@ sfx bell
@ bgm calm
@ at rin 2,17
@if jailed
    @ on mio
    @ at mio 16,14
    : ……鐘聲。第三天的早晨。沒有人叫我起床。
    @if sneak2
        ~ 又睡過頭了。早上，只剩下一半。
        @ late
    : 走出牢房，澪站在大廳最遠的角落。看見我，她輕輕地鞠了一個躬。
    ~ 不要看我。做錯事的人，不是我。
@else
    @ at mio 4,17
    @ on mio
    : ……鐘聲。第三天的早晨。
    @if sneak2
        mio normal: 早。……妳的黑眼圈，好像熊貓喔。
        rin cold: 不要說出來。
        ~ 又睡過頭了。早上，只剩下一半。
        @ late
    @else
        @if slept2
            : 澪已經醒了，坐在床邊摺棉被。她的眼睛有一點紅。
            rin think: ……沒睡好？
            mio smile: 睡得很好喔。
            : 她捏著左邊的袖口。
@if badge1 & badge2 & badge3
    pa: 早安。大門，已經準備好了。
    : 掌心裡，三枚徽章微微發熱。
    rin normal: 走吧。去看看門後面有什麼。
    @ note 第三天。大門開始回應了。把三枚徽章嵌進去看看。
@else
    pa: 早安。大門，會等待徽章到齊。但是，日子不會等待。
    ~ 今天還是得先把徽章找齊。……動作要快一點。
    @ note 第三天。徽章還沒有到齊，得用今天的時間補上。

# dawn4 | sub
@if jailed
    @ unflag jailed
    : 醒來的時候，對面的床上有人。夜子趁我睡著，把她送了回來。
@ fade
@ sfx bell
@ bgm calm
@ at rin 2,17
@ at mio 4,17
@ on mio
: 第四天的早晨。
: 牢房的牆上，多了四道新的刻痕。是我刻的。
@if sneak3
    ~ 第四道刻歪了。因為我睏得要命。
    @ late
@if ch>=3
    mio think: 地下，今天也要去嗎？
    rin sad: ……妳覺得呢？
    mio surprise: 妳問我？
    rin sad: 我現在，不太相信自己的判斷。
    mio smile: 那麼，去吧。鑰匙、檔案、還有那座停住的鐘。一件一件，一起來。
@else
    ~ 四天。學校應該已經開始上課了吧。
    mio normal: 我的座位……不知道在哪裡呢。
    rin think: ……反正，一定離我很近。
    mio surprise: 咦？
    rin shy: 按座號排的話！是座號！

# dawn5 | sub
@ fade
@ sfx bell
@ bgm calm
@ at rin 2,17
@ at mio 4,17
@ on mio
: 第五天的早晨。都四月了，山上還在下雪。只有現在，停了一會兒。
@if sneak4
    mio smile: 起床囉。……第三次叫妳了。
    rin surprise: 前兩次呢？！
    mio smile: 妳說「再五分鐘，竹刀還沒洗」。
    @ late
: 廣播的喇叭，先傳出了一陣很長的沙沙聲。
pa: 收容，第五日。
~ 五天了。習慣這種地方，才是最可怕的事。

# dawn6 | sub
@ fade
@ sfx bell
@ bgm calm
@ at rin 2,17
@ at mio 4,17
@ on mio
: 第六天的早晨。
@if sneak5
    ~ 眼睛睜不開。已經聽得見大家收拾早餐的聲音了。
    @ late
pa: 收容，第六日。距離最後的鐘聲，還有一天。
@if ch<4
    ~ 還有好多地方沒有查。今天一點時間都不能浪費。
    @ note 第六天。明天放學後的鐘聲就是期限，還差很多。
@else
    @if item_pardon
        ~ 赦免狀已經在手上了。今天，可以把時間留給人。
    @else
        ~ 赦免狀還沒拿到。明天的鐘聲之前，一定要趕上。
        @ note 第六天。明天放學後的鐘聲之前，要拿到院長室的赦免狀。

# dawn7 | sub
@ fade
@ sfx bell
@ bgm tense
@ at rin 2,17
@ at mio 4,17
@ on mio
: 第七天。
: 我比鐘聲還早醒來。
@if sneak6
    : ……應該說，我以為自己醒著。等到真正睜開眼睛，太陽已經升得很高了。
    @ late
pa: 收容，第七日。放學後的鐘聲響起時，進行最終審查。
mio normal: 今天，就是最後了呢。
rin normal: 嗯。
@if item_pardon
    rin normal: 該有的東西都有了。準備好，就去舊教室。
    mio smile: ……嗯。
    @ note 第七天。帶著赦免狀去二樓的舊教室。也可以先和大家說說話。
@else
    ~ 還沒有拿到赦免狀。鐘聲響起之前，只剩下今天了。
    @ note 第七天。放學後的鐘聲之前拿不到赦免狀的話，一切就結束了。

# dinner3 | sub
@ seats
@if ch>=3
    @ at yoruko 31,21
    : 第三天的晚餐。湯鍋冒著熱氣。
    akane normal: 御堂，明天要從哪裡開始？
    : 大家都放下湯匙，等我開口。
    rin sad: ……妳們決定就好。
    : 茜張開嘴，又閉上。紬低下頭，看著自己的碗。
    ~ 不要看我。我指的方向，說不定又有誰會掉下去。
    : 桌邊，還空著一個位子。
    : 夜子端著自己的碗，站在爐台旁邊。
    yoruko smirk: 我在這裡吃就好。犯人和人質同桌，有點奇怪吧。
    akane think: ……嗯——
    reina cold: 說得沒錯。是很奇怪。
    : 沒有人動。湯匙碰到碗的聲音，特別大聲。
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
@else
    @if ch==2
        : 第三天的晚餐，沒有人說話。
        : 剛才的廣播，好像還留在每個人的耳朵裡。旁觀、逃避、傲慢、漠然、謊言、正義。
        tsumugi sad: ……湯，要涼了。
        akane sad: 嗯。
        reina cold: 光是看著，也不會變成別的罪名。
        - 「不管是什麼罪，飯還是要吃。」
            rin normal: 吃飽了再煩惱。這是劍道社的規矩。
            akane smile: ……好像歐巴桑喔。
            : 緊繃的空氣，稍微鬆了一點點。
            @ +akane 5
            @ +tsumugi 4
        - 「正義，為什麼會是罪？有人知道嗎？」
            : 六支湯匙，同時停住了。
            mio sad: ……
            reina sad: ……明天，妳自己去看吧。
            ~ 原來大家都知道。只有我不知道。
            @ +reina 4
            @ +mio 3
    @else
        : 第三天的晚餐。又是番茄湯。
        akane sad: 徽章，還差一點呢。
        ruri think: 按照目前的速度，來得及。前提是，不要再睡過頭。
        rin shy: ……為什麼看我？
        tsumugi smile: 我們沒辦法幫忙解開，但是可以幫忙加油。
        : 她在我的盤子旁邊，放了一張摺成小旗子的餐巾紙。
        - 「謝謝。明天一定找齊。」
            @ +tsumugi 6
            @ +ruri 3
        - 「幫我唱首歌吧。」
            akane happy: 好！月見坂的校歌！……我不會唱！
            : 沒有一個人會唱。大家亂哼了一通，意外地很好聽。
            @ +akane 5
            @ +mio 3
@ goto after3

# after3 | sub
: 收完碗，離熄燈還有一點時間。
~ 去誰的旁邊呢。
- 澪
    : 她坐在窗台上，對著玻璃呵氣，畫了一隻圓滾滾的魚。
    rin think: ……鯨魚？
    mio sad: 是金魚。小凜。
    rin shy: 太胖了吧！
    mio smile: 很像喔。鼓起臉的時候。
    @ +mio 8
- 茜
    : 她把兩張椅子排在一起，躺在上面看天花板。
    akane think: 吶，御堂。妳有想過「如果那天沒有……」這種事嗎？
    rin sad: ……每天。
    akane smile: 我也是。原來不是只有我啊。
    @ +akane 8
- 紬
    tsumugi shy: 我在記今天的菜單。……番茄湯，番茄湯，番茄湯。
    rin smile: 作家的日記，還真是樸素。
    tsumugi smile: 可是，每一天旁邊坐的人都不一樣喔。
    @ +tsumugi 8
- 玲奈
    reina think: 妳的手。伸出來。
    : 她拿出護手霜，仔細地塗在我長繭的手掌上。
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
    rin normal: 妳外公教的？
    yoruko smile: ……嗯。
    @ +yoruko 8

# night3 | sub
@ fade
@ at rin 2,17
@ at mio 4,17
@ bgm tense
: 熄燈。第三個夜晚。
@if film
    ~ 一閉上眼睛，就是那段四十秒的影片。
- 躺下來休息
    @if film
        mio normal: ……睡不著的話，可以數我的呼吸喔。
        ~ 一、二、三……。數到四十七的時候，我就睡著了。
        @ +mio 4
    @else
        ~ 睡吧。明天還有很多事。
    @ flag slept3
- 溜出去看看
    ~ 走廊的另一頭，有微微的亮光。是圖書室。
    @ flag sneak3
    @ note 第三天深夜，圖書室的方向有亮光。

# dinner4 | sub
@ seats
: 第四天的晚餐。鍋蓋掀開的瞬間，七個人一起嘆了口氣。
akane sad: 番茄湯。
reina cold: 番茄湯。
ruri normal: 番茄湯。第四次。
tsumugi think: 那個……如果，加一點別的東西呢？
: 她指了指廚房的櫃子。裡面有起司粉、玉米罐頭、不知道誰藏的餅乾，還有一整排調味料。
rin think: 誰來決定要加什麼？
: 六個人的眼睛，不約而同看向我。
@if film & !(r_tsu & r_aka)
    ~ 我現在，連湯要加什麼，都不敢決定。
    reina cold: 只是湯而已。選錯了，頂多難喝。
- 玉米和起司
    : 熱熱甜甜的味道，一下子散開來。
    akane happy: 好吃！這個可以賣！
    tsumugi happy: 有一點，家裡的味道。
    @ +akane 5
    @ +tsumugi 5
- 全部都加
    rin normal: 反正有七個人。一人選一樣，全部丟進去。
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

# night4 | sub
@ fade
@ at rin 2,17
@ at mio 4,17
@ bgm tense
: 熄燈。第四個夜晚。
- 躺下來休息
    ~ 腦袋裡還有好多沒解開的東西。但是，先睡。
    @ flag slept4
- 溜出去看看
    : 走出牢門，大廳的柱子那邊，有人在小聲說話。
    @ flag sneak4
    @ note 第四天深夜，大廳的柱子旁有人在說話。

# dinner5 | sub
@ seats
: 第五天的晚餐。湯剛端上桌，喇叭忽然響了。
@ bgm tense
: 不是平常的聲音。更舊，更慢，像從很深的地方傳上來。
pa: 通知。收容，第五日。
pa: 第七日，放學後的鐘聲響起時，進行最終審查。
pa: 屆時未完成手續者——鐵捲門將永久降下。不再開啟。
akane surprise: 永、永久？！
@if ch>=3
    yoruko sad: ……外公以前說過。「鐘響之後才想到要道歉，就太晚了」。
@else
    yoruko surprise: ……咦？這一句，我沒有……
    : 她馬上摀住了嘴。只有琉璃，靜靜地看了她一眼。
ruri normal: 剩下兩天。四十五小時又二十分鐘。
: 紬的湯匙掉在地上，發出很清脆的聲音。沒有人去撿。
- 「夠了。兩天很多。」
    rin normal: 兩天，夠做很多事。先吃飯。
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
@ bgm calm
@ note 期限是第七天放學後的鐘聲。在那之前沒有準備好，鐵捲門就會永久降下。
@ goto after5

# after5 | sub
: 撿起湯匙的人是玲奈。洗好、擦乾，放回紬的手裡。
~ 只剩兩個晚上了。今天，想待在誰的旁邊？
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
        rin normal: 妳不會。我看人很準。……除了某個人以外。
        akane smile: 那個例外很大耶！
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
    yoruko normal: 還有十四罐。剛好兩天份。
    rin think: 妳本來就只準備了七天？
    yoruko smile: ……再多的話，我怕自己會捨不得。
    @ +yoruko 11

# night5 | sub
@ fade
@ at rin 2,17
@ at mio 4,17
@ bgm tense
: 熄燈。第五個夜晚。
- 躺下來休息
    ~ 睡不好的話，明天會少掉半個早上。現在，那半個早上很貴。
    @ flag slept5
- 溜出去看看
    : 大門的方向，傳來很輕很輕的說話聲。
    @ flag sneak5
    @ note 第五天深夜，出口大門前有人。

# dinner6 | sub
@ seats
: 第六天的晚餐。也許是在這裡的，最後一頓。
: 湯裡有玉米，有起司，還有一片一片切成星星形狀的胡蘿蔔。
akane happy: 星星！誰切的？！
yoruko shy: ……有一點歪。
mio surprise: ……好可愛。這樣的話，我吃得下。
: 她真的把胡蘿蔔吃掉了。我差點站起來鼓掌。
tsumugi normal: 那個，我有一個提議。
tsumugi shy: 每個人，把最重要的東西放在桌上。然後約好，明天出去以後，再各自拿回家。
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
    rin sad: 看完那支影片以後，我什麼都不敢決定。我以為，我的正義，從頭到尾都是錯的。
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

# night6 | sub
@ fade
@ at rin 2,17
@ at mio 4,17
@ bgm calm
: 熄燈。最後一個夜晚。
@if table7
    : 食堂的桌上，七樣東西還排在一起。
- 躺下來休息
    : 對面的床，也還沒有睡著。我聽得出來。
    rin normal: ……晚安，澪。
    : 過了很久。
    mio shy: ……晚安，凜。明天見。
    @ +mio 5
    @ flag slept6
- 溜出去看看
    : 起身的時候，我發現對面的床又是空的。
    @ off mio
    ~ ……真是的。一個人偷跑，是她的壞習慣。
    @ flag sneak6
    @ note 第六天深夜，澪又不在牢房裡。食堂的燈亮著。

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

# o_n2j | obs yoruko+mio | sneak2 & jailed | once | 21,18;22,18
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
    ~ 如果我問了。如果我錯了。那這兩天的我，算什麼呢。
    : 我回到了自己的牢房。
    @ +yoruko 2
@ note 第二天深夜：夜子說，澪明明不是內鬼。她為什麼知道？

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

# o_n3 | obs reina | sneak3 & !slept3 | once | 12,5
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
@ note 第三天深夜：玲奈在圖書室，對著空椅子練習說話。

# o_n4 | obs ruri | sneak4 & !slept4 | once | 16,11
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
@ note 第四天深夜：琉璃說，澪捏袖口的次數變多了。那是她說謊時的習慣。

# o_n5 | obs yoruko | sneak5 & !slept5 | once | 5,10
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
@ note 第五天深夜：夜子對著大門前的喇叭，叫了一聲「外公」。

# o_n6 | obs mio | sneak6 & !slept6 | once | 30,19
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
@ note 第六天深夜：澪在寫第五十四張明信片。她塗掉了一行：「如果只有一個人不能出去的話」。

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

# bed_7 | obj bedA | day==7 & ch<5 & !trial | rep
: 自己的床。今天，沒有辦法在這裡睡到明天了。
- （坐下來，等待下一個鐘聲）
    ~ ……閉上眼睛，聽得見大家的腳步聲。
    @ passslot
- 還有事要做
    ~ 站起來。還沒有結束。

# court0b | obj c_desk | ch==4 & day<7 & !trial | rep
: 講台上放著一把木槌，底下壓著一張紙條：「第七日，放學後開庭。」
@if item_pardon
    ~ 赦免狀已經在手上了。在那之前，還有時間。
@else
    ~ 在那之前，得先找到赦免狀。

# court7 | sub
@ sfx bell
: 放學後的鐘聲，響了。
: 一聲，又一聲。整座鳥籠都在震動。
pa: 第七日。放學後。最終審查，開始。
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
pa: 第七日。手續，未完成。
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
: 第八天的早晨，沒有鐘聲。
: 番茄湯還是七人份。茜在走廊畫了新的跑道。紬開始寫第二本筆記本。
: 我在牆上，刻下第八道刻痕。
: 到了夜裡，一直沉默的喇叭，忽然自己響了起來。那個很慢、很舊的聲音，像在念給誰聽。
pa: ……未送達郵件，清冊。
pa: 零號牢房，床板之下。一件。
pa: 舊檔案庫，沒收物品之抽屜。五十三封。
pa: 院長室，相片之後。一件。書桌之上。一件。
pa: 以上四處，皆未送達。……逾期五十年。
: 停了很久。
pa: 若有人願意代為送達。……第五日之前，請告訴我。
: 沙沙聲消失了。
rin think: 第五日……。
~ 如果，能回到第五天的早上。
~ 這一次，我知道時間要用在哪裡了。
: 黑暗裡，握著我的那隻手，輕輕地晃了晃。
mio smile: ……去吧。我會在那裡，叫妳起床的。
@ end E15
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
Object.assign(ENDINGS,{E15:['第八道刻痕','鐘聲響完的那天，光線斷了。']});
