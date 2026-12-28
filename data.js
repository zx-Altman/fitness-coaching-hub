// 训练教练台 · 数据文件（由教练 Claude 维护，推送后手机刷新即最新）
// 版本号与 index.html 中 data.js?v= 同步修改，用于绕过浏览器缓存
const FIT_DATA = {

  // ===== 肌群定义与每周容量参考区间（组/周，按主肌群计） =====
  muscles: [
    { id: "chest",     label: "胸",   range: [10, 20] },
    { id: "back",      label: "背",   range: [10, 20] },
    { id: "shoulders", label: "肩",   range: [8, 16] },
    { id: "biceps",    label: "二头", range: [6, 12] },
    { id: "triceps",   label: "三头", range: [6, 12] },
    { id: "legs",      label: "腿",   range: [12, 20] },
    { id: "core",      label: "核心", range: [3, 8] }
  ],

  // ===== 动作库（unit: 重量录入口径） =====
  exercises: [
    { id: "smith_incline", name: "史密斯上斜卧推", equip: "史密斯", unit: "kg/边", primary: "chest", secondary: ["肩(前束)", "三头"],
      cues: ["斗牛犬握法+护腕：杠压在掌根正上方，手腕中立", "肩胛后缩下沉，上背贴实凳面", "杠落到锁骨下方（上胸），小臂垂直地面", "推起不锁肘，顶峰挤压1秒"] },
    { id: "db_incline_press", name: "上斜哑铃卧推", equip: "哑铃", unit: "kg/只", primary: "chest", secondary: ["肩(前束)", "三头"],
      cues: ["哑铃下放到上胸两侧，肘与躯干约45-60°", "手腕全程中立", "控制下放2秒，不弹震"] },
    { id: "flat_bench", name: "自由杠铃平板卧推", equip: "自由", unit: "kg", primary: "chest", secondary: ["肩(前束)", "三头"],
      cues: ["斗牛犬握法+护腕（手腕挤压刺痛的解法）", "肩胛后缩下沉、挺胸、双脚踩实", "杠落胸骨中下段，沿略向后上的轨迹推起", "腰部不塌，RIR 2 内完成"] },
    { id: "spoto_press", name: "Spoto 停顿卧推", equip: "自由", unit: "kg", primary: "chest", secondary: ["肩(前束)", "三头"],
      cues: ["斗牛犬握法+护腕（同平板卧推）", "杠铃下放到胸上方1-2cm处悬停（不触胸）", "悬停1-2秒：废掉反弹借力，杠稳了再推", "无反弹会显重，RIR按停顿标准估（约常规的8-9折）"] },
    { id: "incline_flye", name: "斜板哑铃飞鸟", equip: "哑铃", unit: "kg/只", primary: "chest", secondary: [],
      cues: ["肘微屈、角度全程固定", "弧线下放至胸肌有拉伸感，想象抱一个桶", "不追求大重量，感受挤压"] },
    { id: "pec_deck", name: "蝴蝶机夹胸", equip: "器械", unit: "kg", step: 5, primary: "chest", secondary: [],
      cues: ["肘位与胸同高", "顶峰挤压1秒再回放", "不耸肩"] },
    { id: "pushup", name: "停顿俯卧撑", equip: "自重", unit: "自重", primary: "chest", secondary: ["肩(前束)", "三头"],
      cues: ["下到胸口离地一拳，底部停1秒", "无反弹发力（Spoto同款原则）", "躯干一条直线，肘约45°"] },
    { id: "dips", name: "双杠臂屈伸", equip: "自重", unit: "自重", primary: "chest", secondary: ["三头"],
      cues: ["身体前倾偏下胸，躯干竖直偏三头", "下放到上臂与地面平行即可", "肩部不适立即停止"] },
    { id: "lat_pulldown", name: "高位下拉", equip: "器械", unit: "kg", step: 5, primary: "back", secondary: ["二头"],
      cues: ["挺胸，肘部导向髋部（想象肘插口袋）", "下拉至上胸位置", "身体不后仰晃动借力"] },
    { id: "pullup", name: "引体向上", equip: "自重", unit: "自重", primary: "back", secondary: ["二头"],
      cues: ["肩胛先下沉启动，再屈臂拉", "下巴过杠即可，不勉强", "离心下放2秒"] },
    { id: "seated_cable_row", name: "坐姿绳索划船", equip: "绳索", unit: "kg", step: 2.3, primary: "back", secondary: ["二头"],
      cues: ["背挺直，肘贴身拉向腹部", "顶峰挤压1秒", "不靠后仰借力"] },
    { id: "db_row", name: "单臂哑铃划船", equip: "哑铃", unit: "kg/只", primary: "back", secondary: ["二头"],
      cues: ["支撑手撑凳，背部平直不转腰", "肘贴身拉向髋部", "顶峰挤压1秒"] },
    { id: "v_bar_row", name: "V杠坐姿划船", equip: "绳索", unit: "kg", step: 2.3, primary: "back", secondary: ["二头"],
      cues: ["V形把手窄握，肘贴身下拉", "拉到下腹部，顶峰收肩胛2秒", "专注背阔中下部收缩，离心3秒"] },
    { id: "t_bar_row", name: "胸垫T杠划船", equip: "器械", unit: "kg", primary: "back", secondary: ["二头"],
      cues: ["胸全程贴实靠垫（腰椎零负荷，周末划船首选）", "肘贴身拉向髋部，顶峰挤压1秒", "下放2秒控制，不甩重量"] },
    { id: "straight_arm_pulldown", name: "直臂下拉", equip: "绳索", unit: "kg", step: 2.3, primary: "back", secondary: [],
      cues: ["肘微屈、角度锁定", "双臂弧线压向大腿", "感受背阔肌的拉伸与收缩，重量宜轻"] },
    { id: "reverse_pec_deck", name: "蝴蝶机反向飞鸟", equip: "器械", unit: "kg", step: 5, primary: "shoulders", secondary: ["背"],
      cues: ["肘微屈，虎口相对", "向后展开至肩平面即可", "重量轻，专注后束挤压"] },
    { id: "db_shoulder_press", name: "坐姿哑铃推举", equip: "哑铃", unit: "kg/只", primary: "shoulders", secondary: ["三头"],
      cues: ["背贴靠垫，肋骨下压", "哑铃下放到耳侧，小臂全程垂直", "不靠腰椎过伸借力"] },
    { id: "lateral_raise", name: "站姿侧平举", equip: "哑铃", unit: "kg/只", primary: "shoulders", secondary: [],
      cues: ["肘领先、抬到肩平面即可", "不耸肩", "离心2秒，轻重量高次数"] },
    { id: "pushdown", name: "绳索下压", equip: "绳索", unit: "kg", step: 2.3, primary: "triceps", secondary: [],
      cues: ["肘贴身固定，只有小臂动", "压到底顶峰1秒", "身体不前倾借力"] },
    { id: "overhead_tricep_ext", name: "绳索头上三头伸展", equip: "绳索", unit: "kg", step: 2.3, primary: "triceps", secondary: [],
      cues: ["背对绳索架，双手过头握绳", "肘指向前方固定，只小臂屈伸", "拉伸位（手臂过头）是长头最大激活位", "离心3秒"] },
    { id: "db_curl", name: "哑铃弯举", equip: "哑铃", unit: "kg/只", primary: "biceps", secondary: [],
      cues: ["肘固定在身侧", "不晃腰借力", "离心2秒，顶端可外旋强化挤压"] },
    { id: "back_squat", name: "自由杠铃深蹲", equip: "自由", unit: "kg", primary: "legs", secondary: ["核心"],
      cues: ["瓦氏呼吸绷紧核心再下蹲（护腰关键）", "下蹲至大腿平行以下（活动度允许时）", "膝盖全程外展，严禁屁股眨眼", "保持 RIR 2，不冲极限"] },
    { id: "hack_squat", name: "哈克深蹲", equip: "器械", unit: "kg", step: 2.5, primary: "legs", secondary: [],
      cues: ["背贴稳靠垫（对腰椎最友好的蹲类）", "脚位中偏上，深度至大腿平行", "膝盖不内扣"] },
    { id: "leg_press", name: "倒蹬", equip: "器械", unit: "kg", step: 6.8, primary: "legs", secondary: [],
      cues: ["全脚掌踩实", "下放到臀部不卷离靠垫", "膝盖不内扣"] },
    { id: "leg_curl", name: "腿弯举", equip: "器械", unit: "kg", step: 6.8, primary: "legs", secondary: [],
      cues: ["髋部贴稳不抬起", "顶峰停1秒", "离心控制2秒"] },
    { id: "db_leg_curl", name: "哑铃腿弯举", equip: "哑铃", unit: "kg", primary: "legs", secondary: [],
      cues: ["俯卧凳上，双脚夹住哑铃", "弯起顶峰停1秒，离心3秒", "下周二的腘绳主力（客户馆无腿弯举机）"] },
    { id: "leg_ext", name: "腿屈伸", equip: "器械", unit: "kg", step: 5, primary: "legs", secondary: [],
      cues: ["顶端挤压1秒", "离心2秒回放", "重量适中不弹震"] },
    { id: "bulgarian_split", name: "保加利亚剪蹲", equip: "哑铃", unit: "kg/只", step: 2, primary: "legs", secondary: [],
      cues: ["后脚搭凳，前腿主导发力", "躯干微前倾偏臀，竖直偏股四头", "前膝对准脚尖方向"] },
    { id: "db_rdl", name: "哑铃罗马尼亚硬拉", equip: "哑铃", unit: "kg/只", step: 2, primary: "legs", secondary: ["下背", "臀"],
      cues: ["髋部后推铰链，脊柱全程中立不弯腰", "哑铃贴大腿滑落到膝下，离心3秒", "顶峰夹臀站直不后仰；腰椎任何不适立即停"] },
    { id: "db_goblet", name: "高脚杯深蹲", equip: "哑铃", unit: "kg", primary: "legs", secondary: ["核心"],
      cues: ["哑铃贴胸，双肘内收", "蹲到底部停1秒", "核心全程绷紧"] },
    { id: "calf_raise", name: "站姿哑铃提踵", equip: "哑铃", unit: "kg/只", primary: "legs", secondary: [],
      cues: ["下放到小腿有拉伸感", "顶端顶峰1秒", "不弹跳借力"] },
    { id: "lying_leg_raise", name: "仰卧举腿", equip: "自重", unit: "自重", primary: "core", secondary: [],
      cues: ["下背贴地，不塌腰", "下放不触地保持张力", "慢下快收"] },
    { id: "vacuum", name: "站姿真空腹", equip: "自重", unit: "自重", primary: "core", secondary: [],
      cues: ["呼尽气后收腹吸住15秒", "专注下腹收紧", "空腹练效果最好"] }
  ],

  // ===== 训练处方（按日期，教练每周更新） =====
  plans: [
    { date: "2026-11-02", title: "腿日（哈克主项）", note: "新周期第一练：结构性修正落地，腿容量回归主分化", exercises: [
      { ex: "hack_squat", sets: 4, weight: 50, reps: [10, 8], rir: 2, note: "起步50kg轻了就加，按RIR收口；背贴稳靠垫，膝盖不内扣" },
      { ex: "leg_curl", sets: 3, weight: 52.5, reps: [12, 12], rir: 2 },
      { ex: "leg_ext", sets: 3, weight: 39, reps: [12, 12], rir: 2 },
      { ex: "calf_raise", sets: 3, weight: 15, reps: [15, 15], rir: 2, note: "可选，想凑时长再做" },
      { ex: "lying_leg_raise", sets: 2, weight: 0, reps: [14, 14], rir: 2, note: "收尾" }
    ]},
    { date: "2026-11-03", title: "休息", rest: true, note: "" },
    { date: "2026-11-04", title: "Day 1 胸+背（停顿版）", note: "距周日攻坚72h，胸三头已恢复；停顿版无反弹会显重，RIR按停顿标准估", exercises: [
      { ex: "smith_incline", sets: 3, weight: 22.5, reps: [8, 6], rir: 2, note: "停顿版：杠落到上胸停1秒再推，轨迹稳定优先" },
      { ex: "lat_pulldown", sets: 3, weight: 45, reps: [10, 9], rir: 2 },
      { ex: "db_incline_press", sets: 3, weight: 22.5, reps: [9, 7], rir: 2 },
      { ex: "db_row", sets: 3, weight: 22.5, reps: [10, 9], rir: 2 },
      { ex: "straight_arm_pulldown", sets: 2, weight: 35, reps: [12, 12], rir: 2 }
    ]},
    { date: "2026-11-05", title: "休息", rest: true, note: "" },
    { date: "2026-11-06", title: "Day 4 肩+手臂", note: "三头直接容量下调（卧推频率上升，护肘）", exercises: [
      { ex: "db_shoulder_press", sets: 3, weight: 22.5, reps: [9, 8], rir: 1 },
      { ex: "lateral_raise", sets: 4, weight: 10, reps: [15, 13], rir: 1 },
      { ex: "reverse_pec_deck", sets: 3, weight: 40, reps: [14, 12], rir: 1 },
      { ex: "pushdown", sets: 2, weight: 40, reps: [10, 10], rir: 1, note: "降为2组护肘，与弯举做超级组" },
      { ex: "db_curl", sets: 3, weight: 12.5, reps: [10, 8], rir: 1, note: "与下压做超级组" }
    ]},
    { date: "2026-11-07", title: "自由深蹲回归日", note: "断训3周回归：只找回模式不冲重量。热身：空杆×10 → 50×8 → 65×5；高杠（左肩刚恢复，不用低杠）", exercises: [
      { ex: "back_squat", sets: 4, weight: 70, reps: [8, 8], rir: 2, note: "回归起点70kg不碰75；瓦氏呼吸护腰，深度到位不眨眼" },
      { ex: "leg_curl", sets: 3, weight: 52.5, reps: [12, 12], rir: 2, note: "补腘绳缺口：周一此槽位被蹬腿替代，本周后侧链零直接容量" },
      { ex: "calf_raise", sets: 2, weight: 15, reps: [15, 15], rir: 2 },
      { ex: "lying_leg_raise", sets: 2, weight: 0, reps: [14, 14], rir: 2, note: "收尾" }
    ]},
    { date: "2026-11-08", title: "Spoto 停顿卧推 · 首秀", note: "热身：空杆×15 → 40×8 → 50×5；悬停胸上1-2cm停1-2秒，废掉反弹", exercises: [
      { ex: "spoto_press", sets: 4, weight: 55, reps: [6, 4], rir: 2, note: "55kg≈70%极限；无反弹会显重，别用常规RIR估" },
      { ex: "t_bar_row", sets: 3, weight: 40, reps: [10, 10], rir: 2, note: "胸垫T杠；若无此器械换哑铃划船45kg×10" },
      { ex: "incline_flye", sets: 3, weight: 12.5, reps: [10, 10], rir: 2 }
    ]},
    { date: "2026-11-09", title: "休息", rest: true, note: "Spoto后胸三头恢复 + 深蹲DOMS消退期" },
    { date: "2026-11-10", title: "腿日（哈克渐进）", note: "回归课DOMS残留属正常。裁决测试：徒手蹲→空杆→50kg热身，酸胀逐组松开则照练；仍尖锐疼则本课与周三胸背对调", exercises: [
      { ex: "hack_squat", sets: 4, weight: 118, reps: [11, 10], rir: 2, note: "已执行(11-10实际120×12×2+120×10)：下周基准122.5×12" },
      { ex: "leg_curl", sets: 3, weight: 52.5, reps: [12, 12], rir: 2, note: "补腘绳：客户馆基准" },
      { ex: "leg_ext", sets: 2, weight: 39, reps: [12, 12], rir: 2, note: "降至2组：周六已有深蹲，控总量" },
      { ex: "lying_leg_raise", sets: 2, weight: 0, reps: [14, 14], rir: 2, note: "收尾" }
    ]},
    { date: "2026-11-11", title: "Day 1 胸+背（停顿版·升档）", note: "周四改休息（用户定），本课提前到周三：距周日Spoto约80h；与周二腿为不同肌群连练，允许", exercises: [
      { ex: "smith_incline", sets: 3, weight: 25, reps: [8, 6], rir: 2, note: "停顿1秒；首组若8次做不到稳回22.5，不硬撑" },
      { ex: "lat_pulldown", sets: 3, weight: 45, reps: [10, 9], rir: 2 },
      { ex: "db_incline_press", sets: 3, weight: 22.5, reps: [10, 8], rir: 2, note: "上周22.5×10为PR，目标三组均匀" },
      { ex: "db_row", sets: 3, weight: 25, reps: [10, 9], rir: 2, note: "上周首组25×10成立，本周正式以25为主" },
      { ex: "straight_arm_pulldown", sets: 2, weight: 35, reps: [12, 12], rir: 2 }
    ]},
    { date: "2026-11-12", title: "Day 1 胸+背（停顿版·升档·补课）", note: "周三聚餐顺延：本课从11-11挪来；距周日Spoto已4天全恢复；停顿版正式升25/边", exercises: [
      { ex: "smith_incline", sets: 3, weight: 25, reps: [8, 6], rir: 2, note: "停顿1秒；首组若8次做不到稳回22.5，不硬撑；左肩外侧再现疼即停推类" },
      { ex: "lat_pulldown", sets: 3, weight: 45, reps: [10, 9], rir: 2 },
      { ex: "db_incline_press", sets: 3, weight: 22.5, reps: [10, 8], rir: 2, note: "上周22.5×10为PR，目标三组均匀" },
      { ex: "db_row", sets: 3, weight: 25, reps: [10, 9], rir: 2, note: "上周首组25×10成立，本周正式以25为主" },
      { ex: "straight_arm_pulldown", sets: 2, weight: 35, reps: [12, 12], rir: 2 }
    ]},
    { date: "2026-11-13", title: "Day 4b 侧后束+手臂（去推类版）", note: "周四补课后<24h内不推类（前束/三头让位）：本课去掉推举与下压，保侧后束与二头", exercises: [
      { ex: "lateral_raise", sets: 4, weight: 12.5, reps: [10, 8], rir: 1, note: "升重试探：首组10×10做不到就回10kg做到16+；侧束发沉就降一档" },
      { ex: "reverse_pec_deck", sets: 3, weight: 40, reps: [15, 12], rir: 1 },
      { ex: "db_curl", sets: 3, weight: 12.5, reps: [10, 9], rir: 1 },
      { ex: "lying_leg_raise", sets: 2, weight: 0, reps: [15, 15], rir: 2, note: "收尾补核心" }
    ]},
    { date: "2026-11-14", title: "酒店腿课（维持版）", note: "本周末仅酒店馆可用（哑铃≤12kg+可调凳）：负重受限，用节奏和单侧补强度；75kg深蹲回归顺延至下周六", exercises: [
      { ex: "bulgarian_split", sets: 4, weight: 12, reps: [15, 12], rir: 2, note: "每手12kg：下3秒+底停1秒，用节奏补负荷；RIR按节奏版估" },
      { ex: "db_leg_curl", sets: 3, weight: 12, reps: [15, 12], rir: 2, note: "俯卧凳上双脚夹哑铃；离心3秒——腘绳本周唯一的直接刺激" },
      { ex: "calf_raise", sets: 3, weight: 12, reps: [20, 15], rir: 2, note: "单腿提踵，顶端停2秒" },
      { ex: "lying_leg_raise", sets: 2, weight: 0, reps: [15, 15], rir: 2, note: "收尾" }
    ]},
    { date: "2026-11-15", title: "休息", rest: true, note: "放弃酒店临时上肢，蓄力周一客户馆满血练胸背" },
    { date: "2026-11-16", title: "Day 1 胸+背（史密斯停顿·稳固25/边）", note: "距上周四胸背已96h满血恢复；史密斯停顿上斜25/边稳固课，RIR守住2", exercises: [
      { ex: "smith_incline", sets: 3, weight: 25, reps: [8, 6], rir: 2, note: "停顿1秒；上周7/7/5(RIR1)已立足，今天满血状态目标把RIR控回2" },
      { ex: "db_row", sets: 3, weight: 25, reps: [12, 10], rir: 2, note: "前置新鲜位做重划船，上周12/12/10成立" },
      { ex: "db_incline_press", sets: 3, weight: 22.5, reps: [10, 8], rir: 2, note: "目标三组均匀8-10次" },
      { ex: "lat_pulldown", sets: 3, weight: 45, reps: [10, 8], rir: 2, note: "疲劳位机器下拉，控离心" },
      { ex: "straight_arm_pulldown", sets: 2, weight: 35, reps: [12, 12], rir: 2 }
    ]},
    { date: "2026-11-17", title: "休息", rest: true, note: "用户定：腿日顺延至周三" },
    { date: "2026-11-18", title: "腿日（哈克渐进 + 哑铃RDL首秀）", note: "从周二顺延；距周六保加利亚96h；客户馆无腿弯举，启用哑铃RDL；与周四肩臂为不同肌群连练，允许", exercises: [
      { ex: "hack_squat", sets: 4, weight: 120, reps: [12, 10], rir: 2, note: "120×12基准稳固，若第一组极其干脆可试122.5kg" },
      { ex: "db_rdl", sets: 3, weight: 12.5, reps: [12, 10], rir: 2, note: "腘绳新主力：髋后推，哑铃滑过膝盖下方，脊柱全程刚性中立" },
      { ex: "leg_ext", sets: 2, weight: 35, reps: [12, 12], rir: 2, note: "35kg×12次×2组，控总量" },
      { ex: "lying_leg_raise", sets: 2, weight: 0, reps: [15, 15], rir: 2, note: "收尾" }
    ]},
    { date: "2026-11-19", title: "腿日（哈克渐进 + 哑铃RDL首秀）", note: "从周三顺延（周二三连休）；距周六保加利亚5天；距周六深蹲约64h，间隔成立", exercises: [
      { ex: "hack_squat", sets: 4, weight: 120, reps: [12, 10], rir: 2, note: "120×12基准稳固，第一组干脆可试122.5kg" },
      { ex: "db_rdl", sets: 3, weight: 12.5, reps: [12, 10], rir: 2, note: "腘绳新主力：髋后推，哑铃滑过膝盖下方，脊柱全程刚性中立" },
      { ex: "leg_ext", sets: 2, weight: 35, reps: [12, 12], rir: 2 },
      { ex: "lying_leg_raise", sets: 2, weight: 0, reps: [15, 15], rir: 2, note: "收尾" }
    ]},
    { date: "2026-11-20", title: "Day 4 肩+手臂", note: "从周四顺延；侧后束距上次直接刺激已13天，欠账最重的一课", exercises: [
      { ex: "db_shoulder_press", sets: 3, weight: 22.5, reps: [8, 8], rir: 1, note: "目标三组均匀8/8/8" },
      { ex: "lateral_raise", sets: 4, weight: 12.5, reps: [10, 8], rir: 1, note: "12.5kg升重试探：首组若不到10次降回10kg做15次" },
      { ex: "reverse_pec_deck", sets: 3, weight: 40, reps: [15, 12], rir: 1 },
      { ex: "pushdown", sets: 2, weight: 40, reps: [10, 10], rir: 1, note: "护肘维持2组" },
      { ex: "db_curl", sets: 3, weight: 12.5, reps: [10, 9], rir: 1 }
    ]},
    { date: "2026-11-21", title: "自由深蹲（回归75kg）", note: "周末自由馆：75kg正式回归日；热身：空杆×12 → 50×8 → 65×5", exercises: [
      { ex: "back_squat", sets: 4, weight: 75, reps: [8, 8], rir: 2, note: "瓦氏呼吸护腰；第4组若跌出6次则收手" },
      { ex: "leg_curl", sets: 3, weight: 45, reps: [12, 12], rir: 2, note: "周末馆器械基准45kg" },
      { ex: "calf_raise", sets: 2, weight: 12.5, reps: [15, 15], rir: 2 }
    ]},
    { date: "2026-11-22", title: "Spoto 第二课（RIR纪律）", note: "周末自由馆：60kg同重量控回RIR 2；热身：肩袖激活 → 空杆×15 → 40×8 → 50×5", exercises: [
      { ex: "spoto_press", sets: 4, weight: 60, reps: [6, 5], rir: 2, note: "上周60kg做到了RIR 0-1；今天同重量严格留2次余地" },
      { ex: "db_row", sets: 4, weight: 45, reps: [12, 10], rir: 2, note: "凳上支撑单臂划船：45kg基准" },
      { ex: "lat_pulldown", sets: 2, weight: 45, reps: [10, 9], rir: 2, note: "补背部容量" },
      { ex: "incline_flye", sets: 3, weight: 12.5, reps: [10, 10], rir: 2 }
    ]},
    { date: "2026-11-23", title: "Day 1 胸+背（回归基线周）", note: "恢复正常训练周期：胸背距上次已7天全恢复；本周纪律=每堂课钉在课表上", exercises: [
      { ex: "smith_incline", sets: 3, weight: 25, reps: [8, 7], rir: 2, note: "目标：三组RIR全部做成2（上周8/7/6，RIR2/1/1）" },
      { ex: "db_row", sets: 3, weight: 25, reps: [12, 10], rir: 2, note: "手撑凳护腰" },
      { ex: "db_incline_press", sets: 3, weight: 22.5, reps: [10, 8], rir: 2 },
      { ex: "lat_pulldown", sets: 3, weight: 45, reps: [9, 8], rir: 2, note: "锚点已修正：上次实际45×8 RIR2，本周9/9/8即达标" },
      { ex: "straight_arm_pulldown", sets: 2, weight: 35, reps: [12, 12], rir: 2 }
    ]},
    { date: "2026-11-24", title: "腿日（140稳固课）", note: "哈克新基准140×10：本周不加重量，把RIR从1做成2（与史密斯25/边同路线）", exercises: [
      { ex: "hack_squat", sets: 4, weight: 140, reps: [10, 8], rir: 2, note: "140×10 RIR2为唯一目标；第4组掉出8次正常，记录真实RIR" },
      { ex: "db_rdl", sets: 3, weight: 15, reps: [12, 10], rir: 2, note: "上次14.5×10成立：髋后推、脊柱刚性、离心3秒；腰有感觉即停" },
      { ex: "leg_ext", sets: 2, weight: 40, reps: [12, 10], rir: 2, note: "从45×8的重试错重置：40做12次" },
      { ex: "calf_raise", sets: 3, weight: 12.5, reps: [15, 15], rir: 2, note: "小腿上周零容量，回归" },
      { ex: "lying_leg_raise", sets: 2, weight: 0, reps: [15, 15], rir: 2, note: "收尾" }
    ]},
    { date: "2026-11-25", title: "Day 4 肩+手臂（提前）", note: "与周四对调（用户定明天休息）；肩臂距上次已5天全恢复；今天顺便记录组间休息时长", exercises: [
      { ex: "db_shoulder_press", sets: 3, weight: 22.5, reps: [8, 7], rir: 1, note: "两次8/8/6未成：组间休息拉满2.5-3分钟再冲第三组" },
      { ex: "lateral_raise", sets: 4, weight: 10, reps: [16, 14], rir: 1, note: "12.5吃力动作变形（11-20确认）：回10kg做满次数，2-3周后再试12.5" },
      { ex: "reverse_pec_deck", sets: 3, weight: 40, reps: [13, 12], rir: 1 },
      { ex: "pushdown", sets: 2, weight: 40, reps: [10, 10], rir: 1, note: "回2组护肘" },
      { ex: "db_curl", sets: 3, weight: 12.5, reps: [10, 8], rir: 1 }
    ]},
    { date: "2026-11-26", title: "休息", rest: true, note: "用户定" },
    { date: "2026-11-27", title: "休息", rest: true, note: "" },
    { date: "2026-11-28", title: "自由深蹲（回归75kg）", note: "第三次排上：距上次自由深蹲已3周，70×10底子仍在；热身：空杆×12 → 50×8 → 65×5", exercises: [
      { ex: "back_squat", sets: 4, weight: 75, reps: [8, 8], rir: 2, note: "瓦氏呼吸护腰；第4组掉出6次则第3组后收手" },
      { ex: "leg_curl", sets: 3, weight: 45, reps: [12, 12], rir: 2, note: "周末馆器械基准" },
      { ex: "calf_raise", sets: 2, weight: 12.5, reps: [15, 15], rir: 2 }
    ]},
    { date: "2026-11-29", title: "Spoto 第二课（RIR纪律）", note: "热身：肩袖激活 → 空杆×15 → 40×8 → 50×5；距周一胸背已6天，胸完全恢复", exercises: [
      { ex: "spoto_press", sets: 4, weight: 60, reps: [6, 5], rir: 2, note: "60kg悬停：目标RIR严格2，不冲次数" },
      { ex: "db_row", sets: 4, weight: 45, reps: [12, 10], rir: 2, note: "凳上支撑单臂划船45kg" },
      { ex: "lat_pulldown", sets: 2, weight: 45, reps: [9, 8], rir: 2 },
      { ex: "incline_flye", sets: 3, weight: 12.5, reps: [10, 10], rir: 2 }
    ]},
    { date: "2026-11-30", title: "休息", rest: true, note: "周日刚练胸背（教练交叉检查纠错）：本课顺延至周二，间隔55h" },
    { date: "2026-12-01", title: "腿日（140全RIR2巩固·提前）", note: "与周三胸背对调：胸背DOMS未消（周日自由卧推后55h），腿仅轻微酸胀。热身裁决：酸胀逐组松开照练140，仍发紧则回落120做组", exercises: [
      { ex: "hack_squat", sets: 4, weight: 140, reps: [10, 8], rir: 2, note: "上上周三组RIR2+一组未做：本周补齐第四组" },
      { ex: "db_rdl", sets: 3, weight: 15, reps: [15, 12], rir: 2, note: "15×15已成立：目标三组均匀15次" },
      { ex: "leg_ext", sets: 2, weight: 40, reps: [12, 10], rir: 2 },
      { ex: "calf_raise", sets: 3, weight: 15, reps: [20, 15], rir: 2 },
      { ex: "lying_leg_raise", sets: 2, weight: 0, reps: [15, 15], rir: 2, note: "收尾" }
    ]},
    { date: "2026-12-02", title: "病假停训", rest: true, note: "咽痒咳嗽+低热感+同事甲流爆发：全面停训至症状清零后24-48h；本周后续课每日评估" },
    { date: "2026-12-03", title: "病假休养", rest: true, note: "晨温37°C退烧但咳嗽+头沉未清：停训继续，症状清零后24-48h才回归" },
    { date: "2026-12-04", title: "病假休养（预计）", rest: true, note: "咳嗽+头沉尾巴清零中；胸背课顺延至下周一（随周报上线新周期）" },
    { date: "2026-12-05", title: "病假休养", rest: true, note: "周五症状未清零（咳嗽白痰+头沉+偶发恶心），周六不回归" },
    { date: "2026-12-06", title: "病假休养", rest: true, note: "周五尾症状未清反加密（咳嗽+下午恶心干呕多次）：周日回归取消，目标顺延下周一以后" },
    { date: "2026-12-07", title: "病后观察日", rest: true, note: "症状基本清零（夜温正常+基本无咳），但回办公室出现晕感：再观察一天，周二起回归周启动" },
    { date: "2026-12-08", title: "胸背回归首练（轻量版）", note: "回归周第一课：重量回落一档、全部RIR3——目标是唤醒动作和血流，不是渐进", exercises: [
      { ex: "smith_incline", sets: 3, weight: 22.5, reps: [8, 7], rir: 3, note: "从25回落一档；停顿版照做，RIR3收口" },
      { ex: "db_row", sets: 3, weight: 25, reps: [12, 10], rir: 3, note: "用助力带" },
      { ex: "db_incline_press", sets: 3, weight: 20, reps: [10, 8], rir: 3 },
      { ex: "pullup", sets: 3, weight: 0, reps: [8, 8], rir: 3, note: "引体回归常驻位：做到还能再拉3个即停；次数做满后下周起负重" },
      { ex: "straight_arm_pulldown", sets: 2, weight: 35, reps: [12, 12], rir: 3 }
    ]},
    { date: "2026-12-09", title: "腿回归版（RIR优先）", note: "回归课修正版：RIR3是目标，重量是工具。第一组若低于RIR3→立即降一档（-10kg）重做；锚点教训=昨天22.5×8实为RIR1，病后产能比「回落一档」的预算更低", exercises: [
      { ex: "hack_squat", sets: 3, weight: 120, reps: [12, 10], rir: 3, note: "从120起试：第一组低于RIR3就降110；就3组" },
      { ex: "db_rdl", sets: 3, weight: 15, reps: [15, 12], rir: 3, note: "脊柱中立，离心3秒；RIR不足降12.5" },
      { ex: "leg_ext", sets: 2, weight: 40, reps: [12, 10], rir: 3 },
      { ex: "calf_raise", sets: 3, weight: 15, reps: [20, 15], rir: 3 },
      { ex: "lying_leg_raise", sets: 2, weight: 0, reps: [15, 15], rir: 3, note: "收尾" }
    ]},
    { date: "2026-12-10", title: "Day 4 肩+手臂（双顶组+回落组·提前）", note: "与周五对调（用户定周五休息）；回归周第三课，接近正常负荷：推举RIR放宽半档；练中不适即中止", exercises: [
      { ex: "db_shoulder_press", sets: 3, weight: 22.5, reps: [8, 8], rir: 2, note: "第1组RIR2、第2组RIR1-2，第3组降20kg×10（回落组）" },
      { ex: "lateral_raise", sets: 4, weight: 10, reps: [16, 14], rir: 1, note: "10kg做满次数" },
      { ex: "reverse_pec_deck", sets: 3, weight: 40, reps: [13, 12], rir: 1 },
      { ex: "pushdown", sets: 2, weight: 40, reps: [10, 10], rir: 1, note: "护肘2组" },
      { ex: "db_curl", sets: 3, weight: 12.5, reps: [10, 8], rir: 1 }
    ]},
    { date: "2026-12-11", title: "休息", rest: true, note: "用户定（肩臂已提前至周四）" },
    { date: "2026-12-12", title: "病假停训（第二病程）", rest: true, note: "第二轮感染：清鼻涕+浓绿痰两天+声哑——就医验血常规+CRP；全面停训" },
    { date: "2026-12-13", title: "病假休养", rest: true, note: "视验血结果定疗程；卧推课无限期顺延" },
    { date: "2026-12-14", title: "病假休养", rest: true, note: "第二病程恢复中：仅剩轻咳+鼻涕" },
    { date: "2026-12-15", title: "休养+可选轻活动", rest: true, note: "症状未清零不回归；可轻投篮30-40分钟或散步（不跳不冲）；待确认抗生素服用状态" },
    { date: "2026-12-16", title: "胸背回归首练（自由卧推版）·新馆首日", note: "环境升级：正常馆自由架常备，自由卧推回归主项位，史密斯降为变式。RIR3回归课；保护销设在胸口高度", exercises: [
      { ex: "flat_bench", sets: 3, weight: 60, reps: [6, 6], rir: 3, note: "热身：空杆×15→40×8→50×5；60kg RIR3找回杠轨；保护销胸口高度" },
      { ex: "db_row", sets: 3, weight: 25, reps: [12, 10], rir: 3, note: "助力带" },
      { ex: "db_incline_press", sets: 3, weight: 20, reps: [10, 8], rir: 3, note: "上斜刺激保留，哑铃版" },
      { ex: "pullup", sets: 3, weight: 0, reps: [8, 8], rir: 3, note: "引体回归常驻位：做到还能再拉3个即停；次数做满后下周起负重" },
      { ex: "straight_arm_pulldown", sets: 2, weight: 35, reps: [12, 12], rir: 3 }
    ]},
    { date: "2026-12-17", title: "休息", rest: true, note: "用户提醒+昨日练后头胀信号：尊重病毒恢复曲线，今天不练" },
    { date: "2026-12-18", title: "腿回归（自由深蹲主项版）", note: "距周三训练48h+。热身：空杆×12 → 50×8 → 65×5；保护销设深蹲架；练中头胀再现→降级收尾", exercises: [
      { ex: "back_squat", sets: 3, weight: 70, reps: [8, 8], rir: 3, note: "回归课RIR3：找回瓦式呼吸与深度；第一组低于RIR3降65" },
      { ex: "db_rdl", sets: 3, weight: 15, reps: [15, 12], rir: 3, note: "脊柱中立，离心3秒" },
      { ex: "leg_ext", sets: 2, weight: 40, reps: [12, 10], rir: 3 },
      { ex: "calf_raise", sets: 3, weight: 15, reps: [20, 15], rir: 3 }
    ]},
    { date: "2026-12-19", title: "肩臂回归（轻量·暂排）", note: "用户周六可能抽出一天：暂排周六，具体待确认；若周六最终无法训练则本课回退至周一", exercises: [
      { ex: "db_shoulder_press", sets: 3, weight: 22.5, reps: [8, 8], rir: 2, note: "第1组RIR2、第2组RIR1-2、第3组20kg×10回落" },
      { ex: "lateral_raise", sets: 4, weight: 10, reps: [16, 14], rir: 1 },
      { ex: "reverse_pec_deck", sets: 3, weight: 40, reps: [13, 12], rir: 1 },
      { ex: "pushdown", sets: 2, weight: 40, reps: [10, 10], rir: 1 },
      { ex: "db_curl", sets: 3, weight: 12.5, reps: [10, 8], rir: 1 }
    ]},
    { date: "2026-12-20", title: "休息", rest: true, note: "" },
    { date: "2026-12-21", title: "胸背（正常强度·提前至周一）", note: "用户定周一练、周二三休；距周六肩臂约48h踩线通过（勿早于上午10点）；晨重打卡开始", exercises: [
      { ex: "flat_bench", sets: 3, weight: 62.5, reps: [6, 5], rir: 2, note: "热身：空杆×15→40×8→50×5；保护销胸口高度" },
      { ex: "db_row", sets: 3, weight: 25, reps: [12, 10], rir: 2, note: "助力带" },
      { ex: "db_incline_press", sets: 3, weight: 22.5, reps: [10, 8], rir: 2, note: "回到22.5：双顶组+回落组" },
      { ex: "pullup", sets: 3, weight: 0, reps: [8, 6], rir: 2, note: "次数重建：目标8/7/6" },
      { ex: "straight_arm_pulldown", sets: 2, weight: 35, reps: [12, 12], rir: 2 }
    ]},
    { date: "2026-12-22", title: "腿2（深蹲容量日·提前）", note: "从周三提前（用户定）；距周六强度深蹲96h；午饭后至少隔1.5h开练、午饭少油七分饱（恶心管理）", exercises: [
      { ex: "back_squat", sets: 4, weight: 70, reps: [10, 8], rir: 2, note: "容量日：70×8-10（按12-18实际70×9 RIR2校准；10-12为锚点错误已修正）" },
      { ex: "db_rdl", sets: 3, weight: 15, reps: [15, 12], rir: 2, note: "哑铃RDL（已修正：此前计划数据漏掉了这个动作）" },
      { ex: "leg_curl", sets: 3, weight: 40, reps: [12, 10], rir: 2, note: "坐姿腿弯举40：周腘绳配平" },
      { ex: "calf_raise", sets: 3, weight: 15, reps: [20, 15], rir: 3, note: "史密斯站姿提踵：数据按每边片重（12-18标定10-20/边）" }
    ]},
    { date: "2026-12-23", title: "休息", rest: true, note: "晨重打卡（腿课已提前至周二）" },
    { date: "2026-12-24", title: "休息", rest: true, note: "晨重打卡" },
    { date: "2026-12-25", title: "肩臂（正常强度）", note: "推举双顶组+回落组；侧平举10kg做满次数", exercises: [
      { ex: "db_shoulder_press", sets: 3, weight: 22.5, reps: [8, 8], rir: 2, note: "第1组RIR2、第2组RIR1、第3组20kg×10回落组（回落组做满，不跳过）" },
      { ex: "lateral_raise", sets: 4, weight: 10, reps: [16, 14], rir: 1 },
      { ex: "reverse_pec_deck", sets: 3, weight: 40, reps: [13, 12], rir: 1 },
      { ex: "pushdown", sets: 2, weight: 40, reps: [10, 10], rir: 1, note: "护肘2组" },
      { ex: "db_curl", sets: 3, weight: 12.5, reps: [10, 8], rir: 1 }
    ]},
    { date: "2026-12-26", title: "自由深蹲75（周末暂排）", note: "周末哪天有空哪天练：周六成行则周日休，周六不行则本课挪周日", exercises: [
      { ex: "back_squat", sets: 4, weight: 75, reps: [8, 8], rir: 2, note: "RIR2常态：距12-18腿课已8天；组休3分钟掐表" },
      { ex: "leg_curl", sets: 3, weight: 40, reps: [12, 10], rir: 2, note: "坐姿腿弯举40" },
      { ex: "calf_raise", sets: 3, weight: 15, reps: [20, 15], rir: 2, note: "史密斯站姿提踵（每边片重）" }
    ]},
    { date: "2026-12-27", title: "腿强度日（已执行）", note: "用户实际排期：周四肩臂/周六胸背/周日腿——5练完整周", rest: true },
    { date: "2026-12-28", title: "Day 1 胸+背", note: "卧推67.5首试（65×6 RIR1已稳两课）；健康观察：晨起咽/头有症状则本日顺延", exercises: [
      { ex: "flat_bench", sets: 3, weight: 67.5, reps: [5, 4], rir: 2, note: "热身空杆×15→40×8→50×5→60×3；首组低于RIR2回65×6；保护销胸口高度" },
      { ex: "db_row", sets: 3, weight: 25, reps: [12, 10], rir: 2, note: "助力带" },
      { ex: "db_incline_press", sets: 3, weight: 22.5, reps: [9, 7], rir: 2, note: "双顶组+回落组：第三组20×10" },
      { ex: "pullup", sets: 3, weight: 0, reps: [8, 6], rir: 2, note: "带助力带！握力不应限制引体" },
      { ex: "straight_arm_pulldown", sets: 2, weight: 40, reps: [12, 12], rir: 2 }
    ]},
    { date: "2026-12-29", title: "休息", rest: true, note: "晨重打卡" },
    { date: "2026-12-30", title: "腿容量日", note: "深蹲容量：70×10-12积累模式次数", exercises: [
      { ex: "back_squat", sets: 4, weight: 70, reps: [10, 8], rir: 2, note: "热身空杆×12→50×8→60×5" },
      { ex: "db_rdl", sets: 3, weight: 15, reps: [15, 12], rir: 2 },
      { ex: "leg_curl", sets: 3, weight: 40, reps: [12, 10], rir: 2 },
      { ex: "calf_raise", sets: 3, weight: 25, reps: [15, 15], rir: 2, note: "史密斯站姿：每边片重（12-27已自升至25/边）" }
    ]},
    { date: "2026-12-31", title: "休息", rest: true, note: "跨年夜：睡眠优先；晨重打卡" },
    { date: "2026-01-01", title: "Day 4 肩+手臂", note: "元旦：推举回落组这次执行——第三组20×10做满，不扛着做穿", exercises: [
      { ex: "db_shoulder_press", sets: 3, weight: 22.5, reps: [8, 8], rir: 2, note: "第1-2组22.5 RIR2/1；第3组20kg×10 RIR2（回落组做满）" },
      { ex: "lateral_raise", sets: 4, weight: 10, reps: [16, 14], rir: 1 },
      { ex: "reverse_pec_deck", sets: 3, weight: 40, reps: [15, 13], rir: 1 },
      { ex: "pushdown", sets: 2, weight: 40, reps: [10, 10], rir: 1, note: "护肘2组" },
      { ex: "db_curl", sets: 3, weight: 12.5, reps: [10, 8], rir: 1 }
    ]},
    { date: "2026-01-02", title: "胸背第二课（卧推技术日）", note: "补上本周第二胸槽位（周一67.5首试后的技术巩固）；距周一4天半；与周日深蹲为不同肌群连练", exercises: [
      { ex: "flat_bench", sets: 3, weight: 65, reps: [6, 6], rir: 2, note: "视周一67.5结果调整：周一67.5站住则本日65×6×3全RIR2做质量；周一没站住则本日再试67.5" },
      { ex: "db_row", sets: 3, weight: 25, reps: [12, 10], rir: 2, note: "助力带" },
      { ex: "db_incline_press", sets: 3, weight: 22.5, reps: [9, 7], rir: 2, note: "双顶组+回落组" },
      { ex: "pullup", sets: 3, weight: 0, reps: [8, 6], rir: 2, note: "助力带" },
      { ex: "straight_arm_pulldown", sets: 2, weight: 40, reps: [12, 12], rir: 2 }
    ]},
    { date: "2026-01-03", title: "自由深蹲（强度日·77.5冲击）", note: "热身空杆×12→50×8→65×5→72.5×3；裁决：首组75×8低于RIR1则不做77.5", exercises: [
      { ex: "back_squat", sets: 4, weight: 77.5, reps: [8, 6], rir: 2, note: "裁决线：先做75×8一组，RIR≥1才升77.5冲击；组休3分钟掐表" },
      { ex: "db_rdl", sets: 3, weight: 15, reps: [15, 12], rir: 2 },
      { ex: "leg_curl", sets: 3, weight: 40, reps: [12, 10], rir: 2 },
      { ex: "calf_raise", sets: 3, weight: 25, reps: [15, 15], rir: 2 }
    ]},
    { date: "2026-01-04", title: "休息", rest: true, note: "晨重打卡" },
    { date: "2026-01-05", title: "胸背第一课（卧推主项日）", note: "卧推渐进日（65或67.5取决于本周表现）+ 上胸加强 + V杠划船首秀", exercises: [
      { ex: "flat_bench", sets: 3, weight: 67.5, reps: [5, 4], rir: 2, note: "视12-28和01-02两次表现定：65×6稳了→67.5×5-6；67.5已站住→68-70试探；保护销胸口高度" },
      { ex: "db_incline_press", sets: 3, weight: 22.5, reps: [9, 7], rir: 2, note: "双顶组+回落组：第三组20×10" },
      { ex: "incline_flye", sets: 3, weight: 12.5, reps: [12, 10], rir: 2, note: "🆕上胸加强（视觉评估滞后）：上斜30°，拉伸位停1秒" },
      { ex: "v_bar_row", sets: 3, weight: 40, reps: [12, 10], rir: 2, note: "🆕V杠坐姿划船首秀（补背阔中下部收缩）：背阔中下部收缩专注，离心3秒" },
      { ex: "pullup", sets: 3, weight: 0, reps: [8, 6], rir: 2, note: "助力带" }
    ]},
    { date: "2026-01-06", title: "休息", rest: true, note: "晨重打卡" },
    { date: "2026-01-07", title: "腿容量日", note: "深蹲70×10-12积累模式次数", exercises: [
      { ex: "back_squat", sets: 4, weight: 70, reps: [10, 8], rir: 2, note: "热身空杆×12→50×8→60×5" },
      { ex: "db_rdl", sets: 3, weight: 15, reps: [15, 12], rir: 2 },
      { ex: "leg_curl", sets: 3, weight: 40, reps: [12, 10], rir: 2 },
      { ex: "calf_raise", sets: 3, weight: 25, reps: [15, 15], rir: 2 }
    ]},
    { date: "2026-01-08", title: "休息", rest: true, note: "晨重打卡" },
    { date: "2026-01-09", title: "肩+手臂（三头长头补强）", note: "🆕绳索头上三头伸展加入——补长头刺激（占三头2/3体积，下压只练到外侧+内侧头）", exercises: [
      { ex: "db_shoulder_press", sets: 3, weight: 22.5, reps: [8, 8], rir: 2, note: "第1-2组22.5 RIR2/1、第3组20kg×10回落组" },
      { ex: "lateral_raise", sets: 4, weight: 10, reps: [16, 14], rir: 1 },
      { ex: "reverse_pec_deck", sets: 3, weight: 40, reps: [13, 12], rir: 1 },
      { ex: "pushdown", sets: 2, weight: 40, reps: [10, 10], rir: 1, note: "护肘维持2组" },
      { ex: "overhead_tricep_ext", sets: 3, weight: 20, reps: [12, 10], rir: 2, note: "🆕头上三头伸展首秀：背对绳索架，双手过头握绳，肘固定指前，离心3秒——长头最大拉伸位" },
      { ex: "db_curl", sets: 3, weight: 12.5, reps: [10, 8], rir: 1 }
    ]},
    { date: "2026-01-10", title: "胸背第二课（技术日）+ 深蹲强度日", note: "双主项日：卧推技术巩固 + 深蹲强度（视01-03表现定77.5或75）", exercises: [
      { ex: "flat_bench", sets: 3, weight: 65, reps: [6, 6], rir: 2, note: "技术日：视01-05结果调整重量" },
      { ex: "incline_flye", sets: 3, weight: 12.5, reps: [12, 10], rir: 2, note: "上胸拉伸位收尾" },
      { ex: "v_bar_row", sets: 3, weight: 40, reps: [12, 10], rir: 2, note: "V杠划船第二课" },
      { ex: "back_squat", sets: 4, weight: 77.5, reps: [8, 6], rir: 2, note: "视01-03裁决结果：77.5冲击或75巩固；组休3分钟掐表" },
      { ex: "leg_curl", sets: 3, weight: 40, reps: [12, 10], rir: 2 },
      { ex: "calf_raise", sets: 3, weight: 25, reps: [15, 15], rir: 2 }
    ]}
  ],

  // ===== 历史打卡（种子数据，首次打开自动灌入；此后以手机端为准） =====
  seed: [
    { date: "2026-10-12", title: "Day 1 胸+背", note: "此前连练4天，累积疲劳高", entries: [
      { ex: "smith_incline", sets: [{ w: 25, reps: 8, rir: 2 }, { w: 25, reps: 8, rir: 2 }, { w: 25, reps: 8, rir: 1 }, { w: 25, reps: 7, rir: 1 }] },
      { ex: "lat_pulldown", sets: [{ w: 45, reps: 9, rir: 1 }, { w: 45, reps: 8, rir: 1 }, { w: 45, reps: 7, rir: 1 }] },
      { ex: "db_incline_press", sets: [{ w: 22.5, reps: 10, rir: 2 }, { w: 22.5, reps: 8, rir: 2 }, { w: 22.5, reps: 7, rir: 1 }] },
      { ex: "db_row", sets: [{ w: 22.5, reps: 10, rir: 3 }, { w: 22.5, reps: 10, rir: 2 }, { w: 22.5, reps: 10, rir: 2 }] },
      { ex: "pec_deck", sets: [{ w: 30, reps: 14, rir: 4 }, { w: 40, reps: 10, rir: 2 }] }
    ]},
    { date: "2026-10-14", title: "Day 4 肩+手臂", note: "", entries: [
      { ex: "db_shoulder_press", sets: [{ w: 22.5, reps: 9, rir: 2 }, { w: 22.5, reps: 8, rir: 2 }, { w: 22.5, reps: 7, rir: 1 }] },
      { ex: "lateral_raise", sets: [{ w: 10, reps: 15, rir: 2 }, { w: 10, reps: 14, rir: 2 }, { w: 10, reps: 13, rir: 2 }, { w: 10, reps: 13, rir: 2 }] },
      { ex: "reverse_pec_deck", sets: [{ w: 40, reps: 13, rir: 2 }, { w: 40, reps: 13, rir: 2 }, { w: 40, reps: 12, rir: 2 }, { w: 40, reps: 12, rir: 0 }] },
      { ex: "pushdown", sets: [{ w: 35, reps: 15, rir: 1 }, { w: 35, reps: 12, rir: 1 }, { w: 35, reps: 10, rir: 1 }] },
      { ex: "db_curl", sets: [{ w: 12.5, reps: 11, rir: 1 }, { w: 12.5, reps: 10, rir: 1 }, { w: 12.5, reps: 8, rir: 1 }] }
    ]},
    { date: "2026-10-16", title: "Day 5 背+胸", note: "练后加腹肌，饭后投篮40分钟", entries: [
      { ex: "pullup", sets: [{ w: 0, reps: 11, rir: 1 }, { w: 0, reps: 9, rir: 2 }, { w: 0, reps: 8, rir: 2 }] },
      { ex: "seated_cable_row", sets: [{ w: 45, reps: 10, rir: 2 }, { w: 45, reps: 9, rir: 1 }, { w: 45, reps: 9, rir: 1 }] },
      { ex: "db_row", sets: [{ w: 22.5, reps: 10, rir: 2 }, { w: 22.5, reps: 10, rir: 1 }, { w: 22.5, reps: 9, rir: 1 }] },
      { ex: "dips", sets: [{ w: 0, reps: 10, rir: 2 }, { w: 0, reps: 8, rir: 2 }, { w: 0, reps: 8, rir: 2 }] },
      { ex: "straight_arm_pulldown", sets: [{ w: 35, reps: 12, rir: 2 }, { w: 35, reps: 12, rir: 2 }] }
    ]},
    { date: "2026-10-17", title: "周末下肢（自由深蹲）", note: "泡沫轴放松+核心收尾", entries: [
      { ex: "back_squat", sets: [{ w: 75, reps: 8, rir: 2 }, { w: 75, reps: 8, rir: 2 }, { w: 75, reps: 8, rir: 2 }, { w: 75, reps: 8, rir: 2 }] },
      { ex: "leg_press", sets: [{ w: 66, reps: 12, rir: 2 }, { w: 66, reps: 12, rir: 2 }, { w: 66, reps: 12, rir: 2 }] },
      { ex: "leg_curl", sets: [{ w: 66, reps: 10, rir: 2 }, { w: 66, reps: 10, rir: 2 }] },
      { ex: "leg_ext", sets: [{ w: 39, reps: 10, rir: 2 }, { w: 39, reps: 10, rir: 2 }] },
      { ex: "lying_leg_raise", sets: [{ w: 0, reps: 14, rir: 2 }, { w: 0, reps: 14, rir: 2 }, { w: 0, reps: 14, rir: 2 }] }
    ]},
    { date: "2026-10-18", title: "自由卧推破局专场", note: "连续两组推起70kg×4，打破一年多瓶颈；练后投篮30分钟", entries: [
      { ex: "flat_bench", sets: [{ w: 60, reps: 7, rir: 2 }, { w: 70, reps: 4, rir: 1 }, { w: 70, reps: 4, rir: 0 }, { w: 65, reps: 4, rir: 0 }] },
      { ex: "db_row", sets: [{ w: 40, reps: 14, rir: 2 }, { w: 45, reps: 12, rir: 2 }] },
      { ex: "incline_flye", sets: [{ w: 12.5, reps: 10, rir: 2 }, { w: 12.5, reps: 10, rir: 2 }, { w: 12.5, reps: 10, rir: 2 }] },
      { ex: "lat_pulldown", sets: [{ w: 45, reps: 8, rir: 2 }, { w: 45, reps: 8, rir: 2 }] }
    ]},
    { date: "2026-10-23", title: "回归·背", note: "咽炎第5天，痰已消失；划船超回归处方已记录", entries: [
      { ex: "lat_pulldown", sets: [{ w: 35, reps: 12, rir: 3 }, { w: 35, reps: 12, rir: 3 }, { w: 35, reps: 12, rir: 3 }] },
      { ex: "seated_cable_row", sets: [{ w: 40, reps: 10, rir: 2 }, { w: 40, reps: 10, rir: 2 }, { w: 40, reps: 10, rir: 2 }] }
    ]},
    { date: "2026-10-24", title: "回归·肩（酒店哑铃房）", note: "器械最重12kg，用次数做到位RIR；当晚熬夜至3:30", entries: [
      { ex: "db_shoulder_press", sets: [{ w: 12, reps: 14, rir: 3 }, { w: 12, reps: 14, rir: 3 }, { w: 12, reps: 14, rir: 3 }] },
      { ex: "lateral_raise", sets: [{ w: 10, reps: 12, rir: 2 }, { w: 8, reps: 14, rir: 2 }, { w: 8, reps: 14, rir: 2 }] },
      { ex: "db_curl", sets: [{ w: 12, reps: 11, rir: 2 }, { w: 12, reps: 11, rir: 2 }] }
    ]},
    { date: "2026-10-26", title: "Day 1 胸+背（80~90%）", note: "病后回归首个正式日，力量近零损失；练后香蕉+蛋白粉+2鸡蛋", entries: [
      { ex: "smith_incline", sets: [{ w: 22.5, reps: 8, rir: 2 }, { w: 22.5, reps: 8, rir: 2 }, { w: 22.5, reps: 8, rir: 2 }, { w: 20, reps: 7, rir: 2 }] },
      { ex: "lat_pulldown", sets: [{ w: 40, reps: 10, rir: 2 }, { w: 40, reps: 10, rir: 2 }, { w: 40, reps: 10, rir: 2 }] },
      { ex: "db_incline_press", sets: [{ w: 20, reps: 11, rir: 2 }, { w: 22.5, reps: 8, rir: 2 }, { w: 22.5, reps: 8, rir: 2 }] },
      { ex: "db_row", sets: [{ w: 22.5, reps: 10, rir: 2 }, { w: 22.5, reps: 10, rir: 2 }, { w: 22.5, reps: 10, rir: 2 }] }
    ]},
    { date: "2026-10-28", title: "Day 4 肩+手臂（满负荷）", note: "痊愈后首个满负荷日，耗时38分钟，肩臂满血", entries: [
      { ex: "db_shoulder_press", sets: [{ w: 22.5, reps: 8, rir: 2 }, { w: 22.5, reps: 7, rir: 1 }, { w: 22.5, reps: 8, rir: 1 }] },
      { ex: "lateral_raise", sets: [{ w: 10, reps: 14, rir: 2 }, { w: 10, reps: 13, rir: 2 }, { w: 10, reps: 11, rir: 0 }, { w: 10, reps: 12, rir: 0 }] },
      { ex: "reverse_pec_deck", sets: [{ w: 40, reps: 14, rir: 1 }, { w: 40, reps: 12, rir: 1 }, { w: 40, reps: 11, rir: 1 }] },
      { ex: "pushdown", sets: [{ w: 40, reps: 10, rir: 1 }, { w: 40, reps: 10, rir: 0 }, { w: 35, reps: 10, rir: 2 }] },
      { ex: "db_curl", sets: [{ w: 12.5, reps: 8, rir: 0 }, { w: 12.5, reps: 7, rir: 0 }, { w: 10, reps: 10, rir: 2 }] }
    ]},
    { date: "2026-10-30", title: "Day 5 背+胸（满负荷）", note: "背部满血，引体第2组11次RIR0；双杠受周三三头疲劳影响低于处方属预判内", entries: [
      { ex: "pullup", sets: [{ w: 0, reps: 11, rir: 1 }, { w: 0, reps: 11, rir: 0 }, { w: 0, reps: 7, rir: 1 }] },
      { ex: "seated_cable_row", sets: [{ w: 45, reps: 10, rir: 2 }, { w: 45, reps: 10, rir: 2 }, { w: 45, reps: 9, rir: 2 }] },
      { ex: "db_row", sets: [{ w: 22.5, reps: 10, rir: 2 }, { w: 22.5, reps: 10, rir: 1 }, { w: 22.5, reps: 10, rir: 1 }] },
      { ex: "dips", sets: [{ w: 0, reps: 8, rir: 2 }, { w: 0, reps: 7, rir: 1 }, { w: 0, reps: 7, rir: 1 }] },
      { ex: "straight_arm_pulldown", sets: [{ w: 35, reps: 12, rir: 2 }, { w: 35, reps: 12, rir: 2 }] }
    ]}
  ]
};
