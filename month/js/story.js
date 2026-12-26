/* ============================================================
   story.js  全部劇情文字都在這裡，改字、改條件、改數值都改這個檔。

   場景標頭：  # 場景id | 種類 目標 | 條件 | once 或 rep | 其他
     種類：auto（條件成立自動播）、talk 角色、obj 物件、obs 角色+角色（遠處觀察）、bark 角色（路過碎念）、sub（被 goto 呼叫）
     obs 的「其他」欄：每位角色站的位置  x,z;x,z
   台詞：      角色 表情: 內容        （表情可省略）
     表情：normal smile happy sad angry shout surprise shy cold think cry smirk
   旁白：      : 內容       凜的心聲：  ~ 內容       廣播：  pa: 內容
   選項：      - 選項文字 [條件]      下面縮排的內容是選了之後的劇情
   指令：      @ +mio 5   @ -mio 3（隱藏好感）  @ item cocoa  @ drop cocoa  @ flag x  @ truth t_film
               @ alert 1  @ ch 2  @ goto 場景id  @ puzzle keypad  @ open cellA  @ close x  @ end E3
               @ pose mio hug  @ fade  @ sfx bell  @ bgm calm  @ at mio 4,18  @ exit  @ note 手記內容
   條件：      @if mio>=40 & flag  …縮排…  @else  …縮排…
     可用變數：ch、mio akane tsumugi reina ruri yoruko（隱藏好感 0–100）、truth（真相數）、alert、
               任何 flag 名、item_道具id、with（澪在身邊）、room_房間id、seen_場景id
   ============================================================ */
