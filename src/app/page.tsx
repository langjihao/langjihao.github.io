import { Github, Mail, MapPin } from 'lucide-react'
import Experience from '@/components/Experience'
import Projects from '@/components/Projects'
import Advantages from '@/components/Advantages'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-sm border-b z-50">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-xl font-bold text-gray-900">郎吉豪</h1>
            <div className="hidden md:flex space-x-8">
              <a href="#about" className="text-gray-600 hover:text-blue-600 transition-colors">简介</a>
              <a href="#education" className="text-gray-600 hover:text-blue-600 transition-colors">教育经历</a>
              <a href="#skills" className="text-gray-600 hover:text-blue-600 transition-colors">专业技能</a>
              <a href="#experience" className="text-gray-600 hover:text-blue-600 transition-colors">实习经历</a>
              <a href="#projects" className="text-gray-600 hover:text-blue-600 transition-colors">项目经历</a>
              <a href="#advantages" className="text-gray-600 hover:text-blue-600 transition-colors">个人优势</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" className="pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1 text-center lg:text-left">
              <h1 className="text-5xl font-bold text-gray-900 mb-4">
                你好，我是 <span className="text-blue-600">郎吉豪</span>
              </h1>
              <p className="text-xl text-gray-600 mb-6">
                天津师范大学智能科学与技术专业硕士研究生
              </p>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                我专注于深度学习、AI全栈开发和医学多模态研究。具备从模型设计、训练优化到部署应用的全生命周期AI开发能力，并拥有丰富的实习和项目经验。
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin size={20} />
                  <span>天津</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Mail size={20} />
                  <span>langjihao@gmail.com</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Github size={20} />
                  <a href="https://github.com/langjihao" className="hover:text-blue-600 transition-colors">
                    github.com/langjihao
                  </a>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                {['Python 开发与深度学习', 'AI 全栈开发', '医学多模态与AI Agent', '大模型微调与部署', 'RAG与智能体开发', '前端开发（React、Next.js）'].map((skill) => (
                  <span key={skill} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex-shrink-0">
              <div className="w-80 h-80 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white text-6xl font-bold">
                郎
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">🎓 教育经历</h2>
          <div className="space-y-8">
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">天津师范大学</h3>
                  <p className="text-blue-600 font-medium">硕士 | 智能科学与技术</p>
                </div>
                <span className="text-gray-500 italic">2023.09 - 2026.06</span>
              </div>
              <p className="text-gray-700">从事医学多模态与AI Agent方向研究，一篇SCI在投，一篇EI已录，两次校级二等奖学金</p>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">青岛科技大学</h3>
                  <p className="text-blue-600 font-medium">本科 | 数学与应用数学</p>
                </div>
                <span className="text-gray-500 italic">2018.09 - 2022.06</span>
              </div>
              <p className="text-gray-700">
                <strong>核心课程：</strong>C++ 程序设计 | 面向对象程序设计(Java) | 算法与数据结构 | 数据库原理 | 数据挖掘(R) | 数学软件(Matlab)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-16 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">💻 专业技能</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-xl font-semibold mb-4 text-blue-600">编程语言与框架</h3>
              <ul className="space-y-2 text-gray-700">
                <li><strong>Python:</strong> torch、numpy、transformers、gradio、pyqt5、playwright等</li>
                <li><strong>JavaScript:</strong> React、Next.js、小程序、Electron、AI-SDK、Vite等</li>
              </ul>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-xl font-semibold mb-4 text-green-600">深度学习与AI</h3>
              <ul className="space-y-2 text-gray-700">
                <li>具备深度学习全流程能力：数据治理、模型设计、训练优化（SFT、DPO）、评估验证到部署应用</li>
                <li>熟悉本地私有化部署：vLLM、Ollama、HuggingFace、ComfyUI等框架和工具</li>
                <li>掌握Agent与Workflow编排：Dify、Coze、HiAgent、n8n等工具，熟悉Prompt工程</li>
                <li>了解智能体架构：规划、记忆、RAG、工具使用等核心组件</li>
              </ul>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-xl font-semibold mb-4 text-purple-600">开发工具与环境</h3>
              <ul className="space-y-2 text-gray-700">
                <li><strong>IDE:</strong> VSCode、Cursor、Claude Code、CIDE，具备良好的代码规范和写作能力</li>
                <li><strong>开发工具:</strong> Git、SSH、Linux、Docker等开发工具/系统基本运用能力</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Certificates Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">📜 资格证书</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {['大学英语六级', '计算机三级', '教师资格证（高中）', '驾驶证C1', '普通话二级乙等'].map((cert) => (
              <span key={cert} className="px-4 py-2 bg-green-100 text-green-800 rounded-lg font-medium">
                {cert}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <Experience />

      {/* Projects Section */}
      <Projects />

      {/* Advantages Section */}
      <Advantages />

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p>&copy; 2025 郎吉豪. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}