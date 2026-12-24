/* 番外《七個人的七年》引擎：行程選單、對話演出、存檔、匯入本篇 */
const GAME=(()=>{
const $=i=>document.getElementById(i),PI=Math.PI,clamp=(v,a,b)=>v<a?a:v>b?b:v;let fast=false,replay=false;const wait=ms=>new Promise(r=>setTimeout(r,replay?0:ms*(fast?.02:1)));
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const NAME={rin:'凜',mio:'澪',akane:'茜',tsumugi:'紬',reina:'玲奈',ruri:'琉璃',yoruko:'夜子',chizuru:'校長'},N6=['mio','akane','tsumugi','reina','ruri','yoruko'];
const TINT={rin:'#b3273c',mio:'#4a86cf',akane:'#c9472f',tsumugi:'#3f7d53',reina:'#8a5bc7',ruri:'#1f86a3',yoruko:'#5d3f91',chizuru:'#6b6488'},VOICE={rin:330,mio:520,akane:440,tsumugi:480,reina:400,ruri:360,yoruko:300,chizuru:260};

/* ===== 行事曆：ev=早上的劇情、pm=放學後的劇情、t=群組、i=幕間、slots=這天能安排的時段 ===== */
const DAYS=[
 {d:'五月十一日　星期一',n:'晚了一個月的教室',open:1,ev:'d1',pm:'d1_pm',t:'nt_chat1',i:'in1',slots:[0,1,2]},
 {d:'五月十二日　星期二',n:'平常的日子',slots:[0,1,2]},
 {d:'五月十四日　星期四',n:'看過影片的人',ev:'d2',pm:'d2_pm',t:'nt_chat2',i:'in2',slots:[0,1,2]},
 {d:'五月十八日　星期一',n:'平常的日子',slots:[0,1,2]},
 {d:'五月二十日　星期三',n:'道歉的順序',ev:'d3',pm:'d3_pm',t:'nt_chat3',i:'in3',slots:[1,2]},
 {d:'五月二十五日　星期一',n:'考試前',slots:[0,1,2]},
 {d:'五月二十七日　星期三',n:'期中考',ev:'d4',pm:'d4_pm',t:'nt_chat4',i:'in4',slots:[1,2]},
 {d:'五月二十九日　星期五',n:'平常的日子',slots:[0,1,2]},
 {d:'六月二日　星期二',n:'交棒',ev:'d5',pm:'d5_pm',t:'nt_chat5',i:'in5',slots:[2]},
 {d:'六月五日　星期五',n:'還沒有名字的社團',ev:'d6',pm:'d6_pm',t:'nt_chat6',i:'in6',slots:[0,2]},
 {d:'七月十日　星期五',n:'公布欄上的紅線',ev:'e1',pm:'e1_pm',t:'nu_chat1',i:'jn1',slots:[0,1,2]},
 {d:'七月十五日　星期三',n:'放暑假以前',slots:[0,1,2]},
 {d:'七月二十四日　星期五',n:'夏日祭典',sum:1,ev:'e2',pm:'e2_pm',t:'nu_chat2',i:'jn2',slots:[2]},
 {d:'七月三十日　星期四',n:'回去的人',sum:1,ev:'e3',pm:'e3_pm',t:'nu_chat3',i:'jn3',slots:[2]},
 {d:'八月十二日　星期三',n:'蟬聲',sum:1,slots:[0,1,2]},
 {d:'八月二十日　星期四',n:'剩下的作業',sum:1,slots:[0,1,2]},
 {d:'九月三日　星期四',n:'三比三',ev:'e4',pm:'e4_pm',t:'nu_chat4',i:'jn4',slots:[0,1,2]},
 {d:'九月十五日　星期二',n:'平常的日子',slots:[0,1,2]},
 {d:'九月二十九日　星期二',n:'展覽的名字',ev:'e5',pm:'e5_pm',t:'nu_chat5',i:'jn5',slots:[0,2]},
 {d:'十月七日　星期三',n:'文化祭以前',slots:[0,1,2]},
 {d:'十月十日　星期六',n:'文化祭',ev:'e6',pm:'e6_pm',t:'nu_chat6',i:'jn6',slots:[2]},
 {d:'十一月十三日　星期五',n:'月曆上的一格',ev:'f1',pm:'f1_pm',t:'nv_chat1',i:'kn1',slots:[0,1,2]},
 {d:'十一月十八日　星期三',n:'模擬考',slots:[0,1,2]},
 {d:'十一月二十五日　星期三',n:'變冷的早晨',slots:[0,1,2]},
 {off:1,d:'十一月二十九日　星期天',n:'四十秒的樓梯',ev:'f2',pm:'f2_pm',t:'nv_chat2',i:'kn2',slots:[2]},
 {d:'十二月九日　星期三',n:'平常的日子',slots:[0,1,2]},
 {d:'十二月二十四日　星期四',n:'凹下去的蛋糕',ev:'f3',pm:'f3_pm',t:'nv_chat3',i:'kn3',slots:[2]},
 {off:1,d:'一月一日　星期五',n:'新年的第一天',ev:'f4',pm:'f4_pm',t:'nv_chat4',i:'kn4',slots:[2]},
 {d:'一月二十日　星期三',n:'下雪的前一天',slots:[0,1,2]},
 {d:'二月五日　星期五',n:'第一封回信',ev:'f5',pm:'f5_pm',t:'nv_chat5',i:'kn5',slots:[0,2]},
 {d:'二月二十四日　星期三',n:'平常的日子',slots:[0,1,2]},
 {d:'三月十二日　星期五',n:'自己的那一句',ev:'f6',pm:'f6_pm',t:'nv_chat6',i:'kn6',slots:[0,2]},
 {d:'四月八日　星期四',n:'新的班級',ev:'g1',pm:'g1_pm',t:'ow_chat1',i:'ln1',slots:[0,1,2]},
 {d:'四月十四日　星期三',n:'平常的日子',slots:[0,1,2]},
 {d:'四月二十日　星期二',n:'平常的日子',slots:[0,1,2]},
 {d:'四月二十八日　星期三',n:'樓梯的最後一天',ev:'g2',pm:'g2_pm',t:'ow_chat2',i:'ln2',slots:[2]},
 {d:'五月十二日　星期三',n:'預賽以前',slots:[0,1,2]},
 {d:'五月二十一日　星期五',n:'最後的直線',ev:'g3',pm:'g3_pm',t:'ow_chat3',i:'ln3',slots:[2]},
 {d:'五月二十七日　星期四',n:'安靜的左邊',slots:[0,1,2]},
 {d:'六月四日　星期五',n:'空著的跑道',ev:'g4',pm:'g4_pm',t:'ow_chat4',i:'ln4',slots:[0,1,2]},
 {d:'六月十六日　星期三',n:'梅雨',slots:[0,1,2]},
 {d:'六月二十五日　星期五',n:'正義的夥伴',ev:'g5',pm:'g5_pm',t:'ow_chat5',i:'ln5',slots:[0,2]},
 {d:'七月九日　星期五',n:'數二十秒的人',ev:'g6',pm:'g6_pm',t:'ow_chat6',i:'ln6',slots:[2]},
 {d:'七月二十八日　星期三',n:'用漂的海',sum:1,ev:'h1',pm:'h1_pm',t:'ox_chat1',i:'mn1',slots:[2]},
 {d:'八月十一日　星期三',n:'風鈴',sum:1,slots:[0,1,2]},
 {d:'八月二十五日　星期三',n:'剩下的暑假',sum:1,slots:[0,1,2]},
 {d:'九月八日　星期三',n:'平常的日子',slots:[0,1,2]},
 {d:'九月二十四日　星期五',n:'又轉起來的影片',ev:'h2',pm:'h2_pm',t:'ox_chat2',i:'mn2',slots:[2]},
 {d:'十月六日　星期三',n:'旅行以前',slots:[0,1,2]},
 {d:'十月十三日　星期三',n:'不同的組',off:1,ev:'h3',pm:'h3_pm',i:'mn3',ch:'ox_chat3',slots:[]},
 {d:'十月十五日　星期五',n:'河邊的七個人',off:1,ev:'h4',pm:'h4_pm',i:'mn4',ch:'ox_chat4',slots:[]},
 {d:'十月二十七日　星期三',n:'平常的日子',slots:[0,1,2]},
 {d:'十一月五日　星期五',n:'署名',ev:'h5',pm:'h5_pm',t:'ox_chat5',i:'mn5',slots:[0,2]},
 {d:'十一月二十日　星期六',n:'第二次文化祭',ev:'h6',pm:'h6_pm',t:'ox_chat6',i:'mn6',slots:[2]},
 {d:'十二月十日　星期五',n:'一年的期限',ev:'i1',pm:'i1_pm',t:'oy_chat1',i:'nn1',slots:[0,1,2]},
 {d:'十二月十五日　星期三',n:'平常的日子',slots:[0,1,2]},
 {d:'十二月二十四日　星期五',n:'大門的外面',ev:'i2',pm:'i2_pm',t:'oy_chat2',i:'nn2',slots:[2]},
 {d:'一月十四日　星期五',n:'馬克杯',ev:'i3',pm:'i3_pm',t:'oy_chat3',i:'nn3',slots:[0,2]},
 {d:'一月十九日　星期三',n:'平常的日子',slots:[0,1,2]},
 {d:'一月二十八日　星期五',n:'紬的家',ev:'i4',pm:'i4_pm',t:'oy_chat4',i:'nn4',slots:[2]},
 {d:'二月二日　星期三',n:'平常的日子',slots:[0,1,2]},
 {d:'二月十一日　星期五',n:'保證人',ev:'i5',pm:'i5_pm',t:'oy_chat5',i:'nn5',slots:[2]},
 {d:'二月二十三日　星期三',n:'平常的日子',slots:[0,1,2]},
 {d:'三月八日　星期三',n:'變暖的早晨',slots:[0,1,2]},
 {d:'三月十七日　星期五',n:'寄來的箱子',ev:'i6',pm:'i6_pm',t:'oy_chat6',i:'nn6',slots:[0,2]},
 {d:'四月七日　星期五',n:'志願表',ev:'j1',pm:'j1_pm',t:'oz_chat1',i:'on1',slots:[0,1,2]},
 {d:'四月十二日　星期三',n:'平常的日子',slots:[0,1,2]},
 {d:'四月十九日　星期三',n:'平常的日子',slots:[0,1,2]},
 {d:'四月二十八日　星期五',n:'地圖的兩端',ev:'j2',pm:'j2_pm',t:'oz_chat2',i:'on2',slots:[0,2]},
 {d:'五月十日　星期三',n:'平常的日子',slots:[0,1,2]},
 {d:'五月十九日　星期五',n:'我不要',ev:'j3',pm:'j3_pm',t:'oz_chat3',i:'on3',slots:[2]},
 {d:'五月二十四日　星期三',n:'另一邊的樓梯',slots:[0,1,2]},
 {d:'六月二日　星期五',n:'沒有晚安的群組',ev:'j4',pm:'j4_pm',t:'oz_chat4',i:'on4',slots:[0,2]},
 {d:'六月十四日　星期三',n:'梅雨',slots:[0,1,2]},
 {d:'六月二十三日　星期五',n:'北邊的理由',ev:'j5',pm:'j5_pm',t:'oz_chat5',i:'on5',slots:[0,2]},
 {d:'七月七日　星期五',n:'七夕的兩個人',ev:'j6',pm:'j6_pm',t:'oz_chat6',i:'on6',slots:[2]},
 {d:'七月二十一日　星期五',n:'最後的夏日祭典',sum:1,ev:'k1',pm:'k1_pm',t:'pz_chat1',i:'pn1',slots:[2]},
 {d:'八月九日　星期三',n:'十二個小時',sum:1,slots:[0,1,2]},
 {d:'八月二十三日　星期三',n:'切好的西瓜',sum:1,slots:[0,1,2]},
 {d:'九月八日　星期五',n:'四百公尺',ev:'k2',pm:'k2_pm',t:'pz_chat2',i:'pn2',slots:[2]},
 {d:'九月二十日　星期三',n:'平常的日子',slots:[0,1,2]},
 {d:'十月四日　星期三',n:'平常的日子',slots:[0,1,2]},
 {d:'十月十三日　星期五',n:'最後一張同意書',ev:'k3',pm:'k3_pm',t:'pz_chat3',i:'pn3',slots:[0,2]},
 {d:'十月二十七日　星期五',n:'交給妳們了',ev:'k4',pm:'k4_pm',t:'pz_chat4',i:'pn4',slots:[2]},
 {d:'十一月八日　星期三',n:'平常的日子',slots:[0,1,2]},
 {d:'十一月二十九日　星期三',n:'第五年的咖哩',ev:'k5',pm:'k5_pm',t:'pz_chat5',i:'pn5',slots:[0,2]},
 {d:'十二月八日　星期五',n:'還沒有名字的校舍',ev:'k6',pm:'k6_pm',t:'pz_chat6',i:'pn6',slots:[2]},
 {d:'一月一日　星期一',n:'第三次的願望',off:1,ev:'l1',pm:'l1_pm',t:'qa_chat1',i:'qn1',slots:[2]},
 {d:'一月十二日　星期五',n:'倒數',slots:[0,1,2]},
 {d:'一月十七日　星期三',n:'倒數',slots:[0,1,2]},
 {d:'一月二十日　星期六',n:'一個人的考場',off:1,ev:'l2',pm:'l2_pm',t:'qa_chat2',i:'qn2',slots:[2]},
 {d:'二月七日　星期三',n:'自由登校',slots:[0,1,2]},
 {d:'二月二十一日　星期三',n:'第二次考試以前',slots:[0,1,2]},
 {d:'三月七日　星期三',n:'放榜',all:1,ev:'l3',pm:'l3_pm',t:'qa_chat3',i:'qn3',slots:[1,2]},
 {d:'三月九日　星期五',n:'典禮的前一晚',all:1,ev:'l4',pm:'l4_pm',t:'qa_chat4',i:'qn4',slots:[2]},
 {d:'三月十日　星期六',n:'畢業典禮',all:1,ev:'l5',pm:'l5_pm',t:'qa_chat5',i:'qn5',slots:[2]},
 {d:'三月二十五日　星期天',n:'月台',off:1,ev:'l6',slots:[]},
 {d:'四月九日　星期一',n:'第一個春天',ev:'m1',pm:'m1_pm',t:'ra_chat1',i:'rn1',slots:[0,2]},
 {d:'四月十八日　星期三',n:'平常的日子',slots:[0,1,2]},
 {d:'五月十九日　星期六',n:'三十一則',off:1,ev:'m2',pm:'m2_pm',t:'ra_chat2',i:'rn2',slots:[2]},
 {d:'六月六日　星期三',n:'平常的日子',slots:[0,1,2]},
 {d:'六月二十日　星期三',n:'雨的聲音',slots:[0,1,2]},
 {d:'七月七日　星期六',n:'跑得很快',off:1,ev:'m3',pm:'m3_pm',t:'ra_chat3',i:'rn3',slots:[2]},
 {d:'七月二十五日　星期三',n:'回去以前',slots:[0,1,2]},
 {d:'八月十三日　星期一',n:'回來的人',off:1,ev:'m4',pm:'m4_pm',t:'ra_chat4',i:'rn4',slots:[2]},
 {d:'十一月二十九日　星期四',n:'六碗半的咖哩',ev:'c11_1',pm:'c11_1p',t:'c11_t1',i:'c11_i1',slots:[0,2]},
 {d:'十二月五日　星期三',n:'平常的日子',slots:[0,1,2]},
 {d:'十二月十二日　星期三',n:'平常的日子',slots:[0,1,2]},
 {d:'十二月二十八日　星期五',n:'六把椅子',off:1,ev:'c11_2',pm:'c11_2p',t:'c11_t2',i:'c11_i2',slots:[2]},
 {d:'一月九日　星期三',n:'深深的雪',slots:[0,1,2]},
 {d:'一月二十日　星期天',n:'第八種雪',off:1,ev:'c11_3',pm:'c11_3p',t:'c11_t3',i:'c11_i3',slots:[2]},
 {d:'三月七日　星期四',n:'三月七日',off:1,ev:'c11_4',pm:'c11_4p',t:'c11_t4',i:'c11_i4',slots:[2]},
 {d:'四月八日　星期一',n:'第二個春天',ev:'c12_1',pm:'c12_1p',t:'c12_t1',i:'c12_i1',slots:[0,2]},
 {d:'四月二十四日　星期三',n:'平常的日子',slots:[0,1,2]},
 {d:'五月十八日　星期六',n:'很厚的信封',off:1,ev:'c12_2',pm:'c12_2p',t:'c12_t2',i:'c12_i2',slots:[2]},
 {d:'六月五日　星期三',n:'平常的日子',slots:[0,1,2]},
 {d:'七月六日　星期六',n:'沒關係的聲音',off:1,ev:'c12_3',pm:'c12_3p',t:'c12_t3',i:'c12_i3',slots:[2]},
 {d:'七月二十四日　星期三',n:'回去以前',slots:[0,1,2]},
 {d:'八月二十四日　星期六',n:'九步',off:1,ev:'c12_4',pm:'c12_4p',t:'c12_t4',i:'c12_i4',slots:[2]},
 {d:'十月十二日　星期六',n:'第一個離開的人',off:1,ev:'c13_1',pm:'c13_1p',t:'c13_t1',i:'c13_i1',slots:[2]},
 {d:'十月三十日　星期三',n:'星期三的三聲',slots:[0,1,2]},
 {d:'十一月二十九日　星期五',n:'燒焦的咖哩',ev:'c13_2',pm:'c13_2p',t:'c13_t2',i:'c13_i2',slots:[0,2]},
 {d:'十二月十一日　星期三',n:'星期三的三聲',slots:[0,1,2]},
 {d:'一月十三日　星期一',n:'二十歲',off:1,ev:'c13_3',pm:'c13_3p',t:'c13_t3',i:'c13_i3',slots:[2]},
 {d:'一月二十九日　星期三',n:'星期三的三聲',slots:[0,1,2]},
 {d:'三月一日　星期六',n:'門',off:1,ev:'c13_4',pm:'c13_4p',t:'c13_t4',i:'c13_i4',slots:[2]},
 {d:'四月十六日　星期三',n:'八重櫻',ev:'c14_1',pm:'c14_1p',t:'c14_t1',i:'c14_i1',slots:[0,2]},
 {d:'五月七日　星期三',n:'平常的日子',slots:[0,1,2]},
 {d:'五月二十八日　星期三',n:'平常的日子',slots:[0,1,2]},
 {d:'六月二十九日　星期天',n:'九點零分',off:1,ev:'c14_2',pm:'c14_2p',t:'c14_t2',i:'c14_i2',slots:[2]},
 {d:'七月十六日　星期三',n:'夏天的路',slots:[0,1,2]},
 {d:'八月十三日　星期三',n:'畫掉的日子',off:1,ev:'c14_3',pm:'c14_3p',t:'c14_t3',i:'c14_i3',slots:[2]},
 {d:'十月二十九日　星期三',n:'平常的日子',slots:[0,1,2]},
 {d:'十一月二十九日　星期六',n:'查無此人',off:1,ev:'c15_1',pm:'c15_1p',t:'c15_t1',i:'c15_i1',slots:[2]},
 {d:'十二月十日　星期三',n:'出發以前',slots:[0,1,2]},
 {d:'十二月十九日　星期五',n:'夜車',off:1,ev:'c15_2',pm:'c15_2p',t:'c15_t2',i:'c15_i2',slots:[2]},
 {d:'十二月二十日　星期六',n:'藍色的小凳子',off:1,ev:'c15_3',pm:'c15_3p',t:'c15_t3',i:'c15_i3',slots:[2]},
 {d:'十二月二十一日　星期天',n:'後來呢',off:1,ev:'c15_4',pm:'c15_4p',t:'c15_t4',i:'c15_i4',slots:[2]},
 {d:'十二月二十二日　星期一',n:'南邊的盡頭',off:1,ev:'c15_5',pm:'c15_5p',i:'c15_i5',slots:[]},
 {d:'五月十七日　星期一',n:'四十五分鐘',ev:'c16_1',pm:'c16_1p',t:'c16_t1',i:'c16_i1',slots:[2]},
 {d:'六月二日　星期三',n:'平常的日子',slots:[0,1,2]},
 {d:'七月七日　星期三',n:'七個人的七夕',off:1,ev:'c16_2',pm:'c16_2p',t:'c16_t2',i:'c16_i2',slots:[2]},
 {d:'七月二十一日　星期三',n:'夏天的教室',slots:[0,1,2]},
 {d:'九月三日　星期五',n:'還差一章',off:1,ev:'c16_3',pm:'c16_3p',t:'c16_t3',i:'c16_i3',slots:[2]},
 {d:'十月二十日　星期三',n:'平常的日子',slots:[0,1,2]},
 {d:'十一月二十九日　星期一',n:'從南邊來的',ev:'c17_1',pm:'c17_1p',t:'c17_t1',i:'c17_i1',slots:[0,2]},
 {d:'十二月二十八日　星期二',n:'最後一站',off:1,ev:'c17_2',pm:'c17_2p',t:'c17_t2',i:'c17_i2',slots:[2]},
 {d:'一月十九日　星期三',n:'深深的雪',slots:[0,1,2]},
 {d:'二月十一日　星期五',n:'走過來的書名',off:1,ev:'c17_3',pm:'c17_3p',t:'c17_t3',i:'c17_i3',slots:[2]},
 {d:'三月二十四日　星期四',n:'第四年的冰',off:1,ev:'c17_4',pm:'c17_4p',t:'c17_t4',i:'c17_i4',slots:[2]},
 {d:'四月八日　星期五',n:'七年後',off:1,ev:'ep_1',pm:'ep_2',slots:[]},
 {d:'四月十日　星期一',n:'黑板上的名字',ev:'w18_1',pm:'w18_1p',t:'w18_t1',slots:[0,2]},
 {d:'五月十日　星期三',n:'平常的日子',slots:[0,1,2]},
 {d:'六月十六日　星期五',n:'搜尋結果',off:1,ev:'w18_2',pm:'w18_2p',t:'w18_t2',i:'w18_i2',slots:[2]},
 {d:'六月二十三日　星期五',n:'說明會',off:1,ev:'w18_3',pm:'w18_3p',t:'w18_t3',i:'w18_i1',slots:[2]},
 {d:'九月十三日　星期三',n:'平常的日子',slots:[0,1,2]},
 {d:'十一月八日　星期三',n:'平常的日子',slots:[0,1,2]},
 {d:'十二月二十八日　星期四',n:'四把椅子',off:1,ev:'w18_4',pm:'w18_4p',t:'w18_t4',slots:[2]},
 {d:'五月二十日　星期天',n:'第四跑道',off:1,ev:'w19_1',pm:'w19_1p',t:'w19_t1',slots:[2]},
 {d:'六月六日　星期三',n:'平常的日子',i:'w19_i1',slots:[0,1,2]},
 {d:'七月十日　星期二',n:'受任人',off:1,ev:'w19_2',pm:'w19_2p',t:'w19_t2',slots:[2]},
 {d:'九月十二日　星期三',n:'平常的日子',slots:[0,1,2]},
 {d:'十月二十日　星期六',n:'小小的招牌',off:1,ev:'w19_3',pm:'w19_3p',t:'w19_t3',i:'w19_i2',slots:[2]},
 {d:'一月十六日　星期三',n:'平常的日子',slots:[0,1,2]},
 {d:'一月三十日　星期三',n:'平常的日子',slots:[0,1,2]},
 {d:'二月九日　星期六',n:'藍色的行李箱',off:1,ev:'w20_1',pm:'w20_1p',t:'w20_t1',slots:[2]},
 {d:'二月二十四日　星期天',n:'第二次的三十天',off:1,ev:'w20_2',pm:'w20_2p',t:'w20_t2',i:'w20_i1',slots:[2]},
 {d:'三月十日　星期一',n:'第三十天',off:1,ev:'w20_3',pm:'w20_3p',t:'w20_t3',i:'w20_i2',slots:[2]},
 {d:'十月二十日　星期三',n:'平常的日子',slots:[0,1,2]},
 {d:'十一月十二日　星期五',n:'黑色的衣服',off:1,ev:'w21_1',pm:'w21_1p',t:'w21_t1',i:'w21_i1',slots:[2]},
 {d:'十一月二十九日　星期一',n:'很大的紙',off:1,ev:'w21_2',pm:'w21_2p',t:'w21_t2',i:'w21_i2',slots:[2]},
 {d:'十二月八日　星期三',n:'平常的日子',slots:[0,1,2]},
 {d:'十二月二十八日　星期二',n:'發條',off:1,ev:'w21_3',pm:'w21_3p',t:'w21_t3',i:'w21_i3',slots:[2]},
 {d:'四月八日　星期天',n:'還有位子',off:1,ev:'w22_1',pm:'w22_1p',t:'w22_t1',i:'w22_i1',slots:[2]},
 {d:'五月十六日　星期三',n:'平常的日子',slots:[0,1,2]},
 {d:'十月十日　星期三',n:'平常的日子',slots:[0,1,2]},
 {d:'十一月二十九日　星期四',n:'第十七年的樓梯',off:1,ev:'w22_2',pm:'w22_2p',t:'w22_t2',i:'w22_i2',slots:[2]},
 {d:'十二月二十八日　星期五',n:'七把椅子',off:1,ev:'w22_3',slots:[]}];
/* 章：to 是下一章第一天的位置 */
const CHS=[{n:'第一章',t:'晚了一個月的教室',from:0,to:10},{n:'第二章',t:'拆掉，或者留下',from:10,to:21},{n:'第三章',t:'第三年的樓梯',from:21,to:32},{n:'第四章',t:'還有二十秒',from:32,to:43},{n:'第五章',t:'十一秒，再一次',from:43,to:54},{n:'第六章',t:'借住三十天',from:54,to:65},{n:'第七章',t:'我不要',from:65,to:76},{n:'第八章',t:'還沒有名字的校舍',from:76,to:87},{n:'第九章',t:'畢業',from:87,to:97},{n:'第十章',t:'每週一次',from:97,to:105},{n:'第十一章',t:'第七把椅子',from:105,to:112},{n:'第十二章',t:'六份同意書',from:112,to:119},{n:'第十三章',t:'敲門',from:119,to:126},{n:'第十四章',t:'九點零分',from:126,to:132},{n:'第十五章',t:'夜車',from:132,to:139},{n:'第十六章',t:'各自的椅子',from:139,to:144},{n:'第十七章',t:'繞一圈的筆記本',from:144,to:150},{n:'尾聲',t:'七年後的四月八日',from:150,to:151},{n:'第十八章',t:'搜尋結果',from:151,to:158},{n:'第十九章',t:'不能跑的人',from:158,to:163},{n:'第二十章',t:'再借住三十天',from:163,to:168},{n:'第二十一章',t:'鐘',from:168,to:173},{n:'第二十二章',t:'三十歲',from:173,to:178}],chOf=d=>CHS.findIndex(c=>d>=c.from&&d<c.to);
const UN=()=>S.day>=CHS[9].from,NORTH=()=>!S.f.failed||chOf(S.day)>10,WORK=()=>S.day>=CHS[18].from,OUT=()=>WORK()?'w':UN()?'c':'s',HOMEB=()=>WORK()?'apt':NORTH()?'dorm':'room';// 大學篇：考上在北方，落榜在家鄉
const SLOT=['早上','放學後','晚上'];
const ACT1=[
 [{k:'focus',n:'專心聽課',h:'學力＋　體力－',s:['am_focus','am_focus2']},{k:'help',n:'分組討論',h:'表達＋　學力＋',s:['am_help','am_help2']},{k:'nap',n:'補眠',h:'體力＋',s:['am_nap','am_nap2']},{k:'write',n:'在筆記角落寫字',h:'表達＋',s:['am_write','am_write2']}],
 [{k:'ramen',n:'打工：拉麵店',h:'賺最多，也最累',s:['pm_ramen','pm_ramen2','pm_ramen3'],hard:1},{k:'book',n:'打工：舊書店',h:'客人不多',s:['pm_book','pm_book2','pm_book3'],hard:1},{k:'rehab',n:'打工：復健中心',h:'收掛號證、折毛巾',s:['pm_rehab','pm_rehab2','pm_rehab3'],hard:1},{k:'lib',n:'圖書室念書',h:'學力＋',s:['pm_lib','pm_lib2','pm_lib3']},{k:'dojo',n:'道場',h:'體能＋　體力－',s:['pm_dojo','pm_dojo2'],hard:1},{k:'walk',n:'到處閒晃',h:'不知道會遇到誰',s:['pm_walk','pm_walk2','pm_walk3','pm_walk4']}],
 [{k:'study',n:'念書',h:'學力＋　睡得比較少',s:['nt_study']},{k:'chat',n:'看群組訊息',h:'大家都在'},{k:'card',n:'寫明信片',h:'100 圓　過幾天會收到回信'},{k:'sleep',n:'早點睡',h:'體力大幅＋',s:['nt_sleep']}]];

/* 第二章以後，同樣的行動換成新的場景 */
const T2={focus:['bm_focus','bm_focus2'],help:['bm_help','bm_help2'],nap:['bm_nap'],write:['bm_write','bm_write2'],ramen:['cm_ramen','cm_ramen2'],book:['cm_book','cm_book2'],rehab:['cm_rehab','cm_rehab2'],lib:['cm_lib','cm_lib2'],dojo:['cm_dojo','cm_dojo2'],walk:['cm_walk','cm_walk2','cm_walk3','cm_walk4']};
const ACT2=ACT1.map(L=>L.map(a=>T2[a.k]?{...a,s:T2[a.k]}:a));ACT2[1].splice(3,0,{k:'site',n:'打工：舊校舍',h:'搬東西、貼標籤',s:['cm_site','cm_site2','cm_site3'],hard:1});
const SUM2=[{k:'home',n:'寫暑假作業',h:'學力＋',s:['bs_home']},{k:'run',n:'陪茜晨跑',h:'體能＋　體力－',s:['bs_run'],hard:1},{k:'doc',n:'整理舊資料',h:'校史室的四個箱子',s:['bs_doc']},{k:'late',n:'睡到中午',h:'體力大幅＋',s:['bs_sleep']}];
const T3={focus:['dm_focus','dm_focus2'],help:['dm_help','dm_help2'],nap:['dm_nap'],write:['dm_write','dm_write2'],ramen:['em_ramen','em_ramen2'],book:['em_book','em_book2'],rehab:['em_rehab','em_rehab2'],lib:['em_lib','em_lib2'],dojo:['em_dojo'],walk:['em_walk','em_walk2','em_walk3','em_walk4']};
const ACT3=ACT1.map(L=>L.map(a=>T3[a.k]?{...a,s:T3[a.k]}:a));ACT3[1].splice(3,0,{k:'let',n:'寫信',h:'給四百一十七個人',s:['em_let','em_let2','em_let3']});ACT3[2]=ACT3[2].map(a=>a.k==='card'?{...a,n:'寫賀年卡'}:a);
/* 第四章以後：T 是每種行動的場景，sp 是那一章才有的行動，ov 改名字 */
const mk=(T,sp,ov={})=>{const A=ACT1.map((L,x)=>L.filter(a=>x===2||T[a.k]).map(a=>({...a,...(T[a.k]?{s:T[a.k]}:{}),...(ov[a.k]||{})})));if(sp)A[1].splice(3,0,sp);return A},nn=(p,k,n)=>Array.from({length:n},(_,i)=>p+k+(i?i+1:''));
const tb=(a,b,o)=>({focus:nn(a,'focus',o.f||2),help:nn(a,'help',o.h||1),nap:[a+'nap'],write:nn(a,'write',o.w||1),ramen:nn(b,'ramen',o.r||1),book:nn(b,'book',o.b||1),rehab:nn(b,'rehab',o.e||1),lib:nn(b,'lib',2),dojo:[b+'dojo'],walk:nn(b,'walk',o.k||3)});
const NY={card:{n:'寫賀年卡'}};
const ACTS=[ACT1,ACT2,ACT3,
 mk(tb('en_','fm_',{h:2,w:2,r:2,b:2,e:2,k:4}),{k:'rec',n:'記錄舊校舍',h:'四十三個房間',s:nn('fm_','rec',3)}),
 mk(tb('fn_','gm_',{r:2}),{k:'rec',n:'記錄舊校舍',h:'四十三個房間',s:nn('gm_','rec',2)}),
 mk(tb('go_','hm_',{r:2,b:2}),{k:'let',n:'寫信',h:'給四百一十七個人',s:nn('hm_','let',2)},NY),
 mk(tb('hn_','in_',{b:2}),{k:'let',n:'寫信',h:'給四百一十七個人',s:['in_let']}),
 mk(tb('jn_','kn_',{}),{k:'let',n:'寫信',h:'給四百一十七個人',s:['kn_let']}),
 mk(tb('ko_','lo_',{f:1,k:2}),{k:'pack',n:'整理行李',h:'三年份的東西',s:['lo_pack']},{...NY,focus:{n:'到教室念書',h:'學力＋＋　體力－'},help:{n:'教學妹功課'},nap:{n:'在保健室休息'},write:{n:'在筆記本上寫字'},ramen:{n:'拉麵店幫忙'},book:{n:'舊書店幫忙'},rehab:{n:'去找夜子',h:'復健中心'},dojo:{n:'道場',h:'最後的五百下'}})];
const sumA=(p,o={})=>SUM2.map(a=>({...a,...(o[a.k]||{}),s:[p+{home:'home',run:'run',doc:'doc',late:'sleep'}[a.k]]})),SUMS={1:SUM2,4:sumA('fs_',{run:{n:'陪茜復健'}}),7:sumA('js_',{home:{n:'寫題目',h:'學力＋＋　體力－'},run:{n:'陪茜慢跑'}})};
/* 大學篇：一個晚上只能打給一個人 */
const NIGHT=[{k:'study',n:'念書',h:'學力＋　睡得比較少',s:['uo_study']},{k:'call',n:'打電話',h:'一個晚上，只能打給一個人'},{k:'chat',n:'看群組訊息',h:'大家都在'},{k:'card',n:'寫明信片',h:'100 圓　過幾天會收到回信'},{k:'sleep',n:'早點睡',h:'體力大幅＋',s:['uo_sleep']}];
const UN0=[
 [{k:'focus',n:'專心聽課',h:'學力＋　體力－',s:nn('un_','focus',2)},{k:'help',n:'小組報告',h:'表達＋　學力＋',s:['un_help']},{k:'nap',n:'在最後一排補眠',h:'體力＋',s:['un_nap']},{k:'write',n:'在筆記角落寫字',h:'表達＋',s:['un_write']}],
 [{k:'work',n:'打工：大學圖書館',h:'把書放回原來的地方',s:nn('up_','work',2),hard:1},{k:'school',n:'附屬小學校',h:'九個學生　表達＋',s:nn('up_','school',3)},{k:'lib',n:'圖書館念書',h:'學力＋',s:['up_lib']},{k:'dojo',n:'道場',h:'體能＋　體力－',s:['up_dojo'],hard:1},{k:'walk',n:'到處閒晃',h:'還不認識的城市',s:nn('up_','walk',3)}],NIGHT],UNI=[{n:UN0,
 h:[
 [{k:'focus',n:'補習班：專心聽課',h:'學力＋　體力－',s:nn('vn_','focus',2)},{k:'help',n:'補習班：對答案',h:'表達＋　學力＋',s:['vn_help']},{k:'nap',n:'趴在桌上睡一下',h:'體力＋',s:['vn_nap']},{k:'write',n:'在考卷背面寫字',h:'表達＋',s:['vn_write']}],
 [{k:'ramen',n:'打工：拉麵店',h:'賺最多，也最累',s:nn('vp_','ramen',2),hard:1},{k:'book',n:'打工：舊書店',h:'有一張妳的桌子',s:['vp_book'],hard:1},{k:'rehab',n:'打工：復健中心',h:'離夜子的大學很近',s:['vp_rehab'],hard:1},{k:'lib',n:'市立圖書館念書',h:'學力＋',s:nn('vp_','lib',2)},{k:'dojo',n:'道場',h:'體能＋　體力－',s:['vp_dojo'],hard:1},{k:'walk',n:'到處閒晃',h:'不知道會遇到誰',s:nn('vp_','walk',3)}],NIGHT]},
 (N=>({n:[[...N(0,{focus:['c11_focus','un_focus']})],[...N(1,{walk:['c11_walk','up_walk3'],school:['up_school2','up_school3']}),{k:'snow',n:'打工：除雪',h:'兩個人寬的路',s:['c11_work'],hard:1}],NIGHT],h:null}))((x,o)=>UN0[x].map(a=>o[a.k]?{...a,s:o[a.k]}:a)),
 ...[['yb_','c11_'],['yb_','c13_'],['yb_','c14_'],['yb_','c15_'],['yc_','c16_'],['yc_','c17_']].map(([p,c],q)=>{const own=q>0&&q<4,A={n:[[{k:'focus',n:'專心聽課',h:'學力＋　體力－',s:own?[c+'focus',p+'focus']:p==='yc_'?['yc_focus']:nn(p,'focus',2)},{k:'help',n:p==='yc_'?'帶學弟妹':'分組討論',h:'表達＋　學力＋',s:[p+'help']},{k:'nap',n:'在最後一排補眠',h:'體力＋',s:[p+'nap']},{k:'write',n:'在筆記角落寫字',h:'表達＋',s:[p+'write']}],
 [{k:'work',n:'打工：大學圖書館',h:'把書放回原來的地方',s:[p+'work'],hard:1},{k:'school',n:'附屬小學校',h:'桌子底下　表達＋',s:own?[c+'school',p+'school2']:nn(p,'school',2)},{k:'lib',n:'圖書館念書',h:'學力＋',s:[p+'lib']},{k:'dojo',n:'道場',h:'體能＋　體力－',s:[p+'dojo'],hard:1},{k:'walk',n:'到處閒晃',h:'越來越熟的城市',s:own?[c+'walk',p+'walk']:nn(p,'walk',2)}],NIGHT]};A.h=A.n;return A})];
{const H=UNI[0].h,o={focus:['c11_hfocus','vn_focus2'],ramen:['c11_hramen'],walk:['c11_hwalk','vp_walk2']};UNI[1].h=H.map((L,x)=>x===2?L:L.map(a=>o[a.k]?{...a,s:o[a.k]}:a))};
/* 社會人篇：見面要自己排 */
const JOB=[[{k:'class',n:'好好上課',h:'表達＋　體力－',s:nn('wa_','class',2)},{k:'listen',n:'去保健室看看',h:'表達＋',s:['wa_listen']},{k:'paper',n:'處理文件',h:'零用錢＋',s:['wa_paper']},{k:'rest',n:'在頂樓吃午餐',h:'體力＋',s:['wa_rest']}],
 [{k:'visit',n:'去見一個人',h:'車錢 1000 圓　體力＋'},{k:'over',n:'加班',h:'零用錢＋＋　體力－',s:['wb_over'],hard:1},{k:'lib',n:'備課',h:'學力＋',s:['wb_lib']},{k:'dojo',n:'道場',h:'體能＋　體力－',s:['wb_dojo'],hard:1},{k:'walk',n:'繞遠路回家',h:'體力＋',s:nn('wb_','walk',2)}],
 [{k:'prep',n:'改作業',h:'表達＋　睡得比較少',s:['wn_prep']},...NIGHT.slice(1,4),{...NIGHT[4],s:['wn_sleep']}]];
const PC=['pc_','pd_','pg_','ph_','pi_','pj_','pk_','pl_','pq_','pt_'],RE=['re_','rf_','rg_','rh_','ri_','rj_','rk_','rl_','rq_','rt_'],acts=(x,D)=>WORK()?JOB[x]:UN()?UNI[Math.min(UNI.length-1,chOf(S.day)-9)][NORTH()?'n':'h'][x]:D.sum&&x===0?SUMS[chOf(S.day)]:ACTS[chOf(S.day)][x];

/* ===== 劇本解析 ===== */
const SC={};(()=>{let cur=null;for(const raw of [CH1,CH2,CH3,CH4,CH5,CH6,CH7,CH8,CH9,CH10,CH11,CH13,CH16,CH18,CH21,EXTRA].join('\n').split('\n')){if(!raw.trim())continue;if(raw.startsWith('# ')){const p=raw.slice(2).split(' | ');cur=SC[p[0]]={id:p[0],n:p[1],lines:[]}}else cur.lines.push([raw.length-raw.trimStart().length,raw.trim()])}
 const tree=(L,i,ind)=>{const o=[];while(i<L.length&&L[i][0]>=ind){const [d,t]=L[i];let n,m;
  if(t.startsWith('- '))n={k:'opt',t:t.slice(2)};else if(t.startsWith('@if '))n={k:'if',c:t.slice(4)};else if(t==='@else')n={k:'else'};else if(t.startsWith('@ '))n={k:'cmd',a:t.slice(2).split(' ')};
  else if(t.startsWith(': '))n={k:'nar',t:t.slice(2)};else if(t.startsWith('~ '))n={k:'inn',t:t.slice(2)};else if(m=t.match(/^\* (\w+) (\w+): (.*)$/))n={k:'mon',w:m[1],e:m[2],t:m[3]};else if(m=t.match(/^\? (.+?): (.*)$/))n={k:'npc',w:m[1],t:m[2]};
  else if(m=t.match(/^(\w+)(?: (\w+))?: (.*)$/))n={k:'say',w:m[1],e:m[2]||'normal',t:m[3]};else throw Error('bad line '+t);
  i++;if('opt if else'.split(' ').includes(n.k)){if(i<L.length&&L[i][0]>d){const r=tree(L,i,L[i][0]);n.b=r[0];i=r[1]}else n.b=[]}o.push(n)}return[o,i]};
 for(const k in SC)SC[k].body=tree(SC[k].lines,0,0)[0]})();

/* ===== 狀態 ===== */
let S;const fresh=()=>({day:0,step:0,hp:80,yen:2000,study:2,body:2,word:1,v:Object.fromEntries(N6.map(i=>[i,45])),ask:0,carry:0,keep:0,f:{},seen:{},cnt:{},mail:[],sent:{},b0:[0,0],op:'op_true',one:'mio',from:'',t:0,at:0});S=fresh();
const KEY='birdcage-seven-v1',ls={get(k){try{return JSON.parse(localStorage.getItem(KEY+k))}catch(e){return null}},set(k,v){try{localStorage.setItem(KEY+k,JSON.stringify(v));return true}catch(e){return false}},del(k){try{localStorage.removeItem(KEY+k)}catch(e){}}};
const val=n=>n in S&&typeof S[n]==='number'?S[n]:n in S.v?S.v[n]:S.f[n]?1:0;
const test=c=>c.split('&').every(q=>{q=q.trim();const m=q.match(/^(\w+)\s*(>=|<=|==|<|>)\s*(\d+)$/);if(m){const a=val(m[1]),b=+m[3];return{'>=':a>=b,'<=':a<=b,'==':a===b,'<':a<b,'>':a>b}[m[2]]}return q[0]==='!'?!val(q.slice(1)):!!val(q)});
const top=()=>N6.reduce((a,b)=>S.v[b]>S.v[a]?b:a),who_=w=>w==='one'?S.one:w==='top'?top():w,fill=t=>t.replace('{one}',NAME[S.one]).replace('{top}',NAME[top()]);
const BOND=[1,.8,.65,.5,.42,.36,.32,.3,.3,.3];const bond=(k,d)=>{k=who_(k);S.v[k]=clamp(S.v[k]+(d>0?d*(110-S.v[k])/70*(BOND[Math.max(0,chOf(S.day))]||.5):d),0,100)};

/* ===== 畫面 ===== */
const wrap=$('game');let ren;try{ren=new THREE.WebGLRenderer({antialias:true})}catch(e){$('tMsg').textContent='這個瀏覽器無法顯示 3D 畫面，請換用新版的 Chrome 或 Safari。';throw e}
ren.autoClear=false;wrap.append(ren.domElement);
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(38,1,.1,120),pS=new THREE.Scene(),pC=new THREE.PerspectiveCamera(18,1,1,120),dimC=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
const quad=o=>{const s=new THREE.Scene(),m=new THREE.MeshBasicMaterial({depthTest:false,transparent:true,...o});s.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),m));return[s,m]},[dimS,dimM]=quad({color:0x0f1730,opacity:0}),[todS,todM]=quad({blending:THREE.MultiplyBlending});
let VW=1,VH=1;const resize=()=>{VW=wrap.clientWidth;VH=wrap.clientHeight;Perf.size(ren,VW,VH);for(const c of [cam,pC]){c.aspect=VW/VH;c.updateProjectionMatrix()}};addEventListener('resize',resize);
const shG=new THREE.CircleGeometry(.36,20),shM=new THREE.MeshBasicMaterial({color:0x101430,transparent:true,opacity:.3,depthWrite:false}),A={};
const TODC={day:'#ffffff',eve:'#ffd9b4',night:'#8f9be0'},DEEP={gate:-13,river:-10,field:-6};let sfx='s';const key=id=>Chars.LOOK[id+'_'+sfx]?id+'_'+sfx:id+'_s';let cur=null,tod='day',setK='gate',crew=[];
function actor(id){const q=key(id);if(A[q])return A[q];const c=Chars.make(q),s=new THREE.Mesh(shG,shM);s.rotation.x=-PI/2;s.position.y=.02;scene.add(c.g,s);return A[q]={id,c,s}}
function setStage(k,t){if(cur)scene.remove(cur);setK=k;tod=t||'day';cur=Sets.get(k,tod);scene.add(cur);scene.background=new THREE.Color(Sets.SKYC[tod][1]).multiplyScalar(['gate','river','field','street'].includes(k)?1:.25)}
function place(ids){crew=ids.map(who_);for(const i in A)A[i].c.g.visible=A[i].s.visible=false;const n=crew.length,nar=VW/VH<.8,row=nar&&n>4?Math.ceil(n/2):n;crew.forEach((id,i)=>{const a=actor(id),r=Math.floor(i/row),m=Math.min(row,n-r*row),j=i-r*row,gap=nar?.82:Math.min(1.25,7/n),x=(j-(m-1)/2)*gap+(r?gap*.35:0),z=.6-r*.95+(j%2)*.18;a.c.g.position.set(x,0,z);a.s.position.set(x,.02,z);a.c.g.rotation.y=-x*.09;a.c.g.visible=a.s.visible=true;a.c.setExpr('normal')})}
const cp=new THREE.Vector3(0,2,9),ct=new THREE.Vector3(0,1.2,0);let snapCam=true,hubOn=false;
function camera(dt){const nar=VW/VH<.8,d=nar?9.6:8.2,y=nar?2.5:2.2;const k=snapCam?1:Math.min(1,dt*3);snapCam=false;cp.lerp(new THREE.Vector3(Math.sin(T*.12)*.12,y,d),k);ct.lerp(new THREE.Vector3(0,nar?hubOn?.55:1.35:1.35,-.6),k);cam.position.copy(cp);cam.lookAt(ct)}

