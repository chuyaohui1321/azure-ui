import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { Badge } from '../components/Badge'
import { Input } from '../components/Input'
import { Select } from '../components/Select'
import { Textarea } from '../components/Textarea'
import { Checkbox } from '../components/Checkbox'
import { Switch } from '../components/Switch'
import { Radio } from '../components/Radio'
import { Progress } from '../components/Progress'
import { Slider } from '../components/Slider'
import { Alert } from '../components/Alert'
import { Avatar } from '../components/Avatar'
import { AvatarGroup } from '../components/AvatarGroup'
import { Modal } from '../components/Modal'
import { Skeleton } from '../components/Skeleton'
import { Spinner } from '../components/Spinner'
import { Accordion } from '../components/Accordion'
import { Breadcrumb } from '../components/Breadcrumb'
import { Tooltip } from '../components/Tooltip'
import { Dropdown } from '../components/Dropdown'
import { Sheet } from '../components/Sheet'
import { Table } from '../components/Table'
import { Pagination } from '../components/Pagination'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/Tabs'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { useDebounce } from '../hooks/useDebounce'
import { useCountdown } from '../hooks/useCountdown'
import { useClipboard } from '../hooks/useCopyToClipboard'
import { useCounter } from '../hooks/useCounter'
import { useBoolean } from '../hooks/useBoolean'
import { formatCurrency, formatNumber, formatFileSize } from '../lib/format'
import { randomColor, generatePalette } from '../lib/color'
import { componentsData, hooksData, utilsData } from '../data/componentsData'

