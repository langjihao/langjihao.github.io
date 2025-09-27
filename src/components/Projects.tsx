export default function Projects() {
  const projects = [
    {
      title: "DualR2Gen",
      subtitle: "胸部X光医学报告自动生成模型",
      status: "JBHI 二区在投",
      description: "基于Swin-transformer + BERT的双分支交互模型，通过引导式生成流程和不平衡优化，在MIMIC-CXR等数据集上实现SOTA性能。",
      highlights: [
        "设计Query2Label并行分支提升临床诊断相关性",
        "使用Focal-Loss缓解疾病类别不平衡问题", 
        "关键指标Recall提升5%，有效减少漏诊"
      ],
      tags: ["深度学习", "医学AI", "PyTorch", "Transformer"]
    },
    {
      title: "AlternDOCTor",
      subtitle: "冠脉影像分析智能体",
      status: "CGIP EI收录",
      description: "OCT影像分析系统，整合支架检测、三维重建、斑块分割等功能，构建统一的智能分析平台。",
      highlights: [
        "基于LangGraph构建ReAct智能体架构",
        "Faiss + BM25混合检索引擎",
        "MCP协议实现分布式模型调用"
      ],
      tags: ["智能体", "医学影像", "LangChain", "Electron"]
    },
    {
      title: "智面AI",
      subtitle: "考研模拟面试平台",
      status: "商业化产品",
      description: "基于LLM的复试训练平台，十天从idea到上线，冷启动获得300+用户，付费转化50+。",
      highlights: [
        "LlamaIndex实现PDF简历解析",
        "设计导师MBTI性格体系动态生成提示词",
        "AI-SDK实现结构化评估与建议输出"
      ],
      tags: ["产品化", "Next.js", "AI-SDK", "Supabase"]
    }
  ]

  return (
    <section id="projects" className="py-20">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-3xl font-light text-center text-gray-900 mb-16">项目经历</h2>
        
        <div className="space-y-12">
          {projects.map((project, index) => (
            <div key={index} className="group">
              <div className="border border-gray-100 rounded-2xl p-8 hover:border-gray-200 transition-all duration-300 hover:shadow-sm">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-2xl font-medium text-gray-900">{project.title}</h3>
                      <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
                        {project.status}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-4">{project.subtitle}</p>
                  </div>
                </div>
                
                <p className="text-gray-700 leading-relaxed mb-6">
                  {project.description}
                </p>
                
                <div className="mb-6">
                  <h4 className="text-sm font-medium text-gray-900 mb-3 uppercase tracking-wide">关键成果</h4>
                  <ul className="space-y-2">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start text-sm text-gray-600">
                        <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, idx) => (
                    <span key={idx} className="px-3 py-1 bg-gray-50 text-gray-700 rounded-lg text-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}