/* ===== 對話演出 ===== */
const PT={};let cast=[],busy=0,auto=false,skip=false,log=[],T=0;const portrait=id=>PT[key(id)]||(PT[key(id)]=(c=>{c.who=id;c.g.visible=false;c.px=0;c.k=0;pS.add(c.g);return c})(Chars.make(key(id),{portrait:true})));
function stage(id,e){if(!cast.includes(id)){cast.push(id);if(cast.length>2)cast.splice(cast.findIndex(c=>c!==id&&c!=='rin')<0?0:cast.findIndex(c=>c!==id&&c!=='rin'),1)}for(const i of cast){const c=portrait(i);c.act=i===id;if(i===id)c.setExpr(e)}const c=portrait(id);c.pose={shy:'heart',cry:'heart',think:'chin'}[e]||Chars.LOOK[key(id)].pose;if(A[key(id)])A[key(id)].c.setExpr(e)}
const unstage=()=>{cast=[];for(const i in PT)PT[i].talk=false};
function tickPT(dt){const n=cast.length,w=clamp(VW/VH*3.1,1.25,3.6),ord=cast.includes('rin')?['rin',...cast.filter(i=>i!=='rin')]:cast;for(const id in PT){const c=PT[id],i=key(c.who)===id?ord.indexOf(c.who):-1,on=i>=0;c.k+=((on?1:0)-c.k)*Math.min(1,dt*9);c.g.visible=on;if(!on){c.k=0;continue}const tx=n<2?0:(i?1:-1)*w;if(c.k<.12)c.px=tx+(tx>=0?1.2:-1.2);c.px+=(tx-c.px)*Math.min(1,dt*9);const a=c.act?1:.62,q=c.uni.amb.value;q.r+=(a-q.r)*Math.min(1,dt*10);q.g=q.r;q.b=q.r*1.02;c.g.position.set(c.px,c.act?.06:-.12,c.act?.8:-.8);c.g.rotation.y=n<2?.12:(i?-.34:.34);c.update(dt)}
 const H=VH<560?11.2:12.6;pC.position.set(0,7.75,H/2/Math.tan(pC.fov*PI/360));pC.lookAt(0,7.75,0)}
