import React, { useState } from 'react'
import {
  Button,
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Badge,
  Input,
  Switch,
  Checkbox,
  CheckboxGroup,
  Radio,
  RadioGroup,
  Select,
  Modal,
  Progress,
  Skeleton,
  Spinner,
  Table
} from './components'
import { SAMPLE_DATA } from './lib/data'

const componentCategories = [
  {
    name: '基础组件',
    components: [
      { id: 'button', name: 'Button 按钮', icon: '🔘' },
      { id: 'card', name: 'Card 卡片', icon: '📦' },
      { id: 'badge', name: 'Badge 徽章', icon: '🏷️' }
    ]
  },
  {
    name: '表单组件',
    components: [
      { id: 'input', name: 'Input 输入框', icon: '📝' },
      { id: 'switch', name: 'Switch 开关', icon: '🔛' },
      { id: 'checkbox', name: 'Checkbox 复选框', icon: '☑️' },
      { id: 'radio', name: 'Radio 单选框', icon: '🔘' },
      { id: 'select', name: 'Select 选择框', icon: '📋' }
    ]
  },
  {
    name: '交互组件',
    components: [
      { id: 'modal', name: 'Modal 模态框', icon: '🪟' }
    ]
  },
  {
    name: '数据展示',
    components: [
      { id: 'progress', name: 'Progress 进度条', icon: '📈' },
      { id: 'skeleton', name: 'Skeleton 骨架屏', icon: '💀' },
      { id: 'spinner', name: 'Spinner 加载', icon: '🌀' },
      { id: 'table', name: 'Table 表格', icon: '📊' }
    ]
  }
]

const ButtonDemo = () => (
  <div className="space-y-8">
    <h2 className="text-3xl font-bold text-azure-800">Button 按钮</h2>
    
    <div className="space-y-4">
      <h3 className="text-xl font-bold text-azure-700">按钮变体</h3>
      <div className="flex flex-wrap gap-3">
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="danger">Danger</Button>
        <Button variant="success">Success</Button>
      </div>
    </div>

    <div className="space-y-4">
      <h3 className="text-xl font-bold text-azure-700">按钮尺寸</h3>
      <div className="flex flex-wrap gap-3 items-center">
        <Button size="xs">XS</Button>
        <Button size="sm">SM</Button>
        <Button size="md">MD</Button>
        <Button size="lg">LG</Button>
        <Button size="xl">XL</Button>
      </div>
    </div>

    <div className="space-y-4">
      <h3 className="text-xl font-bold text-azure-700">加载状态</h3>
      <div className="flex flex-wrap gap-3">
        <Button loading>Loading</Button>
        <Button disabled>Disabled</Button>
      </div>
    </div>

    <div className="space-y-4">
      <h3 className="text-xl font-bold text-azure-700">全宽按钮</h3>
      <Button fullWidth>Full Width Button</Button>
    </div>
  </div>
)

const CardDemo = () => (
  <div className="space-y-8">
    <h2 className="text-3xl font-bold text-azure-800">Card 卡片</h2>
    <div className="grid md:grid-cols-3 gap-6">
      <Card variant="default">
        <CardHeader>
          <h3 className="font-bold text-lg">默认卡片</h3>
        </CardHeader>
        <CardBody>
          <p className="text-gray-600">这是一个默认风格的卡片组件。</p>
        </CardBody>
        <CardFooter>
          <Button size="sm" variant="outline">操作</Button>
        </CardFooter>
      </Card>
      
      <Card variant="elevated">
        <CardHeader>
          <h3 className="font-bold text-lg">悬浮卡片</h3>
        </CardHeader>
        <CardBody>
          <p className="text-gray-600">鼠标悬停时有特效！</p>
        </CardBody>
      </Card>
      
      <Card variant="outlined">
        <CardHeader>
          <h3 className="font-bold text-lg">边框卡片</h3>
        </CardHeader>
        <CardBody>
          <p className="text-gray-600">带有蓝色边框的卡片。</p>
        </CardBody>
      </Card>
    </div>
  </div>
)

