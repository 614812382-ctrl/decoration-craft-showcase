export interface CraftStep {
  order: number
  title: string
  description: string
}

export interface CraftHighlight {
  title: string
  desc: string
}

export interface Craft {
  id: string
  name: string
  image: string
  categoryId: string
  description: string
  highlights: CraftHighlight[]
  steps: CraftStep[]
  tips: string[]
}

export interface CraftCategory {
  id: string
  name: string
  cover: string
  icon: string
  slogan: string
  description: string
  crafts: Craft[]
}

export const craftCategories: CraftCategory[] = [
  {
    id: 'fangxian',
    name: '放线放样',
    cover: '/images/web/cover-fangxian.jpg',
    icon: '🔫',
    slogan: '隐蔽工程，安全第一',
    description: '看不见的地方，我们花更多心思',
    crafts: [
      {
        id: 'jingzhun-fangxian',
        name: '精准放线工艺',
        image: '/images/放线.png',
        categoryId: 'fangxian',
        description: '超十台水平仪确定全屋轴线，误差降至最低；全屋统一放线，完成面更精准',
        highlights: [
          { title: '全屋统一放线', desc: '超十台水平仪确定全屋轴线，误差降至最低' },
          { title: '完成面更精准', desc: '所有工序按统一基准线施工，减少误差累积' },
        ],
        steps: [
          { order: 1, title: '测量标高', description: '测量全屋地面高差，确定统一基准面' },
          { order: 2, title: '弹水平线', description: '距地面1000mm弹水平基准线，误差≤2mm' },
          { order: 3, title: '弹定位线', description: '家具、插座、开关、吊顶边界等定位线' },
          { order: 4, title: '复核确认', description: '业主、设计师、项目经理三方确认，拍照存档' },
        ],
        tips: ['水平线需用激光水平仪复核', '放线完成后需业主签字确认', '所有隐蔽工程位置必须精确定位'],
      },
      {
        id: 'qiangruodian-fencao',
        name: '强弱电分槽工艺',
        image: '/images/ppt/水电-红蓝分色.png',
        categoryId: 'fangxian',
        description: '强弱电分色分槽，交叉处锡箔屏蔽；大弯工艺线管可抽动，检修更方便',
        highlights: [
          { title: '分色分槽', desc: '强弱电管线红蓝分色，分槽敷设，互不干扰' },
          { title: '锡箔屏蔽', desc: '强弱电交叉处包裹锡箔纸，有效屏蔽电磁干扰' },
          { title: '大弯工艺', desc: '线管弯头采用大弯工艺，后期可抽动换线，检修方便' },
        ],
        steps: [
          { order: 1, title: '弹线定位', description: '根据设计图纸在墙面弹出水电走向线' },
          { order: 2, title: '开槽布管', description: '强电弱电分管分槽敷设，交叉处锡箔屏蔽' },
          { order: 3, title: '穿线固定', description: '大弯工艺布管，穿线率≤40%，方便后期抽动' },
        ],
        tips: ['强弱电间距≥300mm', '线管弯头使用大弯工艺', '严禁强弱电同槽敷设'],
      },
      {
        id: 'shuidian-zouding',
        name: '厨卫走顶工艺',
        image: '/images/水电走顶.png',
        categoryId: 'fangxian',
        description: '厨卫走顶，电上水下，热上冷下，间距规范，转角加固；摇表打压齐上阵，入住更安心',
        highlights: [
          { title: '厨卫走顶', desc: '水管电线全部从顶部走线，避免地面开槽破坏结构' },
          { title: '电上水下', desc: '电路在上层，水路在下层，即使漏水也不浸泡电路' },
          { title: '打压检测', desc: '水电检测摇表打压齐上阵，确保入住安全无忧' },
        ],
        steps: [
          { order: 1, title: '顶部定位', description: '根据放线确定厨卫顶部水电走向' },
          { order: 2, title: '分层布管', description: '电管在上，水管在下，热管在上，冷管在下' },
          { order: 3, title: '间距规范', description: '冷热水管间距≥150mm，转角处加固处理' },
          { order: 4, title: '打压测试', description: '水路打压0.8MPa保压30分钟，电路绝缘摇表测试' },
        ],
        tips: ['水管使用PPR热熔连接', '热水管需包保温棉', '打压测试需业主在场见证'],
      },
    ],
  },
  {
    id: 'mugong',
    name: '木工施工',
    cover: '/images/web/cover-mugong.jpg',
    icon: '🔨',
    slogan: '精工细作，稳固耐用',
    description: '看得见的颜值，藏着实打实的稳固',
    crafts: [
      {
        id: 'diaoding-longgu',
        name: '吊顶龙骨工艺',
        image: '/images/吊顶整板.png',
        categoryId: 'mugong',
        description: '吊杆选用φ8吊筋；主龙骨间距900mm，副龙骨间距300mm；石膏板整板安装',
        highlights: [
          { title: 'φ8吊筋', desc: '吊杆选用φ8吊筋，承重更强，更稳固' },
          { title: '标准间距', desc: '主龙骨间距900mm，副龙骨间距300mm，受力均匀' },
          { title: '整板安装', desc: '石膏板整板安装，减少接缝，提升整体强度' },
        ],
        steps: [
          { order: 1, title: '弹线定位', description: '根据设计图纸弹出吊顶水平线和造型线' },
          { order: 2, title: '安装吊筋', description: '选用φ8吊筋，间距≤900mm，膨胀螺栓固定' },
          { order: 3, title: '架设龙骨', description: '安装主龙骨、副龙骨，间距严格按标准执行' },
          { order: 4, title: '封板固定', description: '石膏板整板安装，自攻螺丝固定，间距≤200mm' },
        ],
        tips: ['吊筋必须垂直，偏差≤5mm', '龙骨转角处需加斜撑', '石膏板整板安装减少接缝'],
      },
      {
        id: 'diaoding-bafeng',
        name: '吊顶防裂工艺',
        image: '/images/L转角八字角.png',
        categoryId: 'mugong',
        description: '接缝采用八字缝；拐角L型整板，有效消除应力，防止开裂',
        highlights: [
          { title: '八字缝工艺', desc: '石膏板接缝采用八字缝处理，增加填缝材料附着力' },
          { title: 'L型整板', desc: '吊顶转角处使用L型整板，无拼接缝，消除应力集中' },
          { title: '防开裂', desc: '双重防裂措施，确保吊顶长期平整不开裂' },
        ],
        steps: [
          { order: 1, title: '整板切割', description: '转角处按尺寸整板切割成L型' },
          { order: 2, title: '八字处理', description: '板缝切割成八字形，增加嵌缝石膏填充量' },
          { order: 3, title: '嵌缝加固', description: '嵌缝石膏+牛皮纸带+玻璃纤维网格布三层处理' },
        ],
        tips: ['转角处严禁拼接，必须整板', '八字缝深度约1/3板厚', '嵌缝材料需充分干燥后再打磨'],
      },
      {
        id: 'chuanglianhe-ruqiang',
        name: '窗帘盒入墙工艺',
        image: '/images/窗帘盒入墙.png',
        categoryId: 'mugong',
        description: '窗帘盒入墙抗裂牢固更耐用，与墙面齐平，整体更简洁美观',
        highlights: [
          { title: '入墙设计', desc: '窗帘盒两端嵌入墙体，与墙面齐平，无突兀感' },
          { title: '抗裂牢固', desc: '结构更稳固，长期使用不易变形开裂' },
          { title: '更耐用', desc: '整体受力均匀，使用寿命更长' },
        ],
        steps: [
          { order: 1, title: '开槽预留', description: '墙面开槽预留窗帘盒位置，槽深≥150mm' },
          { order: 2, title: '安装盒体', description: '木基层盒体安装入槽，与墙体固定牢固' },
          { order: 3, title: '封面处理', description: '石膏板封面，接缝做抗裂处理，与墙面齐平' },
        ],
        tips: ['盒体深度≥150mm，适配双层窗帘', '预留电动窗帘电源线', '与墙面交接处需挂网防裂'],
      },
    ],
  },
  {
    id: 'qizhu-fangshui',
    name: '砌筑防水',
    cover: '/images/web/cover-fangshui.jpg',
    icon: '🛡️',
    slogan: '细节把控，滴水不漏',
    description: '墙内地下藏匠心，防渗固基筑屏障',
    crafts: [
      {
        id: 'shiqu-diliang',
        name: '湿区地梁浇筑',
        image: '/images/湿区地梁.png',
        categoryId: 'qizhu-fangshui',
        description: '新建墙体湿区地梁浇筑，墙体砌筑植筋更牢固，从源头杜绝渗漏隐患',
        highlights: [
          { title: '地梁浇筑', desc: '卫生间湿区地面浇筑混凝土止水坎，形成防水屏障' },
          { title: '植筋加固', desc: '墙体砌筑时植入钢筋，增强与原有结构的连接强度' },
          { title: '更牢固', desc: '整体结构更稳固，有效防止沉降和开裂' },
        ],
        steps: [
          { order: 1, title: '地面凿毛', description: '地面凿毛增强粘结力，清理干净' },
          { order: 2, title: '支模浇筑', description: '模板支设后浇筑C20混凝土地梁，高度≥150mm' },
          { order: 3, title: '植筋砌筑', description: '地梁养护后在墙体交接处植入钢筋，再砌筑墙体' },
          { order: 4, title: '养护验收', description: '养护7天后进行防水施工，确保强度达标' },
        ],
        tips: ['地梁需与地面钢筋连接', '门槛石下方也需做防水处理', '新旧墙体交接处必须植筋'],
      },
      {
        id: 'fangshui-yinjiao',
        name: '防水阴角工艺',
        image: '/images/防水阴角.png',
        categoryId: 'qizhu-fangshui',
        description: '阴角管根抹弧单独涂刷加强处理，避免应力集中导致防水层开裂',
        highlights: [
          { title: '抹弧处理', desc: '阴角和管道根部抹成圆弧形，消除应力集中点' },
          { title: '加强涂刷', desc: '阴角管根处单独加强涂刷，形成双重防水屏障' },
          { title: '防开裂', desc: '圆弧形处理避免直角处防水层因应力而开裂' },
        ],
        steps: [
          { order: 1, title: '基层处理', description: '清除浮灰、油污，保持基面干燥、坚实' },
          { order: 2, title: '抹弧倒角', description: '阴角和管根处用水泥砂浆抹成R≥20mm圆角' },
          { order: 3, title: '加强涂刷', description: '阴角管根处先涂刷一层防水加强层' },
          { order: 4, title: '整体防水', description: '横竖交叉涂刷2-3遍，总厚度≥1.5mm' },
        ],
        tips: ['地面防水上翻≥300mm', '淋浴区墙面防水高度≥1800mm', '管根处需做附加层'],
      },
      {
        id: 'bishui-shiyan',
        name: '48小时闭水试验',
        image: '/images/ppt/防水-闭水试验.png',
        categoryId: 'qizhu-fangshui',
        description: '四十八小时静置闭水，细微渗水无处藏匿，确保防水万无一失',
        highlights: [
          { title: '48小时闭水', desc: '蓄水深度≥20mm，静置48小时，充分检验防水效果' },
          { title: '细微渗水无处藏', desc: '长时间静置，任何细微渗水都能被发现' },
          { title: '万无一失', desc: '闭水试验合格后方可进行下一道工序' },
        ],
        steps: [
          { order: 1, title: '封堵管口', description: '用堵头封堵所有下水管口，防止漏水' },
          { order: 2, title: '蓄水标记', description: '蓄水深度≥20mm，在墙面标记水位线' },
          { order: 3, title: '静置观察', description: '静置48小时，期间每日检查水位变化' },
          { order: 4, title: '楼下检查', description: '到楼下住户天花板检查有无渗漏痕迹' },
        ],
        tips: ['闭水试验需业主在场见证', '水位下降超过5mm需重新做防水', '闭水合格后方可贴砖'],
      },
    ],
  },
  {
    id: 'wagong',
    name: '瓦工铺贴',
    cover: '/images/web/cover-wagong.jpg',
    icon: '🧱',
    slogan: '精工匠心，完美铺贴',
    description: '大家只看瓷砖空鼓率，我们深耕铺贴每一步',
    crafts: [
      {
        id: 'boqie-gongyi',
        name: '墙砖薄贴工艺',
        image: '/images/铺贴封面.png',
        categoryId: 'wagong',
        description: '墙砖薄贴更牢固，瓷砖找平器贴砖平整无忧，空鼓率远低于行业标准',
        highlights: [
          { title: '薄贴更牢固', desc: '采用瓷砖胶薄贴工艺，粘结强度远超传统水泥砂浆' },
          { title: '找平器辅助', desc: '使用瓷砖找平器，确保每块砖平整对齐' },
          { title: '平整无忧', desc: '专业工具+标准工艺，贴砖平整度有保障' },
        ],
        steps: [
          { order: 1, title: '基层处理', description: '墙面找平、清理浮灰，涂刷界面剂' },
          { order: 2, title: '齿刮瓷砖胶', description: '用齿形刮板将瓷砖胶刮成均匀条纹' },
          { order: 3, title: '铺贴调平', description: '铺贴后使用瓷砖找平器调整水平和缝隙' },
          { order: 4, title: '养护固化', description: '24小时内禁止触碰，待瓷砖胶完全固化' },
        ],
        tips: ['大砖上墙需使用C2级以上瓷砖胶', '留缝宽度≥2mm，便于美缝', '铺贴前需浸泡瓷砖'],
      },
      {
        id: 'qizi-guai',
        name: '七字拐工艺',
        image: '/images/七字拐.png',
        categoryId: 'wagong',
        description: '瓷砖L型裁切采用七字拐工艺，线盒开孔倒圆角，有效降低瓷砖开裂风险',
        highlights: [
          { title: 'L型整板裁切', desc: '转角处整块瓷砖L型裁切，无拼接缝' },
          { title: '七字拐工艺', desc: '转角受力点整块瓷砖覆盖，避免崩瓷开裂' },
          { title: '线盒倒圆角', desc: '线盒开孔处倒圆角处理，有效降低开裂风险' },
        ],
        steps: [
          { order: 1, title: '精确排版', description: '提前计算转角尺寸，精确排版' },
          { order: 2, title: '整板裁切', description: '整块瓷砖按七字形精确裁切' },
          { order: 3, title: '线盒开孔', description: '线盒位置开孔后倒圆角处理' },
          { order: 4, title: '精准铺贴', description: '转角处一次性铺贴到位，无缝拼接' },
        ],
        tips: ['裁切精度要求±1mm', '建议使用水刀或专业切割机', '铺贴前需预排版确认'],
      },
      {
        id: 'haitang-jiao',
        name: '海棠角工艺',
        image: '/images/海棠角.png',
        categoryId: 'wagong',
        description: '阳角拼接海棠角，更安全、更牢固、更美观，告别丑陋的阳角条',
        highlights: [
          { title: '更安全', desc: '45°倒角拼接，边缘圆润，不易磕碰伤人' },
          { title: '更牢固', desc: '整块瓷砖拼接，粘结面积大，不易脱落' },
          { title: '更美观', desc: '精致的海棠花状倒角，告别突兀的阳角条' },
        ],
        steps: [
          { order: 1, title: '精确切割', description: '瓷砖边缘切割45°斜边，精度±1mm' },
          { order: 2, title: '打磨抛光', description: '对切割边进行打磨，去除毛刺锐边' },
          { order: 3, title: '拼接留缝', description: '两块瓷砖45°拼接，预留2mm美缝缝隙' },
          { order: 4, title: '美缝处理', description: '使用与瓷砖同色系美缝剂，精致收口' },
        ],
        tips: ['切割建议使用专业水刀', '打磨后需检查边缘平整度', '美缝需在铺贴7天后进行'],
      },
    ],
  },
  {
    id: 'yougong',
    name: '油工施工',
    cover: '/images/web/cover-yougong.jpg',
    icon: '🎨',
    slogan: '精雕细琢，焕彩新生',
    description: '肉眼所见温润漆面，暗藏多处匠心',
    crafts: [
      {
        id: 'chongjin-zhaoping',
        name: '墙面冲筋找平',
        image: '/images/冲筋.png',
        categoryId: 'yougong',
        description: '墙面冲筋找平，冲筋打底筑牢平直根基，确保墙面垂直平整度≤3mm/2m',
        highlights: [
          { title: '冲筋打底', desc: '先做冲筋条形成垂直基准面，再大面积找平' },
          { title: '平直根基', desc: '墙面垂直平整度误差≤3mm/2m，远超行业标准' },
          { title: '定制柜福音', desc: '墙面精准平直，定制柜安装无缝贴合' },
        ],
        steps: [
          { order: 1, title: '弹线定位', description: '墙面弹垂直线和水平线，确定冲筋位置' },
          { order: 2, title: '贴冲筋条', description: '用靠尺做基准贴冲筋条，间距≤1500mm' },
          { order: 3, title: '分层刮平', description: '两筋之间分层刮石膏找平，每层≤10mm' },
          { order: 4, title: '打磨验收', description: '干透后打磨，2米靠尺验收平整度' },
        ],
        tips: ['冲筋条需充分干燥后方可刮平', '每层石膏厚度≤10mm', '定制柜安装墙面精度要求更高'],
      },
      {
        id: 'quanwu-guawang',
        name: '全屋挂网工艺',
        image: '/images/墙面挂网.png',
        categoryId: 'yougong',
        description: '全屋挂网工艺，全屋挂网筑牢抗裂基底，有效防止墙面开裂',
        highlights: [
          { title: '全屋挂网', desc: '墙面批腻子前满铺玻纤网格布，全覆盖无遗漏' },
          { title: '筑牢基底', desc: '网格布分散应力，有效防止墙面开裂' },
          { title: '抗裂增强', desc: '新旧墙体、线槽处重点加固，抗裂效果更佳' },
        ],
        steps: [
          { order: 1, title: '基层处理', description: '清理浮灰、油污，涂刷界面剂增强粘结' },
          { order: 2, title: '铺贴网格布', description: '满铺玻纤网格布，搭接宽度≥100mm' },
          { order: 3, title: '重点加固', description: '新旧墙体交接处、线槽处双层网格布加固' },
          { order: 4, title: '批刮腻子', description: '网格布上批刮底层腻子，覆盖网格布纹路' },
        ],
        tips: ['网格布需铺贴平整无气泡', '搭接处需充分重叠', '线槽处必须双层网格布加固'],
      },
      {
        id: 'diqi-mianqi',
        name: '一底两面工艺',
        image: '/images/ppt/油工-漆面完成.png',
        categoryId: 'yougong',
        description: '一遍底漆两遍面漆，呈现温润饱满漆面，色泽均匀，质感细腻',
        highlights: [
          { title: '一底两面', desc: '一遍底漆封闭基层，两遍面漆呈现饱满色泽' },
          { title: '温润饱满', desc: '漆面色泽均匀，质感细腻，触感温润' },
          { title: '耐久保护', desc: '底漆增强附着力，面漆提供持久保护' },
        ],
        steps: [
          { order: 1, title: '底漆封闭', description: '涂刷一遍底漆，封闭基层、增强附着力' },
          { order: 2, title: '第一遍面漆', description: '底漆干透后涂刷第一遍面漆' },
          { order: 3, title: '打磨修补', description: '第一遍面漆干透后轻微打磨，修补瑕疵' },
          { order: 4, title: '第二遍面漆', description: '涂刷第二遍面漆，呈现温润饱满效果' },
        ],
        tips: ['每遍漆需充分干燥后再进行下一遍', '施工温度宜在5-35℃之间', '避免雨天或高湿度环境施工'],
      },
    ],
  },
]

export function getCategoryById(id: string): CraftCategory | undefined {
  return craftCategories.find(c => c.id === id)
}

export function getCraftById(id: string): Craft | undefined {
  for (const cat of craftCategories) {
    const craft = cat.crafts.find(c => c.id === id)
    if (craft) return craft
  }
  return undefined
}

export function getAllCrafts(): Craft[] {
  return craftCategories.flatMap(c => c.crafts)
}