let tap=null;const onTap=()=>{if($('bk').hidden)tap&&tap()};$('vn').onclick=e=>{if(!e.target.closest('button'))onTap()};
addEventListener('keydown',e=>{if(!$('vn').hidden&&$('bk').hidden&&(e.key===' '||e.key==='Enter')&&document.activeElement.tagName!=='BUTTON'){e.preventDefault();onTap()}if(e.key==='Escape')$('bk').hidden=true});
const setSkip=v=>{skip=v;$('vSkip').classList.toggle('on',v);if(v)onTap()};$('vAuto').onclick=()=>{auto=!auto;$('vAuto').classList.toggle('on',auto);if(auto)onTap()};$('vSkip').onclick=()=>setSkip(!skip);$('vLog').onclick=()=>{book('紀錄','<div class="lg">'+log.map(l=>`<p>${l[0]?`<b>${esc(l[0])}</b>`:''}${esc(l[1])}</p>`).join('')+'</div>');$('bkB').scrollTop=1e6};
let dark=false;async function darken(ms=430){if(dark&&!replay)return;$('vn').hidden=true;$('hub').hidden=true;hubOn=false;unstage();$('fade').classList.add('on');dark=true;await wait(ms)}
async function lighten(){if(!dark||replay)return;snapCam=true;await wait(80);$('fade').classList.remove('on');dark=false;await wait(240)}
const hold=n=>new Promise(r=>{let h;const f=()=>{clearTimeout(h);tap=null;r()};tap=f;if(auto)h=setTimeout(function g(){$('bk').hidden?f():h=setTimeout(g,600)},900+n*75)});
// 回標題或讀檔之後，舊的對話要馬上停下來
let runId=0;class Stop extends Error{}const alive=my=>{if(my!==runId)throw new Stop()};
/* 隨時存檔：存下這一段開始時的狀態、做過的選擇和目前是第幾句。讀檔時在黑幕後快速重演到同一句 */
let base=null,done=[],todo=[],pos=0,goal=0;const mark=()=>{if(replay&&pos>=goal)replay=false;pos++},snap=()=>({...JSON.parse(base||JSON.stringify(S)),t:S.t,at:Date.now(),rp:[...done],pos:Math.max(0,pos-1)});
const took=v=>{done.push(v);return v};
async function line(kind,who,e,text){const my=runId;text=fill(text);mark();await lighten();alive(my);$('vn').hidden=false;if(chatOn&&(kind==='say'||kind==='nar'))return bubble(kind,who,text);
 const b=$('box');b.hidden=false;b.className={nar:'nar',mon:'mon',inn:'inn'}[kind]||'';const w=$('who');w.hidden=kind==='nar'||kind==='inn';if(kind==='npc'){w.textContent=who;w.style.background='#59627e';for(const i of cast)portrait(i).act=false}else if(kind!=='nar'){w.textContent=NAME[who];w.style.background=TINT[who];b.style.setProperty('--c',TINT[who])}
 if(kind==='mon'){cast=[who];stage(who,e)}else if(kind==='say')stage(who,e);else if(kind!=='npc')for(const i of cast)portrait(i).act=kind==='inn'&&i==='rin';
 log.push([kind==='nar'?'':kind==='npc'?who:NAME[who],text]);if(log.length>150)log.shift();
 const p=$('txt'),ch=[...text];p.classList.remove('done');$('next').hidden=true;const c=kind==='say'&&PT[key(who)];if(c)c.talk=true;
 if(!(skip||fast||replay)){let cut=false;p.textContent='';tap=()=>{cut=true};for(let i=0;i<ch.length&&!cut&&!skip;i++){p.textContent+=ch[i];if(kind==='say'&&i%3===0)Sfx.play('blip',VOICE[who]*(.95+Math.random()*.1));await wait('，。、…！？—'.includes(ch[i])?95:kind==='mon'?38:30);alive(my)}}
 p.textContent=text;p.classList.add('done');if(c)c.talk=false;$('next').hidden=false;if(fast)return;if(replay)return alive(my);if(skip){await wait(45);return alive(my)}await hold(ch.length);alive(my);Sfx.play('tap')}
