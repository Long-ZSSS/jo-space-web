<template>
  <div class="login-container">
    <n-card title="系统登录" class="login-card" size="large">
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
        <n-form-item label="验证码" path="captcha">
          <div class="captcha-box">
             <n-input v-model:value="formValue.captcha" placeholder="请输入验证码" />
             <div class="captcha-img">1234</div>
          </div>
        </n-form-item>
        <n-form-item>
           <n-checkbox v-model:checked="formValue.rememberMe">记住密码</n-checkbox>
        </n-form-item>
        <n-form-item>
          <n-button type="primary" block @click="handleLogin">
            登录
          </n-button>
        </n-form-item>
         <div class="actions">
            <n-button text tag="a" @click="$router.push('/register')">注册账号</n-button>
         </div>
      </n-form>
    </n-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useMessage, NCard, NForm, NFormItem, NInput, NButton, NCheckbox } from 'naive-ui'

const router = useRouter()
const message = useMessage()
const formRef = ref(null)
const formValue = ref({
  username: '',
  password: '',
  captcha: '',
  rememberMe: false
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
  captcha: {
    required: true,
    message: '请输入验证码',
    trigger: 'blur'
  }
}

const handleLogin = (e: MouseEvent) => {
  e.preventDefault()
  // Mock login
  if (formValue.value.username && formValue.value.password) {
      message.success('登录成功')
      router.push('/')
  } else {
      message.error('请填写完整信息')
  }
}
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  width: 100vw;
  background-color: #f0f2f5;
  /* You can add a background image here if needed */
}

.login-card {
  width: 400px;
}

.captcha-box {
    display: flex;
    gap: 10px;
    width: 100%;
}
.captcha-img {
    width: 100px;
    background: #ddd;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
}
.actions {
    display: flex;
    justify-content: flex-end;
    width: 100%;
}
</style>
