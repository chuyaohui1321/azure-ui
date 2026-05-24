# Azure UI

清新优雅的蓝白风格 React 组件库。

## 🌟 特性

- 🎨 **蓝白主题** - 清新优雅的设计风格
- 📦 **20+ 组件** - 从按钮到表格的完整组件库
- 📱 **响应式设计** - 适配各种屏幕尺寸
- 🔧 **高度可定制** - 易于扩展和修改
- 📚 **完整文档** - 包含交互式示例

## 🚀 快速开始

```bash
# 克隆仓库
git clone https://github.com/chuyaohui1321/azure-ui.git

# 安装依赖
cd azure-ui
npm install

# 启动开发服务器
npm run dev
```

访问 http://localhost:5175 探索所有组件！

## 📦 安装

```bash
npm install azure-ui
# 或
yarn add azure-ui
# 或
pnpm add azure-ui
```

## 💡 使用

```tsx
import { Button, Card, Badge } from 'azure-ui'

function App() {
  return (
    <Card>
      <h1>你好，Azure UI！</h1>
      <Button variant="primary">点击我</Button>
      <Badge variant="success">新功能</Badge>
    </Card>
  )
}
```

## 📦 组件列表

### 基础组件
- **Button** - 多种变体、尺寸和状态的按钮
- **Card** - 带头部、内容和底部的卡片
- **Badge** - 状态指示器

### 表单组件
- **Input** - 多种样式的文本输入框
- **Switch** - 开关组件
- **Checkbox** - 复选框和复选框组
- **Radio** - 单选框和单选框组
- **Select** - 下拉选择框

### 交互组件
- **Modal** - 弹窗对话框
- **Tabs** - 标签页导航

### 数据展示
- **Progress** - 进度条
- **Skeleton** - 加载占位符
- **Spinner** - 加载动画
- **Table** - 带分页的数据表格

## 🛠️ 开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 构建库
npm run build:lib

# 运行测试
npm test

# 代码检查
npm run lint
```

## 📝 许可证

MIT © Azure UI

## 🤝 贡献

欢迎贡献、提问和功能建议！

## 📧 联系方式

有任何问题或反馈，请在 GitHub 上提出 Issue！