let pick=null;async function choose(L){const my=runId;if(replay&&todo.length&&pos<goal){pos++;const i=took(todo.shift()),o=L[i]||L[0];log.push(['▸',o.t]);return o}mark();await lighten();alive(my);setSkip(false);if(pick)return pick(L);if(playing)ls.set('-auto',snap());$('vn').hidden=false;return new Promise(r=>{const c=$('ch');c.innerHTML='';c.classList.toggle('low',chatOn);$('chL').style.paddingBottom=chatOn?L.length*66+30+'px':'';$('chL').scrollTop=1e6;L.forEach(o=>{const b=document.createElement('button');b.textContent=o.t;b.onclick=ev=>{ev.stopPropagation();c.innerHTML='';$('chL').style.paddingBottom='';Sfx.play('tap');log.push(['▸',o.t]);took(L.indexOf(o));r(o)};c.append(b)})})}
/* 群組訊息 */
let chatOn=false;function chatStart(){document.querySelector('#chat header').textContent=S.day<9?'鳥籠':'鳥籠會';chatOn=true;unstage();$('box').hidden=true;$('chat').hidden=false;$('chL').innerHTML=''}function chatEnd(){chatOn=false;$('chat').hidden=true}
async function bubble(kind,who,text){const d=document.createElement('div');d.className=kind==='nar'?'cn':who==='rin'?'cb me':'cb';if(kind==='nar')d.textContent=text;else{d.innerHTML=(who==='rin'?'':`<b style="color:${TINT[who]}">${NAME[who]}</b>`)+`<span>${esc(text)}</span>`}log.push([kind==='nar'?'':NAME[who],text]);$('chL').append(d);$('chL').scrollTop=1e6;if(!replay)Sfx.play('blip',620);const my=runId;if(fast)return;if(replay)return alive(my);if(skip)await wait(60);else await hold(text.length);alive(my)}

async function card(a,b,c='#e0503f',ms=1900){if(replay)return;const my=runId,q=$('inter');q.style.setProperty('--c',c);q.innerHTML=`<b>${esc(a)}</b><span>${esc(b)}</span>`;q.classList.add('on');await wait(skip?400:ms);q.classList.remove('on');await wait(skip?60:380);alive(my)}
const IROOM={w18_i1:['gym','eve'],w18_i2:['pcroom','night'],w19_i1:['office','night'],w19_i2:['street','eve'],w20_i1:['books','night'],w20_i2:['station','eve'],w21_i1:['office','night'],w21_i2:['flat','night'],w21_i3:['newhall','night'],w22_i1:['newhall','eve'],w22_i2:['street','eve'],c11_i1:['room','night'],c11_i3:['books','night'],c11_i4:['field','eve'],c12_i1:['ward','eve'],c12_i2:['flat','night'],c12_i3:['pcroom','night'],c13_i2:['street','eve'],c13_i4:['beach','eve'],c14_i1:['pcroom','night'],c14_i2:['books','night'],c14_i3:['flat','night'],c15_i1:['ward','night'],c15_i2:['flat','night'],c15_i3:['books','night'],c15_i5:['beach','night'],c16_i1:['pcroom','day'],c16_i2:['flat','night'],c16_i3:['books','night'],c17_i1:['river','eve'],c17_i2:['ward','night'],c17_i3:['flat','night'],rn1:['beach','eve'],rn2:['pcroom','night'],rn3:['street','eve'],kn2:['jstair','eve'],ln2:['site','eve'],ln3:['ward','night'],ln4:['rehab','night'],mn1:['beach','eve'],mn2:['room','night'],mn3:['inn','night'],mn4:['inn','night'],mn5:['pcroom','night'],mn6:['exhibit','eve'],nn2:['room','night'],nn3:['room','night'],nn4:['room','night'],nn5:['flat','night'],on3:['corr','eve'],pn2:['field','eve'],pn3:['room','night'],pn4:['field','night'],pn5:['ramen','night'],pn6:['ward','eve'],qn3:['room','night'],qn4:['newhall','night']};let curS='';
const ROOMOF={rin:['dorm','night'],mio:['room','night'],yoruko:['room','night'],reina:['hallroom','night'],ruri:['room','night'],akane:['field','eve'],tsumugi:['club','night']};
async function body(L){const my=runId;for(let i=0;i<L.length;i++){alive(my);const n=L[i];
 if(n.k==='say')await line('say',who_(n.w),n.e,n.t);else if(n.k==='opt'){const g=[n];while(L[i+1]&&L[i+1].k==='opt')g.push(L[++i]);const o=await choose(g);await body(o.b)}
 else if(n.k==='if'){const ok=test(n.c),el=L[i+1]&&L[i+1].k==='else'?L[++i]:null;if(ok)await body(n.b);else if(el)await body(el.b)}
 else if(n.k==='cmd')await cmd(n.a);else await line(n.k,n.k==='inn'?'rin':n.w||'',n.e||'think',n.t)}}