const STORY=String.raw`
# p0 | auto | ch==0 & !woke | once
@ bgm tense
: ……鐘聲。
: 不是學校的鐘聲。更低、更鈍，像有人在水底敲著鐵。
~ 今天是四月八日。我應該在六點半起床，把新制服燙好，提早十五分鐘到校門口。
~ 開學典禮，新生代表致詞。稿子我背了一個星期。
rin think: ……天花板，不對。
: 灰色的水泥。生鏽的床架。從高窗落下來的光，被鐵欄切成一格一格。
rin surprise: 這裡是……牢房？
: 手臂上纏著橘色的臂章。上面印著一個數字：七。
: 對面的床上，有人動了一下。
: 白色的短髮。過大的淺藍色針織外套。縮成一團的睡姿，和九年前一模一樣。
~ ……不會吧。
rin cold: 白瀨，澪。
mio surprise: ……！
mio sad: 凜……不對，御堂同學。妳、妳醒了。
~ 她改口了。對，這樣才對。從國一那年冬天之後，她就沒有資格再叫我的名字。
- 「妳對我做了什麼？」
    rin angry: 這是妳的惡作劇？妳又想對我做什麼？
    mio sad: 不是……我醒來的時候，門就已經打不開了。
    mio sad: 我本來想叫醒妳。可是……怕妳不高興。
    ~ 她的手在發抖。……演技真好。
    @ -mio 3
- 「妳有沒有受傷？」
    rin cold: 先說清楚，我不是在關心妳。有沒有哪裡受傷？
    mio surprise: 沒、沒有。
    mio shy: ……謝謝。
    rin cold: 就說了不是關心。
    @ +mio 7
    @ flag kindfirst
- （不理她，先檢查門）
    : 我從她面前走過，用力搖了搖鐵門。紋絲不動。
    mio sad: ……那個，我試過了。很多次。
    ~ 她的指尖紅紅的。
- 「離我遠一點。」
    rin angry: 不管這是怎麼回事，待在妳那一邊，別靠近我。
    mio cold: ……嗯。
    : 她抱著膝蓋，把自己縮得更小。那個動作，我以前最看不下去。
    @ -mio 5
@ sfx bell
: 頭頂的喇叭沙沙作響。
pa: 早安，七號房。這裡是「鳥籠」。收容期限，十日。
pa: 御堂凜，白瀨澪。妳們的門，由妳們自己上鎖。
pa: 密碼是四位數——妳們第一次牽起手的那一天。
rin angry: 喂！你是誰？把話說清楚！
: 喇叭只剩下雜音。
~ 第一次……牽手的日子？
: 我下意識地看向澪。她也正看著我，然後飛快地移開了視線。
rin cold: ……先找線索。等出去了，我再跟妳算帳。
mio sad: ……嗯。
@ flag woke
@ note 醒來就在牢房裡。同房的人偏偏是白瀨澪。門鎖要四位數：「第一次牽起手的那一天」。

# scratch1 | obj scratch | ch==0 | once
: 牆上有好幾排刻痕，五條一組，數著日子。
: 最底下是一行很小的字，像是用湯匙柄刻的。
: 「月份在妳那裡，日子在她那裡。」
~ 在「我」那裡？
@ flag s_scratch
@if with
    mio think: ……是說，要兩個人的東西湊在一起，對吧？
    rin cold: 我看得懂。
    mio sad: 對不起。
@ note 牆上刻著：「月份在妳那裡，日子在她那裡。」

# scratch2 | obj scratch | ch>=0 | rep
: 「月份在妳那裡，日子在她那裡。」
@if ch>=2
    ~ 這行字的筆跡，和醫務室病歷上的簽名很像。
- （用指節敲敲牆壁）
    @ puzzle knock
- （離開）

# knock_ok | sub
@ flag knocked
@ sfx hum
: 牆壁的另一邊，有人在哼歌。很輕，斷斷續續的。
: 然後，歌聲停了。
: 「……妳們，醒了呀。」
: 我把耳朵貼上去。石頭很冰，什麼聲音都沒有。
@if with
    mio think: 凜？怎麼了？
    rin surprise: ……妳剛剛，有聽到嗎？
    mio surprise: 聽到什麼？
@if ch>=1
    ~ 不是我們七個人裡，任何一個人的聲音。
~ 再敲一次，也沒有任何回應了。

# bag1 | obj bag | ch==0 | once
: 我的書包。致詞稿、鉛筆盒、手帕都還在，手機不見了。
: 內袋裡摸到一個褪色的小東西。
~ 御守……為什麼還放在這裡。
: 紅色的布面，是用浴衣剩下的布縫的。針腳歪歪扭扭，角落繡著一個「7」。
~ 小一的夏日祭典。我們一人做了一個，說好長大以後也要一起來。
~ ……早該丟掉的。
@ item charm7
@ flag s_bag
@if with
    : 我抬起頭，正好對上澪的眼睛。
    mio surprise: 那個……妳還留著？
    - 「忘記丟而已。」
        rin cold: 忘記丟而已。別誤會。
        mio smile: ……嗯。忘記丟，也沒關係。
        ~ 她為什麼要露出那種表情。
        @ +mio 3
    - 「跟妳沒關係。」
        rin angry: 跟妳沒關係。
        mio sad: ……對不起。
        @ -mio 2
    - （沉默地收進口袋）
        : 我把御守握進掌心。她沒有再問。
@ note 書包裡找到小時候做的御守，上面繡著「7」。一起做的另一個，在澪那裡。

# bag2 | obj bag | ch>=0 | rep
: 致詞稿的第一行寫著：「在這個春天，我們各自帶著過去，來到這裡。」
~ 現在讀起來，真是諷刺。

# mirror1 | obj mirror | ch==0 | once
: 鏡子裡的我，頭髮亂得一塌糊塗。紅色緞帶也鬆了。
~ 不能慌。慌了就輸了。
@if with
    : 鏡子的角落，映著澪的側臉。她正偷偷看著我的背影。
    : 發現我在看鏡子，她整個人僵住，低頭假裝在研究地板。
    ~ ……以前也是這樣。我走在前面，一回頭，她一定在。

# mirror2 | obj mirror | ch>=0 | rep
: 水是冰的。洗把臉，清醒一點。
@if ch>=3
    ~ 鏡子裡的人，也不是一直都是對的。

# bedA | obj bedA | ch==0 | rep
@if ch==0
    : 床墊很薄，枕頭倒是意外地乾淨。像是有人特地換過。
    ~ 綁架犯還會幫人質換枕頭套？
@else
    : 躺下來的話，可能就不想起來了。
    ~ 現在不是休息的時候。

# bedM0 | obj bedM | ch==0 & !item_charm24 | rep
: 澪的床。被子疊得整整齊齊，枕頭邊放著一顆摺好的紙星星。
@if with
    mio shy: 那、那個……我睡不著的時候會摺。
    ~ 我知道。因為是我教妳的。

# bedM1 | obj bedM | ch>=1 | rep
: 枕頭邊的紙星星，好像比之前多了一顆。
@if mio>=45
    : 拿起來一看，裡面隱約寫著字。
    ~ 「凜」……後面被塗掉了。

# mio_charm | talk mio | ch==0 & s_bag | once
rin cold: 白瀨。夏日祭典那年做的御守，妳的那一個呢？
mio surprise: ……！
: 她的手反射性地壓住外套的口袋。
mio shy: 我……沒有……帶在身上。
~ 她說謊的時候，會捏住左邊的袖口。從五歲起就沒變過。
- 「我也帶著。妳看。」
    : 我把褪色的御守放在掌心，伸到她面前。
    rin think: 我也沒丟。……所以，沒什麼好丟臉的。
    mio surprise: ……
    : 她慢慢地從口袋裡，拿出一個藍色的小御守。邊角磨得發白，線頭卻全都重新縫過。
    mio shy: ……每年都會補一次。因為，會鬆掉。
    : 角落繡著「24」。
    @ +mio 9
    @ flag charm_kind
- 「妳在捏袖子。」
    rin cold: 妳在捏袖子。說謊的時候都這樣。
    mio surprise: ……妳還記得啊。
    ~ ……糟糕。說溜嘴了。
    : 她輕輕笑了一下，很快又收了回去，把藍色的御守遞給我。上面繡著「24」。
    @ +mio 6
- 「交出來。現在不是鬧彆扭的時候。」
    rin angry: 現在是什麼狀況妳不懂嗎？拿出來。
    mio sad: ……
    : 她把一個藍色的御守放在床沿，然後退開兩步，像在餵一隻會咬人的動物。
    : 上面繡著「24」。
    @ -mio 5
@ item charm24
@ note 澪也留著她的御守，上面繡著「24」。

# mio_0a | talk mio | ch==0 & !s_bag | rep
@if kindfirst
    mio normal: 我找過床底了，什麼都沒有。……妳的書包，在那邊的地上。
    mio shy: 我沒有打開。因為是妳的東西。
@else
    mio sad: ……妳的書包，在那邊。
    : 她說完就把臉埋回膝蓋裡。

# mio_0b | talk mio | ch==0 & item_charm24 | rep
mio think: 祭典……是哪一天呢。我記得，那天很熱，妳買了兩支蘋果糖。
rin cold: 妳的那支掉在地上了。
mio smile: 然後妳把妳的給我了。
~ ……這種事，不要記得那麼清楚。

# keypad0 | obj keypad | ch==0 | rep
: 冷冰冰的數字鍵盤，螢幕閃著四個空格。
@if item_charm7 & item_charm24
    ~ 月份在我這裡，日子在她那裡。
    @ puzzle keypad
@else
    ~ 第一次牽手的日子……我不記得確切的日期。
    ~ 還缺線索。先把牢房找一遍，也得問問她。

# keypad_ok | sub
@ sfx unlock
: 喀嚓。
mio surprise: ……開了。
rin think: 七月二十四日。
~ 人太多，她差點被沖散。我抓住她的手，跟她說「跟在我後面就好」。
~ 是我先牽的。
@if mio>=20
    mio shy: 那天……謝謝妳。
    rin cold: 九年前的事了。
    mio smile: 嗯。九年前的事。
@else
    mio cold: ……走吧，御堂同學。
    ~ 明明是我要求她別靠近的。為什麼聽到那個稱呼，胸口會有點悶。
@ open cellA
@ open cellB
@ open cellC
@ open cellD
@ ch 1
@ fade
@ goto c1

# c1 | sub
@ at rin 15,13
@ at mio 13,14
@ at akane 17,14
@ at tsumugi 19,14
@ at reina 21,13
@ at ruri 20,10
@ at yoruko 16,10
@ bgm calm
: 走廊盡頭，是一座七角形的大廳。
: 正中央立著一根柱子，頂端的螢幕上，一隻橘色的眼睛緩緩轉動。
: 還有五個人。全都是和我們同樣制服的少女。
akane shout: 喔！又有人出來了！太好了，這樣是七個！
akane smile: 我是早乙女茜！叫我茜就好。本來今天要去田徑社報到的說。
tsumugi sad: 一之瀨……紬。那個……請多指教。
: 她看到我的臉，像是想說什麼，又低下頭去。
reina cold: 九條玲奈。順帶一提，如果這是整人節目，製作單位最好先準備好律師。
ruri normal: 星野琉璃。沒網路。好睏。以上。
yoruko smirk: 月城夜子。初次見面。真熱鬧呢，好像真正的開學典禮。
: 澪的肩膀，震了一下。她的臉色，一瞬間白得像紙。
~ ……認識的人？
: 茜的笑容，也停了半秒。可是，誰都沒有開口。
rin normal: 我是御堂凜。先確認一下，有沒有人受傷？
: 大家互相看了看，搖頭。
rin think: 那麼，妳們記得的最後一件事是什麼？
akane think: 昨天晚上的「新生茶會」！收到邀請函，去了舊校舍，喝了熱可可，然後……
tsumugi sad: ……然後，就沒有印象了。我也是。
ruri think: 茶會的地板，和這裡是同一種磁磚。
~ 一樣。我也收到了那封信。
@ sfx bell
pa: 歡迎來到大廳。七名囚犯，全員到齊。
pa: 妳們每一個人，都有罪。
pa: 出口的大門需要三枚徽章：「誠實」、「勇氣」、「寬恕」。它們分別藏在圖書室、鍋爐房與醫務室。
pa: 給妳們一個忠告。七個人之中，有一個是我的眼睛。
: 廣播斷了。大廳裡的空氣，一下子變得很冷。
reina cold: ……也就是說，有內鬼。
akane angry: 等一下！不要這樣就懷疑別人啦！
- 「我會查清楚。但在那之前，不准互相指責。」
    rin angry: 互相猜疑，就正中對方下懷了。要離開這裡，就需要所有人的力量。
    akane happy: 說得好！
    reina smirk: 還是一樣愛當正義的夥伴呢，御堂同學。
    ~ ……還是一樣？
    @ +akane 5
    @ +tsumugi 4
    @ -reina 2
- 「老實說，我現在誰都不相信。」
    rin cold: 我不認識妳們。唯一認識的人，也不值得相信。
    : 我沒有看澪。但我知道她聽見了。
    ruri normal: ……誠實。我喜歡。
    @ +ruri 6
    @ -mio 6
    @ -akane 2
- （看向澪）
    : 不知道為什麼，我第一個看向了澪。
    : 她輕輕搖頭。不是我。她的眼睛這樣說。
    ~ ……我知道。她連摺紙星星摺壞了都會自己招認。
    rin normal: 先分頭找徽章。有事就大喊。
    @ +mio 6
    yoruko smirk: 哎呀。
    @ +yoruko 3
: 大家各自散開了。
@if mio>=20
    mio shy: 那個，御堂同學。我可以……跟在後面嗎？不會打擾妳的。
@else
    : 只剩下澪，站在很遠的地方，沒有動。
    mio sad: ……御堂同學。我可以，跟在後面嗎？我不會說話的。
- 「……隨便妳。」
    rin cold: ……隨便妳。
    mio shy: ……嗯。
- 「不要跟著我。」
    rin cold: 不要跟著我。各走各的。妳的事，我已經不想管了。
    : 安靜了很久。
    mio smile: ……嗯。知道了。
    mio smile: 那我，自己去找。
    : 後面的腳步聲沒有響起來。我走出十步，才發現自己一直在聽。
    @ -mio 3
    @ flag solo
    @ note 我叫澪不要跟著我。她說，她會自己去找。
@ note 這裡叫「鳥籠」。大門需要三枚徽章：誠實（圖書室）、勇氣（鍋爐房）、寬恕（醫務室）。廣播說，七個人裡有一個是內鬼。
@ flag c1done
@ flag tip_obs

# mio_1low | talk mio | ch==1 & mio<20 & !jailed | once
mio sad: ……有什麼事嗎，御堂同學。
- 「一起行動比較安全。」
    rin cold: 妳一個人晃來晃去，出事了我還得去找。跟著我。
    mio surprise: ……可以嗎？
    rin cold: 別讓我說第二次。
    mio shy: 嗯。
    @ unflag solo
    @ +mio 8
- 「妳為什麼不反駁？」
    rin angry: 我說妳不值得相信，妳為什麼一句話都不說？
    mio sad: 因為……是我讓妳變成這樣想的。所以，沒關係。
    ~ 什麼叫沒關係。
    @ +mio 4
- 「沒事。」
    mio sad: ……嗯。

# mio_1mid | talk mio | ch==1 & mio>=20 & !jailed | once
mio normal: 御堂同學，妳的緞帶……鬆了。
rin surprise: 啊。
- 「幫我綁一下。」
    rin cold: ……我看不到後面。妳來。
    mio surprise: 可、可以嗎？
    : 冰涼的指尖穿過我的頭髮。動作很輕，很熟練。
    mio shy: 好了。……還是這條緞帶呢。
    ~ 這條緞帶是她送的，我忘了。……不對，我沒忘。
    @ +mio 9
    @ flag ribbon
- 「我自己來。」
    : 我隨手一拉，結果打成了死結。
    mio smile: ……
    rin angry: 笑什麼。
    mio smile: 沒有。沒有笑。
    @ +mio 3

# gift_cocoa | talk mio | item_cocoa & ch>=1 | once
: 我把還溫熱的罐子塞給澪。
rin cold: 拿去。按錯的。
mio surprise: 熱可可……
: 她用兩隻手捧著罐子，把臉靠近那一點點熱氣。
mio shy: 我怕冷這件事，妳還記得啊。
rin shy: ……就說是按錯的。
@ drop cocoa
@ +mio 9

# hanky | talk mio | item_hanky & ch>=1 | once
rin normal: 這條手帕，是妳的吧。洗衣機裡撈出來的。
mio surprise: ！……找到了……
: 角落有一朵繡得很醜的雪花。
rin think: 這個雪花，是我繡的那條？小學三年級的生日禮物。
mio shy: 昨天還在口袋裡的。我以為……弄丟了。
mio cry: 太好了……
- 「……再繡一條給妳就是了。」
    rin shy: 哭什麼。那種東西，再繡一條給妳就是了。
    mio surprise: 真的？
    ~ 我剛才說了什麼。
    @ +mio 10
- 「既然這麼珍惜，為什麼那時候——」
    rin angry: 既然這麼珍惜，那時候為什麼說不認識我？
    : 她把手帕按在胸口，張開嘴，又閉上。
    mio sad: ……對不起。現在還不能說。
    ~ 「還」不能說？
    @ +mio 3
    @ flag askedwhy
@ drop hanky

# mio_1b | talk mio | ch==1 & mio>=34 & !jailed | once
mio think: 御堂同學，妳覺得……這裡的人，有沒有哪裡奇怪？
rin think: 妳也這麼覺得？
mio normal: 廣播說「七個人都有罪」。可是，茜同學和紬同學，看起來都不像壞人。
mio sad: 只有一種可能。……大家做錯的，是同一件事。
~ 她說這句話的時候，沒有看我。
rin think: 妳知道些什麼，對吧。
mio sad: ……
- 「等妳想說的時候再說。」
    rin normal: 我討厭被隱瞞。但是，也不想逼妳。
    mio surprise: ……妳變溫柔了。
    rin shy: 沒有變。
    mio smile: 嗯。其實一直都是。
    @ +mio 9
- 「不說的話，我沒辦法相信妳。」
    mio sad: ……這樣也好。
    mio cold: 不相信我，對妳來說比較安全。
    @ -mio 3
    @ flag doubt1

# mio_1r1 | talk mio | ch==1 & mio<20 & !solo | rep
mio sad: ……我會自己找的。不用在意我。

# mio_1r2 | talk mio | ch==1 & mio>=20 & mio<40 & !solo | rep
mio normal: 還沒找到的徽章，要不要去看看？……我跟在後面。

# mio_1r3 | talk mio | ch==1 & mio>=40 & !solo | rep
mio smile: 妳皺眉頭了。……這裡。
: 她指了指自己的眉心。
rin shy: ……少囉嗦。走了。

# akane_1 | talk akane | ch==1 | once
akane smile: 喔，御堂！欸，妳國中是不是汐見中學的？
rin surprise: 妳怎麼知道？
akane surprise: 啊——沒有啦！就、就覺得在哪裡看過妳！妳很有名嘛，劍道社的。
~ 我們學年有兩百多人。別班的人，我不記得也很正常。
akane think: 我跑步很快喔，鍋爐房那邊的閥門我去看過，可是把手不見了，徒手轉不動。
- 「妳的手，擦傷了。」
    rin normal: 手給我看。……徒手轉的？
    akane surprise: 啊哈哈，被發現了。
    : 我用手帕幫她簡單包紮。她安靜得出奇。
    akane sad: ……妳果然是個好人呢。
    ~ 為什麼用這麼難過的表情說這種話。
    @ +akane 10
- 「把手長什麼樣子？」
    akane normal: 十字形的，這麼大。說不定被當成鍋鏟拿去用了？哈哈。
    @ +akane 4
- 「妳剛才在隱瞞什麼？」
    akane sad: ……沒有啦。真的。
    : 她摸著後頸，笑得很勉強。
    @ -akane 4
@ note 早乙女茜：體力派，手比腦子快。國中也是汐見的。鍋爐房的閥門缺了把手。

# gift_sport | talk akane | item_sport & ch>=1 | once
rin normal: 給妳。跑了那麼多圈，會脫水。
akane happy: 運動飲料！御堂妳是天使嗎！
: 她一口氣灌掉半罐，然後忽然停下來。
akane sad: ……欸。如果有個人，看到了不對的事，卻只會站在旁邊拍影片，妳會怎麼想？
rin think: 我會問那個人，為什麼。
akane sad: ……因為害怕。腳動不了。明明跑步最快的就是她。
@ drop sport
@ +akane 13
@ flag akane_hint

# akane_2 | talk akane | ch==1 & akane>=24 | once
akane normal: 我啊，國一冬天之後，有半年跑不出成績。
akane sad: 起跑的時候，腦子裡會響起聲音。有人跌下去的聲音。
rin surprise: ……跌下去？
akane shout: 啊、啊啊沒事！做惡夢啦！
- 「害怕的時候，叫我一聲。」
    rin normal: 腳動不了的話，叫我。我會去拉妳。
    akane surprise: ……
    akane shy: 妳這種地方，真的很犯規耶。
    @ +akane 10
- 「國一冬天。西側樓梯的那場意外？」
    : 茜的笑容消失了。
    akane sad: ……妳記得啊。
    rin think: 那天，有人在樓梯上受傷。我問過老師。老師說那是另一起意外，跟我沒有關係。
    akane sad: 老師……這樣跟妳說？白瀨，也什麼都沒說？
    : 她用一種難以置信的眼神看著我。
    @ +akane 6
    @ flag stair

# akane_r | talk akane | ch>=1 & ch<5 | rep
@if akane>=30
    akane happy: 御堂！等出去之後，來看我跑步吧。我會跑給妳看，第一名的那種！
@else
    akane smile: 有要搬的東西就叫我！我力氣很大喔。

# tsumugi_1 | talk tsumugi | ch==1 | once
tsumugi surprise: 御、御堂同學……
rin normal: 不用那麼緊張。妳找到什麼了嗎？
tsumugi think: 圖書室的書架，有五本書的顏色特別鮮豔……下面的木牌寫著「讀書如進食，依時序為之」。
tsumugi sad: 我想了很久，可是不知道「時序」指的是什麼。
~ 進食的順序……食堂？
- 「妳喜歡書啊。」
    rin smile: 妳看起來很喜歡書。
    tsumugi shy: 嗯……書不會突然大聲說話。
    tsumugi smile: 國中的時候，有個人幫我把被丟掉的書一本一本撿回來。從那之後，我就更喜歡書了。
    ~ ……這件事，好像在哪裡聽過。
    @ +tsumugi 10
- 「謝謝，幫大忙了。」
    tsumugi smile: 能、能幫上忙就好。
    @ +tsumugi 6
- 「妳為什麼一直不敢看我？」
    tsumugi sad: 對不起……不是討厭妳。是我……沒有臉看妳。
    @ +tsumugi 1
@ note 一之瀨紬：愛書，怕生。圖書室的線索：「讀書如進食，依時序為之」。

# tsumugi_2 | talk tsumugi | ch==1 & tsumugi>=20 | once
tsumugi sad: 御堂同學。妳真的……不記得我了嗎？
: 她拿下眼鏡。瀏海底下，是一張我見過的臉。
rin surprise: 妳是……二班的，那個被搶走筆記本的女生？
tsumugi cry: 嗯。那時候我是短頭髮。
tsumugi sad: 那天之後我就轉學了。連一句謝謝都沒說。妳因為我被停學，我卻……逃走了。
- 「妳能平安就好。」
    rin smile: 會衝出去是我自己決定的。不是妳的錯。
    tsumugi cry: ……妳跟那時候，說了一樣的話。
    @ +tsumugi 14
- 「那天到底發生了什麼？」
    rin think: 我搶回筆記本，後面很亂，有人尖叫。隔天，我因為「在走廊上動手」被停學了。
    rin think: 老師說，尖叫是因為有人在樓梯跌倒。另一起意外。
    tsumugi sad: ……我把一切都寫在筆記本裡了。可是，還不敢給妳看。
    @ +tsumugi 7
@ flag tsu_known
@ truth t_school
@ note 紬就是國一時我幫過的那個女生。我們七個人……該不會全都來自汐見中學？

# tsumugi_r | talk tsumugi | ch>=1 & ch<5 | rep
@if tsumugi>=30
    tsumugi smile: 御堂同學，這本書的主角……有點像妳。最後一頁我還捨不得看。
@else
    tsumugi shy: 那、那個……如果找書的話，我可以幫忙。

# reina_1 | talk reina | ch==1 | once
reina cold: 有事？如果是要我去翻垃圾桶，免談。
reina think: 醫務室的藥櫃我看過了。三個轉環，上面是圖案。亂轉的話，大概轉到畢業都打不開。
- 「妳觀察得很仔細。」
    rin normal: 妳觀察得很仔細。幫了大忙。
    reina surprise: ……哼。這點程度，理所當然。
    : 她撥了撥捲髮，耳朵有點紅。
    @ +reina 8
- 「妳之前說我『還是一樣』。我們認識？」
    reina cold: ……
    reina smirk: 御堂凜，汐見中學的正義使者。有誰不認識？
    ~ 話裡帶刺，但她握著手臂的手，指節都發白了。
    @ +reina 4
    @ flag reina_sus
- 「大小姐也會怕髒啊。」
    reina angry: 失禮的人！
    @ -reina 5
@ note 九條玲奈：嘴巴不饒人的大小姐。醫務室藥櫃是三個圖案轉環，亂轉沒有用。

# gift_tea | talk reina | item_tea & ch>=1 | once
rin normal: 只有罐裝的，不合妳口味就算了。
reina surprise: ……紅茶？
: 她盯著那罐廉價的奶茶看了很久，像在看什麼稀世珍寶。
reina sad: 國中的時候，我身邊圍著很多人。從來沒有人問過我喜歡喝什麼。
reina shy: ……謝、謝謝。這樣可以了吧。
@ drop tea
@ +reina 14

# reina_2 | talk reina | ch==1 & (reina>=22) | once
reina think: 御堂。一個人如果做了無法挽回的事，道歉還有意義嗎？
- 「有。就算對方不原諒。」
    rin normal: 道歉不是為了被原諒。是為了讓對方知道，那不是她的錯。
    reina surprise: ……
    reina sad: 妳這個人，真的很討厭。總是把最難的事，說得像呼吸一樣。
    @ +reina 11
- 「那要看是什麼事。」
    reina sad: ……也是呢。
    @ +reina 3
- 「妳是在說妳自己吧。」
    reina cold: ……敏銳過頭的女人，不會受歡迎的。
    @ +reina 5
    @ flag reina_sus

# reina_r | talk reina | ch>=1 & ch<5 | rep
@if reina>=30
    reina shy: 喂。……妳的領結歪了。別動。
@else
    reina cold: 盯著我看也不會有線索掉下來。

# ruri_1 | talk ruri | ch==1 | once
ruri normal: 天花板的攝影機，一共十九支。其中十二支是壞的。
rin surprise: 妳怎麼知道？
ruri normal: 紅燈閃爍的頻率。活著的會喘氣。
ruri think: 監控室有獨立電源。給我一條線，我可以打開它。……但是好睏。
- 「需要什麼？我去找。」
    ruri surprise: ……妳是第一個沒有叫我「快點」的人。
    ruri normal: 能量飲料。或是電池。或是世界和平。
    @ +ruri 8
- 「妳很厲害。」
    ruri shy: ……普通。
    : 她把臉縮進帽兜裡。
    @ +ruri 6
- 「妳會不會就是內鬼？」
    ruri normal: 合理的懷疑。
    ruri cold: 不過內鬼會先問妳「妳懷疑誰」。我不在乎。
    @ -ruri 2
@ note 星野琉璃：總是很睏的駭客。監控室有獨立電源，她說她能打開。

# gift_energy | talk ruri | item_energy & ch>=1 | once
rin normal: 世界和平還要一陣子。先用這個頂著。
ruri happy: ……！
: 她抱著能量飲料，像抱著一隻小貓。
ruri sad: ……我說。如果妳收到一段影片，有人付錢叫妳「剪短一點」。妳會問原因嗎？
rin think: 會。
ruri sad: 我沒有問。
@ drop energy
@ +ruri 14
@ flag ruri_hint

# ruri_2 | talk ruri | ch==1 & ruri>=22 | once
ruri think: 妳討厭網路嗎？
rin think: ……國一的時候，有人匿名放了一段影片。只有十一秒。
rin cold: 只看得到我用力搶走筆記本，還有一個女生在哭。看起來，像是我在欺負人。留言有兩千多則。
ruri sad: ……
: 她的耳機線，在指頭上繞了一圈又一圈。
- 「我不恨影片。我恨沒有人來問我。」
    ruri surprise: ……沒有人問？
    rin normal: 只要有一個人來問「真的嗎」，就夠了。
    ruri sad: ……知道了。記下來了。
    @ +ruri 10
- 「我想找到放影片的人。」
    ruri cold: 找到之後，要怎麼辦？
    rin think: 問他為什麼。
    ruri sad: 如果他說「沒有為什麼」呢。
    @ +ruri 6
@ flag stair

# ruri_r | talk ruri | ch>=1 & ch<5 | rep
@if ruri>=30
    ruri smile: 妳的腳步聲，我分得出來。……不吵。
@else
    ruri normal: ……呼……（她站著睡著了）

# yoruko_1 | talk yoruko | ch==1 | once
yoruko smirk: 御堂同學，妳相信「罪」這種東西嗎？
rin normal: 做錯了事，就該負責。
yoruko smile: 真耀眼。像小時候讀的繪本。
yoruko think: 那麼，如果有人做錯了事，自己卻不知道呢？
- 「那就該有人告訴他。」
    yoruko surprise: ……
    yoruko smile: 是呢。應該要有人告訴她的。
    @ +yoruko 9
    @ flag yo_told
- 「不知道，不代表沒發生。」
    yoruko smirk: 好答案。請不要忘記妳說過的話。
    @ +yoruko 7
    @ flag yo_told
- 「妳是不是知道些什麼？」
    yoruko smirk: 我只是個睡不好的女孩子。
    @ +yoruko 2
@ note 月城夜子：說話像在猜謎。她走路時，左腳似乎有一點點拖。

# yoruko_2 | talk yoruko | ch==1 & yoruko>=17 | once
yoruko think: 這裡從前是「月見坂女子感化院」。我的外公，是最後一任典獄長。
rin surprise: 妳——為什麼不早說？
yoruko smirk: 因為妳現在才願意聽呀。
yoruko sad: 他說，這裡關過的女孩子，大部分都沒有做錯什麼。只是沒有人願意聽她們說話。
- 「妳也有想說的話吧。」
    yoruko surprise: ……
    : 有一瞬間，她的笑容像面具一樣裂開了一條縫。
    yoruko sad: 等妳找到全部的碎片，再來問我一次。
    @ +yoruko 12
- 「所以妳就是內鬼？」
    yoruko smirk: 如果是，妳要把我綁起來嗎？
    rin think: ……不。我要先弄清楚理由。
    yoruko think: 理由，是嗎。
    @ +yoruko 6
@ flag yo_grand
rin think: 這件事，應該告訴大家。
yoruko sad: ……再等一下，可以嗎？等到大門打開。
rin normal: 我不喜歡瞞著別人。……到大門打開為止。之後，由妳自己說。

# yoruko_r | talk yoruko | ch>=1 & ch<5 | rep
@if yoruko>=30
    yoruko smile: 跟妳說話的時候，左腳就不太痛了。真奇怪。
@else
    yoruko smirk: 眼睛張大一點喔，御堂同學。遠遠地看，有時候比靠近更清楚。

# o_books | obs akane+tsumugi | ch==1 & seen_akane_1 & seen_tsumugi_1 | once | 12,6;13,6
: 圖書室裡，茜抱著一疊比她還高的書，搖搖晃晃。
akane shout: 沒問題沒問題！這點重量——哇啊！
: 書散落一地。紬嚇得縮起肩膀，然後……噗嗤一聲笑了出來。
tsumugi smile: 茜同學，妳把詩集疊在字典下面了。
akane happy: 欸，妳笑了！第一次看到！
tsumugi sad: ……我以前，也有一次把書撒了一地。那時候大家都在笑，只有一個人蹲下來幫我撿。
akane sad: ……嗯。我知道。
: 茜說完，自己也愣住了。
~ 她為什麼會知道？
@ +tsumugi 4
@ +akane 4
@ flag ob_books

# o_reina | obs reina | ch==1 & seen_reina_1 | once | 23,5
: 醫務室裡，玲奈站在玻璃櫃前，對著自己的倒影說話。
reina normal: 之前的事，我很抱歉。……不對，太輕了。
reina sad: 我當時不懂事……不對，是藉口。
reina angry: 啊啊真是的！為什麼就是說不出口！
: 她把額頭抵在玻璃上，肩膀微微發抖。
reina sad: ……紬。對不起。
~ 我悄悄退開了。這種時候，不該有觀眾。
@ +reina 6
@ flag ob_reina

# o_ruri | obs ruri+yoruko | ch==1 & seen_ruri_1 & seen_yoruko_1 | once | 24,12;25,13
: 柱子的另一側，琉璃難得地睜大了眼睛。
ruri cold: 我只說過「有攝影機」。妳剛才說「十九支」。
yoruko smirk: 哎呀，是妳告訴御堂同學的時候，我聽到的。
ruri cold: 妳那時候在食堂。
yoruko smile: ……妳真是個可怕的孩子呢，琉璃。
yoruko think: 可是，妳不會說出去的。對吧？我們都不喜歡被人問「那天做了什麼」。
: 琉璃沒有回答。她把帽兜拉得更低。
~ 夜子……她知道的，比她說的多太多了。
@ flag ob_ruri
@ +ruri 3
@ note 遠遠看見的：琉璃懷疑夜子。夜子對這裡的攝影機數量瞭如指掌。

# o_mio | obs mio | ch==1 & badge1 | once | 9,10
: 走廊的高窗下，澪踮起腳尖，對著玻璃哈了一口氣。
: 她用指尖畫了兩個小人。一個長頭髮，一個短頭髮。
: 猶豫了很久，她在兩個小人的手中間，補上了一條線。
mio shy: ……
: 然後像做了壞事一樣，慌慌張張地用袖子擦掉了。
~ 小時候，每到冬天，我們就在教室的窗戶上畫那個。
~ 每次都是我畫，她負責看。她說自己畫得不好。
~ ……明明畫得很好嘛。
@ +mio 5
@ flag ob_mio

# o_secret | obs mio+reina | ch==1 & badge2 & seen_reina_1 | once | 33,10;34,11
: 販賣機旁邊，是澪和玲奈。這兩個人，什麼時候認識的？
reina angry: 妳到現在都沒告訴她？兩年了！
mio cold: 不要說。
reina angry: 那個人也在這裡！妳以為，還能瞞多久？
reina sad: 妳知道她有多恨妳嗎？明明妳才是——
mio angry: 九條同學。
: 我從來沒聽過澪用那種聲音說話。
mio sad: 拜託妳。她只要恨我就好了。那樣，她就可以繼續往前走。
~ …………。
~ 她在說誰？「恨我就好」？
- （現在就出去問清楚）
    rin angry: 白瀨！妳在瞞我什麼？
    mio surprise: ！……妳聽到了？
    reina cold: 我可什麼都沒說。
    mio sad: ……對不起。我不能說。
    rin angry: 又是對不起。妳除了道歉，還會什麼？
    : 話一出口，我就後悔了。
    @ -mio 6
    @ flag confront
- （等她自己願意說）
    : 我握緊拳頭，轉身離開。
    ~ 她有不得不隱瞞的理由。……那我就自己找出來。
    @ +mio 8
    @ flag trustmio
- （她果然在騙我）
    ~ 說什麼「恨我就好」。……這種話，誰會相信。
    ~ 可是，胸口為什麼這麼痛。
    @ -mio 2
    @ flag doubt1
@ note 澪和玲奈早就認識。澪拜託她：「她只要恨我就好了。」——那個「她」，是我嗎？

# menu1 | obj menu | ch>=1 | rep
: 黑板上是工整的粉筆字。
: 「起床　藍莓粥」「早操後　番茄湯」「正午　玉米濃湯」「點心　抹茶凍」「熄燈前　紫薯泥」
@if !s_menu
    ~ 這菜單的配色也太奇怪了吧。藍、紅、黃、綠、紫……。
    @ flag s_menu
    @ note 食堂菜單（依時間）：藍莓、番茄、玉米、抹茶、紫薯。

# pot1 | obj pot | ch>=1 & !item_handle & !valve_ok | once
: 湯鍋還是溫的。湯杓卡在鍋底，怎麼都撈不起來。
: 用力一拉——不是湯杓。是一個十字形的鐵把手。
rin surprise: 誰會把這種東西丟進湯裡啊！
@if with
    mio smile: ……噗。
    rin angry: 不准笑。
    mio smile: 妳的臉……沾到番茄了。
    : 她伸出手，在碰到我之前停住，把手帕遞了過來。
    @ +mio 4
@ item handle
@ note 在湯鍋裡找到鍋爐閥門的把手。

# pot2 | obj pot | ch>=1 | rep
: 番茄湯。味道意外地不錯。做飯的人，應該很用心。
~ 綁架犯……會幫人質煮湯嗎？

# vending1 | obj vending | ch>=1 & !vend2 | rep
@if !vend1
    : 自動販賣機亮著燈。退幣口裡，剛好有兩枚硬幣。
    ~ 有人忘了拿……還是，故意留下的？
@else
    : 還剩一枚硬幣。
- 熱可可 [!item_cocoa & !seen_gift_cocoa]
    : 哐啷。很燙。
    ~ 我不喝甜的。……只是手滑。
    @ item cocoa
- 運動飲料 [!item_sport & !seen_gift_sport]
    : 哐啷。冰涼的藍色罐子。
    @ item sport
- 罐裝奶茶 [!item_tea & !seen_gift_tea]
    : 哐啷。包裝上印著金色的皇冠。
    @ item tea
- 能量飲料 [!item_energy & !seen_gift_energy]
    : 哐啷。標籤上寫著「熬夜者的朋友」。
    @ item energy
- 先不買
    @ exit
@if vend1
    @ flag vend2
@else
    @ flag vend1

# vending2 | obj vending | ch>=1 | rep
: 沒有硬幣了。機器嗡嗡地響，像在哼歌。

# board1s | obj board | ch>=1 & mv_board & !seen_board1 | once
: 泛黃的公告、褪色的作息表。最上面，釘著一張很新的「新生名冊」。
: 七個人的名字。名字後面，本來好像還有一欄。
: 紙的右半邊，被撕掉了。撕口很新，圖釘還在輕輕搖晃。
rin think: 誰撕的？……才剛撕掉。
: 圖釘上，勾著一根淺藍色的毛線。
~ 這個顏色，我認得。
@ flag sus_board
@ note 公布欄的新生名冊，右半邊剛剛被人撕掉。圖釘上勾著淺藍色的毛線。

# board1 | obj board | ch>=1 & !seen_board1s | once
: 泛黃的公告、褪色的作息表。最上面，釘著一張很新的紙。
: 「新生名冊　御堂凜・白瀨澪・早乙女茜・一之瀨紬・九條玲奈・星野琉璃・月城夜子」
: 名字後面全都寫著同樣的四個字：汐見中學。
rin surprise: ……七個人，全都是？
@ truth t_school
@if with
    : 澪別過臉去。她一點也不驚訝。
@ note 我們七個人，全都出身汐見中學。這不是隨機綁架。

# board2s | obj board | seen_board1s | rep
: 右半邊被撕掉的名冊。圖釘已經不搖了。

# board2 | obj board | ch>=1 | rep
: 「新生名冊」。七個名字，同一所國中。

# pillar1 | obj pillar | ch>=1 | rep
@if ch>=5
    : 眼睛已經閉上了。螢幕裡只映出我自己。
@else
    : 橘色的眼睛緩緩轉過來，盯著我。
    @if alert>=3
        : 瞳孔是紅色的。它在生氣。
    @else
        ~ 看什麼看。

# plate | obj books | ch>=1 & !badge1 | rep
: 書架中段有一排空格，旁邊散著五本顏色鮮豔的書。
: 木牌上刻著：「讀書如進食，依時序為之。」
@ puzzle books

# books_ok | sub
@ sfx unlock
: 第五本書推進去的瞬間，書架深處傳來齒輪轉動的聲音。
: 一枚銀色的徽章掉進我的掌心。上面刻著「誠實」。
@ item badge_h
@ flag badge1
@if seen_tsumugi_1
    @ +tsumugi 5
@if with
    mio smile: 好厲害，御堂同學。
    @if mio>=30
        rin shy: ……妳剛才小聲提醒我菜單的事，我有聽到。
        mio shy: 啊。
        @ +mio 5
    @else
        rin cold: 這點程度不算什麼。
- （在空格深處再摸一次）
    : 指尖碰到一張對摺的紙條。
    : 「不要相信御堂凜的正義。她從來不回頭看。」
    ~ …………什麼意思。
    @ flag slip
    @ item slip
    @if with
        mio surprise: 那是什麼？
        - 「沒什麼。」
            : 我把紙條塞進口袋。她看著我的手，沒有再問。
            ~ 我也有事瞞著她了。
            @ -mio 2
        - （把紙條給她看）
            : 澪讀完，臉色一下子變得蒼白。
            mio sad: ……這是騙人的。不要在意。
            ~ 她捏住了左邊的袖口。
            @ +mio 4
            @ flag showslip
- （夠了，離開）
    ~ 還有兩枚。
@ note 拿到「誠實」徽章。
@ goto badgecheck

# books_done | obj books | badge1 | rep
: 五本書整齊地排在一起。藍、紅、黃、綠、紫。一天的顏色。

# notes1 | obj notes | ch>=1 & !(item_notebook) & !(truth_note) | rep
: 紬從圖書室搬來的書，按照高度排得整整齊齊。最底下壓著一本舊筆記本，封面有被踩過的鞋印。
@if tsumugi>=30 | ob_books & tsumugi>=22
    tsumugi sad: ……請看吧。
    : 不知道什麼時候，紬站在我身後。
    @ at tsumugi 9,18
    tsumugi sad: 我一直想著要給妳看。國一那天的事，我全部寫下來了。
    : 「御堂同學把筆記本搶回來，交到我手上。那時候，她的身後——」
    @if sus_note
        : 接下來的三行，被塗成了一片黑。墨水還很新。是澪拜託她塗掉的，那三行。
    @else
        : 接下來的三行，被塗成了一片黑。
    : 「有人掉下去了。」
    : 「白瀨同學看見了。白瀨同學說：是我推的。」
    rin surprise: ……
    rin think: 澪……推的？那個連蟲子都不敢趕的澪？塗掉的地方，寫了什麼？
    tsumugi cry: 對不起。那三行……我怎麼樣，都不敢讓妳看。
    @ truth t_note
    @ flag truth_note
    @ +tsumugi 6
    @ note 紬的筆記：有人從樓梯掉下去了。澪說：「是我推的。」……可是中間有三行，被塗黑了。
@else
    ~ 擅自翻別人的筆記本，不太好。

# notes2 | obj notes | ch>=1 | rep
: 「是我推的。」那行字的旁邊，有眼淚乾掉的痕跡。

# trunk1 | obj trunk | ch>=1 | once
: 高級的皮箱。上鎖了，但鎖頭上刻著一行燙金小字：「給親愛的玲奈・父」。
: 箱子的角落貼著一張拍立得。國中時的玲奈，被一群人圍在中間。沒有一個人看著鏡頭。
~ 熱鬧，但是好寂寞的照片。
@ +reina 2

# trunk2 | obj trunk | ch>=1 | rep
: 玲奈的皮箱。還是別亂動比較好。

# music1 | obj musicbox | ch>=1 & ch<5 | rep
: 一個舊音樂盒。旋律只到一半就停了。
: 底座刻著：「給夜子，祝早日康復。汐見綜合醫院　兒童病房」
@if !s_music
    ~ 醫院……？
    @ flag s_music
    @ note 夜子的音樂盒來自「汐見綜合醫院」。

# music2 | obj musicbox | ch>=5 | rep
: 音樂盒不在這裡了。它在鐘塔上，和大家的行李放在一起。

# washer1 | obj washer | ch>=1 & !seen_hanky & !item_hanky | once
: 四台洗衣機裡，只有一台還在轉。
: 停下來的時候，裡面只有一條手帕。角落繡著一朵歪七扭八的雪花。
~ 這個針腳……是我的。
@ item hanky

# washer2 | obj washer | ch>=1 | rep
: 洗衣機轉著空空的滾筒。

# basket1 | obj basket | ch>=1 & !item_key & !arch_open | once
: 剛洗好的床單，還有陽光的味道。……這裡明明沒有太陽。
: 床單裡掉出一把小鑰匙，掛牌寫著「檔案」。
@ item key
@ note 洗衣籃裡找到「檔案」的鑰匙。圖書室有一個上鎖的檔案櫃。

# basket2 | obj basket | ch>=1 | rep
: 床單摺得很整齊。摺的人很有耐心。

# valve0 | obj valves | ch>=1 & !badge2 & !item_handle | rep
: 三個閥門，全都少了把手。壓力表的指針停在「4」，刻度「14」的地方畫了一條綠線。
~ 得先找到把手。

# valve1 | obj valves | ch>=1 & !badge2 & item_handle | rep
: 把手剛好卡得上去。
@if akane>=14 & !valvehelp
    @ at akane 40,12
    akane happy: 要轉那個嗎？我來幫忙！妳負責動腦，我負責動手！
    @ flag valvehelp
@ puzzle valves

# valve_ok | sub
@ sfx steam
: 指針穩穩停在綠線上。鍋爐吐出一口長長的白氣，側面的小門彈開了。
: 裡面是一枚銅色的徽章：「勇氣」。
@if valvehelp
    akane happy: 成功啦——！擊掌！
    : 啪！手掌麻麻的。不知為何，笑了出來。
    @ +akane 8
@if with
    : 白色的蒸氣裡，有人輕輕抓住了我的袖子。
    @if mio>=30
        mio shy: ……看不見妳了，所以。
        ~ 我沒有甩開。
        @ +mio 6
    @else
        : 蒸氣散去之前，那隻手就鬆開了。
@ item badge_b
@ flag badge2
@ flag valve_ok
@ note 拿到「勇氣」徽章。
@ goto badgecheck

# valve_done | obj valves | badge2 | rep
: 鍋爐安穩地運轉著。房間裡很暖和。

# vent0 | obj vent | ch<2 | rep
: 小小的通風口。風是從監控室的方向來的。
~ 我的肩膀過不去。如果是更嬌小的人……。

# uv1 | obj uvlamp | ch>=1 & !item_uv | once
: 一支紫色的手電筒。打開，只有微弱的紫光。
~ 看不見的字，用這個照了就會出現的那種。
@ item uv
@ note 醫務室的桌上有一支紫外線手電筒。

# uv2 | obj uvlamp | ch>=1 | rep
: 桌上只剩下一圈灰塵的痕跡。

# chart0 | obj chart | ch>=1 & !item_uv | rep
: 病歷板上夾著一張空白的紙。
~ 誰會把白紙夾在這裡？

# chart1s | obj chart | ch>=1 & item_uv & !s_chart & mv_chart | once
: 紫光掃過的地方，字跡一行一行浮現。
: 「月光照進病房。花謝了。雪開始下。」
: 再下面一行，被人用濕布擦掉了。只剩下「十一月」三個字的殘影。水漬還沒有乾。
: 板子的夾子上，勾著一根淺藍色的毛線。
rin cold: ……又是這個顏色。
@ flag s_chart
@ flag sus_chart
@ note 病歷上的隱形字：「月光照進病房。花謝了。雪開始下。」下面一行剛被人擦掉，只看得到「十一月」。

# chart1 | obj chart | ch>=1 & item_uv & !s_chart | once
: 紫光掃過的地方，字跡一行一行浮現。
: 「月光照進病房。花謝了。雪開始下。」
: 「入院日期　十一月二十九日。墜落。左腿骨折。」
: 患者姓名的地方，被刮掉了。
~ 十一月二十九日……。那是我被停學的前一天。老師說過，那天有人在樓梯跌倒，跟我沒有關係。
@ flag s_chart
@ note 病歷上的隱形字：「月光照進病房。花謝了。雪開始下。」有人在十一月二十九日墜落。
@if with
    : 澪的呼吸停了一拍。
    rin think: 妳認識這個人？
    mio sad: ……我每個星期都去看她。
    mio sad: 她從來沒有讓我進病房。

# chart2 | obj chart | ch>=1 | rep
: 「月光照進病房。花謝了。雪開始下。」
@if ch>=2 & !truth_patient & s_music & !sus_chart
    ~ 左腿骨折。汐見綜合醫院的音樂盒。還有，她走路時微微拖著的左腳。
    rin surprise: ……是夜子。掉下樓梯的人，是月城夜子。
    @ truth t_patient
    @ flag truth_patient
    @ note 國一那天從樓梯墜落的人，是月城夜子。

# med0 | obj medcab | ch>=1 & !badge3 | rep
: 三個轉環，每個都刻著星、月、花、雪、鳥。
@ puzzle rings

# med_ok | sub
@ sfx unlock
: 藥櫃的玻璃門無聲地滑開。
: 藥瓶之間，放著一枚金色的徽章：「寬恕」。
: 底下壓著一疊明信片。每一張都沒有貼郵票，像是直接從門縫塞進去的。全都是同一個筆跡。
: 「對不起。今天也沒能見到妳。白瀨澪」
: 一張，兩張……五十三張。
~ 一個星期一張。整整一年。
: 其中一張，日期寫著七月二十四日。
: 「今天是夏日祭典。她第一次牽起我的手，就是這一天。今年，我一個人去了。」
~ ……七月二十四日。牢門的密碼。把我們關起來的人，看過這張明信片。
@ item badge_f
@ flag badge3
@if solo
    ~ 因為她，有人受傷了。她道歉了五十三次。然後，正在把這件事藏起來。
    ~ 白瀨。妳到底，做了什麼？
@if with
    mio surprise: 為什麼……會在這裡……
    - 「這是寫給誰的？」
        mio sad: 寫給……一個因為我而受傷的人。
        ~ 又捏住了左邊的袖口。
        rin think: ……妳在說謊。
        mio surprise: ！
        @ +mio 4
        @ flag sleeve
    - （把明信片整理好，還給她）
        : 我把邊角對齊，放進她手裡。什麼也沒問。
        mio sad: ……不問我嗎？
        rin normal: 妳想說的時候，我會聽。
        mio cry: ……嗯。
        @ +mio 9
@if ob_reina
    @ +reina 3
@ note 拿到「寬恕」徽章。藥櫃裡有五十三張澪寫的道歉明信片，沒有貼郵票。出題的人看過它們，所以才知道牢門的密碼。
@ goto badgecheck

# med_done | obj medcab | badge3 | rep
: 玻璃門開著。藥瓶裡裝的都是彩色糖果。
~ ……誰布置的啊，這裡。

# badgecheck | sub
@if badge1 & badge2 & badge3 & ch==1
    ~ 三枚都到齊了。去看看大門吧。

# archive0 | obj archive | ch>=1 & !item_key & !arch_open | rep
: 灰色的檔案櫃，標籤寫著「輔導紀錄　汐見中學」。上了鎖。

# archive1s | obj archive | ch>=1 & item_key & !arch_open & mv_archive | once
: 鑰匙轉動了。抽屜卻沒有完全關緊。
: 裡面是空的。只剩下一張標籤：「一年一班　白瀨澪」。
: 把手的縫隙裡，勾著一根淺藍色的毛線。
rin cold: 她自己的紀錄，被她自己拿走了。
~ 做錯事的人，會湮滅證據。
@ flag arch_open
@ flag sus_arch
@ note 檔案櫃的抽屜是空的。澪的輔導紀錄被拿走了，把手上勾著淺藍色的毛線。

# archive1 | obj archive | ch>=1 & item_key & !arch_open | rep
: 鑰匙轉動了。
: 抽屜裡只有一份文件夾。「輔導紀錄　一年一班　白瀨澪」。
~ ……是澪的。
- （打開來看）
    @ flag arch_open
    @ flag readsecret
    @ goto record
    @if with
        : 抬起頭，澪就站在門邊。她看著我手上的文件夾，什麼都沒說。
        mio sad: ……看完了嗎。
        @ -mio 6
    @else
        ~ 偷看了。明明最討厭這種事的人，是我自己。
        @ -mio 2
- 「澪，這是妳的。我可以看嗎？」 [with]
    rin normal: 這是妳的東西。所以，由妳決定。
    mio surprise: ……
    : 她剛才——我剛才，叫了她的名字。
    @if mio>=30
        mio sad: ……我還是，不想讓妳看。
        mio sad: 可是……我不想再讓妳一個人，什麼都不知道了。
        : 她把文件夾推到我面前，轉過身去。
        @ +mio 12
        @ flag arch_open
        @ flag askrecord
        @ goto record
    @else
        mio sad: ……不要。拜託。
        rin normal: ……知道了。
        : 我把抽屜推了回去。她鬆了一口氣，又好像有點失望。
        @if !askno
            @ +mio 9
            @ flag askno
- （先放回去）
    ~ 就算是她，也有不想被看見的東西。

# record | sub
: 「十一月三十日。白瀨同學主動來到輔導室，表示昨日西側樓梯的事故是自己造成的。」
: 「問及細節時說法反覆。詢問是否在包庇他人，該生沉默約十分鐘。」
: 「該生提出唯一的請求：請不要告訴御堂同學。理由，不願說明。」
: 「備註：校方決定以意外結案。條件為，兩人今後不得再有往來。」
~ …………。
~ 不得再有往來。
~ 「我不認識她。」那天她在全班面前說的話，忽然有了別的意思。
rin think: 可是……澪會推人？她連蚊子都不敢打。
~ 她在包庇誰？為什麼，偏偏不能告訴我？
@ truth t_record
@ flag truth_record
@ note 輔導紀錄：澪說樓梯的事故是自己造成的，學校以意外結案，條件是不再和我往來。她好像在包庇誰，而且不能讓我知道。

# archive2 | obj archive | arch_open | rep
: 空了的抽屜。

# lockctrl | obj monitor | ch>=1 & !mon_ok & !pw_ok | rep
: 螢幕全黑，只有待機的紅燈。沒有電。
~ 配電盤在旁邊的牆上。

# c2 | sub
@ sfx alarm
@ bgm tense
: 三枚徽章在凹槽裡，同時發出了微光。
: 然後，整座鳥籠的燈熄滅了。
akane shout: 停電？！
: 緊急照明亮起。柱子上的眼睛，變成了紅色。
pa: 徽章集齊了。恭喜。
pa: 那麼，公布罪狀。
pa: 早乙女茜。「旁觀」。
pa: 一之瀨紬。「逃避」。
pa: 九條玲奈。「傲慢」。
pa: 星野琉璃。「漠然」。
pa: 白瀨澪。「謊言」。
pa: 御堂凜——
pa: 「正義」。
rin surprise: ……什麼？
rin angry: 等一下。正義為什麼會是罪！
~ 旁觀。逃避。傲慢。漠然。謊言。別人的，全都是做錯的事。
~ 只有我的……是我最自豪的東西。
~ 六個人。它只念了六個人的名字。
pa: 真相就在監控室。看完之後，如果還想出去，再來開門。
: 沒有人說話。每個人都低著頭，像被說中了什麼。
@if slip
    ~ 「她從來不回頭看。」口袋裡的紙條，忽然變得很重。
@if solo
    mio shout: 不要去！
    : 一直站在最遠處的澪，第一次大聲說話了。
    mio cry: 拜託妳。只有那裡，不要看。
    @if jailed
        rin cold: 內鬼的話，我不會聽。
    @else
        rin cold: 到現在，妳還想藏什麼？
    : 她咬住嘴唇，轉身跑掉了。往洗衣房的方向。
    @ flag mioin
    @ off mio
@else
    mio sad: 御堂同學，不要去。
    rin surprise: ……什麼？
    mio cry: 拜託妳，不要去監控室。我們可以想別的辦法開門。所以——
    - 「妳在怕什麼？」
        rin normal: 澪。妳在怕什麼？
        mio sad: ……怕妳受傷。
        rin think: 被蒙在鼓裡，也是一種傷。
        @ +mio 5
    - 「一起去吧。」
        rin normal: 那就一起去。不管看到什麼，妳都在旁邊。
        : 她睜大眼睛，然後很慢、很慢地點了頭。
        @ +mio 9
    - 「別擋路。」
        rin cold: 妳瞞了我這麼久，現在還想繼續瞞下去？
        mio sad: ……
        @ -mio 5
@ ch 2
@ close library
@ open library
@ note 廣播念出了六個人的「罪」。我的是「正義」。那為什麼會是罪？唯獨沒有夜子的名字。真相在監控室裡。
: 那天，誰都沒有再提起別的事。天黑得很快。
@ toeve

# mio_2a | talk mio | ch==2 & !film & mio>=45 & !solotape | once
mio sad: 凜。
~ 她叫了我的名字。這一次，沒有改口。
mio sad: 看完之後，不管妳怎麼想……都不要討厭自己。答應我。
- 「我答應妳。」
    @ +mio 7
    mio smile: ……嗯。打勾勾。
    : 她的小指很冰。我用力勾緊了一點。
- 「這種事，我沒辦法保證。」
    mio sad: ……妳真的，一點都不會說謊呢。
    @ +mio 4

# mio_2vent | talk mio | ch==2 & !ctrl_open | rep
@if mio>=40
    mio think: 通風口……我應該過得去。
@else
    mio sad: ……如果妳一定要去的話。洗衣房的通風口，我過得去。
rin surprise: 妳？妳怕黑，又怕窄的地方。
mio normal: 嗯。很怕。
mio smile: 可是，妳會在另一頭等我吧。
- 「……我會一直跟妳說話。不准停下來。」
    : 我蹲在通風口前，對著黑暗說了整整七分鐘的話。
    : 蘋果糖。金魚。被妳養到胖得游不動的那隻。
    mio smile: 『……牠叫小凜喔。』
    rin shy: 為什麼要用我的名字！
    : 監控室的門，從裡面打開了。澪灰頭土臉地站在那裡，笑得像六歲的時候。
    @ +mio 10
    @ goto ctrlopen
- 「不行，太危險了。我去找琉璃想辦法。」
    @if !vworry
        mio surprise: ……擔心我嗎？
        rin shy: 廢話。
        @ +mio 6
        @ flag vworry
    @else
        mio smile: ……嗯。琉璃同學應該會有辦法的。

# vent2s | obj vent | ch==2 & !ctrl_open & mioin | rep
: 通風口的蓋子，掉在地上。邊緣勾著好幾根淺藍色的毛線。
rin surprise: 她……從這裡進去了？
~ 她怕黑，也怕窄的地方。我居然過了這麼久，才想起來。
~ 我過不去。監控室的門，琉璃也許能打開。
@ note 澪從通風口爬進了監控室。要從正門進去，得請琉璃幫忙。

# vent2 | obj vent | ch==2 & !ctrl_open | rep
: 風從監控室吹過來。嬌小的人，應該過得去。
@if with
    @ goto mio_2vent
@else
    ~ 澪的話……不，先問過她再說。

# vent3 | obj vent | ch>=2 | rep
: 通風口的蓋子鬆鬆地掛著。

# ctrlopen | sub
@ sfx unlock
@ open control
@ flag ctrl_open
@ note 監控室的門開了。
@if mioin
    @ goto mio_tape

# mio_tape | sub
@ fade
@ at rin 5,4
@ at mio 5,2
@ bgm sad
: 裡面沒有開燈。澪抱著一捲錄影帶，蹲在主控台前面。外套的袖口，破了好幾個洞。
rin cold: 把它交出來。
mio sad: ……我想把它弄壞的。想了好久。
mio cry: 可是，這裡面，有那個人受傷的證據。弄壞的話，就真的誰也不會知道了。
: 她雙手把帶子遞過來。手背上，都是擦傷。
- 「……妳的手。」
    rin think: 妳的手，擦傷了。
    mio surprise: ……沒關係。不痛。
    : 她把手縮進破掉的袖子裡。
    @ +mio 6
- （接過錄影帶）
    : 我接過帶子。她的手指，冰得像玻璃。
mio sad: 看完之後，不管妳怎麼想……都不要討厭自己。
@ unflag solo
@ unflag mioin
@ flag solotape
@ note 澪抱著錄影帶躲在監控室裡。她說，不管看到什麼，都不要討厭自己。

# ruri_hack | talk ruri | ch==2 & !ctrl_open | once
ruri sad: 要開監控室，對吧。
@if ruri>=24
    ruri sad: 打開之前，我有話要說。
    @ goto ruri_conf
@else
    ruri cold: 開是可以開。妳不要後悔。
: 她把髮夾插進門禁面板，三秒後，綠燈亮了。
@ goto ctrlopen

# ruri_conf | sub
ruri sad: 那支十一秒的影片，是我剪的。
rin surprise: ……
ruri sad: 原本有四十秒。有人付錢叫我剪短。我沒問內容，就剪了。隔天……妳的名字到處都是。
ruri cry: 對不起。「記下來了」不夠。所以，對不起。
- 「謝謝妳告訴我。」
    rin normal: ……我說過，只要有人來問我就夠了。妳現在說了。晚了兩年，但妳說了。
    ruri cry: ……
    : 她用帽兜的繩子擦了擦眼睛。
    @ +ruri 14
- 「我現在還沒辦法原諒妳。」
    rin sad: 我需要時間。……但是，謝謝妳沒有繼續瞞著。
    ruri sad: ……嗯。合理。
    @ +ruri 8
@ truth t_video
@ note 那段十一秒的影片是琉璃剪的。原本有四十秒。

# ruri_late | talk ruri | ch>=2 & ctrl_open & !seen_ruri_conf & ruri>=20 | once
ruri sad: ……等一下。我有話，不說的話會睡不著。
@ goto ruri_conf

# breaker0 | obj breaker | !pw_ok | rep
: 九顆開關，亮暗交錯。把全部的燈都點亮，電就會來了。
@ puzzle breaker

# breaker_ok | sub
@ sfx power
@ flag pw_ok
@ flag monon
: 嗡——。監視器一台接一台亮了起來。

# breaker1 | obj breaker | pw_ok | rep
: 九顆燈都亮著。

# desk1 | obj desk | ch>=2 | once
: 抽屜裡，整齊地放著七個信封。「新生茶會邀請函」的備份。
: 還有一本小小的日記。
: 「十一月二十九日。我在樓梯上被人撞到。醒來的時候，已經是冬天的尾巴了。」
: 「大家都說是意外。沒有人告訴我發生了什麼。只有一個白頭髮的女孩每週都來，站在走廊上，說對不起。」
: 「有一天，病房收到一個信封。沒有寫是誰寄的。裡面，是一支影片。」
: 「所以我知道。推我的人，不是她。」
rin surprise: ……這是，夜子的。
@ truth t_patient
@ flag truth_patient
@ flag yo_diary
@ note 典獄長的抽屜裡是夜子的日記。她就是當年墜落的人，也是把我們帶來這裡的人。

# desk2 | obj desk | ch>=2 | rep
: 日記的最後一頁：「我只是想聽見真話。就算只有一次也好。」

# film1 | obj monitor | ch==2 & pw_ok & !film | once
@ sfx tape
: 畫面上，是汐見中學的西側樓梯。
: 日期：十一月二十九日。長度：四十秒。
: 玲奈舉著一本筆記本，笑著往後退。紬在哭。然後，我衝進了畫面。
~ 對。我記得這裡。我搶回了筆記本——
: 畫面裡的我，用力一扯。手肘往後，撞到了一個正好路過的女生。
: 紫色的頭髮。她伸手想抓住什麼，什麼都沒抓到。
rin surprise: ……………………
: 畫面裡的我沒有回頭。我只顧著把筆記本交給紬。
: 站在最旁邊的澪，看見了全部。
: 影片停了。
rin sad: 是我。
rin cry: 推她下去的人……是我。
@if truth_note | truth_record
    ~ 「是我推的。」……那是，澪替我說的謊。
~ 我救了紬。然後用同一隻手，把別人推了下去。
@if seen_yoruko_1
    ~ 夜子問過我的。「如果有人做錯了事，自己卻不知道呢？」……她問的，是我。
~ 做錯了事，就該負責。這句話，我對多少人說過。
~ 全部的人裡面，只有我沒有負責。還站在最前面，指著別人的鼻子。
~ 我恨了澪兩年。而她，一直在替我承擔。
~ 「正義」。……原來，那真的是罪名。
~ 腦袋很清楚。清楚得可怕。我聽見自己在心裡，像平常一樣，開始整理證據。
~ 位置。我站在樓梯口。順序。我先動手，她才掉下去。沒有回頭。沒有問。
~ 每一項，都對得上。
~ 喀的一聲，扣上了。……這一次，我一點都不喜歡這個聲音。
rin cry: 我……錯了。從一開始，就錯了。
@ truth t_film
@ flag film
@ bgm sad
@if solotape
    @ goto film_solo
@if with & !solotape
    @if mio>=50
        : 有人從後面，輕輕抱住了發抖的我。
        mio cry: 不是妳的錯。妳不知道。妳只是想救人。
        rin cry: ……為什麼不告訴我。
        mio cry: 因為妳一定會變成現在這樣。
        @ +mio 8
    @else
        mio sad: ……所以我才說，不要看。
        : 她站在三步之外，伸出手，又放下。
        @ +mio 4
@if !with & !solotape
    : 沒有人在身邊。螢幕的光，把我的影子拉得很長。
: 遠處傳來沉重的開門聲。是告解室的方向。
@ open chapel
@ note 四十秒的影片。是我。撞到夜子的人，一直都是我。澪替我頂了罪。……告解室的門開了。
~ 天是什麼時候黑的，我不記得了。
@ toeve

# film_solo | sub
: 房間裡，只剩下機器的聲音。
: 澪從外套裡，拿出一疊摺得整整齊齊的紙。
: 名冊撕下來的那一半，寫著七次「汐見中學」。輔導紀錄。一條沾著病歷墨水的手帕。
mio sad: 藏起來的東西，全部在這裡。
rin cry: 為什麼……
mio cry: 想說，只要妳找不到，就不會知道了。只要繼續恨我，就好了。
mio sad: ……我藏得，不太好。
~ 線頭、撕痕、空抽屜。我一個一個收集起來，當成她有罪的證據。
~ 那些全部，都是她想保護我的證據。
@if wasjailed
    ~ 我不是沒有看見。她捏著袖子，說「是我」的時候，我看見了。
    ~ 我只是，不想問。因為我以為，我是對的。
    ~ 我把唯一一個站在我這邊的人，親手定了罪。兩次。
: 輔導紀錄上寫著：「該生表示，事故是自己造成的。唯一的請求：請不要告訴御堂同學。」
: 「條件為，兩人今後不得再有往來。」
@ truth t_school
@ truth t_record
@ flag truth_record
@ unflag jailed
@ flag soloend
@ +mio 12
@ note 澪把藏起來的東西全部還給我了。名冊、輔導紀錄、病歷。她一直在替我瞞著的，是我自己做的事。

# film2 | obj monitor | film | rep
: 定格的最後一幕。畫面角落，還有一個人舉著手機的倒影。紅色的馬尾。
@if akane<100 & !akfilm
    ~ 拍下影片的人，是茜。
    @ flag akfilm
    @ truth t_shot

# akane_3 | talk akane | ch>=2 & film | once
akane sad: ……看到了吧。那個影片，是我拍的。
akane cry: 我想當證據的！想說這樣就能證明玲奈欺負人！可是有人掉下去，我就……我就跑掉了。
akane cry: 我跑得那麼快，結果只會用來逃跑。
akane sad: 我不敢拿給老師看。所以……寄到醫院去了。沒有寫名字。
~ 監控室裡的那一支。原來，是這樣到了夜子手上的。
akane sad: 每天晚上，都會夢到。四十秒。每一次我都站在那裡，拿著手機。腳明明很快，可是一步都沒有動。
~ 走廊盡頭。離樓梯五、六步遠的地方，那面看不見的牆。
@ truth t_shot
- 「不拍下來，我到現在都不會知道。」
    rin sad: 謝謝妳留著它。
    akane cry: 笨蛋……這種時候，不要跟我道謝啊……
    @ +akane 14
- 「那這次，就別再跑了。」
    rin normal: 下次，往我這邊跑。
    akane surprise: ……嗯。嗯！
    @ +akane 12

# reina_3 | talk reina | ch>=2 | once
reina sad: 搶走筆記本的人是我。付錢剪影片的人，也是我。
reina sad: 我以為只是把自己的臉剪掉而已。……不，這也是藉口。
reina cry: 對不起。讓妳一個人，背了我的那一份。
@ flag reina_conf
- 「這句話，妳該先對紬說。」
    rin normal: 我收下了。但是最該聽到的人，在圖書室。
    reina sad: ……陪我去。不，沒事。我自己去。
    @ +reina 12
    @ flag reina_go
- 「我也沒資格責備妳。」
    rin sad: 我們都一樣。都沒有回頭看。
    reina sad: ……不要用那種表情。妳那樣，我會不習慣。
    @ +reina 10
    @ flag reina_go

# o_sorry | obs reina+tsumugi | ch>=2 & reina_go | once | 12,5;14,6
: 圖書室裡，玲奈對著紬，把腰彎得很低很低。金色的捲髮垂到了地上。
reina cry: 對不起。妳的筆記本，妳的一整年，都是我弄壞的。
: 紬的手抖得厲害。過了很久，她才開口。
tsumugi sad: ……我不能說沒關係。因為真的，很有關係。
tsumugi cry: 可是，我等這句話等了好久。
: 她把一本書放進玲奈手裡。
tsumugi smile: 這本，借妳。看完要還我。
reina cry: ……一定還。
~ 門外的我，不知道什麼時候也紅了眼眶。
@ +reina 8
@ +tsumugi 8
@ flag peace

# tsumugi_3 | talk tsumugi | ch>=3 & c3done & film | once
tsumugi sad: 御堂同學……妳看到了，對嗎。那三行，我一直不敢給妳看的事。
rin sad: 嗯。
rin sad: 我以為我救了妳。結果，只是換了一個人受傷。那種東西，不叫救人。
: 紬搖了搖頭。很用力，用力到眼鏡都歪了。
tsumugi sad: 不對。那天，沒有人來。只有妳來了。
tsumugi normal: 妳救了我。這件事是真的。妳傷了別人，也是真的。
tsumugi normal: 兩個都是真的。所以……不可以為了其中一個，把另一個擦掉。
rin surprise: ……
tsumugi shy: 我的這一個，我會幫妳記著。在妳自己拿得動以前。
@ +tsumugi 9
~ 兩個都是真的。
~ 我一直在找，哪一個才是。救人的我，還是害人的我。只要找到其中一個，把另一個擦掉，就可以站直了。
~ 不能擦。那，就只能兩個一起拿著。……好重。可是，有人說，要先幫我拿一下。
@ flag r_tsu
~ 她比我以為的，堅強太多了。
: 她低下頭，看著懷裡那個缺角的碗。
tsumugi sad: 還有……這個。是我打破的。
rin surprise: ……什麼？
tsumugi cry: 第二天。手滑了。我嚇到了，就藏起來了。妳問是誰的時候，我想說的。真的想說的。
@if bowl_rei
    tsumugi cry: 九條同學看見我的手在抖。她明明看見了。她就說，「那就是我吧」。
    ~ 位置，順序，碎片。每一項都對得上。……我連問都沒有問。
@else
    tsumugi cry: 九條同學看見我的手在抖。所以，她才故意站起來的。
    rin sad: ……謝謝妳告訴我。
@ flag bowl_known
@ note 紬說：我救了她，也傷了夜子。兩個都是真的，不可以為了其中一個，把另一個擦掉。

# mio_2b | talk mio | ch==2 & film | rep
mio sad: 告解室的門開了。……我在那裡等妳，好嗎？
@if mio>=45
    mio sad: 這次，我不會再說謊了。

# mio_2r | talk mio | ch==2 & ctrl_open & !film | rep
mio sad: ……真的要看嗎。

# yoruko_3 | talk yoruko | ch>=2 & ch<5 & (truth_patient) | once
rin sad: 掉下去的人，是妳。
yoruko normal: ……終於找到了。
yoruko smirk: 那麼，妳要對我說什麼呢？御堂凜。
- 「對不起。」
    rin sad: 對不起。……我知道這三個字，根本不夠。
    yoruko surprise: ……
    yoruko sad: 真奇怪。我準備了好多好多話，要在這一刻說的。
    yoruko sad: 全部……忘記了。
    @ +yoruko 14
    @ flag yo_sorry
- 「妳為什麼不直接來找我？」
    yoruko think: 找妳說什麼？「妳好，我是被妳撞下樓的人」？
    yoruko sad: 我去過一次喔。妳在走廊上，正在幫別人搬桌子。笑得好耀眼。
    yoruko sad: 我就說不出口了。
    @ +yoruko 8
- 「妳沒有權利把我們關起來。」
    yoruko cold: 是呢。這是我的罪。
    yoruko smirk: 第七個。妳終於幫我念出來了。
    @ +yoruko 3

# confess0 | obj confess | ch==2 & film | once
@ at mio 33,4
@ bgm heart
@ fade
: 紅色的布簾後面，是兩個狹小的隔間。中間隔著一扇木格窗。
: 我坐下來。另一邊，傳來小小的呼吸聲。
mio sad: ……凜。
rin sad: 我先說。
rin sad: 我撞了人，沒有回頭。我恨了妳兩年，沒有問過妳一次「為什麼」。
rin sad: 因為我以為，我是對的。對的人，不用問。
@if wasjailed
    rin cry: 連妳說「是我」的時候，我都沒有問妳，是不是真的。
    mio smile: 妳問了喔。「妳在藏什麼」。……兩年來第一次。我，好高興。
    : 我說不出話。
rin cry: 我說妳是膽小鬼。在全班面前。
mio sad: 那是我故意的。我想讓妳相信。
mio sad: 學校說，只要我們不再說話，就不會追究。我想……太好了，好便宜。
mio cry: 結果，一點都不便宜。
@if sus>=1 & !soloend
    : 木格窗底下的縫隙，推過來一疊摺得整整齊齊的紙。名冊撕下來的一半、輔導紀錄、沾著墨水的手帕。
    mio sad: 藏起來的東西，還給妳。……對不起。我以為，只要妳找不到，就不會知道了。
    rin sad: 我還以為，那是妳做錯事的證據。
    @ truth t_school
    @ truth t_record
    @ flag truth_record
: 木格窗的縫隙裡，伸過來一根小小的手指。
@if mio>=55
    mio cry: 每天看著妳的背影，不能叫妳。妳瞪我的時候，我居然覺得……太好了，妳還會看我。
    mio shy: 我很奇怪，對吧。
    - （握住那根手指）
        : 我把手指穿過木格，牢牢地勾住了她。
        rin cry: 不准再一個人決定。
        rin cry: 高興的事也好，倒楣的事也好……都分我一半。
        mio cry: ……嗯。
        mio shy: 凜。我啊，一直——
        : 鐘聲蓋過了她後面的話。但是她的耳朵，紅得隔著木格都看得見。
        ~ ……我聽見了。大概。
        @ +mio 14
        @ flag promise
    - 「對不起。還有，謝謝妳。」
        mio smile: ……我比較喜歡後面那句。
        @ +mio 8
@else
    @if mio>=30
        rin sad: 我不知道該怎麼補償妳。
        mio sad: 不用補償。……只要，不要再用那種眼神看我，就好了。
        rin sad: 我沒資格再用那種眼神看任何人了。
        : 我碰了碰那根手指。她沒有縮回去。
        @ +mio 9
    @else
        rin sad: ……對不起。
        mio sad: 嗯。
        : 沉默。那根手指等了一會兒，慢慢收了回去。
        ~ 我又沒有來得及。
        @ +mio 5
~ 我恨了她兩年。每天早上，出門之前，先恨一下，才有力氣走到學校。
~ 現在那個東西不見了。胸口空空的，冷風一直吹進來。
~ 原來，恨也是一種拐杖。我得學著，不用它走路。
@ ch 3
@ bgm calm
: 走出告解室的時候，大廳的燈全部亮了。
: 柱子上的眼睛，閉上了。

# confess1 | obj confess | ch>=1 | rep
: 木格窗的另一邊，已經沒有人了。

# yoruko_4 | talk yoruko | ch==5 | once
yoruko smile: 來了呢。
yoruko normal: 妳們走吧。我在這裡，等人來接我就好。
@if yo_sorry
    yoruko smile: 有人對我說了「對不起」。我的計畫書裡，本來沒有這一頁。
- 「跟我們一起出去。」
    rin normal: 收容人數，零名。所以，妳也要一起出去。
    yoruko surprise: ……妳是笨蛋嗎？
    rin normal: 大概吧。
    @ +yoruko 14
    @ flag yo_join
- 「出去之後，我會負起責任。」
    rin normal: 我會去跟妳的家人、跟學校說清楚。這次，用我自己的名字。
    yoruko sad: ……我等著。
    @ +yoruko 10
    @ flag yo_join
- 「把門打開。」
    yoruko smirk: 門一直都在那裡呀。只是要兩個人才推得動。
    @ -yoruko 3
@ note 和夜子談過了。大門要兩個人同時拉動拉桿。決定好了，就去大門吧。

# yoruko_4r | talk yoruko | ch==5 | rep
yoruko smile: 不用急。鳥籠的門，今天會開到很晚。

# mio_3a | talk mio | ch==5 & mio>=90 | once
mio shy: 凜。等出去之後……
mio shy: 我們再去一次夏日祭典，好不好？
- 「這次，蘋果糖我買兩支。」
    mio happy: 三支。妳一定會再掉一支。
    rin shy: 掉的人是妳吧！
    @ +mio 6
- 「不只夏天。」
    rin shy: 秋天、冬天也是。……全部。
    mio surprise: ……
    : 她把發燙的臉，埋進過長的袖子裡。
    @ +mio 9

# mio_3r1 | talk mio | ch==5 & mio>=40 | rep
mio smile: 走吧，凜。……這次，我走在妳旁邊。

# mio_3r2 | talk mio | ch==5 & mio<40 | rep
mio sad: 門，要兩個人才打得開呢。……我會幫忙的。只是幫忙。

# akane_3r | talk akane | ch==5 | rep
@if akane>=65
    akane shy: 御堂，要是……要是妳還沒決定跟誰一起推那扇門的話。我力氣很大喔。
@else
    akane smile: 出去之後第一件事，我要跑到腳斷掉為止！

# tsumugi_3r | talk tsumugi | ch==5 | rep
@if tsumugi>=58
    tsumugi shy: 御堂同學。我有一封……寫了兩年的信。如果妳願意，出去之後，可以聽我念嗎？
@else
    tsumugi smile: 故事的最後一頁，我想自己翻。

# reina_3r | talk reina | ch==5 | rep
@if reina>=60
    reina shy: 我、我可不是在等妳來邀我。只是剛好站在這裡而已。
@else
    reina normal: 終於能洗個像樣的澡了。……謝了，御堂。

# ruri_3r | talk ruri | ch==5 | rep
@if ruri>=50
    ruri shy: 攝影機都關了。所以現在說的話，不會留下紀錄。……我想跟妳一起走。
@else
    ruri smile: 有訊號之後，第一則訊息傳給妳。

# gate1 | obj gate | day>=7 & ch==1 & badge1 & badge2 & badge3 | rep
: 三個圓形的凹槽。三枚徽章在口袋裡微微發熱。
- 把徽章嵌進去
    : 喀。喀。喀。
    @ goto c2
- 再等一下，還有想說話的人
    ~ 不急在這一刻。

# gate0 | obj gate | ch==1 | rep
: 巨大的鐵門。三個圓形的凹槽，剛好是徽章的大小。
@if badge1 | badge2 | badge3
    ~ 還沒集齊。

# gate2 | obj gate | ch==2 | rep
: 徽章嵌進去了，門卻一動也不動。兩支拉桿，隔得很開。
~ 一個人，不可能同時拉到兩支。
~ ……要先把真相弄清楚。

# gate3 | obj gate | ch==5 | rep
: 三枚徽章在凹槽裡發光。兩支拉桿，要在同一個瞬間拉下。
~ 踏出去之前，我得想清楚。要用什麼樣的方式，離開這裡。
- 帶著五十三封信，七個人一起離開 [let1 & let2 & let3 & let4 & truth>=5 & mio>=90 & peace & yo_join]
    @ goto fin_letters
- 對所有人說出真相，七個人一起離開 [truth>=5 & mio>=90 & peace & yo_join]
    @ goto fin_true
- 牽起澪的手 [mio>=90]
    @ goto fin_mio
- 「澪，幫我拉另一邊。」 [mio>=25 & mio<90]
    @ goto fin_side
- 找茜一起推開門 [akane>=65 & (n_akane | akane>=95)]
    @ goto fin_akane
- 找紬一起推開門 [tsumugi>=58 & (n_tsumugi | tsumugi>=95)]
    @ goto fin_tsumugi
- 找玲奈一起推開門 [reina>=60 & (n_reina | reina>=95)]
    @ goto fin_reina
- 找琉璃一起推開門 [ruri>=50 & (n_ruri | ruri>=95)]
    @ goto fin_ruri
- 留下來，陪夜子 [yoruko>=50 & (n_yoruko | yoruko>=95)]
    @ goto fin_yoruko
- 用棍子卡住一支拉桿，自己走
    @ goto fin_alone
- 再等一下
    ~ 還有沒說完的話。

# fin_true | sub
@ fade
@ at rin 5,11
@ at mio 5,12
@ at akane 7,10
@ at tsumugi 7,12
@ at reina 8,11
@ at ruri 8,13
@ at yoruko 6,10
@ bgm heart
rin normal: 出去之前，我有話要對大家說。
rin normal: 國一那年，十一月二十九日。把月城夜子撞下樓梯的人，是我。
rin sad: 我沒有發現。後來有人替我頂了罪，我不但不知道，還恨了她兩年。
rin normal: 出去之後，我會用自己的名字，把這件事說清楚。該負的責任，我來負。
rin normal: 以前我以為，正義就是走在最前面。……現在，我想先回頭看一眼。
: 沒有人說話。然後，茜往前踏了一步。
akane sad: 影片是我拍的。我也一起去說。
ruri normal: 剪輯的是我。原始檔，我有備份。
reina sad: 起因是我。……別想丟下我一個人當好人。
tsumugi smile: 我會作證。這次，不會逃走了。
mio smile: 我也是。這次，說真話。
: 夜子站在光照不到的地方，看著我們。
yoruko cry: ……妳們，真的是，一群笨蛋。
yoruko cry: 我把妳們關起來了耶。
rin smile: 嗯。所以妳也要好好道歉。
: 我朝她伸出手。
rin smile: 走吧，夜子。我們的開學典禮，已經遲到三十天了。
@ goto lever
# fin_true2 | sub
@ open gate
@ fade
@ off all
@ at rin 7,98
@ at mio 8,98
@ at akane 11,97
@ at tsumugi 9,99
@ at reina 5,97
@ at ruri 4,99
@ at yoruko 6,99
: 門外，是第三十一天的早晨。
: 山坡上的櫻花，正被風吹得漫天飛舞。遠處傳來月見坂高中的鐘聲。
: 真正的，學校的鐘聲。
akane shout: 跑起來——！！
: 七雙鞋子踩過花瓣。有人笑，有人喘，有人拉著別人的手。
: 致詞稿早就丟了。
: 但是我知道，第一句話該說什麼了。
rin smile: 「在這個春天，我們各自帶著過去，來到這裡。」
: 我停下腳步，回過頭。確認每一個人都在。
: 澪沒有跟在我身後。
: 她就在我旁邊。
@ end E10

# fin_mio | sub
@if fest_mio
    ~ 口袋裡，三十顆紙星星輕輕地響。
@ fade
@ at rin 5,11
@ at mio 5,12
@ bgm heart
rin shy: 澪。手。
mio surprise: 咦？
rin shy: ……人很多，會走散。
mio shy: 這裡，只有我們兩個喔。
rin shy: 囉、囉嗦。
: 她笑了。然後，把手放進我的掌心。
: 九年前是我牽的她。這一次，是她用力地握了回來。
@ goto lever
# fin_mio2 | sub
@ open gate
@ fade
@ off all
@ at rin 7,98
@ at mio 8,98
: 門外，下著不合季節的雪。
: 櫻花和雪混在一起，分不出哪個是哪個。
mio surprise: 凜，妳看。
: 她伸出另一隻手，接住了一片白色。
rin think: 是雪？還是花瓣？
mio smile: 不知道。
: 她把那片白色，輕輕放在我的手心。
mio shy: 我喜歡妳。從妳牽起我的那天開始，一直都是。
: 風停了一下。
rin shy: ……
rin shy: 妳知道我為什麼那麼生氣嗎。整整兩年。
rin shy: 如果只是普通朋友，才不會氣那麼久。
mio surprise: ……凜，那個意思是——
rin shy: 自己想！
: 我拉著她往坡道上跑。身後傳來的笑聲，比鐘聲還要清楚。
: 掌心裡的白色，到最後都沒有融化。
@ end E3

# fin_side | sub
@ fade
@ at rin 5,11
@ at mio 5,13
@ bgm calm
rin normal: 數到三。
mio normal: 嗯。
@ goto lever
# fin_side2 | sub
@ open gate
@ fade
@ off all
@ at rin 6,98
@ at mio 9,98
: 陽光刺得眼睛發痛。
: 坡道下面，是我們住了十五年的城鎮。
mio normal: ……我往這邊。
rin normal: 我知道。妳家在車站前面。
: 她走了幾步，停下來。
mio sad: 御堂同學。明天……學校見。
~ 應該說點什麼的。有很多很多，應該說的話。
rin normal: ……學校見。
: 我們往不同的方向走。
: 但是在轉角的地方，我回了一次頭。
: 她也是。
@ end E2

# fin_alone | sub
@ fade
@ at rin 4,11
@ bgm tense
: 我用配電盤旁邊撿來的鐵棍，卡住了其中一支拉桿。
~ 是我造成的。所以，由我一個人來收拾。這才是正義。
~ 不需要任何人。
@ goto lever
# fin_alone2 | sub
@ open gate
@ fade
@ off all
@ at rin 7,98
: 門只開了一條縫。我側身擠了出去。
mio surprise: ——凜！
: 身後，鐵棍發出斷裂的聲音。門重重地關上了。
: 隔著厚厚的鐵，傳來小小的敲擊聲。一下，兩下。
: 然後停了。
~ 我會帶人回來的。我一定會。
: 櫻花開得很好。整條坡道上，只有我一個人的腳步聲。
: 正義這種東西，一個人扛著的時候，原來這麼安靜。
@ end E1

# fin_akane | sub
@if fest_akane
    ~ 鳥籠祭那天的跑道，粉筆線還留著一點點。
@ fade
@ at rin 5,11
@ at akane 5,12
@ bgm heart
akane surprise: 真的選我？！
rin smile: 妳說妳力氣很大。
akane happy: 交給我！預備——！
@ goto lever
# fin_akane2 | sub
@ open gate
@ fade
@ off all
@ at rin 6,98
@ at akane 9,98
: 門一開，茜就衝了出去。
: 跑了二十公尺，她緊急煞車，又跑了回來。
akane shout: 差點又一個人跑掉了！
akane shy: ……一起。說好的，往妳這邊跑。
: 她伸出手。掌心有繭，很燙。
: 櫻花坡道，一百公尺。我輸得很慘。
: 終點線那邊，她張開雙手等著我，笑得比五月的太陽還要刺眼。
@ end E5

# fin_tsumugi | sub
@if fest_tsumugi
    ~ 第七章的最後一行，還是空白的。
@ fade
@ at rin 5,11
@ at tsumugi 5,12
@ bgm heart
tsumugi shy: 我、我的力氣很小……
rin smile: 沒關係。我數，妳跟著我。
@ goto lever
# fin_tsumugi2 | sub
@ open gate
@ fade
@ off all
@ at rin 10,97
@ at tsumugi 11,97
: 坡道旁的長椅上，紬攤開一張摺得很小的信紙。
tsumugi shy: 「給御堂凜同學。謝謝妳幫我撿起第一本書。」
tsumugi shy: 「我轉學之後，每讀完一本，就會想，如果是妳，會喜歡哪一句。」
: 她念得很慢。念到最後一行，停住了。
tsumugi cry: 「……所以，可以跟我交換圖書證嗎。」
: 花瓣落在信紙上，剛好蓋住了句點。
rin smile: 句點不見了。那，就還沒結束吧。
@ end E6

# fin_reina | sub
@if fest_reina
    ~ 嘴巴裡，好像還留著那杯苦茶的味道。
@ fade
@ at rin 5,11
@ at reina 5,12
@ bgm heart
reina cold: 哼，算妳有眼光。
: 她的手，抖得厲害。
rin normal: 會怕嗎？
reina shy: ……出去之後，就要面對大家了。當然會怕。
@ goto lever
# fin_reina2 | sub
@ open gate
@ fade
@ off all
@ at rin 7,98
@ at reina 8,98
: 九條家的黑頭車停在坡道下。玲奈看了一眼，然後轉身，朝學校的方向走。
rin surprise: 妳不坐車？
reina smirk: 用走的。今天想用走的。
reina shy: ……而且，妳說過的吧。最難的事，要像呼吸一樣。
: 她深吸了一口氣。
reina shy: 謝謝妳。對不起。還有……請多指教。
: 三句話，花了她兩年。
: 販賣機前，我按下了奶茶的按鈕。這次，是兩罐。
@ end E7

# fin_ruri | sub
@if fest_ruri
    ~ 那一個小時說了什麼，只有我們兩個人知道。
@ fade
@ at rin 5,11
@ at ruri 5,12
@ bgm heart
ruri normal: 同步誤差要小於零點三秒。
rin smile: 說人話。
ruri shy: ……一起拉。
@ goto lever
# fin_ruri2 | sub
@ open gate
@ fade
@ off all
@ at rin 7,98
@ at ruri 8,98
: 手機的訊號，一格一格地恢復了。
: 琉璃盯著螢幕，把帳號一個一個登出，然後長按，刪除。
rin surprise: 可以嗎？
ruri smile: 嗯。留一個就好。
: 叮。我的手機震了一下。
: 「真的嗎？」
: 三個字，加一個問號。兩年前，我最想聽到的那句話。
rin smile: ……妳可以直接用說的啊，人就在旁邊。
ruri shy: 用說的，會害羞。
: 我低下頭，慢慢打了回覆：「從現在開始，我說給妳聽。」
@ end E8

# fin_yoruko | sub
@if fest_yoruko
    ~ 左手的手指，還記得後半段的位置。
@ fade
@ at rin 20,18
@ at yoruko 21,18
@ bgm sad
: 我把徽章，從大門上拿了下來。
yoruko surprise: ……妳在做什麼？
rin normal: 其他人先走了。我讓她們去叫人來。
rin normal: 在那之前，我陪妳。
yoruko sad: 妳不必這樣贖罪。
rin smile: 不是贖罪。妳一個人在病房待了一整個冬天，對吧。
rin smile: 那今天，就當作探病。
: 夜子低下頭。過了很久，她轉緊了音樂盒的發條。
: 這一次，旋律沒有在中間停下來。
yoruko cry: ……後半段，原來是這樣的啊。
: 牢房的門敞開著。兩個人都沒有起身。
: 五月的光從高窗落下來，剛好照在兩個人中間。
@ end E9

# lever | sub
@ puzzle lever

# loop | sub
@ sfx alarm
@ bgm tense
@ fade
: 警報聲。紅色的光。
pa: 看來，妳們還沒有準備好。
pa: 沒關係。我有很多時間。
: 甜甜的可可香味。眼皮越來越重。
: ……鐘聲。
: 灰色的天花板。生鏽的床架。對面的床上，白色短髮的少女縮成一團。
~ 今天是四月八日。……今天，是第幾次的四月八日？
@ end E0

# bk_mios | bark mio | solo | rep
（她看見妳，把手背到了身後）
……沒有。什麼都沒有。
（她低著頭，快步走開了）

# bk_mio0 | bark mio | ch>=1 & mio<20 & !solo | rep
……對不起。
（她和妳對上眼，立刻低下頭）
我在這裡就好。

# bk_mio1 | bark mio | ch>=1 & mio>=20 & mio<40 & !solo | rep
那邊……好像有東西。
走慢一點也沒關係的。
（她踩著妳的影子走）

# bk_mio2 | bark mio | ch>=1 & mio>=40 & mio<60 & !solo | rep
妳冷嗎？
妳在哼歌喔。……沒有，沒什麼。
（她悄悄走近了一步）

# bk_mio3 | bark mio | ch>=1 & mio>=60 & !solo | rep
凜。……沒事，只是想叫叫看。
（她走在妳旁邊，袖子偶爾碰到妳的手）
祭典的金魚，還活著喔。

# bk_akane | bark akane | ch>=1 | rep
九十八、九十九……一百！
肚子餓了——
（她在原地抬腿）

# bk_tsumugi | bark tsumugi | ch>=1 | rep
……這一頁，夾著花瓣。
（她小聲地念著書上的句子）

# bk_reina | bark reina | ch>=1 | rep
這裡的灰塵，簡直無法忍受。
……茶。想喝茶。

# bk_ruri | bark ruri | ch>=1 | rep
……zzz。
第七支，斷線。

# bk_yoruko | bark yoruko | ch>=1 | rep
（她哼著一段沒有結尾的旋律）
呵呵。
`;

