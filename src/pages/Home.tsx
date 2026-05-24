import React from 'react'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { Badge } from '../components/Badge'
import { useNavigate } from 'react-router-dom'

const Home: React.FC = () => {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gradient-to-br from-azure-50 via-white to-azure-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-azure-900 mb-6">
            Azure UI
          </h1>
          <p className="text-xl md:text-2xl text-azure-600 mb-8 max-w-3xl mx-auto">
            清新优雅的蓝白风格 React 组件库，让你的应用脱颖而出
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button 
              size="lg" 
              variant="primary" 
              onClick={() => navigate('/components')}
            >
              开始使用
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => navigate('/components')}
            >
              查看组件
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <Card className="p-6 hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-azure-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">🎨</span>
            </div>
            <h3 className="text-xl font-semibold text-azure-900 mb-2">蓝白配色</h3>
            <p className="text-azure-600">
              精心设计的蓝白配色方案，清新优雅，适合各种应用场景
            </p>
          </Card>
          <Card className="p-6 hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-azure-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">⚡</span>
            </div>
            <h3 className="text-xl font-semibold text-azure-900 mb-2">高性能</h3>
            <p className="text-azure-600">
              轻量级实现，极致性能，让你的应用更快更流畅
            </p>
          </Card>
          <Card className="p-6 hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-azure-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">🔧</span>
            </div>
            <h3 className="text-xl font-semibold text-azure-900 mb-2">易于使用</h3>
            <p className="text-azure-600">
              简洁的 API 设计，开箱即用，轻松集成到你的项目中
            </p>
          </Card>
        </div>

        <div className="mb-16">
          <h2 className="text-3xl font-bold text-azure-900 text-center mb-10">核心特性</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { title: '50+ 精美组件', desc: '从按钮到表格，满足你所有的 UI 需求' },
              { title: '30+ 实用 Hooks', desc: '常用功能封装，提升开发效率' },
              { title: 'TypeScript 支持', desc: '完整的类型定义，开发更安心' },
              { title: '响应式设计', desc: '完美适配各种屏幕尺寸' },
              { title: '可定制主题', desc: '轻松调整配色，符合品牌调性' },
              { title: '完善文档', desc: '详细的使用示例和 API 文档' },
            ].map((feature, index) => (
              <Card key={index} className="p-5 flex items-start gap-4">
                <Badge variant="primary" className="shrink-0">
                  {index + 1}
                </Badge>
                <div>
                  <h4 className="font-semibold text-azure-900 mb-1">{feature.title}</h4>
                  <p className="text-azure-600 text-sm">{feature.desc}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div className="text-center">
          <Card className="p-10 bg-gradient-to-r from-azure-100 to-blue-50">
            <h2 className="text-2xl font-bold text-azure-900 mb-4">
              准备好开始了吗？
            </h2>
            <p className="text-azure-600 mb-6 max-w-2xl mx-auto">
              立即探索 Azure UI 组件库，为你的项目带来全新的视觉体验
            </p>
            <Button 
              size="lg" 
              variant="primary" 
              onClick={() => navigate('/components')}
            >
              立即体验 →
            </Button>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default Home