const BadgeDemo = () => (
  <div className="space-y-8">
    <h2 className="text-3xl font-bold text-azure-800">Badge 徽章</h2>
    <div className="space-y-6">
      <h3 className="text-xl font-bold text-azure-700">常规变体</h3>
      <div className="flex flex-wrap gap-3">
        <Badge variant="default">Default</Badge>
        <Badge variant="primary">Primary</Badge>
        <Badge variant="success">Success</Badge>
        <Badge variant="warning">Warning</Badge>
        <Badge variant="danger">Danger</Badge>
        <Badge variant="info">Info</Badge>
      </div>
    </div>
    <div className="space-y-6">
      <h3 className="text-xl font-bold text-azure-700">尺寸变体</h3>
      <div className="flex flex-wrap gap-3">
        <Badge variant="primary" size="sm">Small</Badge>
        <Badge variant="primary" size="md">Medium</Badge>
        <Badge variant="primary" size="lg">Large</Badge>
      </div>
    </div>
  </div>
)

const InputDemo = () => (
  <div className="space-y-8">
    <h2 className="text-3xl font-bold text-azure-800">Input 输入框</h2>
    <div className="space-y-4 max-w-md">
      <div className="space-y-2">
      <h3 className="text-xl font-bold text-azure-700">基础输入</h3>
      <Input placeholder="请输入内容" />
    </div>
    <div className="space-y-2">
      <h3 className="text-xl font-bold text-azure-700">变体样式</h3>
      <Input variant="outlined" placeholder="Outlined" />
      <Input variant="filled" placeholder="Filled" />
    </div>
    <div className="space-y-2">
      <h3 className="text-xl font-bold text-azure-700">尺寸变体</h3>
      <Input size="sm" placeholder="Small" />
      <Input size="md" placeholder="Medium" />
      <Input size="lg" placeholder="Large" />
    </div>
  </div>
  </div>
)

const SwitchDemo = () => {
  const [checked, setChecked] = useState(false)
  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-azure-800">Switch 开关</h2>
      <div className="space-y-4 max-w-md">
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-azure-700">基础开关</h3>
          <Switch checked={checked} onChange={setChecked} label="开启通知" />
        </div>
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-azure-700">尺寸变体</h3>
          <div className="space-y-3">
            <Switch size="sm" label="小尺寸" />
            <Switch size="md" label="中尺寸" defaultChecked />
            <Switch size="lg" label="大尺寸" />
          </div>
        </div>
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-azure-700">禁用状态</h3>
          <div className="space-y-3">
            <Switch disabled label="禁用未选中" />
            <Switch disabled checked label="禁用已选中" />
          </div>
        </div>
      </div>
    </div>
  )
}

const CheckboxDemo = () => {
  const [value, setValue] = useState(['azure'])
  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-azure-800">Checkbox 复选框</h2>
      <div className="space-y-4">
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-azure-700">组使用</h3>
          <CheckboxGroup value={value} onChange={setValue} onValueChange={setValue}>
            <Checkbox value="azure" label="Azure" />
            <Checkbox value="blue" label="Blue" />
            <Checkbox value="green" label="Green" />
            <Checkbox value="red" label="Red" disabled />
          </CheckboxGroup>
        </div>
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-azure-700">水平排列</h3>
          <CheckboxGroup direction="horizontal">
            <Checkbox value="a" label="选项A" />
            <Checkbox value="b" label="选项B" />
            <Checkbox value="c" label="选项C" />
          </CheckboxGroup>
        </div>
      </div>
    </div>
  )
}

const RadioDemo = () => {
  const [value, setValue] = useState('azure')
  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-azure-800">Radio 单选框</h2>
      <div className="space-y-4">
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-azure-700">垂直排列</h3>
          <RadioGroup value={value} onChange={setValue}>
            <Radio value="azure" label="Azure" />
            <Radio value="blue" label="Blue" />
            <Radio value="green" label="Green" />
            <Radio value="red" label="Red" disabled />
          </RadioGroup>
        </div>
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-azure-700">水平排列</h3>
          <RadioGroup direction="horizontal">
            <Radio value="a" label="选项A" />
            <Radio value="b" label="选项B" />
            <Radio value="c" label="选项C" />
          </RadioGroup>
        </div>
      </div>
    </div>
  )
}

