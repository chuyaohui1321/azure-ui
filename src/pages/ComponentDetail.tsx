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

  const allData = [...componentsData, ...hooksData, ...utilsData]
  const componentInfo = allData.find(item => item.name.toLowerCase() === name?.toLowerCase())

  const renderDemo = () => {
    if (!componentInfo) return null

    switch (componentInfo.name) {
      // 基础组件
      case 'Button':
        return (
          <div className="space-y-6">
            <div>
              <h4 className="font-semibold text-azure-900 mb-3">按钮样式</h4>
              <div className="flex flex-wrap gap-2">
                <Button>默认</Button>
                <Button variant="primary">主要</Button>
                <Button variant="secondary">次要</Button>
                <Button variant="outline">轮廓</Button>
                <Button variant="ghost">幽灵</Button>
                <Button variant="destructive">危险</Button>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-azure-900 mb-3">按钮尺寸</h4>
              <div className="flex gap-2 items-center">
                <Button size="sm">小</Button>
                <Button>中</Button>
                <Button size="lg">大</Button>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-azure-900 mb-3">按钮状态</h4>
              <div className="flex gap-2">
                <Button disabled>禁用</Button>
                <Button loading>加载中</Button>
              </div>
            </div>
          </div>
        )

      case 'Input':
        return (
          <div className="space-y-4 max-w-md">
            <div>
              <label className="block text-sm text-azure-700 mb-1">基础输入框</label>
              <Input placeholder="请输入内容..." />
            </div>
            <div>
              <label className="block text-sm text-azure-700 mb-1">禁用状态</label>
              <Input placeholder="禁用" disabled />
            </div>
            <div>
              <label className="block text-sm text-azure-700 mb-1">带值的输入框</label>
              <Input placeholder="请输入..." value="已输入的内容" />
            </div>
          </div>
        )

      case 'Card':
        return (
          <div className="space-y-4">
            <Card className="p-6">
              <h3 className="font-bold text-lg mb-2">卡片标题</h3>
              <p className="text-azure-600 mb-4">这是卡片的内容，可以包含任何内容。</p>
              <Button variant="primary">了解更多</Button>
            </Card>
          </div>
        )

      case 'Badge':
        return (
          <div className="space-y-6">
            <div>
              <h4 className="font-semibold text-azure-900 mb-3">徽章样式</h4>
              <div className="flex flex-wrap gap-2">
                <Badge>默认</Badge>
                <Badge variant="primary">主要</Badge>
                <Badge variant="secondary">次要</Badge>
                <Badge variant="outline">轮廓</Badge>
                <Badge variant="destructive">危险</Badge>
                <Badge variant="success">成功</Badge>
                <Badge variant="warning">警告</Badge>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-azure-900 mb-3">带数字的徽章</h4>
              <div className="flex flex-wrap gap-2">
                <Badge>5</Badge>
                <Badge variant="primary">10</Badge>
                <Badge variant="success">99+</Badge>
              </div>
            </div>
          </div>
        )

      // 表单组件
      case 'Checkbox':
        const [checked, setChecked] = useState(false)
        const [checkedItems, setCheckedItems] = useState({ item1: true, item2: false })
        return (
          <div className="space-y-4">
            <h4 className="font-semibold text-azure-900 mb-3">基本复选框</h4>
            <Checkbox checked={checked} onCheckedChange={setChecked} label="我同意服务条款" />
            
            <h4 className="font-semibold text-azure-900 mt-6 mb-3">多个选项</h4>
            <div className="space-y-2">
              <Checkbox 
                checked={checkedItems.item1} 
                onCheckedChange={(v) => setCheckedItems({...checkedItems, item1: v})} 
                label="选项一" 
              />
              <Checkbox 
                checked={checkedItems.item2} 
                onCheckedChange={(v) => setCheckedItems({...checkedItems, item2: v})} 
                label="选项二" 
              />
            </div>
          </div>
        )

      case 'Switch':
        const [swOn, setSwOn] = useState(false)
        const [notifications, setNotifications] = useState(true)
        return (
          <div className="space-y-4">
            <h4 className="font-semibold text-azure-900 mb-3">基本开关</h4>
            <Switch checked={swOn} onCheckedChange={setSwOn} label="启用通知" />
            
            <h4 className="font-semibold text-azure-900 mt-6 mb-3">更多示例</h4>
            <Switch checked={notifications} onCheckedChange={setNotifications} label="接收邮件通知" />
          </div>
        )

      case 'Select':
        const options = [
          { value: 'option1', label: '选项1' },
          { value: 'option2', label: '选项2' },
          { value: 'option3', label: '选项3' }
        ]
        const [selected, setSelected] = useState('option1')
        return (
          <div className="space-y-4 max-w-md">
            <h4 className="font-semibold text-azure-900 mb-3">基础选择器</h4>
            <Select options={options} value={selected} onChange={setSelected} placeholder="请选择" />
          </div>
        )

      case 'Radio':
        const [radioVal, setRadioVal] = useState('option1')
        return (
          <div className="space-y-4">
            <h4 className="font-semibold text-azure-900 mb-3">单选框组</h4>
            <div className="space-y-2">
              <Radio name="demo" value="option1" checked={radioVal === 'option1'} onChange={setRadioVal} label="选项一" />
              <Radio name="demo" value="option2" checked={radioVal === 'option2'} onChange={setRadioVal} label="选项二" />
              <Radio name="demo" value="option3" checked={radioVal === 'option3'} onChange={setRadioVal} label="选项三" />
            </div>
          </div>
        )

      case 'Textarea':
        const [text, setText] = useState('')
        return (
          <div className="space-y-4 max-w-xl">
            <h4 className="font-semibold text-azure-900 mb-3">多行文本域</h4>
            <Textarea placeholder="请输入内容..." rows={4} value={text} onChange={(e) => setText(e.target.value)} />
            <p className="text-sm text-azure-600">已输入 {text.length} 个字符</p>
          </div>
        )

      case 'Slider':
        const [sliderVal, setSliderVal] = useState(50)
        return (
          <div className="space-y-4 max-w-md">
            <h4 className="font-semibold text-azure-900 mb-3">滑块</h4>
            <Slider value={sliderVal} onValueChange={setSliderVal} min={0} max={100} />
            <div className="text-center text-azure-700 font-medium">当前值: {sliderVal}</div>
          </div>
        )

      // 展示组件
      case 'Alert':
        return (
          <div className="space-y-4">
            <h4 className="font-semibold text-azure-900 mb-3">警告提示</h4>
            <Alert variant="info" title="信息">这是一条信息提示。</Alert>
            <Alert variant="success" title="成功">操作成功！</Alert>
            <Alert variant="warning" title="警告">请注意！</Alert>
            <Alert variant="error" title="错误">出现了问题。</Alert>
          </div>
        )

      case 'Avatar':
        return (
          <div className="space-y-6">
            <div>
              <h4 className="font-semibold text-azure-900 mb-3">头像尺寸</h4>
              <div className="flex items-center gap-4">
                <Avatar name="张三" size="sm" />
                <Avatar name="李四" />
                <Avatar name="王五" size="lg" />
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-azure-900 mb-3">头像组</h4>
              <AvatarGroup>
                <Avatar name="用户1" />
                <Avatar name="用户2" />
                <Avatar name="用户3" />
                <Avatar name="用户4" />
              </AvatarGroup>
            </div>
          </div>
        )

      case 'AvatarGroup':
        return (
          <div className="space-y-6">
            <h4 className="font-semibold text-azure-900 mb-3">头像组合</h4>
            <AvatarGroup>
              <Avatar name="用户1" />
              <Avatar name="用户2" />
              <Avatar name="用户3" />
              <Avatar name="用户4" />
              <Avatar name="用户5" />
            </AvatarGroup>
          </div>
        )

      case 'Tooltip':
        return (
          <div className="space-y-4">
            <h4 className="font-semibold text-azure-900 mb-3">提示框</h4>
            <div className="flex gap-4">
              <Tooltip content="这是一条提示信息">
                <Button variant="outline">悬停查看</Button>
              </Tooltip>
              <Tooltip content="操作成功！">
                <Badge variant="success">提示</Badge>
              </Tooltip>
            </div>
          </div>
        )

      case 'Accordion':
        const accordionItems = [
          { id: '1', title: '什么是 Azure UI？', content: 'Azure UI 是一套现代化的 React 组件库，采用清爽的蓝白配色方案。' },
          { id: '2', title: '如何安装？', content: '可以通过 npm 或 yarn 安装，详细请查看文档。' },
          { id: '3', title: '是否支持 TypeScript？', content: '是的，Azure UI 完全支持 TypeScript，提供完整的类型定义。' }
        ]
        return (
          <div className="space-y-4">
            <h4 className="font-semibold text-azure-900 mb-3">手风琴组件</h4>
            <Accordion items={accordionItems} type="multiple" />
          </div>
        )

      case 'Skeleton':
        return (
          <div className="space-y-6">
            <h4 className="font-semibold text-azure-900 mb-3">骨架屏</h4>
            <div className="space-y-3">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
            </div>
            <div className="flex items-center gap-4 mt-6">
              <Skeleton className="w-12 h-12 rounded-full" />
              <div className="flex-1 space-y-3">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-full" />
              </div>
            </div>
          </div>
        )

      case 'Spinner':
        return (
          <div className="space-y-6">
            <h4 className="font-semibold text-azure-900 mb-3">加载动画</h4>
            <div className="flex gap-4 items-center">
              <Spinner size="sm" />
              <Spinner size="md" />
              <Spinner size="lg" />
            </div>
          </div>
        )

      case 'Progress':
        const [progressVal, setProgressVal] = useState(65)
        return (
          <div className="space-y-6">
            <h4 className="font-semibold text-azure-900 mb-3">进度条</h4>
            <div className="space-y-4">
              <div>
                <Progress value={25} />
                <p className="text-sm text-azure-600 mt-1">25%</p>
              </div>
              <div>
                <Progress value={50} />
                <p className="text-sm text-azure-600 mt-1">50%</p>
              </div>
              <div>
                <Progress value={progressVal} />
                <div className="flex gap-2 mt-2">
                  <Button variant="outline" size="sm" onClick={() => setProgressVal(Math.max(0, progressVal - 10))}>-</Button>
                  <span className="text-azure-700 font-medium">{progressVal}%</span>
                  <Button variant="outline" size="sm" onClick={() => setProgressVal(Math.min(100, progressVal + 10))}>+</Button>
                </div>
              </div>
            </div>
          </div>
        )

      // 导航和布局组件
      case 'Breadcrumb':
        const breadcrumbItems = [
          { label: '首页', href: '/' },
          { label: '组件', href: '/components' },
          { label: '面包屑', href: '' }
        ]
        return (
          <div className="space-y-4">
            <h4 className="font-semibold text-azure-900 mb-3">面包屑导航</h4>
            <Breadcrumb items={breadcrumbItems} />
          </div>
        )

      case 'Tabs':
        return (
          <div className="space-y-4">
            <h4 className="font-semibold text-azure-900 mb-3">标签页</h4>
            <Tabs defaultValue="tab1">
              <TabsList>
                <TabsTrigger value="tab1">标签一</TabsTrigger>
                <TabsTrigger value="tab2">标签二</TabsTrigger>
                <TabsTrigger value="tab3">标签三</TabsTrigger>
              </TabsList>
              <TabsContent value="tab1" className="p-4 bg-azure-50 rounded mt-2">
                <p>这是标签一的内容</p>
              </TabsContent>
              <TabsContent value="tab2" className="p-4 bg-azure-50 rounded mt-2">
                <p>这是标签二的内容</p>
              </TabsContent>
              <TabsContent value="tab3" className="p-4 bg-azure-50 rounded mt-2">
                <p>这是标签三的内容</p>
              </TabsContent>
            </Tabs>
          </div>
        )

      case 'Dropdown':
        return (
          <div className="space-y-4">
            <h4 className="font-semibold text-azure-900 mb-3">下拉菜单</h4>
            <Dropdown
              trigger={<Button variant="outline">打开菜单</Button>}
              items={[
                { label: '个人资料', onClick: () => alert('点击了个人资料') },
                { label: '设置', onClick: () => alert('点击了设置') },
                { type: 'separator' },
                { label: '退出登录', onClick: () => alert('点击了退出'), danger: true }
              ]}
            />
          </div>
        )

      // 数据展示组件
      case 'Table':
        const tableColumns = [
          { key: 'id', header: 'ID', width: 60 },
          { key: 'name', header: '姓名' },
          { key: 'email', header: '邮箱' },
          { key: 'status', header: '状态' }
        ]
        const tableData = [
          { id: 1, name: '张三', email: 'zhangsan@example.com', status: '活跃' },
          { id: 2, name: '李四', email: 'lisi@example.com', status: '离线' },
          { id: 3, name: '王五', email: 'wangwu@example.com', status: '活跃' }
        ]
        return (
          <div className="space-y-4">
            <h4 className="font-semibold text-azure-900 mb-3">数据表格</h4>
            <Table columns={tableColumns} data={tableData} />
          </div>
        )

      case 'Pagination':
        const [page, setPage] = useState(1)
        return (
          <div className="space-y-4">
            <h4 className="font-semibold text-azure-900 mb-3">分页组件</h4>
            <Pagination total={50} pageSize={10} currentPage={page} onPageChange={setPage} />
            <p className="text-azure-600">当前第 {page} 页</p>
          </div>
        )

      // 弹窗组件
      case 'Modal':
        const [modalOpen, setModalOpen] = useState(false)
        return (
          <div className="space-y-4">
            <h4 className="font-semibold text-azure-900 mb-3">模态框</h4>
            <Button variant="primary" onClick={() => setModalOpen(true)}>打开模态框</Button>
            
            <Modal
              isOpen={modalOpen}
              onClose={() => setModalOpen(false)}
              title="确认操作"
              footer={
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setModalOpen(false)}>取消</Button>
                  <Button variant="primary" onClick={() => setModalOpen(false)}>确认</Button>
                </div>
              }
            >
              <p>你确定要执行这个操作吗？此操作不可撤销。</p>
            </Modal>
          </div>
        )

      case 'Sheet':
        const [sheetOpen, setSheetOpen] = useState(false)
        return (
          <div className="space-y-4">
            <h4 className="font-semibold text-azure-900 mb-3">侧边面板</h4>
            <Button variant="primary" onClick={() => setSheetOpen(true)}>打开侧边栏</Button>
            
            <Sheet
              isOpen={sheetOpen}
              onClose={() => setSheetOpen(false)}
              title="详细信息"
            >
              <div className="space-y-4">
                <p>这是一个侧边栏面板，可以展示详细信息。</p>
                <Input placeholder="请输入..." />
                <Textarea placeholder="请输入详情..." rows={4} />
              </div>
            </Sheet>
          </div>
        )

      case 'Toast':
        return (
          <div className="space-y-4">
            <h4 className="font-semibold text-azure-900 mb-3">通知提示</h4>
            <div className="flex gap-2">
              <Button variant="primary" onClick={() => alert('这是一条通知消息！')}>显示通知</Button>
            </div>
            <p className="text-azure-600 text-sm">Toast 组件用于显示轻量级的通知信息</p>
          </div>
        )

      // Hooks
      case 'useLocalStorage':
        const [lsName, setLsName] = useLocalStorage('demo-name', '')
        return (
          <div className="space-y-4">
            <h4 className="font-semibold text-azure-900 mb-3">本地存储 Hook</h4>
            <Input placeholder="输入名字..." value={lsName} onChange={(e) => setLsName(e.target.value)} />
            <p>你好, {lsName || '陌生人'}! 刷新页面此值会保持</p>
            <p className="text-sm text-azure-600">值存储在 localStorage 中</p>
          </div>
        )

      case 'useDebounce':
        const [dbCount, setDbCount] = useState(0)
        const debouncedCount = useDebounce(dbCount, 500)
        return (
          <div className="space-y-4">
            <h4 className="font-semibold text-azure-900 mb-3">防抖 Hook</h4>
            <div className="flex items-center gap-2">
              <Button variant="outline" onClick={() => setDbCount(dbCount - 1)}>-</Button>
              <span className="w-16 text-center font-bold text-xl">{dbCount}</span>
              <Button variant="outline" onClick={() => setDbCount(dbCount + 1)}>+</Button>
            </div>
            <div className="p-4 bg-azure-50 rounded-lg">
              <p className="text-azure-700">实时值: {dbCount}</p>
              <p className="text-azure-600">防抖值(500ms): {debouncedCount}</p>
            </div>
          </div>
        )

      case 'useToggle':
        const [toggleVal, setToggleVal] = useState(false)
        return (
          <div className="space-y-4">
            <h4 className="font-semibold text-azure-900 mb-3">切换 Hook</h4>
            <div className="flex items-center gap-4">
              <span>状态: {toggleVal ? '开' : '关'}</span>
              <Button onClick={() => setToggleVal(!toggleVal)}>切换</Button>
            </div>
          </div>
        )

      case 'useCountdown':
        const { timeLeft, start, pause, reset } = useCountdown(60)
        return (
          <div className="space-y-4">
            <h4 className="font-semibold text-azure-900 mb-3">倒计时 Hook</h4>
            <div className="text-5xl font-bold text-azure-700 text-center">{timeLeft}s</div>
            <div className="flex gap-2 justify-center">
              <Button variant="primary" onClick={start}>开始</Button>
              <Button variant="outline" onClick={pause}>暂停</Button>
              <Button variant="secondary" onClick={reset}>重置</Button>
            </div>
          </div>
        )

      case 'useClipboard':
        const { copy, copied } = useClipboard()
        const textToCopy = 'Hello from Azure UI!'
        return (
          <div className="space-y-4">
            <h4 className="font-semibold text-azure-900 mb-3">剪贴板 Hook</h4>
            <Card className="p-4">
              <p className="text-azure-700 mb-2">{textToCopy}</p>
              <Button variant="primary" onClick={async () => await copy(textToCopy)}>
                {copied ? '已复制!' : '复制到剪贴板'}
              </Button>
            </Card>
          </div>
        )

      case 'useCounter':
        const { count: cnt, increment, decrement, reset: resetCounter } = useCounter(0)
        return (
          <div className="space-y-4">
            <h4 className="font-semibold text-azure-900 mb-3">计数器 Hook</h4>
            <div className="text-5xl font-bold text-azure-700 text-center">{cnt}</div>
            <div className="flex gap-2 justify-center">
              <Button variant="outline" onClick={decrement}>-</Button>
              <Button variant="secondary" onClick={resetCounter}>重置</Button>
              <Button variant="outline" onClick={increment}>+</Button>
            </div>
          </div>
        )

      case 'useBoolean':
        const { value: boolVal, setTrue, setFalse, toggle: toggleBool } = useBoolean(false)
        return (
          <div className="space-y-4">
            <h4 className="font-semibold text-azure-900 mb-3">布尔值 Hook</h4>
            <div className="text-center">
              <span className="text-3xl font-bold text-azure-700">{boolVal ? 'True' : 'False'}</span>
            </div>
            <div className="flex gap-2 justify-center">
              <Button variant="success" onClick={setTrue}>设为 True</Button>
              <Button variant="outline" onClick={toggleBool}>切换</Button>
              <Button variant="destructive" onClick={setFalse}>设为 False</Button>
            </div>
          </div>
        )

      case 'useClickAway':
        return (
          <div className="space-y-4">
            <h4 className="font-semibold text-azure-900 mb-3">点击外部 Hook</h4>
            <Card className="p-4">
              <p className="text-azure-600">useClickAway 用于检测点击元素外部的事件</p>
              <p className="text-sm text-azure-500 mt-2">常用于关闭下拉菜单、模态框等</p>
            </Card>
          </div>
        )

      case 'useDocumentTitle':
        return (
          <div className="space-y-4">
            <h4 className="font-semibold text-azure-900 mb-3">页面标题 Hook</h4>
            <Card className="p-4">
              <p className="text-azure-600">useDocumentTitle 用于动态修改文档标题</p>
              <p className="text-sm text-azure-500 mt-2">查看浏览器标签页的标题变化</p>
            </Card>
          </div>
        )

      case 'useFetch':
        return (
          <div className="space-y-4">
            <h4 className="font-semibold text-azure-900 mb-3">请求 Hook</h4>
            <Card className="p-4">
              <p className="text-azure-600">useFetch 用于简化数据请求操作</p>
              <p className="text-sm text-azure-500 mt-2">自动处理加载状态、错误处理等</p>
            </Card>
          </div>
        )

      case 'useMouse':
        const [mousePos] = useState({ x: 0, y: 0 })
        return (
          <div className="space-y-4">
            <h4 className="font-semibold text-azure-900 mb-3">鼠标位置 Hook</h4>
            <Card className="p-4 text-center">
              <p className="text-azure-700">移动鼠标查看位置</p>
              <p className="text-xl font-mono mt-2">X: {mousePos.x}, Y: {mousePos.y}</p>
            </Card>
          </div>
        )

      case 'useKeyPress':
        return (
          <div className="space-y-4">
            <h4 className="font-semibold text-azure-900 mb-3">按键监听 Hook</h4>
            <Card className="p-4">
              <p className="text-azure-600">useKeyPress 用于监听特定按键的按下状态</p>
              <p className="text-sm text-azure-500 mt-2">例如监听 Escape 键关闭模态框</p>
            </Card>
          </div>
        )

      case 'useMediaQuery':
        return (
          <div className="space-y-4">
            <h4 className="font-semibold text-azure-900 mb-3">媒体查询 Hook</h4>
            <Card className="p-4">
              <p className="text-azure-600">useMediaQuery 用于响应式检测屏幕尺寸</p>
              <p className="text-sm text-azure-500 mt-2">例如检测是否为移动端</p>
            </Card>
          </div>
        )

      case 'useNetwork':
        return (
          <div className="space-y-4">
            <h4 className="font-semibold text-azure-900 mb-3">网络状态 Hook</h4>
            <Card className="p-4">
              <p className="text-azure-600">useNetwork 用于检测网络连接状态</p>
              <Badge variant="success">在线</Badge>
            </Card>
          </div>
        )

      case 'useScroll':
        return (
          <div className="space-y-4">
            <h4 className="font-semibold text-azure-900 mb-3">滚动 Hook</h4>
            <Card className="p-4">
              <p className="text-azure-600">useScroll 用于监听页面滚动位置</p>
              <p className="text-sm text-azure-500 mt-2">可用于实现滚动动画、回到顶部等</p>
            </Card>
          </div>
        )

      // 工具函数
      case 'formatCurrency':
        return (
          <div className="space-y-4">
            <h4 className="font-semibold text-azure-900 mb-3">货币格式化</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="p-4">
                <p className="text-sm text-azure-600 mb-1">输入</p>
                <p className="font-mono">1234.56</p>
              </Card>
              <Card className="p-4">
                <p className="text-sm text-azure-600 mb-1">输出</p>
                <p className="text-xl font-semibold">{formatCurrency(1234.56)}</p>
              </Card>
            </div>
          </div>
        )

      case 'formatNumber':
        return (
          <div className="space-y-4">
            <h4 className="font-semibold text-azure-900 mb-3">数字格式化</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="p-4">
                <p className="text-sm text-azure-600 mb-1">输入</p>
                <p className="font-mono">1234567.89</p>
              </Card>
              <Card className="p-4">
                <p className="text-sm text-azure-600 mb-1">输出</p>
                <p className="text-xl font-semibold">{formatNumber(1234567.89)}</p>
              </Card>
            </div>
          </div>
        )

      case 'formatFileSize':
        return (
          <div className="space-y-4">
            <h4 className="font-semibold text-azure-900 mb-3">文件大小格式化</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="p-4">
                <p className="text-sm text-azure-600 mb-1">输入</p>
                <p className="font-mono">12345678</p>
              </Card>
              <Card className="p-4">
                <p className="text-sm text-azure-600 mb-1">输出</p>
                <p className="text-xl font-semibold">{formatFileSize(12345678)}</p>
              </Card>
            </div>
          </div>
        )

      case 'randomColor':
        const rc = randomColor()
        return (
          <div className="space-y-4">
            <h4 className="font-semibold text-azure-900 mb-3">随机颜色生成</h4>
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-lg shadow-md" style={{ backgroundColor: rc }} />
              <div>
                <p className="font-mono text-lg">{rc}</p>
                <Button variant="outline" size="sm" onClick={() => window.location.reload()}>重新生成</Button>
              </div>
            </div>
          </div>
        )

      case 'generatePalette':
        const palette = generatePalette(randomColor())
        return (
          <div className="space-y-4">
            <h4 className="font-semibold text-azure-900 mb-3">调色板生成</h4>
            <div className="flex gap-2 flex-wrap">
              {palette.map((color, index) => (
                <div key={index} className="w-12 h-12 rounded-lg shadow-md" style={{ backgroundColor: color }} />
              ))}
            </div>
          </div>
        )

      default:
        return (
          <div className="text-center py-8">
            <p className="text-azure-600 mb-4">{componentInfo.displayName} 组件演示</p>
            <Badge variant="outline">{componentInfo.category}</Badge>
          </div>
        )
    }
  }

  const renderCodeExample = () => {
    if (!componentInfo) return ''

    switch (componentInfo.name) {
      // 基础组件
      case 'Button':
        return `import { Button } from 'azure-ui'

// 基础使用
<Button>点击我</Button>

// 不同样式
<Button variant="primary">主要按钮</Button>
<Button variant="secondary">次要按钮</Button>
<Button variant="outline">轮廓按钮</Button>
<Button variant="ghost">幽灵按钮</Button>
<Button variant="destructive">危险按钮</Button>

// 不同尺寸
<Button size="sm">小按钮</Button>
<Button>默认按钮</Button>
<Button size="lg">大按钮</Button>

// 不同状态
<Button disabled>禁用按钮</Button>
<Button loading>加载中</Button>

// 点击事件
<Button onClick={() => console.log('点击了')}>
  点击我
</Button>`

      case 'Input':
        return `import { Input } from 'azure-ui'
import { useState } from 'react'

const [value, setValue] = useState('')

// 基础使用
<Input placeholder="请输入..." />

// 受控组件
<Input
  value={value}
  onChange={(e) => setValue(e.target.value)}
  placeholder="请输入内容"
/>

// 禁用状态
<Input placeholder="禁用" disabled />`

      case 'Card':
        return `import { Card, Button } from 'azure-ui'

<Card className="p-6">
  <h3 className="font-bold text-lg mb-2">
    卡片标题
  </h3>
  <p className="text-azure-600 mb-4">
    这是卡片的内容，可以包含任何内容。
  </p>
  <Button variant="primary">了解更多</Button>
</Card>`

      case 'Badge':
        return `import { Badge } from 'azure-ui'

// 基础使用
<Badge>默认</Badge>

// 不同样式
<Badge variant="primary">主要</Badge>
<Badge variant="secondary">次要</Badge>
<Badge variant="outline">轮廓</Badge>
<Badge variant="destructive">危险</Badge>
<Badge variant="success">成功</Badge>
<Badge variant="warning">警告</Badge>

// 数字徽章
<Badge>99+</Badge>`

      // 表单组件
      case 'Checkbox':
        return `import { Checkbox } from 'azure-ui'
import { useState } from 'react'

const [checked, setChecked] = useState(false)

<Checkbox
  checked={checked}
  onCheckedChange={setChecked}
  label="我同意服务条款"
/>

// 多个复选框
const [items, setItems] = useState({
  item1: false,
  item2: true
})

<Checkbox
  checked={items.item1}
  onCheckedChange={(v) => setItems({...items, item1: v})}
  label="选项一"
/>
<Checkbox
  checked={items.item2}
  onCheckedChange={(v) => setItems({...items, item2: v})}
  label="选项二"
/>`

      case 'Switch':
        return `import { Switch } from 'azure-ui'
import { useState } from 'react'

const [enabled, setEnabled] = useState(false)

<Switch
  checked={enabled}
  onCheckedChange={setEnabled}
  label="启用通知"
/>`

      case 'Select':
        return `import { Select } from 'azure-ui'
import { useState } from 'react'

const options = [
  { value: 'option1', label: '选项1' },
  { value: 'option2', label: '选项2' },
  { value: 'option3', label: '选项3' }
]

const [selected, setSelected] = useState('option1')

<Select
  options={options}
  value={selected}
  onChange={setSelected}
  placeholder="请选择"
/>`

      case 'Radio':
        return `import { Radio } from 'azure-ui'
import { useState } from 'react'

const [value, setValue] = useState('option1')

<Radio
  name="group"
  value="option1"
  checked={value === 'option1'}
  onChange={setValue}
  label="选项一"
/>
<Radio
  name="group"
  value="option2"
  checked={value === 'option2'}
  onChange={setValue}
  label="选项二"
/>
<Radio
  name="group"
  value="option3"
  checked={value === 'option3'}
  onChange={setValue}
  label="选项三"
/>`

      case 'Textarea':
        return `import { Textarea } from 'azure-ui'
import { useState } from 'react'

const [value, setValue] = useState('')

<Textarea
  placeholder="请输入内容..."
  rows={4}
  value={value}
  onChange={(e) => setValue(e.target.value)}
/>`

      case 'Slider':
        return `import { Slider } from 'azure-ui'
import { useState } from 'react'

const [value, setValue] = useState(50)

<Slider
  value={value}
  onValueChange={setValue}
  min={0}
  max={100}
/>`

      // 展示组件
      case 'Alert':
        return `import { Alert } from 'azure-ui'

<Alert variant="info" title="信息">
  这是一条信息提示。
</Alert>

<Alert variant="success" title="成功">
  操作成功！
</Alert>

<Alert variant="warning" title="警告">
  请注意！
</Alert>

<Alert variant="error" title="错误">
  出现了问题。
</Alert>`

      case 'Avatar':
        return `import { Avatar, AvatarGroup } from 'azure-ui'

// 单个头像
<Avatar name="张三" />

// 不同尺寸
<Avatar name="张三" size="sm" />
<Avatar name="李四" />
<Avatar name="王五" size="lg" />

// 头像组
<AvatarGroup>
  <Avatar name="用户1" />
  <Avatar name="用户2" />
  <Avatar name="用户3" />
</AvatarGroup>`

      case 'Tooltip':
        return `import { Tooltip, Button } from 'azure-ui'

<Tooltip content="这是一条提示信息">
  <Button variant="outline">
    悬停查看
  </Button>
</Tooltip>`

      case 'Accordion':
        return `import { Accordion } from 'azure-ui'

const items = [
  {
    id: '1',
    title: '问题一',
    content: '这是答案一'
  },
  {
    id: '2',
    title: '问题二',
    content: '这是答案二'
  }
]

<Accordion
  items={items}
  type="multiple"
/>`

      case 'Skeleton':
        return `import { Skeleton } from 'azure-ui'

// 文本骨架
<div className="space-y-3">
  <Skeleton className="h-4 w-3/4" />
  <Skeleton className="h-4 w-full" />
  <Skeleton className="h-4 w-5/6" />
</div>

// 头像骨架
<div className="flex items-center gap-4">
  <Skeleton className="w-12 h-12 rounded-full" />
  <div className="flex-1">
    <Skeleton className="h-4 w-3/4 mb-2" />
    <Skeleton className="h-4 w-full" />
  </div>
</div>`

      case 'Spinner':
        return `import { Spinner } from 'azure-ui'

// 不同尺寸
<Spinner size="sm" />
<Spinner size="md" />
<Spinner size="lg" />`

      case 'Progress':
        return `import { Progress } from 'azure-ui'
import { useState } from 'react'

const [progress, setProgress] = useState(65)

<Progress value={progress} />`

      // 导航和布局组件
      case 'Breadcrumb':
        return `import { Breadcrumb } from 'azure-ui'

const items = [
  { label: '首页', href: '/' },
  { label: '组件', href: '/components' },
  { label: '面包屑', href: '' }
]

<Breadcrumb items={items} />`

      case 'Tabs':
        return `import { Tabs, TabsList, TabsTrigger, TabsContent } from 'azure-ui'

<Tabs defaultValue="tab1">
  <TabsList>
    <TabsTrigger value="tab1">标签一</TabsTrigger>
    <TabsTrigger value="tab2">标签二</TabsTrigger>
    <TabsTrigger value="tab3">标签三</TabsTrigger>
  </TabsList>
  
  <TabsContent value="tab1">
    内容一
  </TabsContent>
  <TabsContent value="tab2">
    内容二
  </TabsContent>
  <TabsContent value="tab3">
    内容三
  </TabsContent>
</Tabs>`

      case 'Dropdown':
        return `import { Dropdown, Button } from 'azure-ui'

<Dropdown
  trigger={<Button variant="outline">打开菜单</Button>}
  items={[
    { label: '个人资料', onClick: () => {} },
    { label: '设置', onClick: () => {} },
    { type: 'separator' },
    { label: '退出登录', onClick: () => {}, danger: true }
  ]}
/>`

      // 数据展示组件
      case 'Table':
        return `import { Table } from 'azure-ui'

const columns = [
  { key: 'id', header: 'ID', width: 60 },
  { key: 'name', header: '姓名' },
  { key: 'email', header: '邮箱' },
  { key: 'status', header: '状态' }
]

const data = [
  { id: 1, name: '张三', email: 'zhangsan@example.com', status: '活跃' },
  { id: 2, name: '李四', email: 'lisi@example.com', status: '离线' }
]

<Table columns={columns} data={data} />`

      case 'Pagination':
        return `import { Pagination } from 'azure-ui'
import { useState } from 'react'

const [page, setPage] = useState(1)

<Pagination
  total={50}
  pageSize={10}
  currentPage={page}
  onPageChange={setPage}
/>`

      // 弹窗组件
      case 'Modal':
        return `import { Modal, Button } from 'azure-ui'
import { useState } from 'react'

const [open, setOpen] = useState(false)

<>
  <Button variant="primary" onClick={() => setOpen(true)}>
    打开模态框
  </Button>
  
  <Modal
    isOpen={open}
    onClose={() => setOpen(false)}
    title="确认操作"
    footer={
      <div className="flex justify-end gap-2">
        <Button variant="outline" onClick={() => setOpen(false)}>
          取消
        </Button>
        <Button variant="primary" onClick={() => setOpen(false)}>
          确认
        </Button>
      </div>
    }
  >
    <p>你确定要执行这个操作吗？</p>
  </Modal>
</>`

      case 'Sheet':
        return `import { Sheet, Button } from 'azure-ui'
import { useState } from 'react'

const [open, setOpen] = useState(false)

<>
  <Button variant="primary" onClick={() => setOpen(true)}>
    打开侧边栏
  </Button>
  
  <Sheet
    isOpen={open}
    onClose={() => setOpen(false)}
    title="详细信息"
  >
    <p>这是侧边栏的内容</p>
  </Sheet>
</>`

      // Hooks
      case 'useLocalStorage':
        return `import { useLocalStorage } from 'azure-ui'

const [value, setValue] = useLocalStorage('key', 'defaultValue')

// 使用示例
<input
  value={value}
  onChange={(e) => setValue(e.target.value)}
/>`

      case 'useDebounce':
        return `import { useDebounce } from 'azure-ui'
import { useState } from 'react'

const [value, setValue] = useState('')
const debouncedValue = useDebounce(value, 500)

// 使用示例 - 搜索输入
<input
  value={value}
  onChange={(e) => setValue(e.target.value)}
  placeholder="搜索..."
/>
// debouncedValue 会在用户停止输入 500ms 后更新`

      case 'useCounter':
        return `import { useCounter } from 'azure-ui'

const { count, increment, decrement, reset } = useCounter(0)

<div>
  <p>{count}</p>
  <button onClick={decrement}>-</button>
  <button onClick={reset}>重置</button>
  <button onClick={increment}>+</button>
</div>`

      case 'useBoolean':
        return `import { useBoolean } from 'azure-ui'

const { value, setTrue, setFalse, toggle } = useBoolean(false)

<div>
  <p>状态: {value ? '开' : '关'}</p>
  <button onClick={setTrue}>打开</button>
  <button onClick={toggle}>切换</button>
  <button onClick={setFalse}>关闭</button>
</div>`

      case 'useCountdown':
        return `import { useCountdown } from 'azure-ui'

const { timeLeft, start, pause, reset } = useCountdown(60)

<div>
  <p>{timeLeft}s</p>
  <button onClick={start}>开始</button>
  <button onClick={pause}>暂停</button>
  <button onClick={reset}>重置</button>
</div>`

      case 'useClipboard':
        return `import { useClipboard } from 'azure-ui'

const { copy, copied } = useClipboard()

<button onClick={async () => await copy('要复制的文本')}>
  {copied ? '已复制!' : '复制'}
</button>`

      // 工具函数
      case 'formatCurrency':
        return `import { formatCurrency } from 'azure-ui'

formatCurrency(1234.56) // ¥1,234.56
formatCurrency(999999.99) // ¥999,999.99`

      case 'formatNumber':
        return `import { formatNumber } from 'azure-ui'

formatNumber(1234567.89) // 1,234,567.89
formatNumber(9999999) // 9,999,999`

      case 'formatFileSize':
        return `import { formatFileSize } from 'azure-ui'

formatFileSize(1024) // 1KB
formatFileSize(1048576) // 1MB
formatFileSize(1073741824) // 1GB`

      case 'randomColor':
        return `import { randomColor } from 'azure-ui'

const color = randomColor()
// 输出例如: #3b82f6`

      case 'generatePalette':
        return `import { generatePalette, randomColor } from 'azure-ui'

const palette = generatePalette(randomColor())
// 生成一组颜色渐变`

      default:
        return `// ${componentInfo.displayName} 使用示例
import { ${componentInfo.name} } from 'azure-ui'

// 请参考文档获取详细用法`
    }
  }

  const renderUsage = () => {
    if (!componentInfo) return null

    const category = componentInfo.category

    return (
      <div className="space-y-6">
        <div>
          <h3 className="font-semibold text-azure-900 mb-2">安装</h3>
          <pre className="bg-gray-100 p-3 rounded text-sm overflow-x-auto">
            <code>npm install azure-ui</code>
          </pre>
        </div>
        
        <div>
          <h3 className="font-semibold text-azure-900 mb-2">导入</h3>
          <pre className="bg-gray-100 p-3 rounded text-sm overflow-x-auto">
            <code>import {'{'} {componentInfo.name} {'}'} from 'azure-ui'</code>
          </pre>
        </div>

        <div>
          <h3 className="font-semibold text-azure-900 mb-2">类型</h3>
          <Badge variant="outline">{category === 'components' ? 'UI组件' : category === 'hooks' ? 'React Hook' : '工具函数'}</Badge>
        </div>

        <div>
          <h3 className="font-semibold text-azure-900 mb-2">主要特性</h3>
          <ul className="list-disc list-inside space-y-2 text-azure-700">
            <li>完整的 TypeScript 支持</li>
            <li>可自定义样式</li>
            <li>响应式设计</li>
            <li>良好的无障碍支持</li>
            <li>蓝白配色，清爽优雅</li>
          </ul>
        </div>

        {category === 'components' && (
          <div>
            <h3 className="font-semibold text-azure-900 mb-2">适用场景</h3>
            <ul className="list-disc list-inside space-y-2 text-azure-700">
              <li>企业级应用开发</li>
              <li>管理后台系统</li>
              <li>数据可视化平台</li>
              <li>各类 Web 应用</li>
            </ul>
          </div>
        )}

        {category === 'hooks' && (
          <div>
            <h3 className="font-semibold text-azure-900 mb-2">功能说明</h3>
            <p className="text-azure-700">{componentInfo.description}</p>
          </div>
        )}

        {category === 'utils' && (
          <div>
            <h3 className="font-semibold text-azure-900 mb-2">使用说明</h3>
            <p className="text-azure-700">这是一个纯 JavaScript 工具函数，可以在任何 JavaScript/TypeScript 项目中使用。</p>
          </div>
        )}
      </div>
    )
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
              {renderUsage()}
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

export default ComponentDetail
