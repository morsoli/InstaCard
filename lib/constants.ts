export const SITE_NAME = "InstaCard";

export const presetPrompts = ["国足", "程序员", "独立开发者"];

export const presetTemplates = [
  {
    prompt: "半色调摄影",
    svg: `<div class="font-sans bg-white w-[400px] p-8 relative overflow-hidden" style="font-family: 'Noto Sans SC', sans-serif; box-shadow: 0 10px 30px rgba(0,0,0,0.1);">
  <!-- 背景纹理 -->
  <div class="absolute inset-0 opacity-10" style="background-image: url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1IiBoZWlnaHQ9IjUiPgo8cmVjdCB3aWR0aD0iNSIgaGVpZ2h0PSI1IiBmaWxsPSIjMDAwIj48L3JlY3Q+CjxwYXRoIGQ9Ik0wIDVMNSAwWk02IDRMNCA2Wk0tMSAxTDEgLTFaIiBzdHJva2U9IiMxMTEiIHN0cm9rZS13aWR0aD0iMSI+PC9wYXRoPgo8L3N2Zz4=');"></div>
  
  <!-- 日期区域 - 复古印刷风格 -->
  <div class="flex justify-between items-start mb-6">
    <div class="text-xs uppercase tracking-widest text-gray-500">AI TRENDS</div>
    <div class="text-right">
      <div class="text-4xl font-bold" style="font-family: 'Times New Roman', serif; color: #d10000;">25</div>
      <div class="text-xs uppercase tracking-widest" style="color: #d10000;">MAR 2025</div>
    </div>
  </div>
  
  <!-- 主标题 - 波普艺术风格 -->
  <h1 class="text-3xl font-bold mb-4 leading-tight" style="font-family: 'Impact', sans-serif; color: #000; text-shadow: 3px 3px 0px rgba(209,0,0,0.3);">
    AI <span class="text-red-600">INNOVATION</span> REPORT
  </h1>
  
  <!-- 副标题 -->
  <h2 class="text-sm uppercase tracking-widest mb-8" style="letter-spacing: 0.2em; color: #666;">The Future is Now</h2>
  
  <!-- 半色调图像占位 -->
  <div class="relative mb-8 h-48 overflow-hidden" style="background: linear-gradient(45deg, #f3f3f3 25%, #fff 25%, #fff 50%, #f3f3f3 50%, #f3f3f3 75%, #fff 75%, #fff 100%); background-size: 10px 10px;">
    <div class="absolute inset-0 flex items-center justify-center">
      <div class="text-center px-4">
        <div class="text-5xl font-bold mb-2" style="font-family: 'Impact', sans-serif; color: #d10000;">AI</div>
        <div class="text-xs uppercase tracking-widest" style="letter-spacing: 0.3em;">TECHNOLOGY REVOLUTION</div>
      </div>
    </div>
  </div>
  
  <!-- 引用区块 - 报纸引用风格 -->
  <div class="border-l-4 border-red-600 pl-4 mb-8">
    <blockquote class="italic text-gray-700 mb-2" style="font-family: 'Noto Serif SC', serif;">
      "AI Agent正在彻底改变商业流程外包行业，如同工业革命重塑制造业"
    </blockquote>
    <div class="text-xs text-gray-500">— ExaAI Neural PageRank白皮书</div>
  </div>
  
  <!-- 核心要点 - 复古列表样式 -->
  <div class="mb-8">
    <h3 class="text-sm uppercase tracking-widest mb-4" style="letter-spacing: 0.2em; color: #d10000;">本期亮点</h3>
    <ul class="space-y-3">
      <li class="flex items-start">
        <span class="inline-block w-2 h-2 bg-red-600 mt-1 mr-2"></span>
        <span class="text-sm">多模态大模型在富文本图像理解上的突破</span>
      </li>
      <li class="flex items-start">
        <span class="inline-block w-2 h-2 bg-red-600 mt-1 mr-2"></span>
        <span class="text-sm">阿里云QwQ-32B模型开源与腾讯混元视频模型</span>
      </li>
      <li class="flex items-start">
        <span class="inline-block w-2 h-2 bg-red-600 mt-1 mr-2"></span>
        <span class="text-sm">MiniMax图像生成模型Image-01惊艳亮相</span>
      </li>
      <li class="flex items-start">
        <span class="inline-block w-2 h-2 bg-red-600 mt-1 mr-2"></span>
        <span class="text-sm">智谱战略融资与ChatGPT用户持续增长</span>
      </li>
    </ul>
  </div>
  
  <!-- 底部信息与二维码 -->
  <div class="flex justify-between items-end pt-4 border-t border-gray-200">
    <div class="text-xs text-gray-500">
      <div class="mb-1">VOL.03 ISSUE.25</div>
      <div>©2025 AI TRENDS MAGAZINE</div>
    </div>
    <div class="text-right">
      <div class="text-xs mb-1" style="color: #d10000;">SCAN FOR MORE</div>
      <img src="https://s2.loli.net/2025/03/25/asTwoHWIpNL9A5l.jpg" alt="QR Code" class="w-16 h-16 border border-gray-300">
    </div>
  </div>
  
  <!-- 装饰元素 - 半色调网点 -->
  <div class="absolute bottom-2 right-2 w-16 h-16 opacity-20" style="background: radial-gradient(circle, #000 1px, transparent 1px); background-size: 5px 5px;"></div>
    </div>`,
  },
  {
    prompt: "水彩墨染",
    svg: `<div class="font-noto-serif bg-cover bg-center w-[400px] min-h-[600px] p-8 relative overflow-hidden" style="background-image: url('https://img.freepik.com/free-photo/watercolor-paper-texture_1194-6501.jpg');">
  <!-- 水彩墨染背景元素 -->
  <div class="absolute inset-0 pointer-events-none">
    <div class="absolute top-0 right-0 w-64 h-64 bg-blue-100 opacity-20 rounded-full mix-blend-multiply blur-xl"></div>
    <div class="absolute bottom-0 left-0 w-48 h-48 bg-pink-100 opacity-20 rounded-full mix-blend-multiply blur-xl"></div>
    <div class="absolute top-1/3 left-1/4 w-32 h-32 bg-green-100 opacity-15 rounded-full mix-blend-multiply blur-xl"></div>
  </div>

  <!-- 日期区域 - 水墨印章风格 -->
  <div class="relative mb-6">
    <div class="inline-block px-3 py-1 bg-black bg-opacity-10 border border-black border-opacity-10 rounded-full">
      <span class="text-xs tracking-widest text-gray-700">MAR 2025</span>
    </div>
    <div class="absolute -bottom-1 right-0 text-3xl font-light text-gray-500 opacity-70" style="font-family: 'Noto Sans SC'">25</div>
  </div>

  <!-- 标题区域 - 书法风格 -->
  <div class="mb-8 relative">
    <div class="absolute -left-8 top-0 w-1 h-16 bg-gradient-to-b from-blue-200 to-transparent opacity-60"></div>
    <h1 class="text-3xl font-bold mb-2 tracking-tight" style="font-family: 'Noto Serif SC'; text-shadow: 1px 1px 2px rgba(0,0,0,0.1);">AI 前沿观察</h1>
    <h2 class="text-sm text-gray-600 italic">L'évolution de l'intelligence artificielle</h2>
    <div class="mt-2 w-16 h-0.5 bg-gray-300 opacity-50"></div>
  </div>

  <!-- 引用区块 - 水墨晕染效果 -->
  <div class="relative mb-8 p-4 border-l-4 border-blue-200 border-opacity-50 bg-white bg-opacity-30 backdrop-blur-sm rounded-r-lg">
    <div class="absolute -top-3 -left-3 text-5xl text-blue-100 opacity-60">“</div>
    <p class="text-gray-700 italic pl-4">AI正在重塑技术边界，从多模态理解到商业流程变革</p>
    <div class="absolute -bottom-3 -right-3 text-5xl text-blue-100 opacity-60 rotate-180">“</div>
  </div>

  <!-- 核心内容 - 水彩标签风格 -->
  <div class="grid gap-4 mb-8">
    <!-- 论文 -->
    <div class="relative pl-6">
      <div class="absolute left-0 top-0 w-4 h-4 bg-blue-200 rounded-full opacity-70"></div>
      <h3 class="text-sm font-semibold text-gray-700 mb-1">论文研究</h3>
      <ul class="text-xs text-gray-600 space-y-1">
        <li class="flex items-start">
          <span class="inline-block w-1 h-1 bg-gray-400 rounded-full mt-2 mr-2"></span>
          <span>多模态大模型的富文本图像理解</span>
        </li>
        <li class="flex items-start">
          <span class="inline-block w-1 h-1 bg-gray-400 rounded-full mt-2 mr-2"></span>
          <span>FinSearch金融信息搜索框架</span>
        </li>
      </ul>
    </div>
    
    <!-- 工程 -->
    <div class="relative pl-6">
      <div class="absolute left-0 top-0 w-4 h-4 bg-green-200 rounded-full opacity-70"></div>
      <h3 class="text-sm font-semibold text-gray-700 mb-1">工程进展</h3>
      <ul class="text-xs text-gray-600 space-y-1">
        <li class="flex items-start">
          <span class="inline-block w-1 h-1 bg-gray-400 rounded-full mt-2 mr-2"></span>
          <span>阿里云QwQ-32B模型开源</span>
        </li>
        <li class="flex items-start">
          <span class="inline-block w-1 h-1 bg-gray-400 rounded-full mt-2 mr-2"></span>
          <span>腾讯混元图生视频模型</span>
        </li>
      </ul>
    </div>
    
    <!-- 市场 -->
    <div class="relative pl-6">
      <div class="absolute left-0 top-0 w-4 h-4 bg-pink-200 rounded-full opacity-70"></div>
      <h3 class="text-sm font-semibold text-gray-700 mb-1">市场动态</h3>
      <ul class="text-xs text-gray-600 space-y-1">
        <li class="flex items-start">
          <span class="inline-block w-1 h-1 bg-gray-400 rounded-full mt-2 mr-2"></span>
          <span>智谱战略融资进展</span>
        </li>
        <li class="flex items-start">
          <span class="inline-block w-1 h-1 bg-gray-400 rounded-full mt-2 mr-2"></span>
          <span>ChatGPT用户增长趋势</span>
        </li>
      </ul>
    </div>
  </div>

  <!-- 观点区块 - 水墨笔触风格 -->
  <div class="mb-8 p-4 bg-white bg-opacity-20 border border-gray-200 border-opacity-30 rounded-lg">
    <h3 class="text-sm font-semibold text-gray-700 mb-2 flex items-center">
      <i class="fas fa-pen-nib text-blue-300 mr-2"></i>
      <span>深度观点</span>
    </h3>
    <p class="text-xs text-gray-700 leading-relaxed">AI Agent正在重构商业流程外包行业，而ExaAI通过Neural PageRank算法为搜索引擎带来革新...</p>
  </div>

  <!-- 二维码区域 - 融入水墨元素 -->
  <div class="flex justify-between items-end">
    <div class="text-xs text-gray-500 italic">Scan for more insights</div>
    <div class="relative">
      <div class="absolute -inset-1 bg-blue-100 rounded-lg opacity-20 blur-sm"></div>
      <img src="https://s2.loli.net/2025/03/25/asTwoHWIpNL9A5l.jpg" alt="QR Code" class="w-20 h-20 rounded border border-white border-opacity-30">
    </div>
  </div>

  <!-- 装饰性水墨笔触 -->
  <div class="absolute bottom-2 right-4 text-xs text-gray-400 opacity-50">墨染 · 水彩系列</div>
</div>`,
  },
  {
    prompt: "故事书插画",
    svg: `<div class="font-noto-sans-sc bg-pink-50 p-6 rounded-2xl shadow-lg w-[400px] relative overflow-hidden" style="background-image: url('https://img.freepik.com/free-vector/hand-painted-watercolor-pastel-sky-background_23-2148902771.jpg'); background-size: cover;">
  <!-- Decorative elements -->
  <div class="absolute top-0 left-0 w-full h-full opacity-20" style="background-image: url('https://www.transparenttextures.com/patterns/notebook.png');"></div>
  <div class="absolute top-4 right-4 w-16 h-16 bg-yellow-200 rounded-full opacity-30"></div>
  <div class="absolute bottom-8 left-8 w-24 h-24 bg-blue-200 rounded-full opacity-30"></div>
  
  <!-- Hand-drawn border -->
  <div class="absolute inset-0 border-4 border-pink-300 rounded-2xl pointer-events-none" style="border-style: dashed;"></div>
  
  <!-- Date in storybook style -->
  <div class="relative mb-6">
    <div class="inline-block bg-white px-4 py-2 rounded-full shadow-md">
      <span class="text-pink-600 font-bold text-lg">📅 童话日</span>
      <span class="text-gray-600 ml-2">2025.03.25</span>
    </div>
    <div class="absolute -bottom-2 left-8 w-16 h-4 bg-pink-200 rounded-full opacity-60"></div>
  </div>
  
  <!-- Title with storybook illustration -->
  <div class="relative mb-6 text-center">
    <h1 class="text-3xl font-bold text-pink-700 mb-2" style="font-family: 'Comic Sans MS', cursive; text-shadow: 2px 2px 0px rgba(255,255,255,0.8);">AI 童话王国</h1>
    <div class="w-24 h-2 bg-yellow-300 rounded-full mx-auto mb-4"></div>
    <p class="text-lg text-gray-700" style="font-family: 'Marker Felt', fantasy;">探索科技世界的奇妙故事</p>
    <div class="absolute -top-4 right-4 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
      <i class="fas fa-fairy text-blue-400 text-xl"></i>
    </div>
  </div>
  
  <!-- Main content with storybook illustration -->
  <div class="relative bg-white bg-opacity-80 rounded-xl p-6 mb-6 shadow-inner" style="border: 2px solid #f8b4d3;">
    <!-- Quote section with hand-drawn style -->
    <div class="mb-6 relative">
      <div class="absolute -left-2 -top-2 text-pink-400 text-3xl">"</div>
      <blockquote class="pl-6 pr-4 py-2 italic text-gray-700 text-lg" style="font-family: 'Comic Sans MS', cursive;">
        在AI的魔法森林里，每个创新都是一颗闪耀的星星✨
      </blockquote>
      <div class="absolute -right-2 -bottom-2 text-pink-400 text-3xl">"</div>
      <div class="absolute bottom-0 right-0 w-full h-2 bg-pink-100 rounded-full"></div>
    </div>
    
    <!-- Key points with storybook elements -->
    <div class="mb-6">
      <h3 class="text-xl font-bold text-blue-600 mb-3 flex items-center" style="font-family: 'Comic Sans MS', cursive;">
        <i class="fas fa-book-open mr-2 text-yellow-500"></i> 本期童话章节
      </h3>
      <ul class="space-y-3 pl-5">
        <li class="flex items-start">
          <span class="inline-block w-6 h-6 bg-pink-200 rounded-full flex items-center justify-center mr-2 mt-1">
            <i class="fas fa-feather-alt text-pink-600 text-xs"></i>
          </span>
          <span class="text-gray-700">论文城堡里的魔法研究</span>
        </li>
        <li class="flex items-start">
          <span class="inline-block w-6 h-6 bg-blue-200 rounded-full flex items-center justify-center mr-2 mt-1">
            <i class="fas fa-cogs text-blue-600 text-xs"></i>
          </span>
          <span class="text-gray-700">工程森林的新奇发明</span>
        </li>
        <li class="flex items-start">
          <span class="inline-block w-6 h-6 bg-yellow-200 rounded-full flex items-center justify-center mr-2 mt-1">
            <i class="fas fa-gift text-yellow-600 text-xs"></i>
          </span>
          <span class="text-gray-700">产品花园的奇妙更新</span>
        </li>
        <li class="flex items-start">
          <span class="inline-block w-6 h-6 bg-green-200 rounded-full flex items-center justify-center mr-2 mt-1">
            <i class="fas fa-chart-line text-green-600 text-xs"></i>
          </span>
          <span class="text-gray-700">市场海洋的冒险故事</span>
        </li>
      </ul>
    </div>
    
    <!-- Special highlight -->
    <div class="bg-pink-100 border-l-4 border-pink-400 p-4 rounded-r-lg mb-6">
      <h4 class="font-bold text-pink-700 mb-2 flex items-center" style="font-family: 'Comic Sans MS', cursive;">
        <i class="fas fa-magic mr-2"></i> 特别魔法时刻
      </h4>
      <p class="text-gray-700" style="font-family: 'Comic Sans MS', cursive;">
        AI Agent 正在改变商业王国的规则，就像善良的精灵改变童话结局一样神奇！
      </p>
    </div>
  </div>
  
  <!-- QR code with storybook frame -->
  <div class="relative text-center">
    <div class="inline-block p-2 bg-white rounded-lg shadow-md" style="border: 2px dashed #f8b4d3;">
      <p class="text-sm text-gray-600 mb-1" style="font-family: 'Comic Sans MS', cursive;">扫描二维码继续童话之旅</p>
      <img src="https://s2.loli.net/2025/03/25/asTwoHWIpNL9A5l.jpg" alt="QR Code" class="w-24 h-24 mx-auto">
    </div>
    <div class="absolute -bottom-2 -right-2 w-8 h-8 bg-yellow-200 rounded-full opacity-60"></div>
    <div class="absolute -top-2 -left-2 w-6 h-6 bg-blue-200 rounded-full opacity-60"></div>
  </div>
  
  <!-- Footer with decorative elements -->
  <div class="mt-6 text-center text-xs text-gray-500 relative">
    <div class="inline-block px-4 py-1 bg-white bg-opacity-70 rounded-full">
      <span style="font-family: 'Comic Sans MS', cursive;">The End... or just the beginning? ✨</span>
    </div>
    <div class="absolute bottom-0 left-0 w-full flex justify-center space-x-8">
      <i class="fas fa-star text-yellow-300 text-sm"></i>
      <i class="fas fa-cloud text-blue-200 text-sm"></i>
      <i class="fas fa-heart text-pink-300 text-sm"></i>
    </div>
  </div>
</div>`,
  },
  {
    prompt: "日式极简",
    svg: `<div class="w-[400px] bg-white font-noto-serif min-h-screen p-8 relative overflow-hidden" style="font-family: 'Noto Serif SC', serif;">
  <!-- 墨迹装饰 -->
  <div class="absolute top-12 right-8 w-16 h-16 opacity-10" style="background: radial-gradient(circle, #333 0%, transparent 70%);"></div>
  
  <!-- 日期区域 - 垂直书写 -->
  <div class="writing-vertical-rl text-gray-500 text-xs tracking-widest mb-8 ml-2">
    <div>二〇二五年</div>
    <div class="mt-4">三月廿五</div>
  </div>
  
  <!-- 标题 -->
  <h1 class="text-2xl font-light text-gray-800 leading-tight mb-6 tracking-wider border-b border-gray-200 pb-4">AI 前沿观察</h1>
  
  <!-- 副标题 -->
  <h2 class="text-sm text-gray-500 mb-12 tracking-widest">技术 · 产品 · 商业</h2>
  
  <!-- 引用区块 -->
  <div class="relative mb-12 pl-4 border-l border-gray-300">
    <p class="text-gray-700 italic leading-relaxed mb-2">"算法正在重塑我们理解世界的方式"</p>
    <p class="text-xs text-gray-400">— Neural PageRank 白皮书</p>
  </div>
  
  <!-- 核心要点 -->
  <div class="space-y-6 mb-12">
    <div class="flex items-start">
      <div class="w-1 h-1 bg-gray-400 rounded-full mt-2 mr-3"></div>
      <p class="text-sm text-gray-700 flex-1">多模态大模型在富文本图像理解取得突破</p>
    </div>
    <div class="flex items-start">
      <div class="w-1 h-1 bg-gray-400 rounded-full mt-2 mr-3"></div>
      <p class="text-sm text-gray-700 flex-1">阿里云开源 QwQ-32B 模型</p>
    </div>
    <div class="flex items-start">
      <div class="w-1 h-1 bg-gray-400 rounded-full mt-2 mr-3"></div>
      <p class="text-sm text-gray-700 flex-1">AI Agent 重构商业流程外包行业</p>
    </div>
    <div class="flex items-start">
      <div class="w-1 h-1 bg-gray-400 rounded-full mt-2 mr-3"></div>
      <p class="text-sm text-gray-700 flex-1">语义搜索产品 ExaAI 采用 Neural PageRank</p>
    </div>
  </div>
  
  <!-- 印章装饰 -->
  <div class="absolute bottom-24 left-8 w-12 h-12 border border-gray-300 flex items-center justify-center text-gray-400 text-xs" style="transform: rotate(15deg);">知</div>
  
  <!-- 二维码区域 -->
  <div class="absolute bottom-8 right-8 text-center">
    <img src="https://s2.loli.net/2025/03/25/asTwoHWIpNL9A5l.jpg" alt="QR Code" class="w-20 h-20 object-cover mb-1">
    <p class="text-xs text-gray-400 tracking-widest">SCAN FOR MORE</p>
  </div>
</div>`,
  },
  {
    prompt: "优雅复古",
    svg: `<div class="elegant-vintage-card w-[400px] bg-amber-50 p-8 font-serif text-gray-800 relative overflow-hidden" style="box-shadow: 0 4px 20px rgba(0,0,0,0.1);">
  <!-- 纸张纹理背景 -->
  <div class="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiPgogIDxmaWx0ZXIgaWQ9Im5vaXNlIj4KICAgIDxmZVR1cmJ1bGVuY2UgdHlwZT0iZnJhY3RhbE5vaXNlIiBiYXNlRnJlcXVlbmN5PSIwLjA1IiBudW1PY3RhdmVzPSIzIiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+CiAgICA8ZmVDb2xvck1hdHJpeCB0eXBlPSJzYXR1cmF0ZSIgdmFsdWVzPSIwIi8+CiAgPC9maWx0ZXI+CiAgPHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI25vaXNlKSIgb3BhY2l0eT0iMC4wMyIvPgo8L3N2Zz4=')] opacity-10 pointer-events-none"></div>
  
  <!-- 装饰边框 -->
  <div class="absolute inset-0 border-2 border-amber-700 opacity-20 pointer-events-none"></div>
  <div class="absolute top-2 left-2 right-2 bottom-2 border border-amber-600 opacity-10 pointer-events-none"></div>
  
  <!-- 角落装饰 -->
  <div class="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-amber-800 opacity-30"></div>
  <div class="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-amber-800 opacity-30"></div>
  <div class="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-amber-800 opacity-30"></div>
  <div class="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-amber-800 opacity-30"></div>

  <!-- 日期区域 -->
  <div class="text-center mb-6">
    <div class="text-xs tracking-widest text-amber-800 uppercase mb-1">Le Journal de l'Intelligence Artificielle</div>
    <div class="text-2xl font-bold text-amber-900 font-serif italic">Mars 25, 2025</div>
    <div class="h-px w-24 mx-auto bg-amber-700 opacity-50 my-3"></div>
  </div>

  <!-- 主标题 -->
  <h1 class="text-3xl font-bold text-center mb-6 text-amber-900 tracking-tight leading-tight" style="font-family: 'Baskerville', serif;">
    L'ÈRE DE L'IA <span class="block text-xl mt-2 text-amber-700">人工智能时代周报</span>
  </h1>

  <!-- 引用区块 -->
  <div class="relative my-8 px-6 py-4 bg-amber-100 border-l-4 border-amber-600">
    <div class="absolute top-0 left-0 text-6xl text-amber-600 opacity-20 -mt-2" style="font-family: 'Baskerville', serif;">"</div>
    <p class="italic text-amber-900 relative z-10 pl-4">AI Agent正在重塑商业流程外包行业，如同工业革命重塑制造业</p>
    <div class="absolute bottom-0 right-0 text-6xl text-amber-600 opacity-20 -mb-4" style="font-family: 'Baskerville', serif;">"</div>
  </div>

  <!-- 核心内容 -->
  <div class="space-y-6">
    <div>
      <h2 class="text-xl font-bold text-amber-800 mb-2 border-b border-amber-200 pb-1">研究前沿</h2>
      <ul class="list-disc list-inside text-sm space-y-1 text-amber-900 pl-2">
        <li>多模态大模型在富文本图像理解上的突破</li>
        <li>FinSearch: 金融信息搜索新框架</li>
        <li>代码与推理的双向赋能关系研究</li>
      </ul>
    </div>

    <div>
      <h2 class="text-xl font-bold text-amber-800 mb-2 border-b border-amber-200 pb-1">工程进展</h2>
      <ul class="list-disc list-inside text-sm space-y-1 text-amber-900 pl-2">
        <li>阿里云开源QwQ-32B模型</li>
        <li>腾讯混元推出图生视频模型</li>
        <li>开源AI写作软件refly发布</li>
      </ul>
    </div>

    <div>
      <h2 class="text-xl font-bold text-amber-800 mb-2 border-b border-amber-200 pb-1">产品动态</h2>
      <ul class="list-disc list-inside text-sm space-y-1 text-amber-900 pl-2">
        <li>Gamma APP功能重大更新</li>
        <li>MiniMax发布Image-01图像模型</li>
        <li>Vidu API平台正式开放</li>
      </ul>
    </div>

    <div>
      <h2 class="text-xl font-bold text-amber-800 mb-2 border-b border-amber-200 pb-1">市场观察</h2>
      <ul class="list-disc list-inside text-sm space-y-1 text-amber-900 pl-2">
        <li>智谱完成战略融资</li>
        <li>ChatGPT用户持续增长</li>
        <li>亚马逊成立AI Agent团队</li>
      </ul>
    </div>
  </div>

  <!-- 分隔线 -->
  <div class="my-6 flex items-center">
    <div class="flex-1 h-px bg-amber-700 opacity-30"></div>
    <div class="mx-4 text-xs text-amber-700 italic">Savoir c'est pouvoir</div>
    <div class="flex-1 h-px bg-amber-700 opacity-30"></div>
  </div>

  <!-- 二维码区域 -->
  <div class="text-center mt-6">
    <p class="text-xs text-amber-700 mb-2">扫描获取完整报告</p>
    <img src="https://s2.loli.net/2025/03/25/asTwoHWIpNL9A5l.jpg" alt="QR Code" class="w-24 h-24 mx-auto border border-amber-300">
    <p class="text-xs text-amber-600 mt-2">Vol.12 No.3</p>
  </div>

  <!-- 页脚装饰 -->
  <div class="absolute bottom-2 left-0 right-0 text-center text-xs text-amber-700 opacity-50">
    <span class="inline-block transform rotate-180">❦</span>
    <span class="mx-2">L'Intelligence Artificielle au Quotidien</span>
    <span>❦</span>
  </div>
</div>`,
  },
  {
    prompt: "未来科技",
    svg: `<div class="font-noto-serif-sc w-[400px] bg-white text-gray-900 overflow-hidden shadow-xl">
  <!-- Magazine Header -->
  <div class="relative h-16 bg-black flex items-center justify-between px-6">
    <div class="text-white text-xs tracking-widest">AI DIGEST</div>
    <div class="text-white text-xs tracking-widest">VOL.0325</div>
  </div>

  <!-- Date Section -->
  <div class="px-6 pt-6 pb-2 border-b border-gray-200">
    <div class="text-xs text-gray-500 tracking-widest">MAR 2025</div>
    <div class="text-3xl font-bold mt-1">25</div>
  </div>

  <!-- Main Content -->
  <div class="px-6 py-4">
    <!-- Title -->
    <h1 class="text-2xl font-bold leading-tight mb-2">AI前沿动态周报</h1>
    <h2 class="text-sm text-gray-500 mb-6 tracking-wider">Artificial Intelligence Weekly Digest</h2>

    <!-- Quote Section -->
    <div class="relative mb-6 pl-4 border-l-4 border-gold-500">
      <p class="italic text-gray-700">"AI正在重塑我们理解世界的方式，从文本到图像，从搜索到创造。"</p>
      <p class="text-right text-xs text-gray-500 mt-2">— AI VISIONARY</p>
    </div>

    <!-- Key Points -->
    <div class="mb-6">
      <h3 class="text-sm font-bold uppercase tracking-wider mb-3 text-gray-700">本期亮点</h3>
      <ul class="space-y-2 text-sm">
        <li class="flex items-start">
          <span class="text-gold-500 mr-2">•</span>
          <span>多模态大模型在富文本图像理解上的突破</span>
        </li>
        <li class="flex items-start">
          <span class="text-gold-500 mr-2">•</span>
          <span>阿里云QwQ-32B模型开源</span>
        </li>
        <li class="flex items-start">
          <span class="text-gold-500 mr-2">•</span>
          <span>MiniMax发布Image-01图像生成模型</span>
        </li>
        <li class="flex items-start">
          <span class="text-gold-500 mr-2">•</span>
          <span>AI Agent如何改变商业流程外包行业</span>
        </li>
      </ul>
    </div>

    <!-- Market Insights -->
    <div class="mb-6">
      <h3 class="text-sm font-bold uppercase tracking-wider mb-3 text-gray-700">市场脉搏</h3>
      <p class="text-sm leading-relaxed">智谱完成战略融资 · ChatGPT用户持续增长 · 亚马逊组建AI Agent团队 · A16z发布TOP100 AI榜单</p>
    </div>
  </div>

  <!-- Footer with QR Code -->
  <div class="px-6 py-4 bg-gray-50 flex items-center justify-between border-t border-gray-200">
    <div class="text-xs text-gray-500">扫描获取完整报告</div>
    <div class="w-20 h-20 overflow-hidden">
      <img src="https://s2.loli.net/2025/03/25/asTwoHWIpNL9A5l.jpg" alt="QR Code" class="w-full h-full object-cover">
    </div>
  </div>

  <!-- Magazine Footer -->
  <div class="bg-black text-white text-center py-2 text-xs tracking-widest">
    AI DIGEST · 人工智能前沿
  </div>

  <style>
    :root {
      --gold-500: #D4AF37;
    }
    .border-gold-500 {
      border-color: var(--gold-500);
    }
    .text-gold-500 {
      color: var(--gold-500);
    }
  </style>
</div>`,
  },
];
