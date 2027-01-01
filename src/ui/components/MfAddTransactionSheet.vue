<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'
import MfButton from './MfButton.vue'
import MfCategoryGrid from './MfCategoryGrid.vue'
import MfSegmentedControl from './MfSegmentedControl.vue'

export interface MfAddTransaction {
  type: 'Expense' | 'Income' | 'Transfer'
  amount: number
  category: string
  note: string
}

const props = withDefaults(defineProps<{ modelValue?: boolean }>(), { modelValue: false })
const emit = defineEmits<{
  'update:modelValue': [boolean]
  save: [MfAddTransaction]
}>()

const types = ['Expense', 'Income', 'Transfer'].map((v) => ({ value: v, label: v }))
const categories = [
  { value: 'groceries', label: 'Groceries', icon: 'bag' },
  { value: 'food', label: 'Food', icon: 'utensils' },
  { value: 'transport', label: 'Transport', icon: 'car' },
  { value: 'bills', label: 'Bills', icon: 'zap' },
  { value: 'health', label: 'Health', icon: 'heart' },
  { value: 'subscriptions', label: 'Subscriptions', icon: 'repeat' },
  { value: 'goals', label: 'Goals', icon: 'target' },
  { value: 'other', label: 'Other', icon: 'tag' },
]

const type = ref<MfAddTransaction['type']>('Expense')
const amount = ref('')
const category = ref('groceries')
const note = ref('')
const error = ref('')
const amountInput = ref<HTMLInputElement | null>(null)

const close = () => emit('update:modelValue', false)

const onAmountInput = (e: Event) => {
  const el = e.target as HTMLInputElement
  // digits + one decimal point only; commas are display formatting
  let v = el.value.replace(/[^\d.]/g, '')
  const dot = v.indexOf('.')
  if (dot !== -1) v = v.slice(0, dot + 1) + v.slice(dot + 1).replace(/\./g, '')
  amount.value = v
  el.value = v
  if (error.value && parseFloat(v) > 0) error.value = ''
}

const formatAmount = () => {
  const n = parseFloat(amount.value)
  if (!amount.value || Number.isNaN(n)) return
  const [int, dec] = amount.value.split('.')
  const grouped = Number(int || 0).toLocaleString('en-IN')
  amount.value = dec !== undefined ? `${grouped}.${dec}` : grouped
}

const save = () => {
  const n = parseFloat(amount.value.replace(/,/g, ''))
  if (!n || n <= 0) {
    error.value = 'Enter an amount above ₹0.'
    amountInput.value?.focus()
    return
  }
  emit('save', { type: type.value, amount: n, category: category.value, note: note.value.trim() })
  // reset after a successful save; cancelling preserves the draft
  type.value = 'Expense'
  amount.value = ''
  category.value = 'groceries'
  note.value = ''
  error.value = ''
  close()
}

const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape') close()
}

watch(
  () => props.modelValue,
  async (open) => {
    if (open) {
      window.addEventListener('keydown', onKeydown)
      await nextTick()
      amountInput.value?.focus()
    } else {
      window.removeEventListener('keydown', onKeydown)
    }
  },
)
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>
<template>
  <Transition name="mf-sheet-overlay">
  <div
    v-if="modelValue"
    class="mf-scrim mf-addtxn-scrim"
    @click.self="close"
  >
    <div class="mf-sheet mf-addtxn" role="dialog" aria-modal="true" aria-label="Add transaction">
      <div class="mf-sheet__handle" />
      <h3 class="mf-addtxn__title">Add transaction</h3>
      <p class="mf-addtxn__sub">Expense, income or transfer — AI will suggest the category.</p>

      <MfSegmentedControl
        :model-value="type"
        :options="types"
        @update:model-value="type = $event as MfAddTransaction['type']"
      />

      <label class="mf-addtxn__label" for="mf-addtxn-amount">Amount</label>
      <div class="mf-addtxn__amount" :class="{ 'is-error': error }">
        <span class="mf-addtxn__rupee" aria-hidden="true">₹</span>
        <input
          id="mf-addtxn-amount"
          ref="amountInput"
          :value="amount"
          inputmode="decimal"
          placeholder="0"
          aria-label="Amount in rupees"
          :aria-invalid="!!error || undefined"
          @input="onAmountInput"
          @blur="formatAmount"
          @keydown.enter="save"
        >
      </div>
      <p v-if="error" class="mf-field__msg is-error mf-addtxn__error" role="alert">{{ error }}</p>

      <p class="mf-addtxn__eyebrow">Category</p>
      <MfCategoryGrid v-model="category" :categories="categories" />

      <label class="mf-addtxn__label" for="mf-addtxn-note">
        Note <span class="mf-addtxn__optional">(optional)</span>
      </label>
      <input
        id="mf-addtxn-note"
        v-model="note"
        class="mf-input mf-addtxn__note"
        placeholder="e.g. Weekly groceries"
        @keydown.enter="save"
      >

      <MfButton size="lg" block class="mf-addtxn__save" @click="save">Save transaction</MfButton>
      <MfButton variant="ghost" block class="mf-addtxn__cancel" @click="close">Cancel</MfButton>
    </div>
  </div>
  </Transition>
</template>
