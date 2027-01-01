<script setup lang="ts">
import { computed, ref } from 'vue'
import MfIcon from './MfIcon.vue'
import type { MfIconName } from '../icons/icons'

export interface MfSelectOption {
  value: string
  label: string
  /** optional leading icon shown in a soft tinted square (e.g. category) */
  icon?: MfIconName
  /** tint key for the icon square: peach | pink | blue | violet | teal | indigo */
  tint?: string
}
const props = withDefaults(defineProps<{
  label?: string
  modelValue: string
  options: MfSelectOption[]
  error?: string
  disabled?: boolean
  placeholder?: string
}>(), { disabled: false, placeholder: 'Select' })
const emit = defineEmits<{ 'update:modelValue': [string] }>()

const open = ref(false)
const selected = computed(() => props.options.find(o => o.value === props.modelValue))
const toggle = () => { if (!props.disabled) open.value = !open.value }
const choose = (value: string) => { emit('update:modelValue', value); open.value = false }
</script>
<template>
  <div class="mf-field mf-select" @keydown.esc="open = false">
    <span v-if="label" class="mf-field__label">{{ label }}</span>
    <button type="button" :disabled="disabled" :aria-expanded="open" aria-haspopup="listbox"
      :aria-label="label" @click="toggle"
      :class="['mf-input', 'mf-select-input', error && 'is-error', open && 'is-open']">
      <span v-if="selected?.icon" :class="['mf-select-icon', `mf-tint--${selected.tint || 'indigo'}`]">
        <MfIcon :name="selected.icon" :size="19" />
      </span>
      <span :class="['mf-select-input__value', !selected && 'is-placeholder']">
        {{ selected?.label || placeholder }}
      </span>
      <MfIcon name="chev-d" :size="18" class="mf-select-input__chev" />
    </button>
    <span v-if="error" class="mf-field__error">{{ error }}</span>
    <template v-if="open">
      <div class="mf-pop-scrim" @click="open = false" />
      <Transition name="mf-menu-pop">
      <div class="mf-select-menu" role="listbox" :aria-label="label">
        <button v-for="o in options" :key="o.value" type="button" role="option"
          :aria-selected="o.value === modelValue" class="mf-select-option"
          @click="choose(o.value)">
          <span v-if="o.icon" :class="['mf-select-icon', `mf-tint--${o.tint || 'indigo'}`]">
            <MfIcon :name="o.icon" :size="19" />
          </span>
          <span class="mf-select-option__label">{{ o.label }}</span>
          <MfIcon v-if="o.value === modelValue" name="check" :size="20" class="mf-select-option__check" />
        </button>
      </div>
      </Transition>
    </template>
  </div>
</template>