async function cmd([c,x,...r]){if(/^[+-]\w+$/.test(c))return bond(c.slice(1),(c[0]==='+'?1:-1)*x);
 switch(c){case 'dress':await darken();sfx=x;place([]);break;case 'set':await darken();setStage(x,r[0]);place([]);break;case 'who':await darken();place([x,...r]);break;case 'bgm':Sfx.bgm(x);break;case 'sfx':Sfx.play(x);break;
 case 'st':S[x]=Math.min(999,S[x]+ +r[0]);break;case 'hp':S.hp=clamp(S.hp+ +x,0,100);break;case 'yen':S.yen=Math.max(0,S.yen+ +x);break;case 'ask':S.ask+=+x;break;case 'carry':S.carry+=+x;break;case 'keep':S.keep+=+x;break;
 case 'all':for(const i of N6)bond(i,+x);break;case 'flag':S.f[x]=1;break;case 'chat':await lighten();chatStart();break;
 case 'inter':await darken(650);await card(NAME[x],r.join(' '),TINT[x]);setStage(...(IROOM[curS]||(x==='reina'&&S.day>=CHS[6].from?['flat','night']:ROOMOF[x])));place([x]);break;
 case 'relay':{S.f.relay_ok=await game(()=>timing('交棒',['第二棒　→　凜','凜　→　下一棒'],'跑者進到藍色的交接區時，按下去。','接棒！',.7,.9))>=1?1:0;break}
 case 'shoot':{S.f.shoot_ok=await game(()=>timing('射擊',['第一發','第二發','第三發'],'準星移到藍色的範圍時，按下去。','射擊！',.55,.72))>=2?1:0;break}
 case 'count':{S.f.count_ok=await game(count)?1:0;break}
 case 'ending':{const k=S.f.failed?'again':S.carry*2>=S.ask?'alone':Math.min(...N6.map(i=>S.v[i]))>=FINV?'seven':'snow';S.f.fin=k;const e=ls.get('-fin')||{};e[k]=1;ls.set('-fin',e);await play('fin_'+k);break}
 case 'finale':{const u=S.u0||[0,0],a=S.ask-u[0],c=S.carry-u[1],m=N6.filter(i=>S.v[i]<NEAR);for(const i of N6)S.f[(m.includes(i)?'miss_':'here_')+i]=1;S.f.miss=m.length;let k=c*EPC>=a?'alone':S.f.book_no?'book':m.length?(m.length===1&&S.ct&&S.ct[m[0]]?'late':'empty'):'seven';if(k==='book'&&m.length)k=m.length===1&&S.ct&&S.ct[m[0]]?'late':'empty';if(m.length)S.one=m[0];S.f.ep=k;const e=ls.get('-ep')||{};e[k]=1;ls.set('-ep',e);await play('ep_'+k);break}
 case 'finale2':{const u=S.w0||[0,0],a=S.ask-u[0],c=S.carry-u[1],m=N6.filter(i=>S.v[i]<NEAR);for(const i of N6){delete S.f['miss_'+i];delete S.f['here_'+i];S.f[(m.includes(i)?'miss_':'here_')+i]=1}const k=c*EPC>=a?'knock':m.length?'far':S.f.k_let?'let':'all';S.f.we=k;const e=ls.get('-we')||{};e[k]=1;ls.set('-we',e);await play('we_'+k);break}
 case 'tune':{S.f.tune_ok=await game(tune)?1:0;break}
 case 'boards':{S.f.boards_ok=await game(boards)?1:0;break}
 case 'chapter':S.f.ch1=1;break;default:throw Error('cmd '+c)}}
/* 小遊戲的結果也要記下來 */
const game=async f=>{if(replay&&todo.length)return took(todo.shift());replay=false;await lighten();$('vn').hidden=true;unstage();return took(pick?9:await f())};
async function play(id){if(!SC[id])throw Error('no scene '+id);S.seen[id]=1;curS=id;await body(SC[id].body);chatEnd()}

/* ===== 小遊戲：交棒 ===== */
function timing(title,NAMES,hint,btn,lo,hi){return new Promise(done=>{let k=0,ok=0,x=0,live=false,last=0,sp=.62,raf,tm;$('pzT').textContent=title;$('pz').hidden=false;
 const fin=v=>{live=false;cancelAnimationFrame(raf);clearTimeout(tm);$('pz').hidden=true;done(v)};$('pzX').onclick=()=>fin(9);
 const go=()=>{x=0;sp=.52+k*.12;live=true;last=performance.now();$('pzB').innerHTML=`<p class="pls">${NAMES[k]}</p><p class="hint">${hint}</p><div class="lv"><u style="left:${(lo+hi)*50}%;width:${(hi-lo)*100}%"></u><i id="rl"></i></div><button class="bt r" id="rb" style="width:100%;min-height:64px;font-size:20px">${btn}</button><div class="rw"><button class="bt g" id="rs">跳過</button></div>`;$('rb').onclick=()=>{if(live)stop()};$('rs').onclick=()=>fin(9);raf=requestAnimationFrame(f)};
 const stop=()=>{live=false;const g=x>=lo&&x<=hi;if(g)ok++;Sfx.play(g?'pick':'bad');document.querySelector('#pzB .pls').textContent=g?'剛剛好！':x<lo?'太早了！':'太晚了！';k++;tm=setTimeout(()=>k<NAMES.length?go():fin(ok),850)};
 const f=n=>{if(!live)return;x+=(n-last)/1000*sp;last=n;$('rl').style.left=Math.min(100,x*100)+'%';if(x>=1)return stop();raf=requestAnimationFrame(f)};go()})}
const NEAR=70,EPC=1.1,EPN={seven:'七把椅子',empty:'空著的椅子',late:'晚到的人',book:'還沒寫完',alone:'一個人的四月'};
const WEN={all:'還有位子',far:'下一個轉角',let:'關燈以前',knock:'敲門'};
const FINV=80,FIN={seven:'七張不同的車票',snow:'雪的那一邊',again:'明年的春天',alone:'一個人的月台'};
/* 閉著眼睛數十秒 */
function count(){return new Promise(done=>{let t0=0,raf,live=false;const fin=v=>{live=false;cancelAnimationFrame(raf);$('pz').hidden=true;done(v)};$('pzT').textContent='閉著眼睛的碼錶';$('pz').hidden=false;$('pzX').onclick=()=>fin(9);$('pzB').innerHTML=`<p class="hint">按下開始，在心裡數十秒。三秒以後，數字會藏起來。覺得剛好十秒的時候，再按一次。</p><p class="pls" id="coN" style="font-size:54px;font-variant-numeric:tabular-nums;margin:8px 0 14px">0.0</p><button class="bt r" id="coB" style="width:100%;min-height:64px;font-size:20px">開始</button><div class="rw"><button class="bt g" id="coS">跳過</button></div>`;
 const f=()=>{if(!live)return;const t=(performance.now()-t0)/1000;$('coN').textContent=t<3?t.toFixed(1):'……';if(t>20)return end();raf=requestAnimationFrame(f)},end=()=>{live=false;const t=(performance.now()-t0)/1000,ok=Math.abs(t-10)<=1;$('coN').textContent=t.toFixed(1);$('coB').disabled=true;Sfx.play(ok?'pick':'bad');setTimeout(()=>fin(ok?9:0),1300)};
 $('coB').onclick=()=>{if(live)return end();t0=performance.now();live=true;$('coB').textContent='十秒！';f()};$('coS').onclick=()=>fin(9)})}
/* 調整錄音：把旋鈕轉到聽得最清楚的地方 */
function tune(){return new Promise(done=>{const goal=[22,71,46][S.t|0?(S.t|0)%3:0],fin=v=>{$('pz').hidden=true;done(v)};$('pzT').textContent='海風裡的聲音';$('pz').hidden=false;$('pzX').onclick=()=>fin(9);let miss=0;
 $('pzB').innerHTML=`<p class="hint">慢慢轉動旋鈕，波形最整齊的地方，就是聲音最清楚的地方。</p><svg id="tuW" viewBox="0 0 320 110" style="width:100%;border-radius:14px;background:#1a2342"><path fill="none" stroke="#8fd0ff" stroke-width="2.4"/></svg><p class="pls" id="tuL" style="margin:10px 0 4px"></p><input class="vr" id="tuR" type="range" min="0" max="100" value="${goal>50?8:92}" aria-label="旋鈕" style="width:100%;height:44px;accent-color:#b3273c"><button class="bt r" id="tuB" style="width:100%;min-height:58px;font-size:18px">就是這裡</button><div class="rw"><button class="bt g" id="tuS">跳過</button></div>`;
 const R=$('tuR'),P=$('tuW').firstChild,draw=()=>{const d=Math.min(1,Math.abs(R.value-goal)/34);let h='';for(let x=0;x<=320;x+=3){const v=Math.sin(x/13)*26*Math.sin(x/320*Math.PI)*(1-d*.75)+(Math.sin(x*7.3+R.value*3.1)+Math.sin(x*3.7+R.value*1.7))*20*d;h+=(x?'L':'M')+x+' '+(55+v).toFixed(1)}P.setAttribute('d',h);R.style.setProperty('--p',R.value+'%');$('tuL').textContent=d<.13?'「……幫我擋風的那個孩子……」':d<.4?'「……擋……的那個……」':'沙沙……沙……'};R.oninput=draw;draw();
 $('tuB').onclick=()=>{if(Math.abs(R.value-goal)<=4){Sfx.play('pick');fin(9)}else{Sfx.play('bad');if(++miss>=3)fin(0);else toast('還有一點雜音')}};$('tuS').onclick=()=>fin(9)})}
/* 展板排順序：看牆上的刻痕數 */
function boards(){const B=[['打破的碗',2],['影片放完的早晨',8],['停電的夜晚',14],['七堂課',24],['牢裡的祭典',28]];return new Promise(done=>{const fin=v=>{$('pz').hidden=true;done(v)};$('pzT').textContent='展板的順序';$('pz').hidden=false;$('pzX').onclick=()=>fin(true);let mix=[2,4,0,3,1],on=[],miss=0;
 const tally=n=>{let h='',x=4;for(let i=0;i<n;i++){h+=i%5===4?`<path d="M${x-25} 17 L${x-3} 3"/>`:`<path d="M${x} 2 V18"/>`;x+=i%5===4?6:6}return`<svg viewBox="0 0 190 20" width="190" height="20" fill="none" stroke="currentColor" stroke-width="2.200" aria-label="刻痕 ${n} 道">${h}</svg>`};
 const draw=()=>{$('pzB').innerHTML=`<p class="hint">每塊展板的角落，都畫著那一天的刻痕。從最早的開始，依序點選。</p><div class="bdL">${mix.map(i=>`<button data-i="${i}" class="${on.includes(i)?'on':''}"><b>${on.includes(i)?on.indexOf(i)+1:''}</b><span>${B[i][0]}<br>${tally(B[i][1])}</span></button>`).join('')}</div><div class="rw"><button class="bt g" id="bdS">跳過</button></div>`;$('bdS').onclick=()=>fin(true);$('pzB').querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(on.includes(i))return;if(i===on.length){on.push(i);Sfx.play('pick');draw();if(on.length===5)setTimeout(()=>fin(miss<2),700)}else{miss++;on=[];Sfx.play('bad');draw();toast('順序不對，從頭再排一次')}})};draw()})}

/* ===== 一天的流程：step 依序往前，存檔就存在每次安排行程的時候 ===== */
const plan=d=>{const D=DAYS[d],L=[];if(d===0)L.push(['s','op']);L.push(['mail']);if(D.ev)L.push(['s',D.ev]);if(D.slots.includes(0))L.push(['hub',0]);if(D.pm)L.push(['s',D.pm]);if(D.slots.includes(1))L.push(['hub',1]);if(D.slots.includes(2))L.push(['hub',2]);if(D.ch)L.push(['chat',D.ch]);if(D.i)L.push(['s',D.i]);return L};
let playing=false;
async function go(){const id=++runId;playing=true;busy=1;try{while(S.day<DAYS.length){const D=DAYS[S.day],L=plan(S.day);if(UN())sfx=OUT();
  if(S.step===0){await darken();skip=false;setSkip(false);const C=CHS[chOf(S.day)];if(C.from===S.day){S.hp=Math.max(S.hp,85);S.b0=[S.ask,S.carry];drift();if(S.day){S.sent={};S.cnt={};if(S.from.includes('五十三封信'))S.f.i_letters=1}await card(C.n,C.t,'#4a86cf',2300)}await card(D.d,D.n);if(id!==runId)return;if(S.f.sick&&!D.ev){delete S.f.sick;await play(WORK()?'w_sick':UN()?'uo_sick':'sick');S.step=L.findIndex(q=>q[0]==='hub'&&q[1]===2)}Sfx.bgm(['calm','title'][S.day%2])}
  while(S.step<L.length){if(id!==runId)return;const [k,x]=L[S.step];base=JSON.stringify(S);done=[];pos=0;
   if(k==='s')await play(x==='op'?S.op:x);else if(k==='mail'){if(!Array.isArray(S.mail))S.mail=S.mail?['re_'+S.mail]:[];while(S.mail.length&&!D.sum&&!D.off){const q=S.mail.shift(),m=q.slice(3).replace(/\d$/,'');if(UN()){sfx=OUT();setStage(HOMEB(),'day');place(['rin'])}else setStage('class','day'),place(['rin',...(q[0]==='y'?[]:m==='mio'||m==='yoruko'?[m]:m==='tsumugi'?[]:[m])]);await play(q);if(!D.all)break}}else if(k==='chat'){await darken();await play(x)}else await hub(x);
   if(id!==runId)return;S.step++}
  if(S.hp<=6)S.f.sick=1;S.day++;S.step=0;save();const e=CHS.findIndex(c=>c.to===S.day);if(e>=0){await darken();return chapterEnd(e)}}
  }catch(e){if(!(e instanceof Stop))console.error(e)}}
