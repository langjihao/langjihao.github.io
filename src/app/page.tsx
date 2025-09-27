import { Github, Mail, MapPin, ChevronDown } from 'lucide-react'
import Experience from '@/components/Experience'
import Projects from '@/components/Projects'
import Advantages from '@/components/Advantages'

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md border-b border-gray-100 z-50">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="text-xl font-semibold text-gray-900">郎吉豪</div>
            <div className="hidden md:flex space-x-8 text-sm">
              <a href="#about" className="text-gray-600 hover:text-gray-900 transition-colors">关于</a>
              <a href="#experience" className="text-gray-600 hover:text-gray-900 transition-colors">经历</a>
              <a href="#projects" className="text-gray-600 hover:text-gray-900 transition-colors">项目</a>
              <a href="#contact" className="text-gray-600 hover:text-gray-900 transition-colors">联系</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" className="pt-24 pb-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto">
            <div className="mb-8">
              <h1 className="text-5xl md:text-6xl font-light text-gray-900 mb-6 tracking-tight">
                AI 全栈开发者
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                专注于深度学习、大模型应用与智能体开发
              </p>
            </div>
            
            <div className="flex justify-center items-center space-x-8 text-sm text-gray-500 mb-12">
              <div className="flex items-center space-x-2">
                <MapPin size={16} />
                <span>天津</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail size={16} />
                <span>langjihao@gmail.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Github size={16} />
                <a href="https://github.com/langjihao" className="hover:text-gray-900 transition-colors">
                  GitHub
                </a>
              </div>
            </div>
            
            <div className="animate-bounce">
              <ChevronDown className="mx-auto text-gray-400" size={24} />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-light text-gray-900 mb-6">关于我</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                我是郎吉豪，天津师范大学智能科学与技术专业硕士研究生。专注于医学多模态与AI Agent研究，
                具备从模型设计、训练优化到部署应用的全生命周期AI开发能力。
              </p>
              <p className="text-gray-600 leading-relaxed">
                在实习和项目中积累了丰富的大模型应用经验，包括RAG系统构建、智能体开发、
                以及商业化产品从0到1的完整实践。
              </p>
            </div>
            <div className="space-y-8">
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">教育背景</h3>
                <div className="space-y-4">
                  <div className="border-l-2 border-blue-500 pl-4">
                    <div className="text-sm text-gray-500">2023.09 - 2026.06</div>
                    <div className="font-medium text-gray-900">天津师范大学</div>
                    <div className="text-gray-600">智能科学与技术 · 硕士</div>
                  </div>
                  <div className="border-l-2 border-gray-300 pl-4">
                    <div className="text-sm text-gray-500">2018.09 - 2022.06</div>
                    <div className="font-medium text-gray-900">青岛科技大学</div>
                    <div className="text-gray-600">数学与应用数学 · 本科</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-light text-center text-gray-900 mb-16">技能领域</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🤖</span>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">深度学习与AI</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                PyTorch、Transformers、大模型微调、智能体开发、RAG系统构建
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💻</span>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">全栈开发</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Python、JavaScript、React、Next.js、FastAPI、数据库设计
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🔧</span>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">工程实践</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Docker、Git、Linux、模型部署、系统架构设计
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <Experience />

      {/* Projects Section */}
      <Projects />

      {/* Advantages Section */}
      <Advantages />

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-900 text-white">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-light mb-8">让我们开始合作</h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            如果您对AI技术应用感兴趣，或者有相关的项目合作机会，欢迎与我联系
          </p>
          <div className="flex justify-center space-x-6">
            <a 
              href="mailto:langjihao@gmail.com" 
              className="px-6 py-3 border border-white/20 rounded-lg hover:bg-white/10 transition-colors"
            >
              发送邮件
            </a>
            <a 
              href="https://github.com/langjihao" 
              className="px-6 py-3 bg-white text-gray-900 rounded-lg hover:bg-gray-100 transition-colors"
            >
              查看 GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-gray-900 text-center text-gray-500 text-sm border-t border-gray-800">
        <div className="max-w-5xl mx-auto px-6">
          <p>&copy; 2025 郎吉豪. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}