<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import MfIcon from './MfIcon.vue'
import type { MfIconName } from '../icons/icons'

const props = withDefaults(defineProps<{
  modelValue?: string | number
  label?: string
  /** Legacy: error message — same as state="error" + message. */
  error?: string
  type?: string
  inputmode?: 'search' | 'text' | 'none' | 'decimal' | 'tel' | 'url' | 'email' | 'numeric'
  placeholder?: string
  /** Semantic state: border + message carry the colour. */
  state?: 'error' | 'success' | 'warning'
  /** Validation message under the field, with icon. */
  message?: string
  hint?: string
  disabled?: boolean
  prefixIcon?: MfIconName
  suffixIcon?: MfIconName
  /** With type="password", show the eye show/hide toggle. */
  passwordToggle?: boolean
}>(), { type: 'text' })
defineEmits<{ 'update:modelValue': [string] }>()

const msgId = useId()
const effectiveState = computed(() => props.state ?? (props.error ? 'error' : undefined))
const effectiveMessage = computed(() => props.message ?? props.error)
const messageIcon = computed<MfIconName>(() => effectiveState.value === 'success' ? 'check' : 'alert')
const showPassword = ref(false)
const inputType = computed(() =>
  props.type === 'password' && props.passwordToggle && showPassword.value ? 'text' : props.type)
</script>
<template>
  <label class="mf-field">
    <span v-if="label" class="mf-field__label">{{ label }}</span>
    <span class="mf-input-wrap" :class="{ 'is-disabled': disabled }">
      <MfIcon v-if="prefixIcon" :name="prefixIcon" :size="18" class="mf-input-wrap__icon mf-input-wrap__icon--prefix" />
      <input class="mf-input"
        :class="[{ 'has-prefix': prefixIcon, 'has-suffix': suffixIcon || (type === 'password' && passwordToggle) },
                 effectiveState ? `is-${effectiveState}` : '']"
        :type="inputType" :inputmode="inputmode" :placeholder="placeholder" :disabled="disabled"
        :aria-invalid="effectiveState === 'error' || undefined"
        :aria-describedby="effectiveMessage || hint ? msgId : undefined"
        :value="modelValue" @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)">
      <button v-if="type === 'password' && passwordToggle" type="button" class="mf-input-wrap__eye"
        :disabled="disabled" :aria-pressed="showPassword"
        :aria-label="showPassword ? 'Hide password' : 'Show password'"
        @click.prevent="showPassword = !showPassword">
        <MfIcon :name="showPassword ? 'eye-off' : 'eye'" :size="20" />
      </button>
      <MfIcon v-else-if="suffixIcon" :name="suffixIcon" :size="18" class="mf-input-wrap__icon mf-input-wrap__icon--suffix" />
    </span>
    <span v-if="effectiveMessage" :id="msgId" class="mf-field__msg" :class="`is-${effectiveState}`"
      :role="effectiveState === 'error' ? 'alert' : undefined">
      <MfIcon :name="messageIcon" :size="15" />{{ effectiveMessage }}
    </span>
    <span v-else-if="hint" :id="msgId" class="mf-field__hint">{{ hint }}</span>
  </label>
</template>
