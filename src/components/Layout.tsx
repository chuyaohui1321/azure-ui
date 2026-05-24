import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Button } from './Button'

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation()

  const isActive = (path: string) => location.pathname === path

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b border-azure-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">A</span>
                </div>
                <span className="text-xl font-bold text-azure-900">Azure UI</span>
              </Link>
            </div>
            <div className="flex items-center gap-4">
              <Link to="/">
                <Button 
                  variant={isActive('/') ? 'primary' : 'ghost'} 
                  className={isActive('/') ? '' : 'text-azure-700'}
                >
                  首页
                </Button>
              </Link>
              <Link to="/components">
                <Button 
                  variant={isActive('/components') || location.pathname.startsWith('/components/') ? 'primary' : 'ghost'} 
                  className={isActive('/components') || location.pathname.startsWith('/components/') ? '' : 'text-azure-700'}
                >
                  组件库
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>
      
      <main>{children}</main>
      
      <footer className="bg-white border-t border-azure-100 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-azure-600">
          <p className="mb-2">Azure UI - 清新优雅的蓝白风格 React 组件库</p>
          <p className="text-sm text-azure-400">MIT License © 2025</p>
        </div>
      </footer>
    </div>
  )
}

export default Layout