const ComponentDetail: React.FC = () => {
  const { name } = useParams<{ name: string }>()
  const navigate = useNavigate()
  const capitalizedName = name ? name.charAt(0).toUpperCase() + name.slice(1) : ''

  const allData = [...componentsData, ...hooksData, ...utilsData]
  const componentInfo = allData.find(item => item.name.toLowerCase() === name?.toLowerCase())

  const renderDemo = () => {
    if (!componentInfo) return null

    switch (componentInfo.name) {
      case 'Button':
        return (
          <div className="space-y-4">
            <h4 className="font-semibold text-azure-900">按钮样式</h4>
            <div className="flex flex-wrap gap-2">
              <Button>默认</Button>
              <Button variant="primary">主要</Button>
              <Button variant="secondary">次要</Button>
              <Button variant="outline">轮廓</Button>
              <Button variant="ghost">幽灵</Button>
              <Button variant="destructive">危险</Button>
            </div>
            <h4 className="font-semibold text-azure-900 mt-6">按钮尺寸</h4>
            <div className="flex gap-2 items-center">
              <Button size="sm">小</Button>
              <Button>中</Button>
              <Button size="lg">大</Button>
            </div>
          </div>
        )

      case 'Input':
        return (
          <div className="space-y-4 max-w-md">
            <Input placeholder="请输入..." />
            <Input placeholder="禁用" disabled />
          </div>
        )

      case 'Card':
        return (
          <Card className="p-6">
            <h3 className="font-bold text-lg mb-2">卡片标题</h3>
            <p className="text-azure-600">这是卡片的内容，可以包含任何内容。</p>
          </Card>
        )

      case 'Badge':
        return (
          <div className="flex flex-wrap gap-2">
            <Badge>默认</Badge>
            <Badge variant="primary">主要</Badge>
            <Badge variant="secondary">次要</Badge>
            <Badge variant="outline">轮廓</Badge>
            <Badge variant="destructive">危险</Badge>
            <Badge variant="success">成功</Badge>
            <Badge variant="warning">警告</Badge>
          </div>
        )

      case 'Alert':
        return (
          <div className="space-y-4">
            <Alert variant="info" title="信息">这是一条信息提示。</Alert>
            <Alert variant="success" title="成功">操作成功！</Alert>
            <Alert variant="warning" title="警告">请注意！</Alert>
            <Alert variant="error" title="错误">出现了问题。</Alert>
          </div>
        )

      case 'Avatar':
        return (
          <div className="flex items-center gap-4">
            <Avatar name="张三" />
            <Avatar name="李四" size="lg" />
            <Avatar name="王五" size="sm" />
            <AvatarGroup>
              <Avatar name="用户1" />
              <Avatar name="用户2" />
              <Avatar name="用户3" />
            </AvatarGroup>
          </div>
        )

      case 'Progress':
        return (
          <div className="space-y-4">
            <Progress value={25} />
            <Progress value={50} />
            <Progress value={75} />
            <Progress value={100} />
          </div>
        )

      case 'Switch':
        const [swOn, setSwOn] = useState(false)
        return (
          <div className="space-y-2">
            <Switch checked={swOn} onCheckedChange={setSwOn} label="启用通知" />
          </div>
        )

      case 'Checkbox':
        const [checked, setChecked] = useState(false)
        return (
          <Checkbox checked={checked} onCheckedChange={setChecked} label="我同意" />
        )

      case 'Select':
        const options = [
          { value: 'option1', label: '选项1' },
          { value: 'option2', label: '选项2' },
          { value: 'option3', label: '选项3' }
        ]
        const [selected, setSelected] = useState('option1')
        return (
          <div className="max-w-md">
            <Select options={options} value={selected} onChange={setSelected} placeholder="请选择" />
          </div>
        )

      case 'Skeleton':
        return (
          <div className="space-y-3">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </div>
        )

      case 'Spinner':
        return (
          <div className="flex gap-4 items-center">
            <Spinner size="sm" />
            <Spinner size="md" />
            <Spinner size="lg" />
          </div>
        )

      case 'useLocalStorage':
        const [name, setName] = useLocalStorage('demo-name', '')
        return (
          <div className="space-y-4">
            <Input placeholder="输入名字..." value={name} onChange={(e) => setName(e.target.value)} />
            <p>你好, {name || '陌生人'}</p>
          </div>
        )

      case 'useDebounce':
        const [count, setCount] = useState(0)
        const debouncedCount = useDebounce(count, 500)
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Button variant="outline" onClick={() => setCount(count - 1)}>-</Button>
              <span className="w-16 text-center font-bold">{count}</span>
              <Button variant="outline" onClick={() => setCount(count + 1)}>+</Button>
            </div>
            <p>防抖值: {debouncedCount} (500ms)</p>
          </div>
        )

      case 'useCounter':
        const { count: cnt, increment, decrement, reset } = useCounter(0)
        return (
          <div className="space-y-4">
            <div className="text-3xl font-bold text-azure-700">{cnt}</div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={decrement}>-</Button>
              <Button variant="outline" onClick={reset}>重置</Button>
              <Button variant="outline" onClick={increment}>+</Button>
            </div>
          </div>
        )

      case 'formatCurrency':
        return (
          <div className="text-xl font-semibold">
            {formatCurrency(1234.56)}
          </div>
        )

      case 'formatNumber':
        return (
          <div className="text-xl font-semibold">
            {formatNumber(1234567.89)}
          </div>
        )

      case 'randomColor':
        const color = randomColor()
        return (
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-lg shadow-md" style={{ backgroundColor: color }} />
            <span className="font-mono">{color}</span>
          </div>
        )

      default:
        return <p className="text-azure-600">更多示例即将推出...</p>
    }
  }

  const renderCodeExample = () => {
    if (!componentInfo) return ''

    switch (componentInfo.name) {
      case 'Button':
        return `import { Button } from 'azure-ui'

<Button>点击我</Button>
<Button variant="primary">主要按钮</Button>
<Button size="lg">大按钮</Button>`

      case 'Input':
        return `import { Input } from 'azure-ui'

<Input placeholder="请输入..." />
<Input value={value} onChange={setValue} />`

      case 'useLocalStorage':
        return `import { useLocalStorage } from 'azure-ui'

const [name, setName] = useLocalStorage('name', '默认值')`

      case 'formatCurrency':
        return `import { formatCurrency } from 'azure-ui'

formatCurrency(1234.56) // ¥1,234.56`

      default:
        return `// ${componentInfo.displayName} 使用示例
// 详细文档请参考组件源码`
    }
  }

  if (!componentInfo) {
    return (
      <div className="min-h-screen bg-gray-50 py-16 px-4 flex items-center justify-center">
        <Card className="p-8 text-center">
          <h2 className="text-2xl font-bold text-azure-900 mb-4">组件未找到</h2>
          <Button variant="primary" onClick={() => navigate('/components')}>返回列表</Button>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <Button variant="outline" onClick={() => navigate('/components')} className="mb-6">
          ← 返回列表
        </Button>

        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-4xl">{componentInfo.icon}</span>
            <h1 className="text-3xl font-bold text-azure-900">{componentInfo.displayName}</h1>
            <Badge variant="primary">{componentInfo.category === 'components' ? '组件' : componentInfo.category === 'hooks' ? 'Hook' : '工具'}</Badge>
          </div>
          <p className="text-lg text-azure-600">{componentInfo.description}</p>
        </div>

        <Tabs defaultValue="demo">
          <TabsList className="mb-6">
            <TabsTrigger value="demo">演示</TabsTrigger>
            <TabsTrigger value="code">代码示例</TabsTrigger>
            <TabsTrigger value="usage">使用说明</TabsTrigger>
          </TabsList>

          <TabsContent value="demo">
            <Card className="p-6">
              {renderDemo()}
            </Card>
          </TabsContent>

          <TabsContent value="code">
            <Card className="p-6">
              <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm">
                <code>{renderCodeExample()}</code>
              </pre>
            </Card>
          </TabsContent>

          <TabsContent value="usage">
            <Card className="p-6">
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-azure-900 mb-2">安装</h3>
                  <pre className="bg-gray-100 p-2 rounded text-sm">
                    <code>npm install azure-ui</code>
                  </pre>
                </div>
                <div>
                  <h3 className="font-semibold text-azure-900 mb-2">导入</h3>
                  <pre className="bg-gray-100 p-2 rounded text-sm">
                    <code>import {'{'} {componentInfo.name} {'}'} from 'azure-ui'</code>
                  </pre>
                </div>
                <div>
                  <h3 className="font-semibold text-azure-900 mb-2">特性</h3>
                  <ul className="list-disc list-inside space-y-1 text-azure-700">
                    <li>完整的 TypeScript 支持</li>
                    <li>可自定义样式</li>
                    <li>响应式设计</li>
                    <li>良好的无障碍支持</li>
                  </ul>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

export default ComponentDetail