/* 主角手記裡對每個人的印象：隨隱藏好感改變措辭，不顯示數值 */
const IMPRESSION={
 mio:[[0,'背叛者。我不想再和她有任何牽扯。……為什麼偏偏是她。'],[14,'白瀨澪。還是一樣膽小，還是一樣什麼都不說。看了就煩。'],[26,'她還記得很多小事。我也是。這讓我有點煩躁。'],[40,'澪在的時候，走廊好像沒有那麼長。只是錯覺吧。'],[55,'我想知道她這兩年是怎麼過的。不是為了吵架。'],[72,'回頭的時候，她會在。這件事，比出口在哪裡更重要。']],
 akane:[[0,'早乙女茜。吵吵鬧鬧的。她看我的時候，偶爾會愣住。'],[22,'茜。笑起來很大聲，難過的時候卻很安靜。'],[45,'茜跑起來的樣子，應該很漂亮。想看一次。']],
 tsumugi:[[0,'一之瀨紬。總是抱著書。好像在哪裡見過她。'],[22,'紬。聲音很小，但說的每一句都是真的。'],[45,'紬比誰都堅強。只是她自己還不知道。']],
 reina:[[0,'九條玲奈。講話帶刺。和她待在一起很累。'],[22,'玲奈。刺底下好像藏著別的東西。'],[45,'玲奈其實很不會說謊。耳朵一下子就紅了。']],
 ruri:[[0,'星野琉璃。分不清是醒著還是睡著。'],[22,'琉璃。她記得每一個細節，包括她不想記得的。'],[45,'琉璃把帽兜拉低的時候，不是在睡覺。是在害羞。']],
 yoruko:[[0,'月城夜子。她的笑容，總像在等什麼。'],[20,'夜子。說話繞來繞去，眼神卻很寂寞。'],[42,'夜子等的，也許只是有人在她床邊坐下來。']]};
