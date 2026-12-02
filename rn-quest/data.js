/* ===========================================================
   RN QUEST — 关卡数据
   14 关 · 5 个世界 · 42 道挑战
   =========================================================== */

const WORLDS = [
  {
    id: 'w1',
    roman: 'I',
    name: '基础营地',
    en: 'BASE CAMP',
    color: '#22d3ee',
    tagline: '出发前，先把内功练好',
    desc: '在写下第一行 React Native 代码之前，先掌握 JavaScript、TypeScript 和 React 的底层心法。',
    levels: [
      {
        id: 'l1',
        no: 1,
        icon: '🧠',
        title: 'JS 生存包',
        subtitle: '变量、函数、异步 —— 出发前的行囊',
        story: '你降落在一座被迷雾笼罩的营地，背包里只有一台旧笔记本。守门人抬眼看了看你：“想进城？先证明你懂 JavaScript。”',
        skills: ['const / let', '箭头函数', 'Promise', 'async / await'],
        lessons: [
          {
            title: '三种声明，一个原则',
            body: '默认用 const，确实需要重新赋值时才用 let，把 var 留在上个时代。const 锁住的是“绑定”而不是对象内容：你可以修改对象属性，但不能让变量指向新对象。箭头函数不绑定自己的 this，适合作为回调和事件处理函数。',
            code: "const hero = 'Nova';\nlet hp = 100;\n\nconst damage = (n) => { hp -= n; };\ndamage(30);\nconsole.log(hp); // 70\n\nconst player = { name: 'Nova' };\nplayer.name = 'Nova II'; // ✅ 合法\n// player = {};          // ❌ TypeError",
            note: '在 RN 里，组件的 props、state 更新几乎都靠 const 加箭头函数完成。'
          },
          {
            title: '异步：别让 UI 卡死',
            body: 'JavaScript 是单线程的。网络请求是异步的，必须用 Promise 或 async / await 等待结果，否则界面会在请求期间冻住。用 try / catch 处理失败，用 finally 收尾 loading 状态。多个互不依赖的请求可以用 Promise.all 并行。',
            code: "async function loadHero(id) {\n  try {\n    const res = await fetch(\n      'https://api.example.com/heroes/' + id\n    );\n    if (!res.ok) throw new Error('HTTP ' + res.status);\n    return await res.json();\n  } catch (e) {\n    console.warn('加载失败', e);\n    return null;\n  }\n}",
            note: 'RN 里每个网络请求都可能很慢 —— 记得给用户 loading 和 error 两条出路。'
          }
        ],
        takeaway: 'const 管住意外赋值，async / await 管住异步流程。',
        mission: '在浏览器控制台写一个 sleep(ms) 函数，并用 Promise.all 并行执行三个任务，观察总耗时。',
        quiz: [
          {
            type: 'choice',
            q: '下面哪一行在运行时会抛出错误？',
            options: [
              "const a = 1;\na = 2;",
              "let b = 1;\nb = 2;",
              "var c = 1;\nc = 2;",
              "const d = { x: 1 };\nd.x = 2;"
            ],
            answer: 0,
            explain: 'const 锁定的是变量与值之间的“绑定”，不是对象内部。所以重新给 a 赋值会报 TypeError，而修改 d 的属性完全合法。'
          },
          {
            type: 'choice',
            q: '下面代码调用 obj.hit() 之后，obj.hp 的值是？',
            code: "const obj = {\n  hp: 100,\n  hit() {\n    [1].forEach(() => {\n      this.hp -= 10;\n    });\n  }\n};\nobj.hit();",
            options: ['90', '100', 'NaN', '直接报错'],
            answer: 0,
            explain: '箭头函数没有自己的 this，会捕获定义位置外层的 this，这里就是 obj。若把回调换成 function 写法，this 就会丢失，hp 变成 NaN。'
          },
          {
            type: 'order',
            q: '把一次网络请求的正确顺序排列出来。',
            lines: [
              "const res = await fetch(url);",
              "if (!res.ok) throw new Error('HTTP ' + res.status);",
              "const data = await res.json();",
              "setHero(data);"
            ],
            explain: '先拿到响应，再检查状态码，然后解析 body（body 只能读一次），最后写入 state 触发重渲染。把 res.json() 放在状态检查之前，失败响应也会被当成数据。'
          }
        ]
      },
      {
        id: 'l2',
        no: 2,
        icon: '🛡️',
        title: 'TypeScript 护甲',
        subtitle: '让 bug 在编译时现形',
        story: '铁匠递来一副会发光的护甲：“类型不会让代码变慢，只会让 bug 提前暴露。穿上它，再进训练场。”',
        skills: ['type / interface', '联合类型', '可选属性', 'Props 类型'],
        lessons: [
          {
            title: '基础类型与接口',
            body: '用 type 或 interface 给数据建模。联合字面量类型可以把一个字段限制在几个合法值里，这比 string 安全得多。可选属性用 ?，表示这个字段可能不存在。尽量别用 any —— 它等于把护甲脱了。',
            code: "type Status = 'loading' | 'success' | 'error';\n\ninterface Hero {\n  id: string;\n  name: string;\n  hp?: number;      // 可选\n  status: Status;\n}\n\nconst h: Hero = {\n  id: '1',\n  name: 'Nova',\n  status: 'loading'\n};",
            note: '把 Status 写成联合类型后，拼错 \'succes\' 会在编辑器里立刻标红。'
          },
          {
            title: '给组件 Props 上锁',
            body: '组件参数就是一个对象，给它写类型是最有性价比的习惯。函数类型用 () => void，children 用 React.ReactNode，样式用 StyleProp<ViewStyle>。类型写好之后，补全和重构都会变得非常顺手。',
            code: "type ButtonProps = {\n  label: string;\n  onPress: () => void;\n  disabled?: boolean;\n};\n\nexport function QuestButton({\n  label, onPress, disabled\n}: ButtonProps) {\n  return (\n    <Pressable onPress={onPress} disabled={disabled}>\n      <Text>{label}</Text>\n    </Pressable>\n  );\n}",
            note: '在 RN + TS 项目里，先写 Props 类型再写 JSX，能省掉大量“这个属性叫什么”的翻文档时间。'
          }
        ],
        takeaway: '类型是护甲：穿上它，bug 会在编译时现形。',
        mission: '给一个 HeroCard 组件写 Props 类型：hp 可选、status 只能是 loading / success / error。',
        quiz: [
          {
            type: 'choice',
            q: "type Status = 'idle' | 'loading' | 'error';\nconst s: Status = 'done';\n\n这段代码的结果是？",
            options: ['编译期类型错误', '运行时才报错', '正常运行，s 是 done', '自动把 done 加进 Status'],
            answer: 0,
            explain: "'done' 不在联合类型允许的范围内，TypeScript 会在编译阶段直接拒绝。这就是把 bug 拦在发布之前。"
          },
          {
            type: 'choice',
            q: '哪种写法能让 hp 字段可以省略？',
            options: ['hp: number', 'hp?: number', 'hp!: number', 'hp: number | null'],
            answer: 1,
            explain: '? 表示可选，对象里可以完全不写 hp。hp!: number 是“我确定它存在”的断言，hp: number | null 仍然要求必须写这个字段。'
          },
          {
            type: 'choice',
            q: 'StyleProp<ViewStyle> 这种类型通常表示什么？',
            code: "<View style={[styles.card, active && styles.active]} />",
            options: [
              '只能接收一个样式对象',
              '可以接收对象、数组以及条件值（false / undefined）',
              '只能接收 CSS 字符串',
              '必须写成内联样式'
            ],
            answer: 1,
            explain: 'RN 的 style 支持对象、数组和条件假值，这让“基础样式 + 状态样式”的组合非常自然。'
          }
        ]
      },
      {
        id: 'l3',
        no: 3,
        icon: '⚛️',
        title: 'React 思维',
        subtitle: 'UI = f(state)',
        story: '你发现营地的机关全由“状态”驱动：状态一变，画面自动重排。守门人笑了笑：“你已经摸到 React 的门了。”',
        skills: ['useState', 'JSX', '单向数据流', 'key'],
        lessons: [
          {
            title: '组件就是状态的函数',
            body: 'React 把你写的组件函数跑一遍，得到一份 JSX 描述，再交给 RN 渲染成原生视图。你从不直接改界面，只改状态，让界面自己追上状态。props 自上而下流动，事件自下而上通知，这叫单向数据流。',
            code: "function Counter() {\n  const [count, setCount] = useState(0);\n\n  return (\n    <Pressable onPress={() => setCount(c => c + 1)}>\n      <Text>点击 {count} 次</Text>\n    </Pressable>\n  );\n}",
            note: '连续更新要用函数式写法 setCount(c => c + 1)，否则同一个事件里读到的都是旧值。'
          },
          {
            title: '渲染要纯，key 要稳',
            body: '渲染过程中不要修改 state、不要发请求、不要碰全局变量 —— 同一个状态应该永远得到同样的界面。列表渲染必须给每一项一个稳定且唯一的 key，让 React 知道谁是“同一个组件”。用数组下标当 key，在插入、删除、排序时会复用错组件，状态就串位了。',
            code: "{heroes.map(h => (\n  <HeroCard key={h.id} hero={h} />\n))}\n\n{isLoading && <Spinner />}\n{error\n  ? <ErrorView message={error} />\n  : <HeroList data={data} />}",
            note: 'key 是 React 识别“谁是谁”的身份证，不是用来做样式的。'
          }
        ],
        takeaway: '只改状态，不改界面；key 用 id，不用 index。',
        mission: '用 useState 写一个计数器和一个“重置”按钮，只改状态，不直接操作界面。',
        quiz: [
          {
            type: 'choice',
            q: '快速点击下面的按钮一次，count 最终显示多少？',
            code: "const [n, setN] = useState(0);\n\nonPress={() => {\n  setN(n + 1);\n  setN(n + 1);\n}}",
            options: ['2', '1', '0', '报错'],
            answer: 1,
            explain: '同一个事件里 n 一直是 0，两次都执行 setN(1)，React 只保留最后一次。想加 2 要写成 setN(x => x + 1) 两次。'
          },
          {
            type: 'choice',
            q: '为什么列表 key 不建议用数组下标？',
            options: [
              '下标是数字，React 只接受字符串',
              '列表重排或删除时，key 会错位，组件状态被错误复用',
              '用下标性能更好，只是不推荐',
              'RN 的列表不支持 index'
            ],
            answer: 1,
            explain: 'key 是身份标识。用下标时，删除第一项会让后面的 key 全部前移，React 以为它们换了身份，输入框内容、动画状态都可能串到别的行。'
          },
          {
            type: 'order',
            q: '把“用户点击 → 界面更新”的流程按顺序排好。',
            lines: [
              '用户点击 Pressable',
              'onPress 回调执行',
              '调用 setState 生成新状态',
              'React 重新执行组件函数',
              '把新的 JSX 差异更新到原生视图'
            ],
            explain: 'RN 不操作 DOM，也不直接改原生视图；你只描述界面应该长什么样，reconciler 负责把差异交给原生层。'
          }
        ]
      }
    ]
  },
  {
    id: 'w2',
    roman: 'II',
    name: 'RN 训练场',
    en: 'THE TRAINING GROUNDS',
    color: '#a3e635',
    tagline: '从第一行代码到第一屏界面',
    desc: '搭好环境，认识 React Native 的核心组件和 Flexbox 布局，让第一个 App 真正跑起来。',
    levels: [
      {
        id: 'l4',
        no: 4,
        icon: '🚀',
        title: '启程：第一个 App',
        subtitle: 'Expo、Metro 与真机预览',
        story: '营地外停着一艘飞船。控制台上有两个按钮：Expo 和 CLI。你深吸一口气，按下了写着“推荐”的那一个。',
        skills: ['Expo', 'Metro', '项目结构', 'Fast Refresh'],
        lessons: [
          {
            title: 'Expo 还是 CLI？',
            body: '新手优先 Expo：一条命令创建项目，手机装 Expo Go 扫码就能真机预览，不需要 Xcode 和 Android Studio。等你要接自定义原生代码时，再切到 development build 或 bare 项目。RN CLI 适合需要完全控制原生工程的老手。',
            code: "# 推荐：Expo\nnpx create-expo-app@latest rn-quest\ncd rn-quest\nnpx expo start\n\n# 按 i 开 iOS 模拟器\na  # 开 Android 模拟器\n# 或用手机 Expo Go 扫码\n\n# 需要原生工程时\nnpx expo prebuild",
            note: '本地 iOS 构建只能在 macOS 上进行；Android 需要 JDK 和 Android Studio。用 Expo 或 EAS 的话，这些都可以晚点再烦恼。'
          },
          {
            title: '项目结构与热更新',
            body: 'Metro 是打包器，它把你的 JS 和资源合成一个 bundle。改代码保存后，Fast Refresh 会保留组件状态并立即刷新界面。新项目通常用 Expo Router，app 目录里的每个文件就是一个页面。装依赖时优先用 npx expo install，它会挑和当前 SDK 匹配的版本。',
            code: "rn-quest/\n├─ app/\n│  ├─ _layout.tsx\n│  └─ index.tsx\n├─ components/\n├─ assets/\n├─ app.json\n├─ tsconfig.json\n└─ package.json\n\nnpx expo install expo-image",
            note: '红屏别慌：先读第一行错误信息，再看 Metro 终端里的完整堆栈。绝大多数问题那里都写清楚了。'
          }
        ],
        takeaway: '先用 Expo 跑起来，再深入原生 —— 让正反馈来得快一点。',
        mission: '创建 Expo 项目，改掉首页标题，用手机扫码预览，确认保存后 Fast Refresh 立即生效。',
        quiz: [
          {
            type: 'choice',
            q: '第一次写 RN，想在 5 分钟内在真机上看到界面，最合适的是？',
            options: [
              '安装 Expo 项目，用 Expo Go 扫码',
              '先配置 App Store 签名',
              '先写一个原生相机模块',
              '直接创建生产包'
            ],
            answer: 0,
            explain: 'Expo Go 省掉了编译原生工程的全部步骤，扫码即预览。先把界面跑起来，学习动力会高很多。'
          },
          {
            type: 'choice',
            q: '安装 Expo 相关依赖时，推荐用哪个命令？',
            options: [
              'npm install xxx（随便装最新版）',
              'npx expo install xxx',
              'yarn add --force xxx',
              '手动改 package.json'
            ],
            answer: 1,
            explain: 'npx expo install 会根据当前 Expo SDK 选择兼容版本，避免原生模块版本不匹配导致的诡异崩溃。'
          },
          {
            type: 'order',
            q: '把“从零到真机预览”的步骤排序。',
            lines: [
              '安装 Node.js LTS',
              'npx create-expo-app@latest',
              'npx expo start',
              '手机用 Expo Go 扫码',
              '修改页面并保存，Fast Refresh 自动刷新'
            ],
            explain: 'Node 是地基，脚手架生成项目，Metro 启动服务，真机连上来，最后改一行代码就能看到热更新。'
          }
        ]
      },
      {
        id: 'l5',
        no: 5,
        icon: '🧩',
        title: '核心组件图鉴',
        subtitle: 'View、Text、Image、FlatList',
        story: '装备图鉴在你面前展开。这里没有 div 和 span，每件装备都是真正映射到原生视图的组件。',
        skills: ['View / Text', 'Pressable', 'TextInput', 'FlatList'],
        lessons: [
          {
            title: '六大基础装备',
            body: 'View 是布局容器，对应原生 ViewGroup；Text 是所有文字的容器，文字必须放在 Text 里；Image 必须给尺寸，网络图用 source={{ uri }}；Pressable 处理点击和按压反馈；TextInput 是受控输入；ScrollView 适合内容不多的滚动区域。',
            code: "<View style={styles.card}>\n  <Image\n    source={{ uri: hero.avatar }}\n    style={styles.avatar}\n  />\n  <View style={{ flex: 1 }}>\n    <Text style={styles.name}>{hero.name}</Text>\n    <Text numberOfLines={1}>{hero.bio}</Text>\n  </View>\n  <Pressable onPress={() => select(hero.id)} hitSlop={8}>\n    <Text>选择</Text>\n  </Pressable>\n</View>",
            note: 'hitSlop 可以放大点击热区，小图标按钮尤其需要；无障碍标签用 accessibilityLabel。'
          },
          {
            title: '长列表交给 FlatList',
            body: '几十条以上的数据不要用 ScrollView + map，那会一次性创建全部子视图。FlatList 会虚拟化，只渲染屏幕附近的行。必须提供 keyExtractor，列表为空时用 ListEmptyComponent，下拉刷新用 refreshing + onRefresh。',
            code: "<FlatList\n  data={heroes}\n  keyExtractor={(item) => item.id}\n  renderItem={({ item }) => <HeroCard hero={item} />}\n  ListEmptyComponent={<Text>暂无英雄</Text>}\n  refreshing={refreshing}\n  onRefresh={onRefresh}\n/>",
            note: '不要在 ScrollView 里嵌套同方向的 FlatList：虚拟化会失效，手势也会打架。'
          }
        ],
        takeaway: '文字进 Text，长列表进 FlatList，点击用 Pressable。',
        mission: '用 View / Text / Image / Pressable 做一张英雄卡片，再用 FlatList 渲染 20 条假数据。',
        quiz: [
          {
            type: 'choice',
            q: '在 React Native 里显示一段文字，应该使用？',
            options: ['View', 'Text', 'Label', 'Span'],
            answer: 1,
            explain: 'RN 没有 HTML 标签。所有可见文字都必须放进 Text 组件，否则会直接报错。'
          },
          {
            type: 'choice',
            q: '要渲染 1000 条英雄数据，最佳选择是？',
            options: [
              'ScrollView 里 map 出 1000 个 View',
              'FlatList + keyExtractor',
              '一个超大的 Text',
              '1000 个绝对定位的 View'
            ],
            answer: 1,
            explain: 'FlatList 会回收屏幕外的行，内存和渲染压力都小得多。ScrollView 会把 1000 个子视图全部创建出来。'
          },
          {
            type: 'order',
            q: '把“受控输入框”的更新链路排好序。',
            lines: [
              "const [name, setName] = useState('');",
              '<TextInput value={name} onChangeText={setName} />',
              '用户输入触发 onChangeText',
              'setName 更新 state',
              '输入框以新的 value 重新渲染'
            ],
            explain: 'value 加 onChangeText 形成闭环。只写 value 不写 onChangeText，输入框会变成只读；只写 onChangeText 不写 value，就不是受控组件。'
          }
        ]
      },
      {
        id: 'l6',
        no: 6,
        icon: '🎨',
        title: 'Flexbox 与样式',
        subtitle: '没有 CSS 的布局世界',
        story: '炼金术士把一张写着 display: flex 的纸条拍在桌上：“记住，在 RN 里默认就是纵向排列 —— 和 Web 正好相反。”',
        skills: ['Flexbox', 'StyleSheet', 'SafeArea', '平台差异'],
        lessons: [
          {
            title: 'RN 的 Flexbox 规则',
            body: '所有 View 默认 display: flex、flexDirection: column。flex: 1 表示占满父容器的剩余空间；justifyContent 控制主轴，alignItems 控制交叉轴。尺寸直接写数字，单位是 dp，不写 px。gap 在新版本可用，老项目用 margin 兜底。',
            code: "const styles = StyleSheet.create({\n  screen: {\n    flex: 1,\n    backgroundColor: '#0b1020',\n    padding: 16\n  },\n  row: {\n    flexDirection: 'row',\n    alignItems: 'center',\n    gap: 12\n  },\n  card: {\n    flex: 1,\n    borderRadius: 16,\n    padding: 16,\n    backgroundColor: '#151b2e'\n  }\n});",
            note: '百分比也支持：width: \'50%\'。但 flex 通常比写死百分比更适应屏幕。'
          },
          {
            title: '平台差异与安全区',
            body: 'iOS 和 Android 的阴影、状态栏、返回手势都不一样。用 Platform.select 写平台专属样式；用 react-native-safe-area-context 的 useSafeAreaInsets 避开刘海和底部横条。屏幕尺寸变化用 useWindowDimensions，而不是一次性读取 Dimensions。',
            code: "import { Platform } from 'react-native';\nimport { useSafeAreaInsets } from 'react-native-safe-area-context';\n\nconst shadow = Platform.select({\n  ios: {\n    shadowColor: '#000',\n    shadowOpacity: 0.3,\n    shadowRadius: 8,\n    shadowOffset: { width: 0, height: 4 }\n  },\n  android: { elevation: 6 }\n});\n\nconst insets = useSafeAreaInsets();\n<View style={{ paddingTop: insets.top }} />",
            note: '绝对定位（absolute）的参照物是父容器；zIndex 只在兄弟节点之间比较。'
          }
        ],
        takeaway: '默认纵向、数字即 dp、刘海交给 SafeArea。',
        mission: '用 Flexbox 做一行三列的卡片，分别在 iPhone 和 Android 上截图对比安全区差异。',
        quiz: [
          {
            type: 'choice',
            q: 'React Native 中 flexDirection 的默认值是？',
            options: ['row', 'column', 'row-reverse', '没有默认值'],
            answer: 1,
            explain: '和 Web 相反，RN 默认纵向排列。想让元素横排，必须显式写 flexDirection: \'row\'。'
          },
          {
            type: 'choice',
            q: '想让 3 张卡片在一行里平均撑满，最直接的写法是？',
            options: [
              '父级 flexDirection: \'row\'，三个子级都 flex: 1',
              '父级 flexDirection: \'column\'，子级 width: 100%',
              '每个子级都 position: \'absolute\'',
              '每个子级写死 width: 375'
            ],
            answer: 0,
            explain: '父级设成横向主轴，子级 flex: 1 平分剩余空间，屏幕宽度变化时也能自适应。'
          },
          {
            type: 'choice',
            q: '处理 iPhone 刘海和底部横条，推荐的做法是？',
            options: [
              '写死 paddingTop: 44',
              '使用 useSafeAreaInsets 或 SafeAreaView',
              '把 StatusBar 隐藏掉',
              '不处理，系统会自动留白'
            ],
            answer: 1,
            explain: '不同机型的安全区不同，写死数值必然在某台设备上翻车。safe-area-context 会给出真实 inset。'
          }
        ]
      }
    ]
  },
  {
    id: 'w3',
    roman: 'III',
    name: '应用之城',
    en: 'APP CITY',
    color: '#a78bfa',
    tagline: '多屏、共享状态与真实数据',
    desc: '一个真正的 App 有多个页面、共享的状态和来自服务器的数据。学会在城市里认路、存记忆、运物资。',
    levels: [
      {
        id: 'l7',
        no: 7,
        icon: '🧭',
        title: '导航：多屏世界',
        subtitle: 'Stack、Tabs 与路由参数',
        story: '城门由一块块屏幕拼成。没有导航，你会在页面之间永远迷路。守城人扔给你一张地图：React Navigation。',
        skills: ['React Navigation', 'Stack / Tabs', '路由参数', '深链'],
        lessons: [
          {
            title: '导航三件套',
            body: 'NavigationContainer 是根容器，Stack 管理页面压栈与返回，Tabs 管理底部标签。跳转用 navigation.navigate，传参作为第二个参数。页面返回用 goBack。Expo Router 则用文件系统表达同样的结构，app 目录里的文件就是路由。',
            code: "// npx expo install @react-navigation/native @react-navigation/native-stack\n// npx expo install react-native-screens react-native-safe-area-context\n\nconst Stack = createNativeStackNavigator<RootStackParamList>();\n\n<NavigationContainer>\n  <Stack.Navigator>\n    <Stack.Screen name=\"Home\" component={HomeScreen} />\n    <Stack.Screen name=\"Detail\" component={DetailScreen} />\n  </Stack.Navigator>\n</NavigationContainer>\n\nnavigation.navigate('Detail', { id: hero.id });",
            note: '路由参数必须可序列化：字符串、数字、普通对象。不要传函数、组件实例或 Date 之外的复杂对象。'
          },
          {
            title: '给导航加上类型',
            body: '用一张 ParamList 表描述每个页面接收什么参数，再让 Screen、useRoute、useNavigation 都吃这张表。写错页面名或参数，TypeScript 会直接报错。深链则在 linking 配置里把 URL 映射到页面。',
            code: "type RootStackParamList = {\n  Home: undefined;\n  Detail: { id: string };\n};\n\nconst route = useRoute<\n  RouteProp<RootStackParamList, 'Detail'>\n>();\nconst { id } = route.params;\n\nconst navigation = useNavigation<\n  NativeStackNavigationProp<RootStackParamList>\n>();",
            note: '想让详情页盖住底部 Tab，就把详情页注册在外层 Stack 里，而不是 Tab 内部。'
          }
        ],
        takeaway: '页面注册在 Navigator，数据通过 params 传递，类型写进 ParamList。',
        mission: '新增一个详情页，从列表传 id 过去，在详情页读取参数并支持返回。',
        quiz: [
          {
            type: 'choice',
            q: '从列表页跳到详情页并带上 id，正确写法是？',
            options: [
              "navigation.navigate('Detail', { id: hero.id })",
              'window.location.href = \'/detail\'',
              '把 id 挂到全局变量上',
              'AsyncStorage.setItem(\'id\', id)'
            ],
            answer: 0,
            explain: 'navigate 的第二个参数就是路由参数，类型安全、可序列化，也支持深链恢复。'
          },
          {
            type: 'choice',
            q: '在详情页点击“返回”，最标准的调用是？',
            options: [
              'navigation.goBack()',
              "navigation.navigate('Home')（任何情况下）",
              'navigation.popToTop()',
              '刷新整个 App'
            ],
            answer: 0,
            explain: 'goBack 会弹出当前栈顶，回到上一页并保留上一页状态。navigate 到 Home 在深层栈里可能产生重复页面。'
          },
          {
            type: 'order',
            q: '新增一个详情页的正确步骤顺序是？',
            lines: [
              "在 RootStackParamList 声明 Detail: { id: string }",
              '创建 DetailScreen 并用 useRoute 读取参数',
              "在 Stack.Navigator 中注册 Detail 屏幕",
              "在列表项 onPress 中 navigate('Detail', { id })"
            ],
            explain: '先定义类型，再写页面，再注册路由，最后跳转。顺序反过来，TypeScript 会第一时间提醒你哪里还没接上。'
          }
        ]
      },
      {
        id: 'l8',
        no: 8,
        icon: '🗃️',
        title: '状态管理：共享记忆',
        subtitle: 'Context、Zustand 与 TanStack Query',
        story: '城里的每块屏幕都要读取同一份“英雄档案”。你需要一颗共享记忆水晶 —— 但别把所有东西都塞进去。',
        skills: ['useState', 'Context', 'Zustand', 'TanStack Query'],
        lessons: [
          {
            title: '先问：这个状态属于谁？',
            body: '只在组件内部用的，useState；两个兄弟组件共享的，提升到共同父级；主题、登录态这类跨屏但变化不频繁的，用 Context；复杂全局状态用 Zustand 或 Redux Toolkit。判断标准不是“流行”，而是“谁拥有它、谁需要改它”。',
            code: "import { create } from 'zustand';\n\ntype HeroStore = {\n  favorites: string[];\n  toggle: (id: string) => void;\n};\n\nexport const useHeroStore = create<HeroStore>((set) => ({\n  favorites: [],\n  toggle: (id) => set((s) => ({\n    favorites: s.favorites.includes(id)\n      ? s.favorites.filter(x => x !== id)\n      : [...s.favorites, id]\n  }))\n}));\n\nconst favorites = useHeroStore(s => s.favorites);",
            note: 'Context 的值一变，所有消费者都会重渲染。要么拆分 Context，要么用带选择器的状态库。'
          },
          {
            title: '服务器状态不是全局状态',
            body: '来自服务器的数据需要缓存、重试、失效、轮询、乐观更新 —— 这些不该手写。TanStack Query 用 queryKey 管理缓存，自动处理 loading / error，并在合适的时候重新请求。表单草稿、弹窗开关这类 UI 状态，留在本地就好。',
            code: "const { data, isLoading, error, refetch } = useQuery({\n  queryKey: ['heroes'],\n  queryFn: fetchHeroes,\n  staleTime: 60_000\n});\n\n// 乐观更新：先改缓存，失败再回滚\nconst mutation = useMutation({\n  mutationFn: toggleFavorite,\n  onMutate: async (id) => {\n    await queryClient.cancelQueries({ queryKey: ['heroes'] });\n    // 更新缓存…\n  }\n});",
            note: 'Redux Toolkit 适合大型团队和复杂事件流；小项目上来就 Redux，往往是在给未来的自己挖坑。'
          }
        ],
        takeaway: '局部状态留本地，服务器数据交给 Query，全局只放真正全局的东西。',
        mission: '用 Zustand 做一个收藏列表，在另一个屏幕读取收藏数量，观察选择器带来的重渲染差异。',
        quiz: [
          {
            type: 'choice',
            q: '一个开关只在相邻的两个组件之间共享，首选？',
            options: [
              '引入 Redux Toolkit',
              '把状态提升到共同父组件',
              '存进 AsyncStorage',
              '必须用 Context'
            ],
            answer: 1,
            explain: '状态提升是最小、最直接的方案。跨层级再多、或需要全局访问时，才考虑 Context 或状态库。'
          },
          {
            type: 'choice',
            q: '服务器数据的缓存、重试、后台刷新，最适合交给？',
            options: ['TanStack Query', 'useState', 'MMKV', '只用 Redux'],
            answer: 0,
            explain: 'TanStack Query 专门解决“服务器状态”这一难题，把缓存与请求生命周期从手写 useEffect 里解放出来。'
          },
          {
            type: 'choice',
            q: "const n = useHeroStore(s => s.count);\n\n这种选择器写法的主要好处是？",
            options: [
              '代码更短',
              '只订阅 count，count 不变时不会因其他字段更新而重渲染',
              '自动持久化到磁盘',
              '让 state 变成只读'
            ],
            answer: 1,
            explain: '选择器让组件只关心自己用到的切片。相比订阅整个 store，能显著减少无关重渲染。'
          }
        ]
      },
      {
        id: 'l9',
        no: 9,
        icon: '📡',
        title: '数据与持久化',
        subtitle: '加载、失败、缓存与保险箱',
        story: '城外的信号时断时续。你要学会把物资运进来，还要在断网时守住关键道具。',
        skills: ['fetch', 'loading / error', 'AsyncStorage', 'SecureStore'],
        lessons: [
          {
            title: '请求的三态与取消',
            body: '一次请求至少有 loading、error、success 三种状态，界面都要有对应的样子。组件卸载时用 AbortController 取消请求，避免对已卸载组件 setState。下拉刷新时保留旧数据，比整屏转圈体验更好。',
            code: "useEffect(() => {\n  const ac = new AbortController();\n\n  (async () => {\n    try {\n      setStatus('loading');\n      const res = await fetch(url, { signal: ac.signal });\n      if (!res.ok) throw new Error('HTTP ' + res.status);\n      setData(await res.json());\n      setStatus('success');\n    } catch (e) {\n      if (e.name !== 'AbortError') setStatus('error');\n    }\n  })();\n\n  return () => ac.abort();\n}, [url]);",
            note: '需要超时控制时，可以在 setTimeout 里调用 abort()，或使用支持超时配置的请求库。'
          },
          {
            title: '持久化三兄弟',
            body: 'AsyncStorage 是异步键值对，适合偏好设置、草稿这类小数据；MMKV 是同步的高性能存储，适合大量本地数据；登录 token、密码必须放 SecureStore / Keychain。存进去的对象要先 JSON.stringify，读取时处理解析失败和版本迁移。',
            code: "import AsyncStorage from '@react-native-async-storage/async-storage';\n\nawait AsyncStorage.setItem(\n  '@rnquest/save',\n  JSON.stringify(state)\n);\n\nconst raw = await AsyncStorage.getItem('@rnquest/save');\nconst saved = raw ? JSON.parse(raw) : null;\n\n// 敏感信息\nimport * as SecureStore from 'expo-secure-store';\nawait SecureStore.setItemAsync('token', token);",
            note: '存储可能满、数据可能损坏，永远 try / catch。token 不要明文放 AsyncStorage。'
          }
        ],
        takeaway: '只要发请求，就准备三态；只要存 token，就用 SecureStore。',
        mission: '用 fetch 拉取一个公开 API，补齐 loading / error / empty 三态，再加一个下拉刷新。',
        quiz: [
          {
            type: 'choice',
            q: '保存用户登录 token，首选？',
            options: ['AsyncStorage', 'SecureStore / Keychain', '一个全局变量', 'console.log'],
            answer: 1,
            explain: 'AsyncStorage 是明文的，越狱/root 设备上可被读取。token 这类凭据必须进系统安全存储。'
          },
          {
            type: 'choice',
            q: 'useEffect 返回的清理函数里调用 ac.abort()，作用是？',
            options: [
              '取消进行中的请求，避免组件卸载后更新状态',
              '清空整个网络缓存',
              '强制组件重新挂载',
              '关闭 App'
            ],
            answer: 0,
            explain: '组件卸载或 url 变化时，旧请求应被取消。否则响应回来时可能写入已卸载的组件，还会造成竞态。'
          },
          {
            type: 'order',
            q: '把一次带错误处理的请求按顺序排好。',
            lines: [
              "设置状态为 'loading'",
              '发起 fetch 请求',
              '检查 res.ok 并解析 JSON',
              "写入数据，状态设为 'success'",
              "捕获异常，状态设为 'error'"
            ],
            explain: 'loading 要在请求前设置，错误要在 catch 中处理。注意 if (!res.ok) 必须放在解析 body 之前。'
          }
        ]
      }
    ]
  },
  {
    id: 'w4',
    roman: 'IV',
    name: '高级锻造',
    en: 'THE FORGE',
    color: '#fbbf24',
    tagline: '动画、原生能力与 60fps',
    desc: '给界面注入生命，调用相机与通知，再学会用数据而不是玄学来优化性能。',
    levels: [
      {
        id: 'l10',
        no: 10,
        icon: '🎬',
        title: '动画与手势',
        subtitle: 'Animated、Reanimated 与 60fps',
        story: '锻造炉轰鸣。铁匠把一块静止的界面丢进炉火：“让它动起来，但记住 —— 60fps 是这里唯一的货币。”',
        skills: ['Animated', 'Reanimated', 'Gesture Handler', '原生驱动'],
        lessons: [
          {
            title: '简单过渡用 Animated',
            body: 'Animated 值可以直接驱动原生视图，不经过 React 渲染。opacity 和 transform 支持 useNativeDriver: true，能在 UI 线程跑满帧；width、height、backgroundColor 不支持原生驱动。记住：动画值放 useRef，不要放 state。',
            code: "const scale = useRef(new Animated.Value(1)).current;\n\nconst pop = () => {\n  Animated.spring(scale, {\n    toValue: 1.1,\n    useNativeDriver: true\n  }).start();\n};\n\n<Animated.View style={{ transform: [{ scale }] }}>\n  <Text>任务完成</Text>\n</Animated.View>",
            note: '每帧 setState 会触发 React 渲染，必然掉帧。动画要交给动画系统，不要交给渲染。'
          },
          {
            title: '手势与 Reanimated',
            body: 'Reanimated 让动画逻辑跑在 UI 线程，配合 Gesture Handler 处理拖拽、缩放、滑动删除。手势回调默认是 worklet，需要回到 JS 线程时用 runOnJS。手势冲突用 simultaneous / race 组合，滚动容器里的横向手势记得设 activeOffsetX。',
            code: "const x = useSharedValue(0);\n\nconst pan = Gesture.Pan()\n  .onUpdate((e) => {\n    x.value = e.translationX;\n  })\n  .onEnd(() => {\n    x.value = withSpring(0);\n  });\n\nconst style = useAnimatedStyle(() => ({\n  transform: [{ translateX: x.value }]\n}));\n\n<GestureDetector gesture={pan}>\n  <Animated.View style={style} />\n</GestureDetector>",
            note: '尊重系统的“减少动态效果”设置：useReducedMotion 可以让动画更温和，也是无障碍加分项。'
          }
        ],
        takeaway: '动画驱动原生属性，手势跑在 UI 线程，setState 不参与每一帧。',
        mission: '用 Reanimated 做一个可拖拽、松手回弹的卡片，观察它是否稳定在 60fps。',
        quiz: [
          {
            type: 'choice',
            q: 'useNativeDriver: true 支持对哪些属性做动画？',
            options: ['width / height', 'opacity / transform', 'backgroundColor', 'margin / padding'],
            answer: 1,
            explain: '原生驱动只能处理不需要每帧重新布局的属性，主要是 transform 和 opacity。布局属性走 JS 驱动，帧率更难保证。'
          },
          {
            type: 'choice',
            q: '为什么不要用 setState 驱动每一帧动画？',
            options: [
              '会触发 React 渲染，容易掉帧',
              'setState 只能调用一次',
              'RN 不允许在动画中使用 state',
              '会清空导航栈'
            ],
            answer: 0,
            explain: '每帧一次 setState 意味着每帧一次 React 渲染和 diff，远不如直接把动画值交给原生/UI 线程高效。'
          },
          {
            type: 'order',
            q: '把“拖拽卡片，松手回弹”的实现步骤排好。',
            lines: [
              '用 Gesture.Pan() 创建手势',
              'onUpdate 中把位移写入 sharedValue',
              '用 GestureDetector 包裹卡片',
              'onEnd 中用 withSpring 回到 0',
              '用 useAnimatedStyle 把值映射为 transform'
            ],
            explain: '手势产生数据，sharedValue 保存数据，animatedStyle 消费数据，withSpring 负责收尾。整条链路都在 UI 线程。'
          }
        ]
      },
      {
        id: 'l11',
        no: 11,
        icon: '📷',
        title: '原生能力',
        subtitle: '权限、相机、通知与深链',
        story: '城门需要虹膜、位置和一条推送。守门人耸耸肩：“原生能力是 RN 的外挂装备 —— 但要先问用户借。”',
        skills: ['权限', 'Expo Modules', 'Linking', '通知'],
        lessons: [
          {
            title: '权限：先解释，再申请',
            body: '相机、定位、通知都必须先请求权限。被拒绝时不要反复弹窗，要解释为什么需要，并提供跳转设置的入口。iOS 的权限文案会出现在系统弹窗里，必须具体、诚实；写得含糊是审核被拒的常见原因。',
            code: "import * as Location from 'expo-location';\n\nconst { status } =\n  await Location.requestForegroundPermissionsAsync();\n\nif (status !== 'granted') {\n  Alert.alert(\n    '需要定位权限',\n    '开启后才能记录你的冒险足迹',\n    [\n      { text: '稍后', style: 'cancel' },\n      { text: '去设置', onPress: () => Linking.openSettings() }\n    ]\n  );\n  return;\n}\n\nconst pos = await Location.getCurrentPositionAsync({});",
            note: '在 app.json 的插件配置里写权限文案（如 NSLocationWhenInUseUsageDescription），不要手改原生工程。'
          },
          {
            title: '系统能力与原生模块',
            body: 'Linking 可以打开网页、拨号、跳设置，也能接收深链。相册、相机、通知、定位优先找 Expo SDK；找不到再搜 reactnative.directory。确实需要自己写原生时，用 Expo Modules API 或 TurboModule，并通过 config plugin 修改原生工程。',
            code: "import { Linking } from 'react-native';\n\nawait Linking.openURL('https://reactnative.dev');\nawait Linking.openSettings();\n\nconst sub = Linking.addEventListener('url', ({ url }) => {\n  handleDeepLink(url);\n});\n\nreturn () => sub.remove();",
            note: '不是所有能力都有现成库。先搜官方 SDK，再考虑自己写原生 —— 维护成本比想象中高。'
          }
        ],
        takeaway: '权限先解释再申请，被拒给设置入口；原生能力优先用成熟模块。',
        mission: '请求相机权限并拍照预览；用户拒绝时，给一个跳转系统设置的按钮。',
        quiz: [
          {
            type: 'choice',
            q: '用户拒绝了相机权限，最佳处理是？',
            options: [
              '每次进入页面都再弹一次系统弹窗',
              '解释用途，并提供跳转系统设置的入口',
              '直接让 App 崩溃',
              '忽略权限，继续调用相机'
            ],
            answer: 1,
            explain: '系统权限弹窗通常只会出现一次。被拒后要引导用户去设置里手动开启，同时提供“暂不使用”的退路。'
          },
          {
            type: 'choice',
            q: '在 Expo 项目里修改 iOS 权限文案，应该？',
            options: [
              '在 app.json / app.config 的插件配置里改',
              '直接改 node_modules',
              '在运行时动态修改',
              '改不了，只能手写原生'
            ],
            answer: 0,
            explain: 'Expo 的 config plugin 会在 prebuild 时生成原生工程。改配置而不是改生成物，重建时才不会丢失。'
          },
          {
            type: 'order',
            q: '把“拍照并上传”的流程排序。',
            lines: [
              '请求相机权限',
              '打开相机预览',
              '用户拍照，得到本地 uri',
              '把 uri 传给上传接口',
              '上传成功后刷新列表'
            ],
            explain: '权限永远在最前面。拍照得到的是本地文件 uri，上传时通常用 FormData 包装，而不是直接把 uri 当字符串发给后端。'
          }
        ]
      },
      {
        id: 'l12',
        no: 12,
        icon: '⚡',
        title: '性能与调试',
        subtitle: '先测量，再优化',
        story: '你的 App 开始卡顿。锻造师递来三件工具：Profiler、Hermes，和一双怀疑一切的眼睛。',
        skills: ['React DevTools', 'memo', 'FlatList 优化', 'Hermes'],
        lessons: [
          {
            title: '先测量，再优化',
            body: '感觉卡不等于知道哪里卡。用 React Native DevTools 的 Profiler 看哪些组件提交耗时最长，用原生性能面板看掉帧。常见原因是父组件重渲染导致整棵树重渲染、列表行太高、图片太大、在 render 里做重计算。',
            code: "const HeroRow = memo(function HeroRow({\n  hero, onPress\n}: Props) {\n  return (\n    <Pressable onPress={() => onPress(hero.id)}>\n      <Text>{hero.name}</Text>\n    </Pressable>\n  );\n});\n\n<FlatList\n  data={heroes}\n  keyExtractor={(h) => h.id}\n  renderItem={({ item }) => (\n    <HeroRow hero={item} onPress={onPress} />\n  )}\n  initialNumToRender={10}\n  windowSize={5}\n/>",
            note: 'memo 不是银弹：如果每次传新对象或新函数，浅比较必然失败。配合 useCallback 和稳定引用。'
          },
          {
            title: '启动、包体与新架构',
            body: '首屏尽量少做同步工作：把非关键逻辑放到 InteractionManager 或 requestIdleCallback 之后，图片按需加载并缓存。Hermes 是专为 RN 优化的 JS 引擎，启动更快、内存更省，现在已是默认。New Architecture（Fabric + TurboModules）默认开启，原生模块通过 JSI 同步调用。',
            code: "const sorted = useMemo(\n  () => [...heroes].sort(byPower),\n  [heroes]\n);\n\nconst onSelect = useCallback(\n  (id: string) => setSelected(id),\n  []\n);\n\n// 延后非关键任务\nInteractionManager.runAfterInteractions(() => {\n  prefetchProfile();\n});",
            note: '上线前移除 console.log；大对象日志会显著拖慢调试，也可能泄露敏感信息。'
          }
        ],
        takeaway: '没有测量就没有优化；memo 要配稳定引用才有效。',
        mission: '用 React DevTools Profiler 录一次交互，找出重渲染最多的组件并优化它。',
        quiz: [
          {
            type: 'choice',
            q: '准备优化一个卡顿页面，第一步应该？',
            options: [
              '给所有组件加 memo',
              '用 Profiler 测量，定位真正的瓶颈',
              '删掉部分功能',
              '让用户换新手机'
            ],
            answer: 1,
            explain: '没有测量的优化只是猜测。先找到耗时最长的提交或原生操作，再对症下药。'
          },
          {
            type: 'choice',
            q: 'FlatList 滚动卡顿，最有效的组合是？',
            options: [
              'keyExtractor + 合理的 windowSize 和 getItemLayout',
              '把 windowSize 调到最大',
              '把所有行都包在 ScrollView 里',
              '给每一行加阴影动画'
            ],
            answer: 0,
            explain: '稳定的 key、合理的渲染窗口、固定行高（getItemLayout）能显著减少布局与渲染开销。窗口越大，内存压力越高。'
          },
          {
            type: 'choice',
            q: 'Hermes 是什么？',
            options: [
              '一个 UI 组件库',
              '专为 React Native 优化的 JavaScript 引擎',
              'Android 的打包工具',
              '一种状态管理方案'
            ],
            answer: 1,
            explain: 'Hermes 通过预编译字节码，减少启动时的解析开销，并针对移动端优化内存。它不改变你写 React 的方式。'
          }
        ]
      }
    ]
  },
  {
    id: 'w5',
    roman: 'V',
    name: '上线之路',
    en: 'SHIP IT',
    color: '#f472b6',
    tagline: '最后的 BOSS 叫“上架”',
    desc: '测试、构建、签名、审核、监控。击败最终 BOSS，你的 App 才真正属于这个世界。',
    levels: [
      {
        id: 'l13',
        no: 13,
        icon: '🧪',
        title: '测试与质量',
        subtitle: 'Jest、RNTL 与 E2E',
        story: '最后的城门只认证据。守卫把一枚空白徽章放在桌上：“让你的测试替你说话。”',
        skills: ['Jest', 'RNTL', 'Maestro', 'CI'],
        lessons: [
          {
            title: '测行为，不测实现',
            body: '用 Jest + React Native Testing Library 渲染组件，像用户一样查询文字、按按钮、断言屏幕上出现了什么。不要断言内部 state 或私有函数 —— 那会让重构寸步难行。查询优先 getByText / getByRole，testID 是最后手段。',
            code: "import { render, screen, fireEvent }\n  from '@testing-library/react-native';\n\ntest('点击后显示已收藏', () => {\n  render(<HeroCard hero={hero} />);\n\n  fireEvent.press(screen.getByText('收藏'));\n\n  expect(screen.getByText('已收藏')).toBeTruthy();\n});",
            note: '测试里不要 sleep 等待；用 findByText 等异步查询，它会自动重试直到超时。'
          },
          {
            title: 'E2E 与 CI 流水线',
            body: 'Maestro 用 YAML 描述用户流程，上手快；Detox 更深入原生，适合复杂场景。E2E 只覆盖登录、下单、支付这类关键路径，单元和组件测试负责细节。CI 里先跑类型检查和 lint，再跑测试，最后构建预览包。',
            code: "# .maestro/login.yaml\nappId: com.example.rnquest\n---\n- launchApp\n- tapOn: \"登录\"\n- inputText: \"nova@example.com\"\n- tapOn: \"提交\"\n- assertVisible: \"欢迎回来\"\n\n# CI 顺序\n# tsc --noEmit → eslint → jest → eas build --profile preview",
            note: 'E2E 最慢也最脆弱，别把所有细节都写成 E2E；它应该保护“用户走不通就完了”的路径。'
          }
        ],
        takeaway: '测试断言用户看得见的行为，CI 守住每次合并。',
        mission: '给一个按钮组件写两个测试：点击会触发回调、禁用状态不可点击。',
        quiz: [
          {
            type: 'choice',
            q: '组件测试最应该断言什么？',
            options: [
              '组件内部的 state 值',
              '用户可见的行为和界面结果',
              '私有函数的调用次数',
              '生成的样式类名'
            ],
            answer: 1,
            explain: '用户不关心你的 state 叫什么。测行为能让你放心重构实现，而测试不用改。'
          },
          {
            type: 'choice',
            q: '下面哪种测试通常最慢、最脆弱？',
            options: ['单元测试', '组件测试', 'E2E 测试', '类型检查'],
            answer: 2,
            explain: 'E2E 要启动真实 App、连真实设备，受环境影响最大。用它守住关键路径，而不是覆盖所有分支。'
          },
          {
            type: 'order',
            q: '把一条健康的 CI 流水线排序。',
            lines: [
              '安装依赖',
              'TypeScript 类型检查',
              'ESLint 检查',
              'Jest 单元 / 组件测试',
              '构建预览包'
            ],
            explain: '便宜且快的检查放前面，失败能尽早反馈；构建最贵，放在最后。'
          }
        ]
      },
      {
        id: 'l14',
        no: 14,
        icon: '🏆',
        title: '最终 BOSS：发布与运营',
        subtitle: 'EAS、签名、审核与监控',
        story: '最终 BOSS 不是怪物，而是“上架”。签名、截图、审核、崩溃监控 —— 击败它，你的 App 才真正属于世界。',
        skills: ['EAS Build', 'EAS Submit', 'OTA', 'Sentry'],
        lessons: [
          {
            title: 'EAS 三件套',
            body: 'eas build 在云端打包，不用本地配 Xcode；eas submit 把包提交到 App Store / Google Play；eas update 做 OTA 热更新。OTA 只能改 JS 和资源，不能新增原生模块、权限或改原生代码。版本号用 version 展示给用户，buildNumber / versionCode 每次提交必须递增。',
            code: "npm i -g eas-cli\neas login\neas build:configure\n\neas build --platform ios --profile production\neas submit --platform ios\n\n# OTA：修 JS bug，无需重新审核\neas update --branch production --message \"fix login crash\"",
            note: '首次上架仍需审核：Apple 通常 1–3 天，Google 数小时。OTA 也不能绕过审核做“热更新换皮”。'
          },
          {
            title: '上线后的生存指南',
            body: '接入 Sentry 之类的崩溃监控，保留 sourcemap 才能还原堆栈；加基础埋点看激活、留存、关键路径转化；用灰度发布控制风险；准备回滚方案。上线不是终点，而是用真实数据决定下一版做什么的起点。',
            code: "import * as Sentry from '@sentry/react-native';\n\nSentry.init({\n  dsn: process.env.EXPO_PUBLIC_SENTRY_DSN,\n  tracesSampleRate: 0.2,\n  enableAutoSessionTracking: true\n});\n\n// 发布前检查\n// 1. 版本号是否递增\n// 2. 图标 / 启动图 / 截图是否齐全\n// 3. 隐私政策与权限文案是否准确",
            note: '上线前用真机走一遍“安装 → 注册 → 核心功能 → 退出”的完整路径，模拟器覆盖不了真实网络与权限。'
          }
        ],
        takeaway: '构建、提交、监控、迭代 —— 发布是循环，不是终点。',
        mission: '用 EAS 打一个 preview 包装到真机，走完“注册 → 核心功能 → 退出”的冒烟测试。',
        quiz: [
          {
            type: 'choice',
            q: '线上发现一个纯 JS 的文案 bug，最快最安全的修复方式是？',
            options: [
              '重新提审，等几天',
              '用 EAS Update 推送 OTA 更新',
              '修改原生代码重新打包',
              '让用户卸载重装'
            ],
            answer: 1,
            explain: '纯 JS / 资源改动可以通过 OTA 快速下发，用户下次启动即可生效，不用等待商店审核。'
          },
          {
            type: 'choice',
            q: '下面哪一项不能通过 OTA 更新？',
            options: [
              '修改 JS 业务逻辑',
              '替换图片资源',
              '新增一个原生权限或原生模块',
              '修改界面文案'
            ],
            answer: 2,
            explain: 'OTA 只替换 JS bundle 和资源，原生二进制没有变。新增权限、原生模块、SDK 升级都必须重新构建并提审。'
          },
          {
            type: 'order',
            q: '把“从构建到上架”的流程排序。',
            lines: [
              '配置版本号、图标与权限文案',
              'eas build 生成生产包',
              '在真机上做冒烟测试',
              'eas submit 提交商店审核',
              '监控崩溃与评分，规划下一版'
            ],
            explain: '版本号和素材先就位，构建后必须真机验证，再提交审核；上线后监控数据，进入下一轮迭代。'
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
  { xp: 0, name: '新兵', icon: '🌱' },
  { xp: 300, name: '侦察兵', icon: '🧭' },
  { xp: 700, name: '见习工程师', icon: '🔧' },
  { xp: 1200, name: '工程师', icon: '⚙️' },
  { xp: 1800, name: '高级工程师', icon: '🛠️' },
  { xp: 2400, name: '架构师', icon: '🏛️' },
  { xp: 2800, name: 'RN 大师', icon: '👑' }
];

const ACHIEVEMENTS = [
  { id: 'first_step', icon: '👣', name: '第一步', desc: '通关任意一个关卡' },
  { id: 'scholar', icon: '📖', name: '求知者', desc: '阅读 10 张知识卡' },
  { id: 'combo5', icon: '🔥', name: '连击新星', desc: '连续答对 5 题（跨关延续）' },
  { id: 'combo10', icon: '💥', name: '连击之王', desc: '连续答对 10 题（跨关延续）' },
  { id: 'perfect', icon: '✨', name: '完美一击', desc: '任意关卡拿到 3 星' },
  { id: 'w1', icon: '🏕️', name: '营地毕业', desc: '通关基础营地' },
  { id: 'w2', icon: '🎯', name: '训练有素', desc: '通关 RN 训练场' },
  { id: 'w3', icon: '🏙️', name: '城市向导', desc: '通关应用之城' },
  { id: 'w4', icon: '🔨', name: '锻造大师', desc: '通关高级锻造' },
  { id: 'w5', icon: '🚀', name: '已上线', desc: '通关上线之路' },
  { id: 'perfectionist', icon: '💎', name: '完美主义', desc: '全部 14 关拿到 3 星' },
  { id: 'legend', icon: '👑', name: 'RN 传奇', desc: '通关全部关卡' }
];

const WORLD_BADGE = { w1: 'w1', w2: 'w2', w3: 'w3', w4: 'w4', w5: 'w5' };

/* 每关最高可获得 XP：80 基础 + 3 星 × 40 */
const XP_FOR_STARS = (stars) => 80 + stars * 40;
