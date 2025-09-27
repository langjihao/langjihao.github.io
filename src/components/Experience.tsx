export default function Experience() {
  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-3xl font-light text-center text-gray-900 mb-16">实习经历</h2>
        
        <div className="max-w-3xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 top-0 bottom-0 w-px bg-gray-200"></div>
            
            <div className="relative pl-12">
              {/* Timeline dot */}
              <div className="absolute -left-2 top-6 w-4 h-4 bg-blue-500 rounded-full"></div>
              
              <div className="pb-12">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-medium text-gray-900">天津市岳华科技有限公司</h3>
                    <p className="text-blue-600">大模型实习生</p>
                  </div>
                  <span className="text-sm text-gray-500 md:text-right">2025.06 - 2025.08</span>
                </div>
                
                <div className="space-y-6 text-gray-600">
                  <div>
                    <h4 className="font-medium text-gray-800 mb-2">Python后端开发</h4>
                    <p className="leading-relaxed">
                      负责混元3D系列及VGGT模型的服务化部署，基于FastAPI构建完整后端服务，
                      集成任务排队、安全加密、通知回调及OSS对象存储等高可用功能。
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-gray-800 mb-2">RAG系统优化</h4>
                    <p className="leading-relaxed mb-3">
                      全权负责汽车维修手册的RAG与QA对自动生成优化：
                    </p>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span>训练DocLayoutYOLO模型，将复杂流程图识别准确率从0提升至95%</span>
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span>构建(JSON + Markdown) × (ElasticSearch + Faiss)混合检索策略</span>
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span>开发上下文拓展、故障码检索、视觉理解等专项工具</span>
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span>通过Prompt Engineering实现高质量SFT数据自动生成</span>
                      </li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-gray-800 mb-2">其他贡献</h4>
                    <p className="leading-relaxed">
                      开发数据集转换工具，参与汽车领域垂类大模型及视觉语言模型训练。
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}