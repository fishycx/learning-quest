/* ===========================================================
   BLENDER QUEST — 关卡数据
   15 关 · 5 个世界 · 45 道挑战
   =========================================================== */

const WORLDS = [
  {
    id: 'w1',
    roman: 'I',
    name: '基础营地',
    en: 'BASE CAMP',
    color: '#4aa8ff',
    tagline: '先学会在 3D 空间里走路',
    desc: '界面、视口、变换和修改器。把这些练成肌肉记忆，后面建模才不会一边学一边迷路。',
    levels: [
      {
        id: 'l1',
        no: 1,
        icon: '🧭',
        title: '视口生存指南',
        subtitle: '界面、导航与 Blender 的脾气',
        story: '你打开 Blender，默认场景里有一个立方体、一盏灯、一台摄像机。别急着建模，先学会在 3D 空间里移动。',
        skills: ['3D Viewport', '视图导航', '活动物体', 'F3 搜索'],
        lessons: [
          {
            title: '界面与三大区域',
            body: 'Blender 的界面由工作区组成：Layout、Modeling、Shading、Animation、Rendering。最核心的三个区域是 3D 视口、大纲视图（Outliner）和属性面板（Properties）。大纲视图回答“场景里有什么”，属性面板回答“当前选中的东西是什么”。',
            code: "鼠标中键拖动        # 旋转视图\nShift + 中键拖动    # 平移视图\n滚轮                # 缩放\nNumpad 1 / 3 / 7    # 前视图 / 右视图 / 顶视图\nNumpad 5            # 正交 / 透视切换\nHome                # 框选场景中的全部物体\nF3                  # 搜索任何命令",
            note: '视图操作不会改变物体，只改变你观察它的方式。先练到不会迷路，再开始建模。'
          },
          {
            title: '选择、活动物体与模式',
            body: '左键选择，Shift 追加选择，A 全选，Alt+A 取消。最后选中的那个物体叫“活动物体”，属性面板、修改器和父级操作都以它为准。Tab 在物体模式和编辑模式之间切换，Ctrl+Tab 进入姿态模式。模式决定了你手里拿的是“整体”还是“点线面”。',
            code: "Tab          # Object Mode <-> Edit Mode\nCtrl + Tab   # Pose Mode（绑定后）\nA / Alt + A  # 全选 / 取消选择\nShift + 点击 # 追加选择\nF2           # 重命名当前物体",
            note: '如果属性面板看起来“不对”，先检查你选中的是哪个物体，以及它是不是活动物体。'
          }
        ],
        mission: '打开 Blender，用中键、Shift+中键和滚轮把默认立方体从六个方向各看一遍，再用 Home 框选全部物体。',
        takeaway: '先看明白，再动手；先确认活动物体，再改参数。',
        quiz: [
          {
            type: 'choice',
            q: '在 3D 视口中旋转观察场景，默认用哪个操作？',
            options: ['鼠标中键拖动', '鼠标左键拖动', '滚动滚轮', '鼠标右键单击'],
            answer: 0,
            explain: 'Blender 默认用中键旋转视图，Shift+中键平移，滚轮缩放。左键用于选择和拖拽物体，不要和视图导航混在一起。'
          },
          {
            type: 'choice',
            q: '想快速切到正前视图，应该按？',
            options: ['Numpad 1', 'Numpad 3', 'Numpad 7', 'Numpad 0'],
            answer: 0,
            explain: 'Numpad 1 是前视图，3 是右视图，7 是顶视图，0 是摄像机视图。再按一次 Numpad 5 可以在正交和透视之间切换。'
          },
          {
            type: 'order',
            q: '把“选中立方体并挤出一个面”的操作按正确顺序排列。',
            lines: [
              '左键选中立方体',
              '按 Tab 进入编辑模式',
              '按 3 切换到面选择模式',
              '点击顶面，按 E 沿 Z 轴挤出',
              '按 Tab 回到物体模式'
            ],
            explain: '先选中物体，再进入编辑模式；1/2/3 分别对应点、线、面选择。挤出前先确认选中的是面，否则你可能挤出的是边或点。'
          }
        ]
      },
      {
        id: 'l2',
        no: 2,
        icon: '🧱',
        title: '物体变形术',
        subtitle: 'G / R / S 与原点、吸附',
        story: '你学会了看，现在要学会动。Blender 的三大变换只有三个键：G、R、S。',
        skills: ['G / R / S', '轴约束', '原点', 'Apply Transform'],
        lessons: [
          {
            title: 'G / R / S 与轴约束',
            body: 'G 是移动（Grab），R 是旋转（Rotate），S 是缩放（Scale）。按下之后立刻按 X、Y、Z 可以把操作限制在某个轴上；再按一次同一个轴可以回到全局。数字输入可以精确控制，Enter 确认，Esc 取消。Shift+Z 表示“除了 Z 轴以外”的两个轴。',
            code: "G 然后 X 10 Enter   # 沿 X 轴移动 10 个单位\nR 然后 Z 45 Enter   # 绕 Z 轴旋转 45°\nS 然后 Shift+Z 2    # 只在 XY 平面上缩放 2 倍\nAlt + G / R / S     # 清除位移 / 旋转 / 缩放\nCtrl + Z            # 撤销",
            note: '在 Blender 里，1 个单位默认等于 1 米；做游戏资产时从第一天就按真实尺度建模。'
          },
          {
            title: '原点、吸附与复制',
            body: '原点（Origin）是物体的“把手”，旋转和缩放都围绕它发生。你可以把原点设置到几何中心、3D 游标或世界原点。Shift+D 是普通复制，Alt+D 是关联复制：副本共享同一份网格数据，改一个另一个也会变。Ctrl+A 可以应用位置、旋转和缩放。',
            code: "Shift + D     # 复制\nAlt + D       # 关联复制（共享网格数据）\nCtrl + A      # 应用变换\nShift + S     # 吸附菜单\nObject > Set Origin  # 设置原点",
            note: '导出游戏资产前一定要 Apply Scale；否则引擎里会出现奇怪的缩放、碰撞尺寸和法线问题。'
          }
        ],
        mission: '用 G/R/S 精确摆一组三个立方体：间距 1 米、高度一致、旋转 45°，然后把其中一个改成关联复制。',
        takeaway: '变换看轴，复制看需求，导出前先 Apply。',
        quiz: [
          {
            type: 'choice',
            q: '要沿 X 轴精确移动 5 个单位，正确操作是？',
            options: ['G，X，5，Enter', 'S，X，5，Enter', 'R，X，5，Enter', 'G，5，X，Enter'],
            answer: 0,
            explain: 'G 进入移动，X 约束到 X 轴，输入 5 后 Enter 确认。顺序不能反过来，否则数字会被当成别的输入。'
          },
          {
            type: 'choice',
            q: '复制一个物体，并让副本共享同一份网格数据，应该用？',
            options: ['Alt + D', 'Shift + D', 'Ctrl + D', 'Shift + C'],
            answer: 0,
            explain: 'Shift+D 会复制出独立网格；Alt+D 是关联复制，副本与原物体共享 mesh 数据，修改一个会同步到另一个。'
          },
          {
            type: 'order',
            q: '把“重置并应用一个物体的变换”按正确顺序排列。',
            lines: [
              '选中物体',
              'Alt + G 清除位移',
              'Alt + R 清除旋转',
              'Alt + S 清除缩放',
              'Ctrl + A 应用变换'
            ],
            explain: '先清除不该有的变换，再应用。注意：应用缩放后，修改器的效果和导出尺寸都会按新基准计算。'
          }
        ]
      },
      {
        id: 'l3',
        no: 3,
        icon: '🧩',
        title: '非破坏性思维',
        subtitle: '修改器、集合与场景组织',
        story: '真正的 Blender 高手不是“改得狠”，而是“改得可逆”。',
        skills: ['修改器栈', 'Mirror', '集合', '层级'],
        lessons: [
          {
            title: '修改器栈',
            body: '修改器让你在不破坏原始网格的情况下改变结果。Subdivision Surface 让模型变平滑，Mirror 做对称，Solidify 增厚，Bevel 倒角，Boolean 做切割，Array 做阵列。修改器从下往上依次计算，顺序会改变最终结果；不满意可以随时删掉或调整。',
            code: "# 常用修改器\nSubdivision Surface  # 细分平滑\nMirror               # 镜像\nSolidify             # 增厚\nBevel                # 倒角\nBoolean              # 布尔\nArray                # 阵列",
            note: '修改器顺序会改变结果：先镜像再倒角，和先倒角再镜像，不是同一件事。'
          },
          {
            title: '集合、层级与命名',
            body: '集合（Collection）是大纲视图里的文件夹，用来把场景拆成“角色、环境、灯光、道具”等组。Ctrl+P 设置父级，Alt+P 清除父级；父级适合做整体移动，但不等于集合。养成命名习惯：SM_ 表示静态网格，MAT_ 表示材质，TEX_ 表示贴图。',
            code: "M          # 移动到集合\nCtrl + P   # 设置父级\nAlt + P    # 清除父级\nF2         # 重命名\n# 命名示例：SM_Crate_A / MAT_Crate / TEX_Crate_BaseColor",
            note: '一个干净的大纲视图，能让你在两周后还看得懂自己的文件。'
          }
        ],
        mission: '建一个“工作台”场景：把立方体、灯光、摄像机分别放进三个集合，并用 SM_ / LGT_ / CAM_ 前缀命名。',
        takeaway: '能改参数就别改网格，能分组就别堆在场景根目录。',
        quiz: [
          {
            type: 'choice',
            q: '哪个修改器最适合做左右对称的零件？',
            options: ['Mirror', 'Array', 'Bevel', 'Boolean'],
            answer: 0,
            explain: 'Mirror 会沿指定轴镜像网格；配合 Clipping 可以把中间接缝焊在一起，是硬表面和角色基础建模的高频工具。'
          },
          {
            type: 'choice',
            q: '使用修改器最大的好处是什么？',
            options: [
              '非破坏性，随时可以调整或删除',
              '自动完成 UV 展开',
              '自动烘焙贴图',
              '让模型面数变少'
            ],
            answer: 0,
            explain: '修改器保留原始网格，只是改变计算结果。你可以随时回到低模状态调整，不必担心把模型“改死”。'
          },
          {
            type: 'order',
            q: '做一个左右对称的硬表面零件，按合理顺序排列。',
            lines: [
              '添加一个立方体并调整大形',
              '进入编辑模式，删除右半边',
              '添加 Mirror 修改器',
              '添加 Bevel 修改器',
              '检查法线并设置平滑'
            ],
            explain: '先做一半，再镜像；倒角放在镜像之后，才能让接缝两侧的倒角保持一致。最后检查法线，避免黑面。'
          }
        ]
      }
    ]
  },
  {
    id: 'w2',
    roman: 'II',
    name: '建模工坊',
    en: 'THE WORKSHOP',
    color: '#ff8a3d',
    tagline: '从立方体到可用的模型',
    desc: '点、线、面、UV、硬表面、雕刻与重拓扑。建模不是堆细节，而是用最少的结构表达最准确的形状。',
    levels: [
      {
        id: 'l4',
        no: 4,
        icon: '🪄',
        title: '网格炼金',
        subtitle: '挤出、循环切割与法线',
        story: '从立方体开始，把点、线、面变成你想要的东西。',
        skills: ['编辑模式', 'Extrude', 'Loop Cut', '法线'],
        lessons: [
          {
            title: '编辑模式与核心工具',
            body: 'Tab 进入编辑模式，1/2/3 切换点、线、面选择。E 挤出，I 内插，Ctrl+R 循环切割，Ctrl+B 倒角，K 切割，F 填充边或面。大多数建模操作都围绕“选择—变换—挤出/倒角”这个循环展开。',
            code: "E          # 挤出\nI          # 内插\nCtrl + R   # 循环切割\nCtrl + B   # 倒角\nK          # 切割\nF          # 填充边 / 面\nShift + N  # 重新计算法线",
            note: '建模时尽量保持四边面（quads）；三角面通常留给最终导出或雕刻，不要一开始就把拓扑弄乱。'
          },
          {
            title: '支撑线与硬表面',
            body: '硬表面的关键是“支撑线”：在转角附近加一条线，让细分或倒角有地方收住。你可以用 Bevel 修改器配合 Weighted Normal，或者手动加循环线。平滑着色时，用 Sharp 标记或按角度指定锐边；出现黑面、破面，先检查法线方向。',
            code: "# 让倒角保持锐利\nBevel 修改器 + Segments 2–3\nWeighted Normal 修改器\nShade Smooth + 标记 Sharp\n# 检查法线：Shift + N 重算，或打开 Face Orientation",
            note: '法线朝向错误会让材质变黑、布尔失败、导出后翻面。建模阶段就要养成检查法线的习惯。'
          }
        ],
        mission: '只用立方体、挤出、循环切割和倒角，做一个带凹槽的机械零件；检查法线后导出 GLB，在 three.js 里看一眼。',
        takeaway: '结构对了，细节才有意义；法线错了，什么材质都救不回来。',
        quiz: [
          {
            type: 'choice',
            q: '在编辑模式中挤出面的快捷键是？',
            options: ['E', 'I', 'F', 'K'],
            answer: 0,
            explain: 'E 是 Extrude（挤出），I 是 Inset（内插），F 是 Fill（填充），K 是 Knife（切割）。这几个键会贯穿你的整个建模过程。'
          },
          {
            type: 'choice',
            q: '沿一圈添加循环切割，默认快捷键是？',
            options: ['Ctrl + R', 'Ctrl + B', 'Ctrl + E', 'Ctrl + L'],
            answer: 0,
            explain: 'Ctrl+R 进入 Loop Cut，滚轮可以增加切割数量，左键确认位置。Ctrl+B 是倒角，Ctrl+E 是边菜单。'
          },
          {
            type: 'order',
            q: '从立方体做一个倒角盒子，按合理顺序排列。',
            lines: [
              '添加一个立方体',
              'Tab 进入编辑模式',
              'Ctrl + R 添加一条循环线',
              'Ctrl + B 做倒角',
              'Shift + N 重新计算法线'
            ],
            explain: '先有结构（循环线），再做倒角，最后检查法线。倒角宽度要小于相邻支撑线的距离，否则会穿插。'
          }
        ]
      },
      {
        id: 'l5',
        no: 5,
        icon: '🗿',
        title: '硬表面与雕刻',
        subtitle: 'Boolean、Sculpt 与重拓扑',
        story: '有些形状需要精确，有些形状需要手感。硬表面和雕刻是两把不同的武器。',
        skills: ['Boolean', 'Bevel', 'Sculpt', 'Retopology'],
        lessons: [
          {
            title: '硬表面：块面、布尔与倒角',
            body: '硬表面建模从大块面开始，用 Boolean 快速切出结构，再用 Bevel 和 Weighted Normal 收边。布尔是“快速得到形状”，不是“自动得到好拓扑”；切割后要检查重叠面、非法几何和法线。复杂零件可以先拆成几个部分，再决定是否合并。',
            code: "Boolean (Difference) → Apply\nBevel → Segments 2\nWeighted Normal\n# 布尔后检查：重叠面、非法几何、法线\n# 需要可编辑拓扑时，考虑手动布线或重拓扑",
            note: 'Boolean 适合硬表面和快速原型；角色、布料和需要大幅变形的部位，尽量用规整的四边形拓扑。'
          },
          {
            title: '雕刻：从球体到角色',
            body: '雕刻模式用笔刷直接推拉表面：Draw、Clay Strips、Grab、Smooth、Crease 是最常用的五把刷子。Dyntopo 让网格随笔刷自适应加密，Voxel Remesh 可以把模型重新变成均匀的封闭网格，Multires 则适合在低模上叠加细节。F 调笔刷半径，Shift+F 调强度。',
            code: "Sculpt Mode\nF          # 调整笔刷半径\nShift + F  # 调整笔刷强度\nCtrl + R   # Voxel Remesh\n# 常用笔刷：Draw / Clay Strips / Grab / Smooth / Crease",
            note: '雕刻是高模，游戏和动画最终往往需要重拓扑成低模；不要让几百万面成为最终资产。'
          }
        ],
        mission: '用球体雕一个简单的蘑菇头，再用 Voxel Remesh 重新网格化；然后用 Decimate 或手动重拓扑做一个低模版本。',
        takeaway: '硬表面靠结构，雕刻靠观察；高模负责细节，低模负责运行。',
        quiz: [
          {
            type: 'choice',
            q: 'Boolean 修改器最适合用来做什么？',
            options: [
              '快速切出硬表面结构',
              '给角色做皮肤细节',
              '自动展开 UV',
              '烘焙法线贴图'
            ],
            answer: 0,
            explain: 'Boolean 用两个网格做并集、差集或交集，适合快速切出机械结构、开孔和凹槽。它不是自动拓扑工具，切割后仍要清理。'
          },
          {
            type: 'choice',
            q: '雕刻完的高模为什么通常需要重拓扑？',
            options: [
              '减少面数，并获得可控、可动画的拓扑',
              '让模型自动变成金属材质',
              '让渲染自动变快，不需要灯光',
              '因为 Blender 不能导出高模'
            ],
            answer: 0,
            explain: '雕刻网格通常面数极高且布线不规则。重拓扑能得到干净的低模，方便 UV、绑定、动画和引擎运行。'
          },
          {
            type: 'order',
            q: '做一把硬表面小刀，按合理顺序排列。',
            lines: [
              '建立刀身的基础块面',
              '用 Boolean 切出刀刃与护手',
              'Apply Boolean 并清理几何',
              '用 Bevel + Weighted Normal 收边',
              '检查法线与重叠面'
            ],
            explain: '先用大形确定比例，再布尔切割，清理后再倒角。倒角放在布尔之后，才能沿着最终轮廓收边。'
          }
        ]
      },
      {
        id: 'l6',
        no: 6,
        icon: '🧵',
        title: 'UV 与贴图',
        subtitle: '缝合线、展开与 Texel Density',
        story: '没有 UV，贴图就是一张无处安放的画。',
        skills: ['Seam', 'Unwrap', 'Pack Islands', 'PBR'],
        lessons: [
          {
            title: '标记缝合线与展开',
            body: 'UV 展开就像把纸盒拆平：先决定从哪里剪开（缝合线），再展开（Unwrap），最后把岛打包（Pack Islands）。缝合线尽量放在不被注意的位置，角色通常在背后、内侧或衣物边缘。展开后用 UV Grid 或棋盘格检查拉伸和比例。',
            code: "Ctrl + E → Mark Seam\nU → Unwrap\nUV Editor → Pack Islands\n# 用 UV Grid 或棋盘格检查拉伸\n# 岛的边缘要留出足够的 margin",
            note: 'UV 不是“点一下自动展开”就结束了；拉伸、接缝位置和 texel density 都会影响最终贴图质量。'
          },
          {
            title: 'Texel Density 与 PBR',
            body: 'Texel density 是“单位面积上有多少像素”。同一场景里，角色脸部和背景墙如果 texel density 差太多，就会一个清楚一个糊。PBR 贴图通常包括 Base Color、Roughness、Metallic、Normal 和 AO；颜色贴图用 sRGB，数据贴图用 Non-Color。',
            code: "Base Color   → sRGB\nRoughness    → Non-Color\nMetallic     → Non-Color\nNormal       → Non-Color\nAO           → Non-Color\n# 在 UV Editor 里用 Average Island Scale 统一比例",
            note: '法线贴图、粗糙度、金属度都是“数据”不是“颜色”，放进 Blender 时要把色彩空间设成 Non-Color。'
          }
        ],
        mission: '给一个木箱做完整 UV：标缝合线、Unwrap、Pack Islands，再用 1K 棋盘格检查是否有拉伸和接缝错位。',
        takeaway: '缝合线藏在看不见的地方，texel density 保持一致。',
        quiz: [
          {
            type: 'choice',
            q: '在 UV 编辑器中展开 UV 的快捷键是？',
            options: ['U', 'Ctrl + U', 'Alt + U', 'Shift + U'],
            answer: 0,
            explain: '在 3D 视口或 UV Editor 中按 U 打开 UV 菜单，选择 Unwrap。Ctrl+U 是打开文件，Alt+U 是其他菜单，不要混淆。'
          },
          {
            type: 'choice',
            q: '法线贴图（Normal Map）应该使用哪个色彩空间？',
            options: ['Non-Color', 'sRGB', 'Filmic', 'AgX'],
            answer: 0,
            explain: '法线贴图存储的是方向数据，不是给人看的颜色，必须使用 Non-Color，否则方向会被色彩空间转换破坏。'
          },
          {
            type: 'order',
            q: '给一个箱子做 UV，按正确顺序排列。',
            lines: [
              '进入编辑模式',
              '选择边并 Mark Seam',
              '按 U 选择 Unwrap',
              '在 UV Editor 中 Pack Islands',
              '用棋盘格贴图检查拉伸'
            ],
            explain: '先决定剪开的位置，再展开，最后打包和检查。缝合线选得不好，展开后再怎么调都会别扭。'
          }
        ]
      }
    ]
  },
  {
    id: 'w3',
    roman: 'III',
    name: '动画剧场',
    en: 'THE STAGE',
    color: '#c084fc',
    tagline: '让静止的东西开始表演',
    desc: '关键帧、曲线、骨骼、蒙皮、走路循环和镜头语言。动画不是让物体动，而是让观众相信它有重量。',
    levels: [
      {
        id: 'l7',
        no: 7,
        icon: '🎞️',
        title: '关键帧与曲线',
        subtitle: '时间、插值与十二原则',
        story: '让静止的物体拥有时间。',
        skills: ['关键帧', 'Graph Editor', '插值', 'Timing'],
        lessons: [
          {
            title: '关键帧与时间轴',
            body: '在某一帧设置一个状态，就是关键帧。Blender 用 I 插入关键帧，用时间轴或摄影表（Dope Sheet）管理它们。两个关键帧之间的过渡由插值决定：Bezier 有缓入缓出，Linear 匀速，Constant 是跳变。动画的“手感”很大程度上来自插值，而不是关键帧数量。',
            code: "I            # 插入关键帧\nAlt + I      # 删除关键帧\nSpace        # 播放 / 暂停\nShift + ←/→  # 跳到首帧 / 尾帧\nT            # 设置插值（曲线编辑器）\n# 24 fps 是常见的影视 / 游戏预览帧率",
            note: '动画不是“关键帧越多越好”，而是关键姿势 + 正确的间距与缓动。'
          },
          {
            title: '曲线编辑器与动画原则',
            body: '曲线编辑器（Graph Editor）把动画变成可以编辑的曲线。你可以调整手柄做 ease in/out，用 F-Curve Modifier 的 Cycles 做循环，用 Noise 做抖动。 anticipation（预备）、squash & stretch（挤压拉伸）、follow-through（跟随）这些原则，最终都体现在曲线和节奏上。',
            code: "Graph Editor\nA            # 选择所有关键帧\nT            # 插值模式\nShift + E    # 外推模式\nF-Curve Modifier → Cycles  # 循环动画",
            note: '先做 blocking（关键姿势），再做 breakdown，最后 polish；不要一上来就抠细节。'
          }
        ],
        mission: '做一个弹跳球：第 1 帧地面、第 12 帧最高点、第 24 帧落地，用曲线编辑器调出缓入缓出，并加一点挤压拉伸。',
        takeaway: '关键姿势决定表演，曲线和节奏决定可信度。',
        quiz: [
          {
            type: 'choice',
            q: '在 Blender 中插入关键帧的默认快捷键是？',
            options: ['I', 'K', 'F', 'T'],
            answer: 0,
            explain: 'I 是 Insert Keyframe。把鼠标放在要记录的属性上按 I，可以只给该属性插入关键帧。'
          },
          {
            type: 'choice',
            q: '想让一段动画无限循环，最直接的做法是？',
            options: [
              '给 F-Curve 添加 Cycles 修改器',
              '把所有关键帧复制 100 遍',
              '提高渲染采样',
              '给物体添加 Array 修改器'
            ],
            answer: 0,
            explain: 'F-Curve Modifier 里的 Cycles 会让曲线按周期重复，不需要手动复制关键帧。适用于走路循环、旋转的风扇等。'
          },
          {
            type: 'order',
            q: '做一个弹跳球，按合理顺序排列。',
            lines: [
              '第 1 帧把球放在地面并插入关键帧',
              '第 12 帧把球移到最高点并插入关键帧',
              '在曲线编辑器调整缓入缓出',
              '给球加 Squash & Stretch',
              '播放并检查节奏'
            ],
            explain: '先确定关键姿势，再调曲线，最后加细节。顺序反过来，你会在还没确定节奏时就开始抠无意义的细节。'
          }
        ]
      },
      {
        id: 'l8',
        no: 8,
        icon: '🦴',
        title: '骨骼与蒙皮',
        subtitle: 'Armature、权重与 IK',
        story: '给模型一副会动的骨架。',
        skills: ['Armature', 'Weight Paint', 'IK', 'Control Rig'],
        lessons: [
          {
            title: 'Armature 与自动权重',
            body: '骨骼系统在 Blender 里叫 Armature。你可以在物体模式下添加骨架，在编辑模式里摆骨骼，在姿态模式里转动它们。选中网格、再选中骨架（骨架为活动物体），Ctrl+P 选择 With Automatic Weights，Blender 会自动计算顶点权重。自动权重只是起点，肩膀、腋下、膝盖、裙摆这些地方一定要手动修。',
            code: "Shift + A → Armature\nCtrl + Tab → Pose Mode\n选中网格，再 Shift 选骨架\nCtrl + P → With Automatic Weights\n# 进入 Weight Paint 修权重\n# 用 Normalize All 保证权重总和为 1",
            note: '自动权重只能保证“能动”，不能保证“好看”。关节处的权重过渡，决定了角色是橡皮人还是活人。'
          },
          {
            title: 'IK / FK 与控制器',
            body: 'FK 是逐节旋转骨骼，适合手臂摆动；IK 是拖动末端控制器，让整条链自动反推关节旋转，适合脚踩地、手抓物。给腿部加 IK 时，通常要设置 Chain Length、Pole Target 和膝盖的优先弯曲方向。复杂角色会用空物体、Copy Transforms、Child Of 等约束做一套控制 rig。',
            code: "Bone Properties → Inverse Kinematics\nChain Length 2\nPole Target\n# 控制器：Empty + Copy Transforms / Child Of\n# 游戏角色导出前通常需要烘焙动画",
            note: '影视 rig 可以很复杂；游戏 rig 要尽量简单，并在导出前把约束和驱动烘焙成骨骼动画。'
          }
        ],
        mission: '建一条三段腿（大腿、小腿、脚），自动权重后加 IK，测试脚踩地时膝盖是否朝正确的方向弯曲。',
        takeaway: '自动权重开局，手动权重收尾；FK 做摆动，IK 做接触。',
        quiz: [
          {
            type: 'choice',
            q: '给网格和骨架自动绑定权重，正确操作是？',
            options: [
              '选中网格，再选中骨架，Ctrl+P → With Automatic Weights',
              '选中骨架，再选中网格，按 Tab',
              '只选中网格，按 Ctrl+A',
              '给网格添加 Boolean 修改器'
            ],
            answer: 0,
            explain: '需要先选网格，再加选骨架，让骨架成为活动物体，然后 Ctrl+P 选择 With Automatic Weights。顺序反了，菜单里不会出现蒙皮选项。'
          },
          {
            type: 'choice',
            q: 'IK 约束的主要作用是？',
            options: [
              '通过末端控制器反推关节旋转',
              '让材质自动发光',
              '把高模烘焙成低模',
              '自动生成 UV'
            ],
            answer: 0,
            explain: 'IK（Inverse Kinematics）让你控制手或脚的位置，由解算器反推中间关节的角度，适合做接触地面的动作。'
          },
          {
            type: 'order',
            q: '给角色绑定一条腿，按合理顺序排列。',
            lines: [
              '创建大腿、小腿、脚三段骨骼',
              '选中网格与骨架，使用自动权重',
              '进入姿态模式测试弯曲',
              '添加 IK 约束并设置链长',
              '修膝盖与脚踝的权重'
            ],
            explain: '先搭骨骼和基础蒙皮，再测试，最后加 IK 和精修权重。如果一开始就加 IK，出问题时会很难判断是骨骼、权重还是约束。'
          }
        ]
      },
      {
        id: 'l9',
        no: 9,
        icon: '🎥',
        title: '角色动画与镜头',
        subtitle: '走路循环、NLA 与摄影机',
        story: '让角色真的在“演”，而不只是移动。',
        skills: ['Walk Cycle', 'NLA', 'Camera', '景深'],
        lessons: [
          {
            title: '走路循环与表演',
            body: '走路循环的四个关键姿势是 Contact（接触）、Down（下沉）、Passing（经过）、Up（上升）。一个完整的左右循环通常 24 帧，左右各 12 帧。先保证重心和脚部接触正确，再考虑手臂摆动、肩膀反向旋转和头部跟随。把动作 push down 到 NLA，可以叠加多层动画。',
            code: "# 走路循环的四个关键姿势\nContact → Down → Passing → Up\n# 24 帧循环：左右各 12 帧\n# NLA Editor：把动作 push down 成 clip\n# 打开洋葱皮检查前后帧",
            note: '不要先做手臂摆动。脚是否打滑、重心是否可信，才是走路动画的第一优先级。'
          },
          {
            title: '摄像机与镜头语言',
            body: 'Numpad 0 进入摄像机视图，Ctrl+Alt+Numpad 0 把摄像机对齐到当前视角。焦距决定透视：广角适合空间和环境，长焦会压缩空间，产品特写常用 50–85mm。景深（DOF）用光圈和焦点控制虚实；构图则决定观众先看哪里。',
            code: "Numpad 0                 # 摄像机视图\nCtrl + Alt + Numpad 0    # 把摄像机对齐到当前视角\nCamera Data → Depth of Field\n# 焦距：广角 24mm / 标准 50mm / 特写 85mm\n# 打开 Composition Guides 检查三分法",
            note: '镜头不是“最后随便放一个”。它决定观众看到什么、忽略什么，是叙事的一部分。'
          }
        ],
        mission: '做 24 帧走路循环，然后用摄像机拍一个 3 秒的跟拍镜头；导出 720p 预览，检查脚是否打滑。',
        takeaway: '脚要踩实，重心要可信；镜头先服务故事，再服务好看。',
        quiz: [
          {
            type: 'choice',
            q: '进入摄像机视图的默认快捷键是？',
            options: ['Numpad 0', 'Numpad 1', 'Numpad 5', 'Numpad 7'],
            answer: 0,
            explain: 'Numpad 0 进入当前场景摄像机的视角；再按一次退出。Ctrl+Alt+Numpad 0 可以把摄像机移动到当前视角。'
          },
          {
            type: 'choice',
            q: '走路循环的四个关键姿势，正确顺序是？',
            options: [
              'Contact → Down → Passing → Up',
              'Up → Down → Contact → Passing',
              'Passing → Contact → Up → Down',
              'Down → Passing → Contact → Up'
            ],
            answer: 0,
            explain: 'Contact 是脚接触地面，Down 是重心最低，Passing 是支撑腿经过，Up 是重心最高。四个姿势循环，形成走路的节奏。'
          },
          {
            type: 'order',
            q: '设计一个产品镜头，按合理顺序排列。',
            lines: [
              '创建摄像机',
              'Numpad 0 进入相机视图',
              '调整焦距与构图',
              '开启景深并设置对焦点',
              '渲染单帧检查'
            ],
            explain: '先有镜头，再谈灯光和材质细节。构图和焦距确定后，灯光的位置和强度才有意义。'
          }
        ]
      }
    ]
  },
  {
    id: 'w4',
    roman: 'IV',
    name: '光影工作室',
    en: 'THE STUDIO',
    color: '#ffc857',
    tagline: '材质、灯光与最后一公里',
    desc: 'PBR 材质、程序化纹理、三点布光、Cycles 与后期。模型决定下限，灯光和渲染决定上限。',
    levels: [
      {
        id: 'l10',
        no: 10,
        icon: '🎨',
        title: '材质节点',
        subtitle: 'Principled BSDF 与程序化纹理',
        story: '材质不是颜色，而是光与表面的对话。',
        skills: ['Principled BSDF', 'PBR', 'Noise', 'Color Management'],
        lessons: [
          {
            title: 'Principled BSDF 与 PBR',
            body: 'Principled BSDF 是 Blender 的万能材质节点。Base Color 决定基础色，Metallic 控制金属度（通常只有 0 或 1），Roughness 控制粗糙度，Normal 接入法线贴图，Emission 做自发光。现实世界几乎没有纯黑和纯白：从 0.8 的白和 0.05 的黑开始，画面会更真实。',
            code: "Principled BSDF\nBase Color  # 基础色\nMetallic    # 金属度 0 / 1\nRoughness   # 粗糙度\nNormal      # 法线\nEmission    # 自发光\nIOR         # 折射率（玻璃、水）",
            note: '金属材质没有“金属颜色”这个参数：它的颜色来自反射。先调 Metallic 和 Roughness，再调 Base Color。'
          },
          {
            title: '程序化纹理与色彩管理',
            body: '程序化纹理不需要图片：Noise、Voronoi、Wave、Gradient Texture 可以通过 Texture Coordinate 和 Mapping 控制位置、缩放和旋转。用 ColorRamp 把噪波映射成颜色或粗糙度，就能做出污渍、磨损和斑驳。色彩管理（AgX / Filmic / Standard）会改变整个画面的对比和饱和度。',
            code: "Texture Coordinate → Mapping → Noise → ColorRamp → Base Color\nBump ← Noise\n# 色彩空间：颜色贴图 sRGB，数据贴图 Non-Color\n# View Transform：AgX 更电影，Standard 更直接",
            note: '程序化纹理适合做微小的表面变化，但不要用它替代真实的设计；先确定大色块和材质关系。'
          }
        ],
        mission: '做一个“磨损金属”材质：Noise 驱动 Roughness，Bump 增加细节，分别用 Cycles 和 EEVEE 渲染同一角度对比。',
        takeaway: '先定金属度和粗糙度，再谈颜色；先看大关系，再堆细节。',
        quiz: [
          {
            type: 'choice',
            q: '做一个金属材质，最重要的两个参数是？',
            options: [
              'Metallic 接近 1，Roughness 控制反射模糊',
              'Alpha 和 Emission',
              'Base Color 和 Alpha',
              'IOR 和 Transmission'
            ],
            answer: 0,
            explain: '金属的观感主要由“金属度 + 粗糙度 + 环境反射”决定。Base Color 更像金属的吸收色，别只靠颜色假装金属。'
          },
          {
            type: 'choice',
            q: '程序化 Noise 纹理最适合用来做什么？',
            options: [
              '给表面增加磨损、污渍和微观变化',
              '自动生成角色骨骼',
              '替代 UV 展开',
              '降低渲染分辨率'
            ],
            answer: 0,
            explain: 'Noise 很适合做不均匀的表面变化。它不是设计工具，不能替代 UV、材质分层和真实参考。'
          },
          {
            type: 'order',
            q: '做一个磨损金属材质，按合理顺序排列。',
            lines: [
              '新建材质并连接 Principled BSDF',
              '设置金属度与基础粗糙度',
              '用 Noise + ColorRamp 驱动粗糙度',
              '添加 Bump 细节',
              '在 Cycles / EEVEE 里预览'
            ],
            explain: '先定材质的大关系，再用程序化纹理打破均匀感。最后加 Bump；如果一开始就加细节，很难判断大关系是否正确。'
          }
        ]
      },
      {
        id: 'l11',
        no: 11,
        icon: '💡',
        title: '灯光摄影棚',
        subtitle: '三点布光、HDRI 与软阴影',
        story: '模型决定下限，灯光决定上限。',
        skills: ['三点布光', 'Area Light', 'HDRI', 'Reflection'],
        lessons: [
          {
            title: '三点布光与面积光',
            body: '经典三点布光由主光（Key）、补光（Fill）和轮廓光（Rim）组成。主光决定明暗关系，补光降低阴影反差，轮廓光把主体从背景里分离出来。Area Light 的面积越大，阴影越软；灯越近，衰减越明显。产品摄影通常用大面积柔光。',
            code: "Area Light (Key)   # 主光，左前上方\nArea Light (Fill)  # 补光，右前侧，强度更低\nArea Light (Rim)   # 轮廓光，背后勾边\nWorld → Environment Texture  # HDRI 环境光\n# 灯光颜色用开尔文色温，不要凭感觉乱调",
            note: '灯越大、越近，阴影越软；但太近会衰减过快。先用一盏灯把形体照亮，再考虑补光和轮廓光。'
          },
          {
            title: '摄影棚与反射',
            body: '一个简单的产品摄影棚只需要弧形无缝背景和几块反光板。金属和玻璃的质感主要来自“反射到了什么”，所以环境比材质参数更重要。HDRI 能快速提供真实的环境反射；如果想控制得更细，可以用大面积 Area Light 和白色反光板。',
            code: "# 简易无缝背景\nPlane → 弯曲成弧形\n材质：高粗糙度、浅灰\n# 反射板：白色 Area Light / 反光板\n# 金属、玻璃：先检查环境反射，再调材质",
            note: '如果你的金属看起来像塑料，先别加参数，先看看它周围有没有东西可以反射。'
          }
        ],
        mission: '给一个杯子搭一个三点光摄影棚：主光、补光、轮廓光各一盏，再加一块反光板；只改灯光，不改材质，渲染三张对比图。',
        takeaway: '灯是画面的导演；反射是金属的灵魂。',
        quiz: [
          {
            type: 'choice',
            q: '想让 Area Light 的阴影更软，最直接的做法是？',
            options: ['增大灯的尺寸', '提高采样数', '降低分辨率', '换更长焦距'],
            answer: 0,
            explain: '光源面积越大，阴影边缘越柔和。提高采样只减少噪点，不会改变阴影的软硬；分辨率也不影响光照。'
          },
          {
            type: 'choice',
            q: '轮廓光（Rim Light）的主要作用是？',
            options: [
              '把主体从背景中分离出来',
              '照亮整个场景的暗部',
              '自动生成景深',
              '替代 HDRI'
            ],
            answer: 0,
            explain: '轮廓光从背后或侧后方勾出边缘，让主体和背景产生分离感。强度通常比主光低，避免过曝。'
          },
          {
            type: 'order',
            q: '搭一个产品摄影棚，按合理顺序排列。',
            lines: [
              '建一个弧形无缝背景',
              '放主光在左前上方',
              '放补光在右前侧',
              '放轮廓光在背后',
              '调整曝光并渲染'
            ],
            explain: '先有背景和主光，再补光和轮廓光，最后统调曝光。顺序反过来，容易在错误的曝光下判断灯光。'
          }
        ]
      },
      {
        id: 'l12',
        no: 12,
        icon: '📸',
        title: '渲染与后期',
        subtitle: 'Cycles、EEVEE 与合成',
        story: '渲染不是按 F12 就结束，而是把画面推到最后一公里。',
        skills: ['Cycles', 'EEVEE', 'Denoise', 'Compositor'],
        lessons: [
          {
            title: 'Cycles vs EEVEE 与采样',
            body: 'Cycles 是路径追踪，反射、折射和全局光照更准确，但更慢；EEVEE 是实时渲染，速度快，适合预览、风格化和游戏感画面。采样数越高，噪点越少；降噪（Denoise）可以让你在较低采样下得到干净画面。先用低采样看构图和灯光，最后再提高采样出图。',
            code: "Render Engine: Cycles / EEVEE\nSamples: 128–512（视场景）\nDenoise: OpenImageDenoise\nF12  # 渲染单帧\n# 预览用低采样，最终出图再提高",
            note: '不要一上来就 4K + 5000 samples。先用 720p + 低采样确认画面，再花时间在最终渲染上。'
          },
          {
            title: '后期合成与输出',
            body: '合成器（Compositor）可以在不重新渲染的情况下调整画面：Glare 做辉光，Color Balance 调色，Vignette 压暗角，Lens Distortion 加畸变。输出透明背景时，打开 Film → Transparent，并选择带 Alpha 的 PNG。需要更大后期空间时，输出 OpenEXR。',
            code: "Render Properties → Film → Transparent\nCompositing → Render Layers → Glare → Composite\nOutput: PNG / OpenEXR\n# 透明背景 + PNG RGBA\n# 商用交付：确认分辨率、色彩空间与文件命名",
            note: '透明背景 + 后期合成比在 Blender 里把颜色“调死”更灵活，尤其是产品图和游戏 UI 素材。'
          }
        ],
        mission: '把同一个产品场景分别用 EEVEE 和 Cycles 渲染 1080p，开启降噪，再用合成器加一点辉光和暗角，比较两者差异。',
        takeaway: '预览要快，出图要稳；渲染是流程，不是按钮。',
        quiz: [
          {
            type: 'choice',
            q: '渲染降噪（Denoise）的主要作用是？',
            options: [
              '在较低采样下减少噪点',
              '提高模型面数',
              '自动生成 UV',
              '让灯光变亮'
            ],
            answer: 0,
            explain: '降噪器会根据图像信息去除噪点，让你用更低的采样得到可用的画面。它不能替代正确的灯光和材质。'
          },
          {
            type: 'choice',
            q: '想输出带透明背景的 PNG，应该打开？',
            options: [
              'Film → Transparent，并选择 RGBA',
              'Render → Lock Interface',
              'Output → File Format 选 JPEG',
              'View → Camera'
            ],
            answer: 0,
            explain: 'Film → Transparent 会让世界背景变透明，PNG 需要 RGBA 才能保留 Alpha 通道。JPEG 不支持透明。'
          },
          {
            type: 'order',
            q: '出一张产品主图，按合理顺序排列。',
            lines: [
              '设置相机与构图',
              '用低采样预览灯光',
              '调整材质与曝光',
              '提高采样并开启降噪',
              '渲染 PNG，在合成里微调'
            ],
            explain: '构图和灯光是地基，材质和曝光是调整，最后才提高采样出图。顺序错了，会在低质量的画面上做无效决策。'
          }
        ]
      }
    ]
  },
  {
    id: 'w5',
    roman: 'V',
    name: '游戏资产',
    en: 'GAME ASSETS',
    color: '#4ade80',
    tagline: '从作品到能进引擎的资产',
    desc: '尺度、原点、LOD、烘焙、图集、GLB 与引擎验证。游戏资产的好坏，最终由运行时的帧率和可维护性决定。',
    levels: [
      {
        id: 'l13',
        no: 13,
        icon: '📦',
        title: '资产规范',
        subtitle: '尺度、原点、LOD 与 GLB',
        story: '在引擎里，模型不是“看起来对”就行，还要“接得上”。',
        skills: ['Apply Transform', 'Origin', 'LOD', 'glTF'],
        lessons: [
          {
            title: '尺度、原点与命名',
            body: 'Blender 默认 1 单位 = 1 米，游戏引擎通常也按米工作。导出前要应用缩放和旋转，把原点放在合理位置（例如道具底部中心），并检查朝向。命名要能一眼看出类型和用途：SM_ 静态网格、SK_ 骨骼网格、MAT_ 材质、TEX_ 贴图。',
            code: "Ctrl + A → Scale\nObject > Set Origin → Origin to Geometry\nFile → Export → glTF 2.0 (.glb)\n# 勾选 Apply Modifiers / Selected Objects\n# 检查：尺度、原点、朝向、变换是否应用",
            note: '90% 的“模型在引擎里太大/太小/方向不对”，都出在导出前的尺度和变换上。'
          },
          {
            title: 'LOD、碰撞与模块化',
            body: 'LOD（Level of Detail）让远处的物体使用更低面数的版本，降低渲染开销。碰撞体通常用简单的盒子、胶囊或凸包，不要拿高模做碰撞。模块化资产（墙、地板、柱子）可以重复拼装，节省制作时间，也方便做关卡。',
            code: "LOD0 100%\nLOD1 50%\nLOD2 20%\n# 碰撞：Box / Capsule / Convex Hull\n# 模块化：统一网格尺寸与网格吸附\n# 命名示例：SM_Wall_A / UCX_SM_Wall_A",
            note: '游戏资产的“好”是帧率、内存和可维护性，不只是渲染图。'
          }
        ],
        mission: '做一个可重复摆放的箱子：原点在底部中心、尺度已应用、命名 SM_Crate_A，导出 GLB 后在 three.js 里按 1 米网格摆 10 个。',
        takeaway: '导出前检查尺度、原点和变换；资产要能被复用，而不是只能被欣赏。',
        quiz: [
          {
            type: 'choice',
            q: '导出游戏资产前，最容易被忽略但最关键的一步是？',
            options: [
              '应用缩放与旋转（Apply Transform）',
              '把视图切换到透视',
              '打开电影级色彩管理',
              '增加细分修改器'
            ],
            answer: 0,
            explain: '未应用的缩放和旋转会让引擎按错误的尺寸和方向导入，还会影响碰撞、动画和法线。'
          },
          {
            type: 'choice',
            q: 'LOD 的主要作用是？',
            options: [
              '远处使用低面数模型，降低运行开销',
              '自动给模型上色',
              '增加模型细节',
              '让 UV 自动展开'
            ],
            answer: 0,
            explain: 'LOD 根据距离切换不同精度的模型，远距离用低模，近距离用高模，在视觉和性能之间取得平衡。'
          },
          {
            type: 'order',
            q: '导出一个游戏道具，按正确顺序排列。',
            lines: [
              '检查尺度与原点',
              '应用所有变换',
              '检查材质槽与贴图',
              '选择物体导出 GLB',
              '在引擎或 three.js 里验证'
            ],
            explain: '先修数据，再导出，最后到目标环境验证。只在 Blender 里看，无法发现引擎的坐标系、材质和缩放问题。'
          }
        ]
      },
      {
        id: 'l14',
        no: 14,
        icon: '⚙️',
        title: '烘焙与优化',
        subtitle: '高模到低模、图集与 Draw Calls',
        story: '把高模的细节“印”到低模上。',
        skills: ['Bake Normal', 'Atlas', 'Draw Calls', 'Draco'],
        lessons: [
          {
            title: '高低模烘焙',
            body: '烘焙是把高模的表面细节转换成贴图，贴到低模上。最常见的是法线贴图，还有 AO、曲率、厚度等。流程是：高低模位置重叠，低模有 UV，选中高模再 Shift 选低模（低模为活动物体），勾选 Selected to Active，设置 Extrusion 后用 Cycles 烘焙。',
            code: "选中高模，再 Shift 选低模（低模为活动物体）\nRender Properties → Bake → Normal\n勾选 Selected to Active\n调整 Extrusion 与 Max Ray Distance\n# 输出 Normal / AO / Curvature\n# 法线贴图色彩空间：Non-Color",
            note: '高低模必须共用同一空间位置；偏一点，烘焙出来的细节就会错位或出现黑边。'
          },
          {
            title: '图集与运行时性能',
            body: '把多个小贴图合并成一张图集（Atlas），可以减少材质槽和 draw calls。移动端尤其要控制纹理尺寸、材质数量和过度绘制。GLB 可以用 Draco 压缩几何体，但要注意目标引擎是否支持解码。优化的顺序通常是：先减少 draw calls 和材质切换，再考虑面数。',
            code: "一张 2K 图集  vs  十张 1K 贴图\n更少的材质槽 = 更少的 draw calls\nDraco 压缩 GLB\n# 在目标引擎里看帧时间，不只看面数",
            note: '很多手机游戏的瓶颈不是面数，而是带宽、材质切换和过度绘制。'
          }
        ],
        mission: '做一个带铆钉的金属箱：高模雕细节，低模烘焙法线，合并成一张 2K 图集，导出 GLB 并记录 draw calls。',
        takeaway: '细节可以烘焙，性能不能妥协；先减少材质切换，再减面。',
        quiz: [
          {
            type: 'choice',
            q: '烘焙法线贴图时，活动物体应该是？',
            options: ['低模', '高模', '灯光', '摄像机'],
            answer: 0,
            explain: '烘焙是“从高模采样，写入低模的 UV”。所以低模必须是活动物体，高模是选中的另一个物体。'
          },
          {
            type: 'choice',
            q: '减少 draw calls 最有效的做法通常是？',
            options: [
              '合并材质、使用图集',
              '给每个物体加一个独立材质',
              '把模型面数翻倍',
              '提高贴图分辨率'
            ],
            answer: 0,
            explain: 'draw calls 往往由材质和网格切换驱动。合并材质、用图集、合并静态网格，通常比单纯减面更有效。'
          },
          {
            type: 'order',
            q: '烘焙一张法线贴图，按正确顺序排列。',
            lines: [
              '准备高低模并对齐位置',
              '给低模做 UV',
              '选中高模，再 Shift 选低模',
              '设置 Selected to Active 与 Extrusion',
              'Bake Normal 并检查'
            ],
            explain: '先对齐、再 UV、再设置采样关系，最后烘焙。高低模错位是烘焙失败最常见的原因。'
          }
        ]
      },
      {
        id: 'l15',
        no: 15,
        icon: '🏆',
        title: '毕业作品',
        subtitle: '完整流程、作品集与交付',
        story: '最终 BOSS 不是怪物，是“完成”。你要交出一个能导入引擎、也能放进作品集的游戏道具。',
        skills: ['完整管线', '作品集', '交付清单', '复盘'],
        lessons: [
          {
            title: '完整流程与交付清单',
            body: '选一个范围可控的道具（箱子、武器、路牌、灯具），完整走一遍：参考与尺度 → Blockout → 高模细节 → 低模拓扑 → UV → 烘焙 → 贴图 → 导出 → 引擎验证 → 渲染主图。每个阶段都留版本，不要在同一个文件里反复覆盖。',
            code: "# 交付清单\n□ 尺度正确、变换已应用\n□ 命名规范、层级干净\n□ UV 无重叠、贴图分辨率合理\n□ LOD / 碰撞 / 材质槽\n□ GLB 在引擎中验证\n□ 一张 1920×1080 主图",
            note: '把范围缩小到一个道具，完整走一遍流程，比做十个半成品更有价值。'
          },
          {
            title: '作品集与复盘',
            body: '作品集不是“展示你会多少软件”，而是“证明你能把一个问题解决到什么程度”。一张好的 breakdown 应该展示：Hero render、Wireframe / topology、Texture maps、引擎内截图、制作流程。写清楚你的取舍：为什么这样布线、为什么这样分 UV、为什么选这个材质。',
            code: "展示顺序：\n1. Hero render\n2. Wireframe / topology\n3. Texture maps\n4. 引擎内截图\n5. 制作 breakdown\n# 写清楚：参考、限制、取舍、迭代",
            note: '面试官更关心你如何解决问题，而不是你认识多少个快捷键。'
          }
        ],
        mission: '完成一个游戏道具的完整管线，导出 GLB 并在 three.js / 引擎里跑起来，再输出一张 1920×1080 主图和一张线框 breakdown。',
        takeaway: '完成比完美重要；一个走完全流程的小道具，胜过十个停在 Blockout 的大项目。',
        quiz: [
          {
            type: 'choice',
            q: '毕业作品最应该选择什么样的项目？',
            options: [
              '范围可控、能完整走完流程的一个道具',
              '一个包含城市、角色和特效的超大场景',
              '只做高模，不做 UV 和贴图',
              '一个不需要导入引擎的渲染图'
            ],
            answer: 0,
            explain: '完整流程比规模更重要。一个箱子也能展示建模、UV、烘焙、材质、导出和引擎验证的全部能力。'
          },
          {
            type: 'choice',
            q: '作品集里最能证明你技术完整度的内容是？',
            options: [
              'Hero render + 线框 + 贴图 + 引擎验证 + breakdown',
              '只有一张最终渲染图',
              '只有软件图标列表',
              '只有高模截图'
            ],
            answer: 0,
            explain: '最终图只证明结果，线框和 breakdown 才能证明过程：拓扑、UV、贴图、优化和引擎适配都是能力的一部分。'
          },
          {
            type: 'order',
            q: '从零到交付一个游戏道具，按正确顺序排列。',
            lines: [
              '确定参考与真实尺度',
              'Blockout 出大形',
              '高模细节与低模拓扑',
              'UV、烘焙与贴图',
              '导出 GLB 并在引擎验证'
            ],
            explain: '先定比例和设计，再做细节和拓扑，然后 UV、烘焙、贴图，最后到引擎验证。渲染主图和 breakdown 属于交付展示阶段。'
          }
        ]
      }
    ]
  }
];

