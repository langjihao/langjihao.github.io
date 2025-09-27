export default function Advantages() {
  const advantages = [
    {
      title: "全栈AI能力",
      description: "具备AI模型从数据治理、技术选型、网络设计、训练优化、评估验证到部署应用的全生命周期实战经验。",
      icon: "🔬"
    },
    {
      title: "业务理解与协作", 
      description: "拥有出色的团队沟通与协作能力，擅长精准解读业务痛点，将前沿AI技术与实际业务场景深度融合。",
      icon: "🤝"
    },
    {
      title: "学习与创新能力",
      description: "具备较强自驱学习能力和检索能力，兴趣涉猎广泛，极擅长从0-1的创造和从1-60的优化。",
      icon: "💡"
    },
    {
      title: "技术前瞻性",
      description: "对AI的未来发展抱有坚定信念，持续追踪大模型等前沿技术演进，对主流AI产品的能力边界有深刻洞察。",
      icon: "🚀"
    }
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-3xl font-light text-center text-gray-900 mb-16">个人优势</h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          {advantages.map((advantage, index) => (
            <div key={index} className="group">
              <div className="bg-white rounded-2xl p-8 h-full hover:shadow-sm transition-all duration-300 border border-gray-100">
                <div className="flex items-start space-x-4">
                  <div className="text-3xl">{advantage.icon}</div>
                  <div className="flex-1">
                    <h3 className="text-lg font-medium text-gray-900 mb-3">
                      {advantage.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {advantage.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}