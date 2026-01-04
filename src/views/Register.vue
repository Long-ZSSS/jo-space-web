<template>
  <div class="register-container">
    <n-card title="用户注册" class="register-card" size="large">
      <n-form ref="formRef" :model="formValue" :rules="rules">
        <n-form-item label="账户名" path="username">
          <n-input v-model:value="formValue.username" placeholder="请输入账户名" />
        </n-form-item>
        <n-form-item label="密码" path="password">
          <n-input
            v-model:value="formValue.password"
            type="password"
            show-password-on="click"
            placeholder="请输入密码"
          />
        </n-form-item>
         <n-form-item label="确认密码" path="confirmPassword">
          <n-input
            v-model:value="formValue.confirmPassword"
            type="password"
            show-password-on="click"
            placeholder="请再次输入密码"
          />
        </n-form-item>
        <n-form-item label="性别" path="gender">
           <n-radio-group v-model:value="formValue.gender" name="gender">
              <n-space>
                <n-radio value="male">男</n-radio>
                <n-radio value="female">女</n-radio>
              </n-space>
            </n-radio-group>
        </n-form-item>
        <n-form-item label="电子邮箱" path="email">
          <n-input v-model:value="formValue.email" placeholder="请输入电子邮箱" />
        </n-form-item>
        <n-form-item>
          <n-button type="primary" block @click="handleRegister">
            注册
          </n-button>
        </n-form-item>
         <div class="actions">
            <n-button text tag="a" @click="$router.push('/login')">已有账号？去登录</n-button>
         </div>
      </n-form>
    </n-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useMessage, NCard, NForm, NFormItem, NInput, NButton, NRadioGroup, NRadio, NSpace } from 'naive-ui'

const router = useRouter()
const message = useMessage()
const formRef = ref(null)
const formValue = ref({
  username: '',
  password: '',
  confirmPassword: '',
  gender: 'male',
  email: ''
})

const rules = {
  username: {
    required: true,
    message: '请输入账户名',
    trigger: 'blur'
  },
  password: {
    required: true,
    message: '请输入密码',
    trigger: 'blur'
  },
   confirmPassword: {
    required: true,
    validator: (rule: any, value: string) => {
        if (!value) return new Error('请再次输入密码')
        if (value !== formValue.value.password) return new Error('两次密码输入不一致')
        return true
    },
    trigger: 'blur'
  },
  email: {
      required: true,
      message: '请输入邮箱',
      trigger: 'blur'
  }
}

const handleRegister = (e: MouseEvent) => {
  e.preventDefault()
  // Mock register
  if (formValue.value.username && formValue.value.password) {
      message.success('注册成功')
      router.push('/')
  } else {
      message.error('请填写完整信息')
  }
}
</script>

<style scoped>
.register-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  width: 100vw;
  background-color: #f0f2f5;
}

.register-card {
  width: 500px;
}
.actions {
    display: flex;
    justify-content: flex-end;
    width: 100%;
}
</style>