const LEVELS = WORLDS.flatMap((world, wi) =>
  world.levels.map((level) => ({ ...level, worldIndex: wi, worldId: world.id }))
);

const RANKS = [
  { xp: 0, name: '场景新手', icon: '🌱' },
  { xp: 300, name: '网格学徒', icon: '🧱' },
  { xp: 700, name: '材质探索者', icon: '🎨' },
  { xp: 1200, name: '灯光师', icon: '💡' },
  { xp: 1800, name: '动画师', icon: '🎬' },
  { xp: 2400, name: '技术美术', icon: '🛠️' },
  { xp: 3000, name: 'Blender 大师', icon: '👑' }
];

const ACHIEVEMENTS = [
  { id: 'first_step', icon: '👣', name: '第一个场景', desc: '通关任意一个关卡' },
  { id: 'scholar', icon: '📖', name: '求知者', desc: '阅读 10 张知识卡' },
  { id: 'combo5', icon: '🔥', name: '连击新星', desc: '连续答对 5 题（跨关延续）' },
  { id: 'combo10', icon: '💥', name: '连击之王', desc: '连续答对 10 题（跨关延续）' },
  { id: 'perfect', icon: '✨', name: '完美一击', desc: '任意关卡拿到 3 星' },
  { id: 'w1', icon: '🧭', name: '营地毕业', desc: '通关基础营地' },
  { id: 'w2', icon: '🧱', name: '建模毕业', desc: '通关建模工坊' },
  { id: 'w3', icon: '🎬', name: '动画毕业', desc: '通关动画剧场' },
  { id: 'w4', icon: '💡', name: '渲染毕业', desc: '通关光影工作室' },
  { id: 'w5', icon: '📦', name: '资产毕业', desc: '通关游戏资产' },
  { id: 'perfectionist', icon: '💎', name: '完美主义', desc: '全部 15 关拿到 3 星' },
  { id: 'legend', icon: '👑', name: 'Blender 传奇', desc: '通关全部关卡' }
];

/* 每关最高可获得 XP：80 基础 + 3 星 × 40 */
const XP_FOR_STARS = (stars) => 80 + stars * 40;
