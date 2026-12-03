---
layout: doc
title: 本地预览
titleTemplate: false
outline: deep
---

# 本地预览

本页在同一个页面内组合**全部组件 × 全部状态**，用于检查整体视觉一致性、交互联动与深色模式表现。

> 本页所有组件都通过 alias 消费 `packages/hn-ui/src` 源码：在这里看到的效果，就是改动源码后立即生效的效果。

## 交互演示区

<div class="hn-demo">
  <div class="hn-demo__preview hn-demo__preview--grid">
    <HnCard title="表单组合" subtitle="Input + Button + Tag 联动">
      <div style="display:flex;flex-direction:column;gap:10px">
        <HnInput v-model="taskName" placeholder="输入任务名称" clearable @change="pushLog('输入框 change')" />
        <div style="display:flex;gap:8px;align-items:center">
          <HnButton type="primary" :loading="loading" size="small" @click="addTask">
            {{ loading ? '添加中' : '添加任务' }}
          </HnButton>
          <HnButton size="small" @click="clearTasks">清空</HnButton>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <HnTag v-for="task in tasks" :key="task" type="success" size="small" closable @close="removeTask(task)">
            {{ task }}
          </HnTag>
          <HnTag v-if="tasks.length === 0" size="small">暂无任务</HnTag>
        </div>
      </div>
    </HnCard>

    <HnCard title="按钮全状态" subtitle="5 类型 × 3 尺寸">
      <div style="display:flex;flex-direction:column;gap:10px">
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <HnButton v-for="t in buttonTypes" :key="t" :type="t" size="small">{{ t }}</HnButton>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <HnButton size="small">small</HnButton>
          <HnButton size="medium">medium</HnButton>
          <HnButton size="large">large</HnButton>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <HnButton disabled>禁用</HnButton>
          <HnButton type="primary" loading>加载中</HnButton>
          <HnButton round type="success">胶囊</HnButton>
        </div>
      </div>
    </HnCard>
  </div>
</div>

## 组件矩阵

<div class="hn-demo">
  <div class="hn-demo__preview hn-demo__preview--grid">
    <HnCard title="HnButton" shadow="hover" subtitle="5 类型 / 3 尺寸 / loading / round / block">
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px">
        <HnButton v-for="t in buttonTypes" :key="t" :type="t" size="small">{{ t }}</HnButton>
      </div>
      <HnButton type="primary" block size="small">block 按钮</HnButton>
    </HnCard>

    <HnCard title="HnInput" shadow="hover" subtitle="v-model / clearable / error / 插槽">
      <div style="display:flex;flex-direction:column;gap:10px">
        <HnInput v-model="matrixInput" placeholder="正常输入" clearable size="small" />
        <HnInput placeholder="错误态" error size="small" />
        <HnInput placeholder="禁用态" disabled size="small" />
        <HnInput v-model="matrixInput" placeholder="带前缀" size="small">
          <template #prefix>🔍</template>
        </HnInput>
      </div>
    </HnCard>

    <HnCard title="HnTag" shadow="hover" subtitle="5 类型 / 2 尺寸 / closable">
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <HnTag v-for="t in buttonTypes" :key="t" :type="t" size="small">{{ t }}</HnTag>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">
        <HnTag v-for="t in buttonTypes" :key="t + 'm'" :type="t">{{ t }}</HnTag>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">
        <HnTag type="danger" size="small" closable>可关闭</HnTag>
        <HnTag :round="false" type="primary" size="small">方角</HnTag>
      </div>
    </HnCard>

    <HnCard title="HnCard" shadow="hover" subtitle="header / extra / footer 插槽">
      卡片内容区支持任意子元素组合。
      <template #extra><HnTag type="primary" size="small">extra</HnTag></template>
      <template #footer>
        <HnButton size="small">次要</HnButton>
        <HnButton type="primary" size="small" @click="pushLog('卡片底部按钮')">主要</HnButton>
      </template>
    </HnCard>
  </div>
</div>

## 交互日志

<div class="hn-demo__log">
  <div v-if="logs.length === 0">暂无交互记录，试试上面的输入框、按钮与标签。</div>
  <div v-for="(log, index) in logs" :key="index">{{ logs.length - index }}. {{ log }}</div>
</div>

## 主题切换验证

下面的容器局部覆写了主色变量，标签与按钮会同步变色 —— 证明组件只消费 `--hn-*` 变量：

<div class="hn-demo">
  <div class="hn-demo__preview" style="--hn-color-primary:#7c3aed;--hn-color-primary-hover:#9366f0;--hn-color-primary-active:#6d28d9;--hn-color-primary-soft:#f3eeff">
    <HnButton type="primary">局部紫主题</HnButton>
    <HnTag type="primary">跟随变量</HnTag>
    <HnInput placeholder="输入框边框也跟随" style="max-width:200px" />
  </div>
</div>

<div class="hn-demo">
  <div class="hn-demo__preview" data-hn-theme="dark" style="background:#1a1d23;--hn-color-bg:#22262e">
    <HnButton type="primary">深色模式</HnButton>
    <HnTag type="success">data-hn-theme=dark</HnTag>
    <HnInput placeholder="深色输入框" style="max-width:200px" />
  </div>
</div>

<script setup>
import { ref } from 'vue'

const buttonTypes = ['default', 'primary', 'success', 'warning', 'danger']

const taskName = ref('')
const tasks = ref(['初始化工程', '发布 v0.1.0'])
const loading = ref(false)
const matrixInput = ref('')
const logs = ref([])

function pushLog(message) {
  const time = new Date().toLocaleTimeString('zh-CN', { hour12: false })
  logs.value.unshift(`[${time}] ${message}`)
  if (logs.value.length > 8) logs.value.pop()
}

function addTask() {
  const name = taskName.value.trim()
  if (!name) {
    pushLog('任务名称为空，已忽略')
    return
  }
  loading.value = true
  window.setTimeout(() => {
    tasks.value.push(name)
    taskName.value = ''
    loading.value = false
    pushLog(`已添加任务：${name}`)
  }, 600)
}

function removeTask(task) {
  tasks.value = tasks.value.filter((item) => item !== task)
  pushLog(`已移除任务：${task}`)
}

function clearTasks() {
  tasks.value = []
  pushLog('已清空全部任务')
}
</script>