const save=()=>{S.at=Date.now();ls.set('-auto',S)};const canSave=()=>playing&&!dark&&$('pz').hidden&&(hubOn||!$('vn').hidden);
const STAGE=[['class','day'],['corr','eve'],['room','night']];
function bars(){const D=DAYS[S.day];$('hDate').textContent=D.d;$('hSlot').textContent=WORK()&&hubS===1?'下班後':(D.sum||UN())&&hubS===1?'下午':SLOT[hubS];$('hHp').style.width=S.hp+'%';$('hHp').parentNode.classList.toggle('low',S.hp<30);$('hN').innerHTML=[['學力',S.study],['體能',S.body],['表達',S.word]].map(q=>`<span>${q[0]}<b>${q[1]}</b></span>`).join('')+`<span>零用錢<b>${S.yen}</b>圓</span>`}
let hubS=0,plan_=null;
async function hub(x){hubS=x;chatEnd();await darken();sfx=OUT();const D=DAYS[S.day];if(UN())setStage(...(WORK()?[['staff','day'],['street','eve'],['apt','night']]:NORTH()?[['lect','day'],['campus','eve'],['dorm','night']]:[['class','day'],['street','eve'],['room','night']])[x]);else setStage(...(D.sum&&x===0?['room','day']:D.sum&&x===1?['street','eve']:STAGE[x]));place(['rin']);save();
 for(;;){const a=await menu(x,D);if(a.k==='chat'){await darken();setStage(UN()?HOMEB():'room','night');place(['rin']);await play(D.t);return}
  if(a.k==='visit'){const L=N6.map(i=>({t:'去見'+NAME[i],i}));L.push({t:'還是算了',i:null});$('hub').hidden=true;const o=await choose(L);if(!o.i){$('vn').hidden=true;continue}const w=o.i;S.yen-=1000;S.vx=S.vx||{};const n=S.vx[w]=(S.vx[w]||0)+1;touch(w);await darken();await play('va_'+w+((n-1)%3+1));return}
  if(a.k==='call'){const L=N6.map(i=>({t:'打給'+NAME[i],i}));L.push({t:'還是算了',i:null});$('hub').hidden=true;const o=await choose(L);if(!o.i){$('vn').hidden=true;continue}const w=o.i,ch=chOf(S.day),q='call_'+w,c=S.cnt[q]=(S.cnt[q]||0)+1;let id;if(ch===9&&c<3)id=(c<2?'ca_':'cb_')+w;else if(ch>9&&ch<17&&(c<2||ch===12&&w==='yoruko'))id='c'+(ch+1)+'_c_'+w;else{S.xp=S.xp||{};const n=S.xp[w]=(S.xp[w]||0)+1;id=['ce_','cc_','cd_'][n%3]+w}touch(w);await darken();await play(id);return}
  if(a.k==='card'){const L=N6.map(i=>({t:'寫給'+NAME[i],i}));L.push({t:'還是算了',i:null});$('hub').hidden=true;const o=await choose(L);if(!o.i){$('vn').hidden=true;continue}const w=o.i;S.yen-=100;S.xc=S.xc||{};if(!Array.isArray(S.mail))S.mail=S.mail?['re_'+S.mail]:[];let c;if(!S.sent[w]&&PC[chOf(S.day)]){c=PC[chOf(S.day)]+w;S.mail.push(RE[chOf(S.day)]+w)}else{const n=(S.xc[w]||0)%4+1;S.xc[w]=(S.xc[w]||0)+1;c='xa_'+w+n;S.mail.push('ya_'+w+n)}S.sent[w]=(+S.sent[w]||0)+1;touch(w);await darken();place(['rin']);await play(c);S.hp=clamp(S.hp+18,0,100);return}
  const n=S.cnt[a.k]=(S.cnt[a.k]||0)+1;const b={...S};await play(a.s[(n-1)%a.s.length]);const q=[['學力','study'],['體能','body'],['表達','word']].filter(z=>S[z[1]]>b[z[1]]).map(z=>`${z[0]} +${S[z[1]]-b[z[1]]}`);if(S.yen!==b.yen)q.push(`零用錢 ${S.yen>b.yen?'+':''}${S.yen-b.yen}`);if(S.hp!==b.hp)q.push(`體力 ${S.hp>b.hp?'+':''}${S.hp-b.hp}`);if(q.length)toast(q.join('　'));return}}
/* 大學篇：一整章都沒有聯絡的人，會慢慢變遠 */
const touch=i=>{if(UN()){S.ct=S.ct||{};S.ct[i]=(S.ct[i]||0)+1}},DRIFT=5;
function drift(){const c=chOf(S.day);if(c===9)S.u0=[S.ask,S.carry];if(c===18){S.w0=[S.ask,S.carry];S.ct={};for(const i of N6)S.v[i]=Math.max(S.v[i],62);return}if(c<10||c===17)return;const all=c===15&&S.f.visited;for(const i of N6)if(!all&&!(S.ct&&S.ct[i]))S.v[i]=clamp(S.v[i]-DRIFT,0,100);S.ct={}}
const usable=(a,D)=>a.k==='chat'?!!D.t:a.k==='card'?S.yen>=100:a.k==='visit'?S.yen>=1000:!(a.hard&&S.hp<20);
function menu(x,D){return new Promise(async r=>{if(replay&&todo.length&&pos<goal){pos++;const k=took(todo.shift());return r(acts(x,D).find(a=>a.k===k)||acts(x,D)[0])}mark();const L=acts(x,D).filter(a=>a.k!=='chat'||D.t);if(pick){await null;const U=L.filter(a=>usable(a,D));return r(pick(U.map(a=>({...a,t:a.n}))))}
 $('vn').hidden=true;$('hub').hidden=false;hubOn=true;bars();$('hA').innerHTML='';$('hQ').textContent=WORK()?['上班的日子，要做什麼？','下班了。要去哪裡？','睡前，還有一點時間。'][x]:UN()?[NORTH()?'上課的時候，要做什麼？':'補習班的早上，要做什麼？','下午，要去哪裡？','睡前，還有一點時間。'][x]:D.sum&&x===0?'暑假的早上，要做什麼？':['上課的時候，要做什麼？',D.sum?'下午，要去哪裡？':'放學以後，要去哪裡？','睡前，還有一點時間。'][x];for(const a of L){const ok=usable(a,D),b=document.createElement('button');b.disabled=!ok;b.innerHTML=`<b>${a.n}</b><small>${ok?a.h:a.hard?'體力不夠，今天先休息':a.k==='card'||a.k==='visit'?'零用錢不夠':a.h}</small>`;b.onclick=()=>{Sfx.play('tap');$('hub').hidden=true;hubOn=false;took(a.k);r(a)};$('hA').append(b)}await lighten()})}