const ITEMS={charm7:['紅色御守','繡著「7」。浴衣剩布縫的，針腳歪歪扭扭。'],charm24:['藍色御守','繡著「24」。線頭每年都有人重新縫過。'],handle:['閥門把手','十字形的鐵把手。有番茄味。'],uv:['紫光手電筒','能照出看不見的字。'],key:['「檔案」鑰匙','圖書室檔案櫃的鑰匙。'],hanky:['雪花手帕','角落的雪花繡得很醜。得還給她。'],
 cocoa:['熱可可','很燙。她怕冷。'],sport:['運動飲料','給跑個不停的人。'],tea:['罐裝奶茶','包裝上有金色皇冠。'],energy:['能量飲料','「熬夜者的朋友」。'],slip:['紙條','「不要相信御堂凜的正義。她從來不回頭看。」'],
 badge_h:['徽章「誠實」','銀色。'],badge_b:['徽章「勇氣」','銅色，還有點燙。'],badge_f:['徽章「寬恕」','金色。']};
const ENDINGS={E1:['一個人的正義','獨自離開的那天，坡道很安靜。'],E2:['學校見','並肩走出大門，然後往不同的方向。'],E3:['小雪落在掌心','從牽手的那天開始，一直都是。'],E5:['終點線','這一次，往妳這邊跑。'],E6:['沒有句點的信','還沒結束的故事。'],E7:['三句話','謝謝，對不起，請多指教。'],E8:['真的嗎？','兩年前最想聽到的那句話。'],E9:['後半段的旋律','今天，就當作探病。'],E10:['七個人的開學典禮','各自帶著過去，來到這裡。'],E0:['再一次，四月八日','鐘聲又響了。']};
