export default function Experience() {
  return (
    <section id="experience" className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">💼 实习经历</h2>
        
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
            <div>
              <h3 className="text-2xl font-semibold text-gray-900">天津市岳华科技有限公司</h3>
              <p className="text-blue-600 font-medium text-lg">大模型实习生</p>
            </div>
            <span className="text-gray-500 italic">2025.06 - 2025.08</span>
          </div>
          
          <div className="space-y-6">
            <div>
              <h4 className="text-lg font-semibold text-gray-800 mb-3">1. 【Python后端】图/文生三维AIGC模型后端服务部署</h4>
              <p className="text-gray-700">
                负责混元3D系列及VGGT模型的服务化部署。基于FastAPI构建了完整的后端服务，集成了包括任务排队、安全加密、通知回调及OSS对象存储在内的高可用功能。
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold text-gray-800 mb-3">2. 【全权负责】汽车维修手册的RAG与QA对自动生成优化</h4>
              <div className="space-y-3">
                <div>
                  <h5 className="font-medium text-gray-800">文档解析工具优化：</h5>
                  <p className="text-gray-700">针对维修手册中特有的复杂流程图识别率低的问题，训练DocLayoutYOLO模型并集成到文档解析工具minerU中，将流程图整体识别准确率从几乎为0提升至95%</p>
                </div>
                
                <div>
                  <h5 className="font-medium text-gray-800">Agentic RAG：</h5>
                  <p className="text-gray-700 mb-2">使用LangChain构建RAG工作流Demo，设计并实现(JSON块 + Markdown) × (ElasticSearch + Faiss)四种组合的混合检索策略，构建了工具并集成至RAG流程，包括：</p>
                  <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                    <li>上下文动态拓展工具（防止问答中遗漏关键步骤）</li>
                    <li>故障码专项检索工具（通过关键词扩充提升专业术语召回）</li>
                    <li>PDF整页视觉理解工具（处理复杂图文混排页面）</li>
                  </ul>
                  <p className="text-gray-700 mt-2">显著缓解了步骤缺失和图表无法召回等核心痛点。</p>
                </div>
                
                <div>
                  <h5 className="font-medium text-gray-800">QA对自动生成：</h5>
                  <p className="text-gray-700">部署并应用Easy_Dataset工具，通过多轮次的提示词工程（Prompt Engineering）调优，实现了面向SFT（监督微调）的高质量问答数据对的自动化构建。</p>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold text-gray-800 mb-3">3. 其他</h4>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>编写Excel转Alpaca/ShareGPT格式数据集转换工具</li>
                <li>参与汽车领域垂类翻译大模型及零部件识别视觉语言模型训练</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
