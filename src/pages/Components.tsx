import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card } from '../components/Card'
import { Input } from '../components/Input'
import { Badge } from '../components/Badge'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/Tabs'
import { componentsData, hooksData, utilsData, ComponentItem } from '../data/componentsData'

const Components: React.FC = () => {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')

  const filterItems = (items: ComponentItem[]) => {
    if (!search) return items
    const lowerSearch = search.toLowerCase()
    return items.filter(item => 
      item.name.toLowerCase().includes(lowerSearch) || 
      item.displayName.toLowerCase().includes(lowerSearch) ||
      item.description.toLowerCase().includes(lowerSearch)
    )
  }

  const renderItemList = (items: ComponentItem[]) => (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {filterItems(items).map((item) => (
        <Card 
          key={item.name} 
          className="p-5 cursor-pointer hover:shadow-lg transition-all hover:-translate-y-1"
          onClick={() => navigate(`/components/${item.name.toLowerCase()}`)}
        >
          <div className="flex items-start gap-3">
            <span className="text-3xl">{item.icon}</span>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-azure-900 mb-1">{item.displayName}</h3>
              <p className="text-sm text-azure-600 truncate">{item.description}</p>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-azure-900 mb-4">组件库</h1>
          <p className="text-lg text-azure-600 mb-8">浏览所有可用的组件、Hooks 和工具函数</p>
          <div className="max-w-md mx-auto">
            <Input 
              placeholder="搜索组件、Hooks 或工具函数..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <Tabs defaultValue="components" className="w-full">
          <TabsList className="mb-8 justify-center">
            <TabsTrigger value="components">
              组件 ({componentsData.length})
            </TabsTrigger>
            <TabsTrigger value="hooks">
              Hooks ({hooksData.length})
            </TabsTrigger>
            <TabsTrigger value="utils">
              工具函数 ({utilsData.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="components">
            {renderItemList(componentsData)}
          </TabsContent>

          <TabsContent value="hooks">
            {renderItemList(hooksData)}
          </TabsContent>

          <TabsContent value="utils">
            {renderItemList(utilsData)}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

export default Components