/* ===== 章末 ===== */
const LASTS={3:{mio:["澪的教室，在走廊的另一邊。", "澪的書，書名朝上了。", "澪說了一半的話。另一半，她請妳等一下。"],akane:["茜坐在跑道旁邊，按著碼錶。", "茜的笑話變少了。這是好事。", "茜說，她現在是在後面推的人。"],tsumugi:["紬的稿子，沒有寄出去。", "紬可以寫夜子的那一段了。", "紬還差一張同意書。她自己的。"],reina:["玲奈每天早上，走到隔壁教室的門口。", "玲奈的「歡迎光臨」，變成了門鈴。", "玲奈的零錢包上，縫了一隻貓。"],ruri:["琉璃數著茜的笑話。", "琉璃在每個房間，坐了十分鐘。", "琉璃有一個資料夾，叫做「御堂凜」。"],yoruko:["夜子在平衡桿的另一邊，等著。", "夜子把那四十秒，自己說完了。", "夜子伸出去的手，比誰都快。"]},4:{mio:["澪在海邊，看著南邊。", "二班的醫院，生意很好。", "澪走在妳的旁邊，說著妳不認識的人。"],akane:["茜走完了四百公尺。九分鐘。", "茜把拍的人，也一起寫上去了。", "茜跟夜子說好了，跑到前面，也會回頭。"],tsumugi:["紬把筆收了起來。有些故事，不是她的。", "紬從手帕開始寫夜子。", "紬好像知道，怎麼寫完那本書了。"],reina:["玲奈站在房屋仲介的窗戶前面。", "玲奈用自己的名字，寫了三千圓的事。", "玲奈想變成，會去教的人。"],ruri:["琉璃按下了那個鍵。", "琉璃睡得著了。機率，百分之七十。", "琉璃說，還有四百一十五個。可是，不急了。"],yoruko:["夜子在水裡，兩隻腳是一樣的。", "夜子說，那條手帕，她還滿得意的。", "夜子的番茄，長了蟲。她正在抗議。"]},5:{mio:["澪給了妳一顆空白的星星，又拿了回去。", "澪蓋住了筆記本上，學校的名字。", "澪什麼都知道。她只是，沒有說。"],akane:["茜的護具，拿掉了。", "茜學會了，對的話只說一次。", "茜每個星期三，還是會去復健中心。"],tsumugi:["紬的便當裡，有蛋殼。", "紬把一封舊的信，翻到背面，寫了新的日期。", "紬把自己的檯燈，送給了玲奈。"],reina:["玲奈有了一個可以大聲沖水的地方。", "玲奈的冰箱上，貼著妳的卡片。", "玲奈回了父親一張點菜單。「吃飽了」。"],ruri:["琉璃量了房間的回音。", "琉璃查到了妳的考科。她說，只是剛好。", "琉璃在等待輸入。"],yoruko:["夜子還留著那張值日表。", "夜子每個星期六，說故事給小學生聽。", "夜子聽見了妳慢的那一秒。"]},6:{mio:["澪說了「我不要」。", "澪的志願，是南海看護大學。", "澪在牆上，刻了一道不太直的線。"],akane:["茜包的飯糰，有一點鹹。", "茜每天，報告一件無關的事。", "茜跑步的時候，風從前面來了。"],tsumugi:["紬準備好了手帕。", "紬不知道自己喜歡吃什麼。現在，知道了一樣。", "紬寫到了自己的那一章。"],reina:["玲奈沒有用鍋子敲妳。", "玲奈煮了兩碗泡麵。漂亮的蛋，在妳的那一碗。", "玲奈說，那個鍋子要用三十年。"],ruri:["琉璃寫了四十七張卡片。匿名的。", "琉璃把那本簿子，交給了學妹。", "琉璃準備了七百天的「加油」。"],yoruko:["夜子問了妳，為什麼是北邊。", "夜子重新綁好了那根竹竿。", "夜子說，妳要是為了她的腳留下來，她才真的不原諒妳。"]},7:{mio:["澪買了一個藍色的行李箱。", "澪把那本日記，放回了櫃子的第三層。", "澪在最後一頁的後面，寫了一行字。"],akane:["茜跑完了最後的二十公尺。", "茜的一個早上，可以問七個問題。", "茜坐在夜子的旁邊，擠著坐。"],tsumugi:["紬在同意書上，簽了自己的名字。", "紬的書架上，空著一格。", "紬把那一行，寫下來了。沒有塗黑。"],reina:["玲奈和紬，共用一盞檯燈。", "玲奈的手，這一次來得及。", "玲奈把妳的圍裙，放在櫃子的最上層。"],ruri:["琉璃沒有刪掉任何一張照片。", "琉璃查過了。零點一秒。", "琉璃有一個檔案，標籤是「百分之兩百」。"],yoruko:["夜子跳了。五公分。", "夜子常常，忘記還沒有原諒妳。", "夜子下樓梯的時候，不再停下來了。"]},8:{mio:["南海看護大學，安寧看護學科。", "南海看護大學，安寧看護學科。袖口，平平的。", "南海看護大學，安寧看護學科。每天早上，說一次「早」。"],akane:["候補第三名，合格。運動防護。", "候補第三名，合格。她還是坐在長椅上，數二十秒。", "候補第三名，合格。跑在前面的時候，會回頭。"],tsumugi:["文學部。五百六十一頁，寄出去了。", "文學部。編輯說，想見面談談。", "文學部。書架上的那一格，還空著。她說，快了。"],reina:["法學部，獎學金全額。端麵，繼續。", "法學部，獎學金全額。早安，九百九十八次。", "法學部，獎學金全額。冰箱上，貼著六個人的明信片。"],ruri:["資訊與檔案管理。電車四十分鐘。", "資訊與檔案管理。群組的維護者。永久。", "資訊與檔案管理。資料夾「御堂凜」，唯讀。"],yoruko:["兒童教育。二次函數，和平分手。", "兒童教育。星期六的故事，還在繼續。", "兒童教育。左邊的那一側，已經被預約了。"]}};
const LAST3={mio:['澪看完了一本舊日記。最後一頁，她看了很久。','澪桌上的書，書名朝著上面了。','澪有一個想去的地方。她還沒有說。'],akane:['茜跟國一的自己說了，可以動了喔。','茜的新鞋，已經有一點髒了。她很得意。','茜說她想贏。說的時候，眼睛沒有閃開。'],tsumugi:['紬的口袋裡，有一條淡紫色的手帕。','紬把自己的名字，寫在了報名表上。','紬看見了妳站在海報前面。她沒有說。她在等。'],reina:['玲奈端著兩碗麵，走得又穩又快。','玲奈考了第十名。她說，這也是前十名。','玲奈的手很冰。可是，她先伸出來了。'],ruri:['琉璃的資料夾裡，不是零了。','琉璃把那十四秒的安靜，留在錄音裡。','琉璃的胸口，存了一張賀年卡。容量不明。'],yoruko:['夜子走完了十四階。','夜子下樓梯之前，停下來的時間，變短了。','夜子說，左邊那一側，今年開放預約。']};
const LAST2={mio:['澪在台上說話的時候，手裡握著紙星星。','澪有一件事，還沒有告訴妳。她說，先讓她一個人看一下。','澪不再只看妳的臉色了。她開始看很多人，看得很仔細。'],akane:['茜把「樓梯」那兩個字，留在紙上，沒有擦掉。','茜輸給了別人。隔天早上，她還是六點起床。','茜難過的時候，會來敲妳的窗戶。帶著兩支冰。'],tsumugi:['紬保管著一張鋼筆寫的紙。','紬問過了一個人。還有好幾個人要問。','紬的稿紙第一頁，換了一句新的獻詞。'],reina:['玲奈對父親說了一個字。她還沒有告訴任何人。','玲奈端拉麵，已經不會打翻了。','玲奈把冰分成兩半，說只是因為會融化。'],ruri:['琉璃的新資料夾，還是空的。','琉璃的資料夾，存進了第一段聲音。','琉璃說，四百一十七個人，一個一個來。'],yoruko:['夜子在右邊最下面的字上，畫了一條線。','夜子寫了一個「等」。她說，還不是「留」喔。','夜子說了「明年」。說完以後，自己嚇了一跳。']};
const LAST={mio:['澪說話的時候，還會先看妳的臉色。','澪開始會說「不是」和「我想」了。','澪說，凜搬不動的時候，她要第一個知道。'],akane:['茜總是很有精神。有精神得有一點用力。','茜早上六點半去拔草，回來的時候鞋子上都是泥巴。','茜跑到一半，會回頭看妳有沒有跟上。然後笑。'],tsumugi:['紬的筆記本，還是抱得很緊。','紬寫下來的字，塗黑的地方變少了。','紬把筆記本攤開來，放在妳看得見的地方。'],reina:['玲奈說她只是路過。每天都路過。','玲奈學會了用熨斗。燙壞了一條手帕。','玲奈的早安，已經不會結巴了。'],ruri:['琉璃在群組裡，只回「已讀」。','琉璃的資料夾裡，多了很多「沒有事」的檔案。','琉璃靠在妳的肩膀旁邊睡著，三十七分鐘，沒有設鬧鐘。'],yoruko:['夜子說「請等我」的時候，還像在開玩笑。','夜子走了一百零一步。她說，是數錯了。','夜子把女鬼的故事，說到了找到工作的那一天。']};
const LASTU=[{mio:["南邊的宿舍，看得見海。澪還在練習，走路的時候要看哪裡。", "澪說了三分鐘的話，沒有捏袖子。", "澪在很遠的地方，聽得見妳吸氣的聲音。"],akane:["茜練習了四百次貼布。", "茜會先問十一個問題。然後，才跑過去。", "茜在練習，不扶。口袋快要抓破了。"],tsumugi:["紬有五百六十一頁。她要從第一頁，重新寫。", "紬每天留下十一個字。不可以不要的那種。", "紬可能會再來問妳一次。「這一段，可以寫嗎。」"],reina:["玲奈的六法全書，兩公斤。可以當鍋子用。", "玲奈在課堂上，舉了手。", "玲奈用紅筆，圈了一個日子。三個月以前，就圈好了。"],ruri:["琉璃不喜歡那個圖表。", "琉璃學會了，自己把鬧鐘關掉。", "琉璃說，縱軸不應該是訊息數。"],yoruko:["夜子用溫柔的聲音念繪本。全班都在發抖。", "夜子的班級，走了三十分鐘，才走到廁所。", "夜子說，她沒事。妳覺得，她綁了兩張紙條。"]},{"mio": "澪說「我發燒了」。三十八度一。她先說了。", "akane": "茜把課本的第八章，看了好多次。", "tsumugi": "紬的第一頁，寫了十九次。", "reina": "玲奈把那張會搖的椅子，修好了。", "ruri": "琉璃拍了三張空椅子。因為，那也是今天。", "yoruko": "夜子走了四十步。以前，是一百步。"},{"mio": "澪的「沒事」，有時候是真的。那是新的味道。", "akane": "茜考過了急救員。救不了硬碟。", "tsumugi": "紬有七扇門要敲。沒有截止日期。", "reina": "玲奈說，要寫得更壞一點。", "ruri": "琉璃把死掉的硬碟，用毛巾包了起來。", "yoruko": "夜子從門口走到窗戶，九步。大家都在心裡數。"},{"mio": "澪寄了二十張，沒有字的海。", "akane": "茜在門口，站得了二十分鐘了。", "tsumugi": "紬每個星期一，報告寫了幾行。最少的一天，是負二行。", "reina": "玲奈敲門，是用踢的。", "ruri": "琉璃敲門的間隔，零點五秒。", "yoruko": "夜子回來了。她說，她又沒有出門。"},{"mio": "澪的桌曆上，沒有打電話的那天，海是空的。", "akane": "茜貼反了一次貼布。下次，會先畫箭頭。", "tsumugi": "紬把「然後」刪掉了。一千兩百個。", "reina": "玲奈的星期天，換成了紅筆。", "ruri": "琉璃的圖表，衝到了紙的外面。", "yoruko": "夜子在轉角，看得見大家的背影。"},{"mio": "澪推輪椅推得很穩。妳看了十五分鐘。", "akane": "茜的椅子，是藍色的，矮矮的。跟跑道的視線一樣高。", "tsumugi": "紬的書堆旁邊，有一張沒有放書的凳子。", "reina": "玲奈有兩個一樣的杯子。今天，兩個都濕了。", "ruri": "琉璃坐在很遠的瀑布聲中間，修好別人的聲音。", "yoruko": "夜子說故事的時候，跑走的孩子會自己跑回來。"},{"mio": "澪留在南邊。窗戶看得見海的病房。", "akane": "茜，田徑協會。薪水超少。她高興得不得了。", "tsumugi": "紬還差一章。那一章，不是她一個人的。", "reina": "玲奈差六分。明年，她會多拿六十分。", "ruri": "琉璃，公文書館，錄音資料課。不剪。", "yoruko": "夜子，一個星期，要上五天鬼的班。"},{"mio": "澪寫了七行。第一行，不是從妳開始的。", "akane": "茜寫了四頁，擠成一頁。最後一行，是風。", "tsumugi": "紬找到了書名。它是自己走過來的。", "reina": "玲奈說了，她要搬家。第五個房間。窗戶外面有一棵樹。", "ruri": "琉璃的那一頁，是一串數字。只有七個人看得懂。", "yoruko": "夜子要走樓梯上來。她說，不要下來。"},{"mio": "安寧病房，五樓。關燈以前，會走一圈。", "akane": "藍色的小凳子。離終點線，二十公尺。", "tsumugi": "舊書店。右邊的小凳子上，坐著一個國中生。", "reina": "司法考試，倒數九十七天。貓眼的外面，有人。", "ruri": "公文書館，第八天。十四秒，不剪。", "yoruko": "星期四，小兒科，鬼的上班日。"},{"mio": "澪在巡房。椅子，請妳幫她顧著。", "akane": "茜的手機，被放在番茄旁邊。她覺得很光榮。", "tsumugi": "紬說，把主詞換成那個人，念一次。", "reina": "玲奈考上了。多了六十一分。", "ruri": "琉璃把文章更新了一行。給會看到最後的人。", "yoruko": "夜子吃了三份炸豬排。"},{"mio": "澪的腰，三。", "akane": "茜的膝蓋，零。久違的零。", "tsumugi": "紬的手腕，四。", "reina": "玲奈的名牌，在事務所門口的最下面。", "ruri": "琉璃的肩膀，六。", "yoruko": "夜子說，發抖，也站在那裡，很帥。"},{"mio": "澪每個月休兩天。那兩天，不當讓人安心的人。", "akane": "茜的店，毛巾只有四十條。折了八十二次。", "tsumugi": "紬不寫的時候，也不是空的。", "reina": "玲奈睡覺會磨牙。", "ruri": "琉璃有四十年前的嬰兒的哭聲。", "yoruko": "夜子聽見「可是」，就罰一顆番茄。"},{"mio": "澪問，誰來開門呢。", "akane": "茜的醬油瓶裡，有三萬二。", "tsumugi": "紬在大紙的中間，寫了四個字。", "reina": "玲奈的爸爸，從洗杯子開始。", "ruri": "琉璃存了第四百一十八號的聲音。", "yoruko": "夜子走完了一百零九階。腳，八。心情，零。"},{"mio": "窗戶，都關好了。", "akane": "還有二十秒。", "tsumugi": "第三本，還沒有名字。", "reina": "兩個一樣的杯子。", "ruri": "第十四秒，有人打嗝。", "yoruko": "今天，換她在前面等。"}];
const TL=[56,61,66,70,74,77,80,82,84,85,...Array(40).fill(76)],TH=[70,75,80,84,87,90,92,94,95,96,...Array(40).fill(101)];
function chapterEnd(e){playing=false;busy=0;chatEnd();sfx=e>17?'w':e>8?'c':'s';const last=e===CHS.length-1,hsEnd=e===8,C=CHS[e],ask=S.ask-S.b0[0],carry=S.carry-S.b0[1],f=S.f;f['done'+(e+1)]=1;S.at=Date.now();ls.set('-auto',S);ls.set('-ch'+(e+1),S);
 const rin=[[carry>ask?'這一個月，凜又扛了不少東西。袖子被澪拉住過好幾次。':ask>=9?'凜開口之前，會先看看旁邊。大家都發現了。':'凜走得比以前慢一點。有時候快，有時候，會想起來要等。',f.pres_all?'社長：御堂凜。備註：副社長，白瀨澪，自願。':f.pres_two?'規則第一條：社長不得單獨作業。違反者，請吃拉麵。':'社長那一格的字，寫得比平常小，旁邊留了位置。','關於山上的舊校舍，'+(f.say_keep?'妳說過，有些地方想留下來。':f.say_tear?'妳說過，欄杆一根都不要留。':'妳說過，要先回去問大家。')],
  [carry>ask?'凜還是常常跑到大家的前面去。跑到一半，會停下來看看後面。':ask>=8?'三比三的時候，凜沒有急著數票。':'凜還不知道答案。她第一次，沒有因為不知道而覺得丟臉。',f.talk_keep?'在理事面前，妳請他們留下一個小小的地方。':f.talk_tear?'在理事面前，妳說，請讓我們自己來拆。':'在理事面前，妳要的是時間。','那張大紙上，妳的名字寫在「'+(f.mark_keep?'留':f.mark_tear?'拆':'等')+'」。投票延到了明年春天。'],
  [carry>ask?'凜還是會先跑出去。可是現在，有六個人知道怎麼拉住她。':ask>=8?'凜學會了先問。也學會了，問完以後，自己說。':'凜說完自己的那一句以後，轉過了頭。',f.turn?'在那個樓梯上，妳轉過身，看見了她。':f.behind?'在那個樓梯上，妳走在她的後面，一直看著。':'在那個樓梯上，她拉住了妳的袖子。',f.b_keep?'舊校舍留下了鐘塔、保健室和三間牢房。七號牢房在裡面。':f.b_tear?'舊校舍會全部拆掉。在那之前，有一年的時間，可以把它看完。':'舊校舍留下了鐘塔。其他的，有半年的時間記錄下來。'],
  ['凜跟茜、琉璃同班。左邊很吵，右邊很安靜。',f.looked_left?'那一天，妳停下來，先看了左邊。':f.mio_first?'那一天，妳還沒有說完，澪就已經在跑了。':'那一天，琉璃拉著妳，一階一階地往下走。',f.pamphlet||f.north2?'妳的書包裡，多了一本薄薄的簡介。':'妳還沒有跟任何人說，那個北邊的城市。'],
  ['十一秒的影片，兩萬個人看過。那一篇文章，三千個人看完了。',f.sign_rin?'文章的最下面，也有妳的名字。':'文章的最下面，只有一個名字。她說，這樣就好。','四百一十七個人裡面，有兩個人，通了兩小時四十分的電話。'],
  ['玲奈的房間，四個半榻榻米。電車經過的時候，會搖。',f.hide_north?'妳請玲奈，先不要告訴澪。她說，那是妳欠澪的。':'玲奈看見了那本簡介。她說，換妳了。','再過三個星期，就是三年級了。'],
  ['妳們兩個，都說了自己想要什麼。',f.why_school?'妳想去北邊，因為那裡有人在教，怎麼問問題。':f.why_unknown?'妳想去北邊，看看什麼都不是的時候，自己是什麼樣子。':'妳想去北邊，因為雪。沒有別的理由。','北方大學，和南海看護大學。中間，隔著一整個國家。'],
  ['新的校舍，叫做「'+(f.name_wait?'等一下館':f.name_who?'還有誰館':'早安館')+'」。木牌，有一點點歪。','鳥籠會的鑰匙，交給了水野。暖爐，要踢三下。','下一個十一月二十九日，大家在各自的地方，也要吃咖哩。說好了。'],
  ['結局：「'+FIN[f.fin||'seven']+'」',f.sp_wrong?'畢業典禮上，妳說，跑得很快的時候，請回頭看一下。':f.sp_ask?'畢業典禮上，妳說，不知道的時候，請去找會跟妳一起想的人。':'畢業典禮上，妳請大家，看一下旁邊的人。','看過的結局：'+Object.keys(ls.get('-fin')||{}).length+'／4'],
  f.failed?['重考班，第十七號。桌子前面，貼著一張「D」，和一百四十二顆拆開來的星星。',f.nk_told?'被問到念哪裡的時候，妳說了「我是重考生」。說得很順。':'被問到念哪裡的時候，妳還在練習，要怎麼回答。','十二月二十八日，'+(f.name_wait?'等一下館':f.name_who?'還有誰館':'早安館')+'見。妳是，等大家回來的那個人。']:['北方大學，教育學部。附屬小學校的桌子底下，有兩個人。',f.nk_told?'冬木知道照片裡，左邊數來第七個人的事。':f.nk_hide?'冬木問過，妳以前是什麼樣的人。那個問題，妳還欠著。':'冬木說，慢慢說就好。她不趕時間。','十二月二十八日。手心的字糊掉了，可是，筆記本上還有。'],
  f.failed?['第二次的考場。醬油瓶倒了，手機掉進水槽。合格。',f.y_awake?'半夜，有一盞小小的燈，陪另一盞亮了一個多小時。':'夜子說，下次。她沒有說，不要。','紅色的行李箱，紅色的圍巾。晚一年的春天。']:['小望說話了。這一年最大的聲音，是在找她的聲音。',f.y_awake?'半夜，有一盞小小的燈，陪另一盞亮了一個多小時。':'夜子說，下次。她沒有說，不要。','第八種雪，不是下的。是空氣自己結冰了。'],
  ['小陸問，打人的人，可以再來上學嗎。黑板上，還留著空白。',f.ok_mio?'澪自己寫了一行，寄給紬。':'澪說了「沒關係」。有一個小小的東西，還卡在妳的耳朵裡。','夜子把那份同意書還了回來。兩個格子，都是空的。'],
  ['每個星期三，晚上八點。響三聲，掛斷。',f.y_knock?'一月的那扇門，有人從裡面，輕輕地碰了一下。':'一月的那扇門，窗簾開了一條縫。','新的規則。走自己的速度，在轉角停下來。'],
  ['六十三天，零則。沒有人做錯事。',f.first_rin?'晚上九點十七分，妳說了「早」。':f.first_two?'晚上九點十七分，兩個人，同時說了「早」。':'最後，是鬼先開口的。',f.rule_lamp?'新的規則：沒有人來的時候，也要開著燈。':f.rule_word?'新的規則：可以只說一個字。':'規則沒有改。停下來的時候，誰發現了，誰就去敲門。'],
  ['二千三百公里，三十個小時，六張椅子。','沒有一張，是妳幫忙搬的。大家，都好好地坐著。','老師的回家作業，寫好了。妳只是，想她們了。'],
  [f.wait10?'第一堂課，妳等了十秒。黑板上，有十一個答案。':'第一堂課，黑板上，有十一個答案。妳只預想了三個。',f.job_north?'妳說，想留在北邊，那張桌子底下。':f.job_home?'妳說，想站在那個樓梯的上面，說「早」。':'妳說，還沒有要選。說的時候，沒有在怕。','藍色的筆記本，要一個人去旅行了。'],
  ['最後一章，七頁，七種字。',f.last_wait?'妳的那一頁，寫著「等一下」。':f.last_names?'妳的那一頁，寫著六個人的名字，和早餐。':'妳的那一頁，寫著「早」。','四月八日，早上，八點十五分。那個樓梯的上面。'],
  ['結局：「'+(EPN[f.ep]||'')+'」',f.book_no?'《鳥籠裡的開學日》，手稿，圖書室第四十四號。':'《鳥籠裡的開學日》，第一刷。','看過的大學篇結局：'+Object.keys(ls.get('-ep')||{}).length+'／5'],
  ['黑板上的字，後面多了三個字。「見習中」。','夜子說，那是妳的樓梯。所以，她在轉角等。','四把椅子，加上三支立在椅子上的手機。全員，出席。'],
  ['茜舉起了手。整個體育場，都在嘆氣。','「有沒有錯，跟有沒有做對，是兩件事。」玲奈說。','藍色的小凳子，放在一間小小的店的正中間。'],
  ['三十天。六個枕頭，高度都不一樣。','澪在防波堤上，又聽見了。','紬的第二本，第一行。「有一個人，走路的時候，只踩白色的磚塊。」'],
  ['校長說，還不完，真好。',f.k_keep?'妳說，想讓那棟房子，再等一下別人。':f.k_let?'妳說，拆掉也可以。可是，先問它，還有沒有想做的事。':'妳說，不知道。說完，六個人都笑了。',f.w_live?'妳要回來，每天開門。':'妳每個月，回來兩次。門，不是只有妳會開。'],
  ['結局：「'+(WEN[f.we]||'')+'」','「凜。」夜子說。舌頭碰到上面，就結束了的一個字。','看過的社會人篇結局：'+Object.keys(ls.get('-we')||{}).length+'／4']][e],T=[LAST,LAST2,LAST3][e]||LASTS[e]||LASTU[e-9];
 $('eC').textContent=hsEnd?'高中篇　完':e===17?'大學篇　完':last?'社會人篇　完':(e>17?'社會人篇　':e>8?'大學篇　':'高中篇　')+C.n+'　完';$('eN').textContent=C.t;$('eB').innerHTML=rin.map(q=>`<p>${q}</p>`).join('')+`<ul>${N6.map(i=>`<li><b style="color:${TINT[i]}">${NAME[i]}</b>${typeof T[i]==='string'?T[i]+(S.v[i]<TL[e]?'<small>……最近，比較少聯絡。</small>':''):T[i][S.v[i]<TL[e]?0:S.v[i]<TH[e]?1:2]}</li>`).join('')}</ul>`;
 if(e===17){const U=['rin',...N6].map(i=>[i,i==='rin'?f.ep!=='alone':S.v[i]>=NEAR+6]),d=document.createElement('div');d.innerHTML='<p style="margin-top:12px"><b>後記</b></p><div class="pkL">'+U.map(([i,o])=>`<button data-ap="${i}" ${o?'':'disabled'}>${o?NAME[i]:'？？？'}</button>`).join('')+'</div>';$('eB').append(d);d.querySelectorAll('[data-ap]').forEach(b=>b.onclick=async()=>{Sfx.play('tap');$('end').hidden=true;busy=1;try{await darken();sfx='c';await play('ap_'+b.dataset.ap);await darken();chapterEnd(17)}catch(q){if(!(q instanceof Stop))console.error(q)}})}
 if(last){const d=document.createElement('div');d.innerHTML='<p style="margin-top:12px"><b>後記</b></p><div class="pkL"><button data-ap="we_rin">凜，三十歲</button><button data-ap="we_last">群組</button></div>';$('eB').append(d);d.querySelectorAll('[data-ap]').forEach(b=>b.onclick=async()=>{Sfx.play('tap');$('end').hidden=true;busy=1;try{await darken();sfx='w';if(b.dataset.ap==='we_last'){setStage('newhall','night');place(['rin'])}await play(b.dataset.ap);chatEnd();await darken();chapterEnd(e)}catch(q){if(!(q instanceof Stop))console.error(q)}})}
 $('eM').textContent=hsEnd?'高中篇到這裡結束。接下來，是大學篇。':e===17?'大學篇到這裡結束。接下來，是社會人篇。':last?'七個人的故事，到這裡結束。謝謝妳，等她們。':'';$('eGo').hidden=last;if(!last)$('eGo').textContent=(hsEnd?'大學篇　':e===17?'社會人篇　':'繼續')+CHS[e+1].n;$('eH').className='bt '+(last?'r':'g');$('end').hidden=false;$('hub').hidden=$('vn').hidden=true;setStage(hsEnd?'gate':last||e===17||e===21?'newhall':e>17?'apt':e>9?(NORTH()?'dorm':'room'):e>8||e===7?'newhall':'club','eve');place(['rin',...N6]);unstage();dark=true;lighten();Sfx.bgm('heart')}