const SelectDemo = () => {
  const options = [
    { label: '请选择', value: '' },
    { label: '选项A', value: 'a' },
    { label: '选项B', value: 'b' },
    { label: '选项C', value: 'c' }
  ]
  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-azure-800">Select 选择框</h2>
      <div className="space-y-4 max-w-md">
        <div className="space-y-2">
          <h3 className="text-xl font-bold text-azure-700">基础选择</h3>
          <Select options={options} placeholder="请选择" />
        </div>
        <div className="space-y-2">
          <h3 className="text-xl font-bold text-azure-700">尺寸变体</h3>
          <Select options={options} size="sm" placeholder="Small" />
          <Select options={options} size="md" placeholder="Medium" />
          <Select options={options} size="lg" placeholder="Large" />
        </div>
      </div>
    </div>
  )
}

const ModalDemo = () => {
  const [open, setOpen] = useState(false)
  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-azure-800">Modal 模态框</h2>
      <div className="space-y-4">
        <Button onClick={() => setOpen(true)}>打开模态框</Button>
      </div>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="示例模态框"
      >
        <div className="space-y-4">
          <p className="text-gray-600">这是一个示例的模态框内容。</p>
          <div className="flex gap-2 justify-end">
            <Button variant="outline" onClick={() => setOpen(false)}>取消</Button>
            <Button onClick={() => setOpen(false)}>确认</Button>
          </div>
        </div>
        </Modal>
    </div>
  )
}

const ProgressDemo = () => (
  <div className="space-y-8">
    <h2 className="text-3xl font-bold text-azure-800">Progress 进度条</h2>
    <div className="space-y-6 max-w-lg">
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-azure-700">基础进度</h3>
        <Progress value={25} />
        <Progress value={50} variant="primary" />
        <Progress value={75} variant="success" />
        <Progress value={85} variant="warning" />
        <Progress value={90} variant="danger" />
      </div>
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-azure-700">尺寸与标签</h3>
        <Progress value={65} size="sm" showLabel />
        <Progress value={65} size="md" showLabel />
        <Progress value={65} size="lg" showLabel />
      </div>
    </div>
  </div>
)

const SkeletonDemo = () => (
  <div className="space-y-8">
    <h2 className="text-3xl font-bold text-azure-800">Skeleton 骨架屏</h2>
    <div className="space-y-6 max-w-md">
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-azure-700">文本骨架</h3>
        <Skeleton variant="text" count={3} />
      </div>
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-azure-700">矩形骨架</h3>
        <Skeleton variant="rectangle" height="120px" />
      </div>
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-azure-700">圆形骨架</h3>
        <Skeleton variant="circle" width="80px" height="80px" />
      </div>
    </div>
  </div>
)

const SpinnerDemo = () => (
  <div className="space-y-8">
    <h2 className="text-3xl font-bold text-azure-800">Spinner 加载动画</h2>
    <div className="space-y-6">
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-azure-700">尺寸变体</h3>
        <div className="flex gap-6 items-center">
          <Spinner size="sm" />
          <Spinner size="md" />
          <Spinner size="lg" />
          <Spinner size="xl" />
        </div>
      </div>
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-azure-700">颜色变体</h3>
        <div className="flex gap-6 items-center">
          <Spinner color="primary" />
          <div className="p-4 bg-azure-800 rounded">
            <Spinner color="white" />
          </div>
        </div>
      </div>
    </div>
  </div>
)

const TableDemo = () => {
  const [page, setPage] = useState(1)
  const columns = [
    { key: 'id', label: '编号' },
    { key: 'name', label: '名称' },
    { key: 'price', label: '价格', render: (value: number) => `¥${value}` }
  ]
  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-azure-800">Table 表格</h2>
      <Card>
        <CardBody>
          <Table
            columns={columns}
            data={SAMPLE_DATA.products}
            pagination={{ currentPage: page, totalPages: 5, onPageChange: setPage }}
          />
        </CardBody>
      </Card>
    </div>
  )
}

