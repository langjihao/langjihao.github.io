export default function Projects() {
  return (
    <section id="projects" className="py-16 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">🚀 项目经历</h2>
        
        <div className="space-y-8">
          {/* DualR2Gen Project */}
          <div className="bg-white rounded-lg p-8 shadow-sm">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
              <h3 className="text-2xl font-semibold text-gray-900">
                DualR2Gen: 胸部X光医学报告自动生成模型
              </h3>
              <div className="flex gap-2 mt-2 md:mt-0">
                <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm">JBHI 二区在投</span>
                <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">负责人</span>
              </div>
            </div>
            
            <p className="text-gray-700 mb-4">
              针对现有放射学报告生成模型倾向于生成模板化、忽略关键异常信息的问题，设计并实现了一种基于Swin-transformer + BERT的新型双分支交互模型。
            </p>
            
            <div className="space-y-3">
              <div>
                <h4 className="font-semibold text-gray-800">引导式生成流程：</h4>
                <p className="text-gray-700">通过并行的结构化分类分支（Query2Label）通过教师强制、计划引导、自回归等多种交互策略提升主报告的临床诊断相关性，显著改善了报告质量。</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-800">缓解两个不平衡：</h4>
                <p className="text-gray-700">使用Focal-Loss优化疾病类间常见病和罕见病的不平衡，使用算子调整策略调整阴性病例和阳性病例的失衡，将关键指标Recall提升5%，有效减少了漏诊。</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-800">实现SOTA性能：</h4>
                <p className="text-gray-700">在MIMIC-CXR和IU-Xray两大公开数据集上，实现临床有效性指标超越SOTA，NLG指标也接近领先水平。</p>
              </div>
            </div>
          </div>
          
          {/* AlternDOCTor Project */}
          <div className="bg-white rounded-lg p-8 shadow-sm">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
              <h3 className="text-2xl font-semibold text-gray-900">
                AlternDOCTor: 冠脉影像分析智能体
              </h3>
              <div className="flex gap-2 mt-2 md:mt-0">
                <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">CGIP EI收录</span>
                <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">负责人</span>
                <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm">2025.04 - 2025.06</span>
              </div>
            </div>
            
            <p className="text-gray-700 mb-4">
              主导设计并实现了一套OCT影像分析系统，以课题组内多个成熟的深度学习模型为基础，成功将支架检测与三维重建、关键帧提取与渲染、斑块分割、病例检索、血栓识别、以及坐标转换等关键功能整合进一个统一的智能分析平台。
            </p>
            
            <div className="mb-4">
              <h4 className="font-semibold text-gray-800 mb-2">技术栈：</h4>
              <div className="flex flex-wrap gap-2">
                {['LangChain', 'RAG', 'Electron', 'MCP'].map((tech) => (
                  <span key={tech} className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              <li>基于LangGraph构建ReAct核心智能体，实现影像分析任务的自主规划与执行</li>
              <li>使用Faiss + BM25构建病例检索引擎</li>
              <li>通过FunctionCall/MCP集成深度学习模型，可实现分布式模型调用</li>
              <li>使用Electron构建用户友好的统一UI界面</li>
            </ul>
          </div>
          
          {/* 智面AI Project */}
          <div className="bg-white rounded-lg p-8 shadow-sm">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
              <h3 className="text-2xl font-semibold text-gray-900">
                智面AI-考研模拟面试平台
              </h3>
              <div className="flex gap-2 mt-2 md:mt-0">
                <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm">二人协作+AI</span>
                <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm">2025.03</span>
              </div>
            </div>
            
            <p className="text-gray-700 mb-4">
              基于LLM的复试训练平台，上传简历输入目标院校和专业，让LLM扮演你的专属面试官，并给出结构化评估建议。百元成本、十天时间从idea到上线，上线3天冷启动注册用户300+，付费转化50+
            </p>
            
            <div className="mb-4">
              <h4 className="font-semibold text-gray-800 mb-2">技术栈：</h4>
              <div className="flex flex-wrap gap-2">
                {['Next.js', 'AI-SDK', 'Supabase', 'Vercel'].map((tech) => (
                  <span key={tech} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="space-y-2">
              <div>
                <strong className="text-gray-800">简历解析：</strong>
                <span className="text-gray-700">使用LlamaIndex进行PDF简历解析和关键信息提取</span>
              </div>
              <div>
                <strong className="text-gray-800">提示词优化：</strong>
                <span className="text-gray-700">设计导师"MBTI"性格体系（严肃/风趣，科研/实践，引导/追问，知识/技能），动态构建不同的提示词实现性格分配</span>
              </div>
              <div>
                <strong className="text-gray-800">智能评估与建议：</strong>
                <span className="text-gray-700">使用AI-SDK实现可控JSON输出，渲染直观漂亮的结果分析与针对性建议</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
