export interface ComponentItem {
  name: string
  displayName: string
  category: 'components' | 'hooks' | 'utils'
  description: string
  icon: string
}

export const componentsData: ComponentItem[] = [
  { name: 'Button', displayName: '按钮', category: 'components', description: '提供多种样式和尺寸的按钮组件', icon: '🔘' },
  { name: 'Input', displayName: '输入框', category: 'components', description: '文本输入组件，支持多种输入方式', icon: '📝' },
  { name: 'Card', displayName: '卡片', category: 'components', description: '内容容器组件，用于展示信息', icon: '💳' },
  { name: 'Badge', displayName: '徽章', category: 'components', description: '用于标记和标识的小组件', icon: '🏷️' },
  { name: 'Modal', displayName: '模态框', category: 'components', description: '模态对话框组件', icon: '🪟' },
  { name: 'Checkbox', displayName: '复选框', category: 'components', description: '复选框选择组件', icon: '☑️' },
  { name: 'Switch', displayName: '开关', category: 'components', description: '开关切换组件', icon: '🔄' },
  { name: 'Select', displayName: '选择器', category: 'components', description: '下拉选择组件', icon: '📋' },
  { name: 'Textarea', displayName: '文本域', category: 'components', description: '多行文本输入组件', icon: '📄' },
  { name: 'Radio', displayName: '单选框', category: 'components', description: '单选框组件', icon: '🔘' },
  { name: 'Progress', displayName: '进度条', category: 'components', description: '展示进度的组件', icon: '📊' },
  { name: 'Slider', displayName: '滑块', category: 'components', description: '滑动输入组件', icon: '🎚️' },
  { name: 'Table', displayName: '表格', category: 'components', description: '数据表格展示组件', icon: '📊' },
  { name: 'Pagination', displayName: '分页', category: 'components', description: '分页导航组件', icon: '📖' },
  { name: 'Skeleton', displayName: '骨架屏', category: 'components', description: '加载时的占位效果', icon: '💀' },
  { name: 'Spinner', displayName: '加载', category: 'components', description: '加载动画组件', icon: '🔄' },
  { name: 'Accordion', displayName: '手风琴', category: 'components', description: '可折叠的内容面板', icon: '🎹' },
  { name: 'Alert', displayName: '警告', category: 'components', description: '警告提示组件', icon: '⚠️' },
  { name: 'Avatar', displayName: '头像', category: 'components', description: '用户头像展示组件', icon: '👤' },
  { name: 'AvatarGroup', displayName: '头像组', category: 'components', description: '多个头像组合展示', icon: '👥' },
  { name: 'Breadcrumb', displayName: '面包屑', category: 'components', description: '导航路径组件', icon: '🍞' },
  { name: 'Tabs', displayName: '标签页', category: 'components', description: '标签切换组件', icon: '📑' },
  { name: 'Tooltip', displayName: '提示', category: 'components', description: '悬浮提示组件', icon: '💬' },
  { name: 'Dropdown', displayName: '下拉菜单', category: 'components', description: '下拉菜单组件', icon: '▼' },
  { name: 'Sheet', displayName: '侧边栏', category: 'components', description: '侧边滑动面板', icon: '📑' },
  { name: 'Toast', displayName: '通知', category: 'components', description: '轻量级通知组件', icon: '🔔' },
]

export const hooksData: ComponentItem[] = [
  { name: 'useLocalStorage', displayName: '本地存储', category: 'hooks', description: '处理 localStorage 的 Hook', icon: '💾' },
  { name: 'useDebounce', displayName: '防抖', category: 'hooks', description: '防抖功能 Hook', icon: '⏱️' },
  { name: 'useToggle', displayName: '切换', category: 'hooks', description: '布尔值切换 Hook', icon: '🔄' },
  { name: 'useCountdown', displayName: '倒计时', category: 'hooks', description: '倒计时功能 Hook', icon: '⏲️' },
  { name: 'useClipboard', displayName: '剪贴板', category: 'hooks', description: '剪贴板操作 Hook', icon: '📋' },
  { name: 'useCounter', displayName: '计数器', category: 'hooks', description: '计数器功能 Hook', icon: '🔢' },
  { name: 'useBoolean', displayName: '布尔值', category: 'hooks', description: '布尔状态管理 Hook', icon: '✅' },
  { name: 'useClickAway', displayName: '点击外部', category: 'hooks', description: '检测点击区域外的 Hook', icon: '👆' },
  { name: 'useDocumentTitle', displayName: '页面标题', category: 'hooks', description: '动态修改页面标题', icon: '📄' },
  { name: 'useFetch', displayName: '请求', category: 'hooks', description: '数据请求 Hook', icon: '🌐' },
  { name: 'useMouse', displayName: '鼠标位置', category: 'hooks', description: '获取鼠标位置', icon: '🖱️' },
  { name: 'useKeyPress', displayName: '按键监听', category: 'hooks', description: '监听键盘按键', icon: '⌨️' },
  { name: 'useMediaQuery', displayName: '媒体查询', category: 'hooks', description: '响应式媒体查询', icon: '📱' },
  { name: 'useNetwork', displayName: '网络状态', category: 'hooks', description: '检测网络连接状态', icon: '🌐' },
  { name: 'useScroll', displayName: '滚动', category: 'hooks', description: '滚动位置监听', icon: '📜' },
]

export const utilsData: ComponentItem[] = [
  { name: 'formatCurrency', displayName: '货币格式化', category: 'utils', description: '货币格式化函数', icon: '💰' },
  { name: 'formatNumber', displayName: '数字格式化', category: 'utils', description: '数字格式化函数', icon: '🔢' },
  { name: 'formatFileSize', displayName: '文件大小', category: 'utils', description: '文件大小格式化', icon: '📁' },
  { name: 'randomColor', displayName: '随机颜色', category: 'utils', description: '生成随机颜色', icon: '🎨' },
  { name: 'generatePalette', displayName: '调色板', category: 'utils', description: '生成颜色调色板', icon: '🖼️' },
]