const componentPages: Record<string, React.FC> = {
  button: ButtonDemo,
  card: CardDemo,
  badge: BadgeDemo,
  input: InputDemo,
  switch: SwitchDemo,
  checkbox: CheckboxDemo,
  radio: RadioDemo,
  select: SelectDemo,
  modal: ModalDemo,
  progress: ProgressDemo,
  skeleton: SkeletonDemo,
  spinner: SpinnerDemo,
  table: TableDemo
}

const App = () => {
  const [activeComponent, setActiveComponent] = useState<string | null>(null)
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const renderCurrentPage = () => {
    if (!activeComponent) {
      return (
        <div className="text-center py-20">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-azure-500 to-azure-700 mx-auto mb-6 animate-pulse flex items-center justify-center">
            <span className="text-white text-5xl">🎨</span>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-azure-600 to-azure-800 bg-clip-text text-transparent mb-4">
            Azure UI
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            清新优雅的蓝白风格 React 组件库
          </p>
          <div className="max-w-md mx-auto bg-azure-50 border border-azure-200 rounded-xl p-4 mb-8">
            <p className="text-azure-800">
              <span className="font-bold">提示：</span>
              从左侧选择一个组件开始探索！
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {['Button', 'Card', 'Badge', 'Input', 'Table', 'Modal', 'Table', 'Progress'].map((name, idx) => (
              <div key={idx} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                <span className="text-2xl">🎯</span>
                <p className="text-sm text-gray-600 mt-2">{name}</p>
              </div>
            ))}
          </div>
        </div>
      )
    }

    const Component = componentPages[activeComponent]
    if (!Component) {
      return (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">🚧</div>
          <h2 className="text-2xl font-bold text-azure-800 mb-4">组件开发中</h2>
          <p className="text-gray-600 mb-6">
            {activeComponent} 组件的示例页面正在开发中，敬请期待！
          </p>
          <Button onClick={() => setActiveComponent(null)} variant="outline">
            返回首页
          </Button>
        </div>
      )
    }

    return <Component />
  }

  return (
    <div className="min-h-screen flex">
      <aside
        className={`${
          sidebarOpen ? 'w-72' : 'w-16'
        } bg-white border-r border-azure-200 transition-all duration-300 flex flex-col`}
      >
        <div className="p-4 border-b border-azure-200 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-azure-500 to-azure-700 flex items-center justify-center shrink-0">
            <span className="text-white font-bold">A</span>
          </div>
          {sidebarOpen && (
            <h1 className="text-xl font-bold text-azure-800 truncate">
            Azure UI
          </h1>
          )}
        </div>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-3 text-gray-500 hover:bg-azure-50 border-b border-azure-200 transition-colors"
        >
          <span className="text-xl">{sidebarOpen ? '◀' : '▶'}</span>
        </button>
        <nav className="flex-1 overflow-y-auto p-4">
          {componentCategories.map((category) => (
            <div key={category.name} className="mb-6">
              {sidebarOpen && (
              <h3 className="text-sm font-bold text-gray-500 mb-2 uppercase tracking-wider">
                {category.name}
              </h3>
            )}
              <ul className="space-y-1">
                {category.components.map((component) => (
                  <li key={component.id}>
                    <button
                      type="button"
                      onClick={() => {
                        console.log('Clicked:', component.id)
                        setActiveComponent(component.id)
                      }}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${
                        activeComponent === component.id
                          ? 'bg-azure-500 text-white shadow-md'
                          : 'text-gray-700 hover:bg-azure-50'
                      }`}
                    >
                      <span className="text-lg">{component.icon}</span>
                      {sidebarOpen && (
                        <span className="text-sm font-medium">{component.name}</span>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            ))}
          </nav>
        </aside>
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-5xl mx-auto p-8">
            {activeComponent && (
              <div className="mb-6 flex items-center gap-2">
                <button
                  onClick={() => setActiveComponent(null)}
                  className="flex items-center gap-2 text-gray-600 hover:text-azure-800 transition-colors"
                >
                  <span>←</span>
                  <span>首页</span>
                </button>
                <span className="text-gray-400">/</span>
                <span className="text-gray-700">
                  {componentCategories.flatMap(c => c.components).find(c => c.id === activeComponent)?.name || '组件'}
                </span>
              </div>
            )}
            {renderCurrentPage()}
          </div>
        </main>
      </div>
    )
  }
}

export default App
