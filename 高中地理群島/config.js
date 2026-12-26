/* ===== 網站設定（老師只需要改這個檔案） ===== */

/* 成績接收網址：把 Apps Script 部署後得到、結尾是 /exec 的網址貼在兩個引號中間 */
const SCORE_URL = 'https://script.google.com/macros/s/AKfycbyU_NCFVaqp5cAjvxMXCF9neeb-v9LVKJfNLAyaX4_s3ZQ4FG3Vmv2zfDjfZ5ekvWb2NA/exec';

/* 入口首頁的標題與說明 */
const SITE_TITLE = '高中地理群島';
const SITE_INTRO = '選一座島出發，填班級、座號、姓名就能玩。每座島共用同一組資料，填一次就好。';

/* 探究與寫作網址：「探究與寫作」Apps Script 的網址（結尾是 /exec）。留空時，首頁不會顯示這兩個連結 */
const WRITE_URL = 'https://script.google.com/macros/s/AKfycbxp66cygeZaQZ1BjBjiHr1Km6PUuGW11CAm9-x0x90TDch_VQFbV146fnTfGZKAX2A4/exec';

/* 入口首頁下方的連結。要新增一個，就複製一整行再改文字和網址 */
const LINKS = [
  ...(WRITE_URL ? [
  { group: '探究與寫作', name: '地理探究起步站', note: '不知道怎麼開始？從找方向、定題目到收集和分析資料，一步一步完成探究', url: WRITE_URL + '?app=inquiry' },
  { group: '探究與寫作', name: '小論文起稿室', note: '依比賽架構自己寫，自動排引註格式、檢查扣分項目、下載 Word 檔', url: WRITE_URL + '?app=essay' }
  ] : []),
  { group: '講義與大考練習', name: '高中地理學習網', note: '必修地理三冊講義，111–115 學測與分科地理題依章節練習', url: 'https://script.google.com/macros/s/AKfycbxt6UMvx_4ue51Tb_8LWnSswvsnDI4SAsTLQpdiZh2HNmJ8LWuALTUto49Gdo5YJRKUFg/exec' },
  { group: '講義與大考練習', name: '學測社會練習站', note: '學測社會科線上練習', url: 'https://script.google.com/macros/s/AKfycbytk0ZrH4sF0IGfm54dUY1RiC8loOVSROfJI6TJsGmEJ93N9FHW0Fb2hkr40lyovFdT/exec' },
  { group: '講義與大考練習', name: '地形系統練習站', note: '地形單元練習，作答後立即看解析', url: 'https://claude.ai/artifact/RhUjwtFph221Q2HuPAQJJb' },
  { group: '講義與大考練習', name: '國中會考練習站', note: '111–115 年會考五科試題，不用登入就能練習', url: 'https://script.google.com/macros/s/AKfycbzoAtfhmRJzytTIJmNIsN57gdGFx0NO6sEFZG39NPsJidFytAX4qUv6O4HGcmHLW5_8Nw/exec' },
  { group: '地理 RPG', name: '竹塹探險記', note: '走遍新竹縣市，共 16 關', url: 'https://script.google.com/macros/s/AKfycbxlMZAmgkhOwWNLv8VRU_pYE9-iuCEuG_Mo5PNCeSHiz1tYAeHdvAMLdgI8_C5NOOMR/exec?game=rpg' },
  { group: '地理 RPG', name: '台中大冒險', note: '台中市 29 區，一區一關', url: 'https://script.google.com/macros/s/AKfycbxlMZAmgkhOwWNLv8VRU_pYE9-iuCEuG_Mo5PNCeSHiz1tYAeHdvAMLdgI8_C5NOOMR/exec?game=taichung' },
  { group: '地理 RPG', name: '台灣大冒險', note: '22 個縣市，澎湖、金門、馬祖走海路', url: 'https://script.google.com/macros/s/AKfycbxlMZAmgkhOwWNLv8VRU_pYE9-iuCEuG_Mo5PNCeSHiz1tYAeHdvAMLdgI8_C5NOOMR/exec?game=taiwan' },
  { group: '地理 RPG', name: '竹塹開墾記', note: '新竹歷史角色扮演，不用登入就能玩', url: 'https://script.google.com/macros/s/AKfycbyWlEVXL2xStxTQugt81ogh9SM-Xj4ozkRU_l-z8Ntz8xN_87zxvaYLqopvMPGVskx5Rw/exec' },
  { group: '地理 RPG', name: '竹塹群俠傳', note: '新竹武俠開放世界，用舊地名走遍 19 處，不用登入就能玩', url: 'https://script.google.com/macros/s/AKfycbwAKTlAV6VF7q95c3fKY9HT1MxJgJ_Yti9oVokELov4_eTxjxBJuk0BvuVFdVSp56TK/exec' },
  { group: '地理 RPG', name: '風城走闖', note: '新竹舊城 3D 開放世界，附 11 張地方史卡片，不用登入就能玩', url: 'https://script.google.com/macros/s/AKfycbwq_iz4AayNEk6-3LpV2_BojJt5qPIx128O5pNWEc14Dg1A_8SuU4y15IiQy_mVCeyO/exec' },
  { group: '新竹學研究', name: '新竹學網站', note: '看短片、拉時光軸、讀碩論，前兩頁可以寫下想法交給老師', url: 'https://script.google.com/macros/s/AKfycbyPOGZwMgcmYk4x8uXQtZknRpufIpvJREpCscujzjxqgUy9-Nb8LD0f4dPLkmAeDCWB/exec' },
  { group: '新竹學研究', name: '新竹飲食的四道屏蔽', note: '碩士論文互動導讀：移開四道屏蔽，看城市標籤如何形成', url: 'https://claude.ai/artifact/HPwLcaKragAq89YTLQicNU' },
  { group: '新竹學研究', name: '竹塹時光軸', note: '拉動年代看新竹三百年，內含動畫〈新竹怎麼長大〉和 17 集短片〈巷子裡的新竹〉', url: 'https://claude.ai/artifact/PsFwqbSSGywEYMva72YfQX' },
  { group: '新竹學研究', name: '新竹十六區之歌', note: '新竹縣市 16 個鄉鎮市區，一區一首原創歌曲和動畫 MV', url: 'mv/' },
  { group: '閱讀', name: '我的閱讀心得', note: '老師讀完的書，一本一篇心得和照片', url: 'https://script.google.com/macros/s/AKfycbwALc_0-qYFX4QSTE6V-Il2Q1G0lLxJgjJgzln2xcMq0rMx5ENnTGxrFZTgMNmo9dHZ/exec' }
];