/* ===== 匯入本篇 ===== */
const SRC=[['birdcage-month-v1','三十天版'],['birdcage-days-demo-v1','七天版'],['birdcage-first-day-v1','本篇']],ENDN={E1:'一個人的正義',E2:'學校見',E3:'小雪落在掌心',E5:'終點線',E6:'沒有句點的信',E7:'三句話',E8:'真的嗎？',E9:'後半段的旋律',E10:'七個人的開學典禮',E11:'粉筆寫下的「騙人」',E12:'溫柔的遺忘',E13:'五十三封信',E14:'最後一個謊'};
const OPEN={E1:'op_alone',E2:'op_see',E3:'op_one',E5:'op_one',E6:'op_one',E7:'op_one',E8:'op_one',E9:'op_one',E10:'op_true',E11:'op_rin',E12:'op_forget',E13:'op_true',E14:'op_mio'},ONE={E3:'mio',E5:'akane',E6:'tsumugi',E7:'reina',E8:'ruri',E9:'yoruko'};
const raw=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
function sources(){const L=[];for(const [k,n] of SRC){const e=raw(k+'-end');if(!e)continue;const E=Object.keys(e).filter(q=>ENDN[q]);if(!E.length)continue;let best=raw(k+'-auto');if(!best)for(let i=1;i<=100;i++){const s=raw(k+'-s'+i);if(s&&(!best||(s.at||0)>(best.at||0)))best=s}L.push({n,e:E,v:best&&best.v||{},f:best&&best.f?Object.keys(best.f):[]})}return L}
function decode(t){try{const m=String(t).trim().match(/^BC1\.([A-Za-z0-9+/=]+)$/);if(!m)return null;const o=JSON.parse(atob(m[1])),e=(o.e||[]).filter(q=>ENDN[q]);if(!e.length)return null;const v={};for(const i of N6)if(typeof(o.v||{})[i]==='number'&&isFinite(o.v[i]))v[i]=clamp(o.v[i],0,100);return{n:'匯入碼',e,v,f:Array.isArray(o.f)?o.f.filter(q=>/^\w{1,24}$/.test(q)):[]}}catch(e){return null}}
function begin(src,k){replay=false;S=fresh();if(src){S.op=OPEN[k];if(k==='E13')S.f.i_letters=1;S.one=ONE[k]||'mio';S.from=src.n+'・'+ENDN[k];for(const i of N6){const v=src.v[i];S.v[i]=Math.round(30+.35*(typeof v==='number'?v:43))}if(ONE[k])S.v[ONE[k]]=Math.min(72,S.v[ONE[k]]+6);for(const q of ['bowl_rei','roster_bad','solo','fever'])if(src.f.includes(q))S.f['i_'+q]=1}$('bk').hidden=true;$('title').hidden=true;$('end').hidden=true;log=[];go()}
function start(){const L=sources();book('從哪裡開始',`<p class="hint">可以接著本篇走到的結局。大家對凜的信任，會跟著一起過來。</p>${L.map((s,i)=>`<h4>${s.n}</h4><div class="pkL">${s.e.map(k=>`<button data-s="${i}" data-k="${k}">${ENDN[k]}</button>`).join('')}</div>`).join('')||'<p class="hint">這個瀏覽器裡，沒有找到本篇的結局紀錄。</p>'}<h4>用匯入碼</h4><p class="hint">在本篇的「結局收藏」可以複製匯入碼，貼到這裡。</p><div class="cd"><input id="cdI" aria-label="匯入碼" placeholder="BC1.…" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="bt" id="cdB">讀取</button></div><div id="cdL"></div><h4>不匯入</h4><button class="bt g" id="stN" style="width:100%">從統一的數值開始</button>`);
 const wire=(q,arr)=>q.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>begin(arr[+b.dataset.s],b.dataset.k));wire($('bkB'),L);$('stN').onclick=()=>begin();$('cdB').onclick=()=>{const o=decode($('cdI').value);if(!o){$('cdL').innerHTML='<p class="hint" role="alert" style="color:#b3273c;margin-top:10px">這個匯入碼讀不出來。請從本篇重新複製一次，要包含開頭的「BC1.」。</p>';return}$('cdL').innerHTML=`<div class="pkL" style="margin-top:10px">${o.e.map(k=>`<button data-s="0" data-k="${k}">${ENDN[k]}</button>`).join('')}</div>`;wire($('cdL'),[o])}}

/* ===== 面板 ===== */
function toast(s,ms=2800){const d=document.createElement('div');d.textContent=s;$('toast').append(d);setTimeout(()=>d.remove(),ms)}
function book(t,h){$('bkT').textContent=t;$('bkB').innerHTML=h;$('bk').hidden=false;$('bkB').scrollTop=0}$('bkX').onclick=()=>{$('bk').hidden=true};
const row=(n,id)=>`<div class="sl vl"><span>${n}</span><button class="sw" role="switch" id="${id}" aria-label="${n}"><i></i><em></em></button><input class="vr" type="range" min="0" max="100" id="${id}V" aria-label="${n}的大小"><output id="${id}N"></output></div>`;
function settings(){book('設定',row('音樂','mM')+row('音效','mS')+Perf.row()+(playing?'<div class="rw"><button class="bt" id="mT">回標題畫面</button></div>':''));const w=(id,get,set,vol,sv)=>{const b=$(id),r=$(id+'V'),show=()=>{const v=get(),n=vol();b.setAttribute('aria-checked',v);b.lastChild.textContent=v?'開':'關';r.value=n;r.style.setProperty('--p',n+'%');r.classList.toggle('off',!v);$(id+'N').textContent=n;ls.set('-snd',{m:Sfx.music,s:Sfx.sfx,mv:Sfx.musicVol,sv:Sfx.sfxVol})};b.onclick=()=>{set(!get());show();Sfx.play('tap')};r.oninput=()=>{const n=+r.value;sv(n);if(get()!==n>0)set(n>0);show()};show()};w('mM',()=>Sfx.music,v=>Sfx.setMusic(v),()=>Sfx.musicVol,v=>Sfx.setMusicVol(v));w('mS',()=>Sfx.sfx,v=>Sfx.setSfx(v),()=>Sfx.sfxVol,v=>Sfx.setSfxVol(v));if($('mT'))$('mT').onclick=title}
const PER=10,SLOTS=50;let svP=0,svM='s';const lab=s=>`${DAYS[Math.min(s.day,DAYS.length-1)].d}<small>${s.from||'不匯入'}　遊玩 ${Math.floor(s.t/60)} 分</small>`;
function saves(m){const on=canSave();if(m)svM=m;if(!on)svM='l';let arm=null;const sure=(e,q,f)=>{if(arm===e)return f();if(arm)arm.classList.remove('arm');arm=e;e.classList.add('arm');e.dataset.q=q;Sfx.play('tap')};
 book(on?'存檔與讀檔':'讀取存檔',(on?`<div class="svm"><button class="tab${svM==='s'?' on':''}" data-m="s">儲存</button><button class="tab${svM==='l'?' on':''}" data-m="l">讀取</button></div>`:'')+`<div class="svp">${[0,1,2,3,4].map(i=>`<button class="tab${i===svP?' on':''}" data-p="${i}">${i*PER+1}–${(i+1)*PER}</button>`).join('')}</div><div class="svg">${Array.from({length:PER},(_,i)=>{const n=svP*PER+i+1,s=ls.get('-s'+n);return`<div class="sv${s?'':' em'}" data-n="${n}"><button class="go" ${!s&&svM==='l'?'disabled':''}><b class="no">${n}</b><span class="in">${s?lab(s):'空白'}</span></button>${s?`<button class="rm" aria-label="刪除 ${n}">刪除</button>`:''}</div>`}).join('')}</div>`);
 const B=$('bkB');B.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>saves(b.dataset.m));B.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{svP=+b.dataset.p;saves()});B.querySelectorAll('.sv').forEach(d=>{const n=d.dataset.n,g=d.querySelector('.go'),rm=d.querySelector('.rm'),put=()=>{toast(ls.set('-s'+n,snap())?`已儲存到第 ${n} 格`:'這個瀏覽器無法儲存');saves()},get=()=>load(ls.get('-s'+n));g.onclick=()=>svM==='s'?rm?sure(g,'再點一次覆蓋',put):put():on?sure(g,'再點一次讀取',get):get();if(rm)rm.onclick=()=>sure(rm,'確定？',()=>{ls.del('-s'+n);saves()})})}
function load(s){if(!s)return;runId++;{const f=tap;tap=null;f&&f()}chatEnd();S=Object.assign(fresh(),JSON.parse(JSON.stringify(s)));replay=Array.isArray(s.rp);todo=replay?[...s.rp]:[];goal=s.pos||0;delete S.rp;delete S.pos;sfx=OUT();auto=false;$('vAuto').classList.remove('on');setSkip(false);$('chL').style.paddingBottom='';$('bk').hidden=$('title').hidden=$('end').hidden=true;$('hub').hidden=$('vn').hidden=true;hubOn=false;$('ch').innerHTML='';log=[];if(S.day>=DAYS.length)return chapterEnd(CHS.length-1);go()}
let tMode=true;function title(){runId++;replay=false;{const f=tap;tap=null;f&&f()}$('inter').classList.remove('on');playing=false;tMode=true;chatEnd();sfx='s';hubOn=false;$('ch').innerHTML='';for(const i of ['bk','end','hub','vn','pz'])$(i).hidden=true;$('fade').classList.remove('on');dark=false;$('title').hidden=false;$('tCont').hidden=!ls.get('-auto');$('tNew').className='bt '+($('tCont').hidden?'r':'g');unstage();setStage('gate','eve');place(['rin',...N6]);snapCam=true;Sfx.bgm('title')}
$('bSave').onclick=$('vSv').onclick=()=>saves('s');$('tLoad').onclick=()=>saves('l');$('bSet').onclick=$('tSet').onclick=$('vSet').onclick=settings;$('tNew').onclick=()=>{Sfx.init();start()};$('tCont').onclick=()=>{Sfx.init();load(ls.get('-auto'))};$('eH').onclick=title;$('eGo').onclick=()=>{$('end').hidden=true;go()};$('eAg').onclick=()=>{$('end').hidden=true;title();start()};
addEventListener('pointerdown',()=>Sfx.init(),{once:true});

/* ===== 迴圈 ===== */
function step(dt){T+=dt;if(playing)S.t+=dt;for(const i of crew)A[key(i)]&&A[key(i)].c.update(dt);tickPT(dt);camera(dt)}
function draw(){ren.setClearColor(0x121a30,1);ren.clear();ren.render(scene,cam);dimM.opacity+=((cast.length?.3:0)-dimM.opacity)*.2;todM.color.set(setK.startsWith('fest')?'#ffe2cc':setK==='xmas'?'#ffe6cf':TODC[tod]);ren.render(todS,dimC);if(dimM.opacity>.01)ren.render(dimS,dimC);if(cast.length){ren.clearDepth();ren.render(pS,pC)}}
let last=0,stop=false;function loop(n){requestAnimationFrame(loop);if(stop||!Perf.due(n,cam))return;const dt=Math.min(.05,(n-last)/1000||.016);last=n;step(dt);draw()}
{const q=ls.get('-snd')||{};if(typeof q.mv==='number')Sfx.setMusicVol(q.mv);if(typeof q.sv==='number')Sfx.setSfxVol(q.sv);if(q.m===false)Sfx.setMusic(false);if(q.s===false)Sfx.setSfx(false)}
resize();title();$('tMsg').textContent='走出去之後，要怎麼繼續過日子？';for(const i of ['tNew','tLoad','tSet'])$(i).disabled=false;requestAnimationFrame(loop);
return{dress(v){sfx=v},get S(){return S},CHS,chOf,boards,timing,tune,count,ACTS,SUMS,UNI,JOB,PC,RE,set S(v){S=v},SC,DAYS,ACT1,ACT2,A,fresh,begin,load,play,title,decode,sources,step,draw,setStage,place,stage,unstage,hub,chapterEnd,Sets,set fast(v){fast=v},set pick(f){pick=f},set stop(v){stop=v},test,plan,lighten}})();
