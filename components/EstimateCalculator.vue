<template>
  <div class="bg-white bg-opacity-10 backdrop-blur-lg rounded-xl shadow-lg p-6 max-w-4xl mx-auto">
    <h2 class="text-2xl font-bold text-gray-200 mb-6 text-center">Калькулятор стоимости работ</h2>
    
    <form @submit.prevent="calculateTotal">
      <!-- Вид работ -->
      <div class="mb-6">
        <label class="block  text-sm font-medium text-gray-200 mb-2 ">Вид работ</label>
        <select 
          v-model="selectedService" 
          class="w-full  px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="" >Выберите вид работ</option>
          <option value="facade">Фасадные работы</option>
          <option value="thermo">Термоизоляция</option>
          <option value="roofing">Кровельные работы</option>
        </select>
      </div>
      
      <!-- Тип облицовки (для фасадных работ) -->
      <div v-if="selectedService === 'facade'" class="mb-6">
        <label class="block text-sm font-medium text-gray-700 mb-2">Тип облицовки</label>
        <select 
          v-model="selectedFacadeType" 
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="">Выберите тип облицовки</option>
          <optgroup label="Виниловый сайдинг">
            <option value="vinyl">Виниловый сайдинг (монтаж от 1200р/м²)</option>
          </optgroup>
          <optgroup label="Японские фиброцементные панели">
            <option value="fibro">KMEW (материал от 3000р/м²)</option>
          </optgroup>
          <optgroup label="Жидкие каменные краски">
            <option value="stone_paint">First (материал от 2300р/м², монтаж от 2000р/м²)</option>
          </optgroup>
          <optgroup label="Система АМК">
            <option value="amk">AMK (материал от 1100р/м², монтаж от 1500р/м²)</option>
          </optgroup>
          <optgroup label="Декоративная штукатурка">
            <option value="stucco">Короед (от 2000р/м²)</option>
          </optgroup>
          <optgroup label="Металический сайдинг">
            <option value="metal">Металический сайдинг (материал от 900р/м², монтаж от 1500р/м²)</option>
          </optgroup>
        </select>
      </div>
      
      <!-- Тип утепления (для термоизоляции) -->
      <div v-if="selectedService === 'thermo'" class="mb-6">
        <label class="block text-sm font-medium text-gray-700 mb-2">Тип термоизоляции</label>
        <select 
          v-model="selectedThermoType" 
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="">Выберите тип утепления</option>
          <option value="costune">COSTUNE (материал 1700р/м², монтаж от 1500р/м²)</option>
          <option value="mineral">Минвата (от 2000р/м²)</option>
        </select>
      </div>
      
      <!-- Тип кровли (для кровельных работ) -->
      <div v-if="selectedService === 'roofing'" class="mb-6">
        <label class="block text-sm font-medium text-gray-700 mb-2">Тип кровли</label>
        <select 
          v-model="selectedRoofType" 
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="">Выберите тип кровли</option>
          <option value="metal">Металлочерепица (2000р/м²)</option>
          <option value="profile">Профнастил (2000р/м²)</option>
          <option value="bitumen">Битумная черепица (2000р/м²)</option>
        </select>
      </div>
      
      <!-- Площадь -->
      <div class="mb-6">
        <label class="block text-sm font-medium text-gray-200 mb-2">Площадь поверхности (м²)</label>
        <input 
          type="number" 
          v-model.number="area" 
          placeholder="Введите площадь"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          :disabled="!selectedService"
        >
      </div>
      
      <!-- Кнопка расчета -->
      <div class="text-center">
        <button 
          type="submit"
          class="px-8 py-3 border-2 border-white rounded-lg text-white  hover:bg-white hover:text-gray-900 transition-colors font-medium text-lg disabled:opacity-50 disabled:cursor-not-allowed"
          :disabled="!canCalculate"
        >
          Рассчитать стоимость
        </button>
      </div>
    </form>
    
    <!-- Результат -->
    <div v-if="totalCost > 0" class="mt-8 bg-opacity-10 backdrop-blur-lg p-6 bg-green-50 rounded-lg border border-gray-200">
      <h3 class="text-xl font-bold text-gray-200 mb-4 text-center">Результат расчета</h3>
      
      <div class="space-y-2 mb-4">
        <div class="flex justify-between">
          <span>Площадь:</span>
          <span>{{ area }} м²</span>
        </div>
        
        <div class="flex justify-between">
          <span>Тип работ:</span>
          <span>{{ getServiceName(selectedService) }}</span>
        </div>
        
        <div class="flex justify-between">
          <span>Тип материала:</span>
          <span>{{ getMaterialName() }}</span>
        </div>
        
        <div class="flex justify-between">
          <span>Цена за м²:</span>
          <span>{{ pricePerSquareMeter.toLocaleString() }} ₽</span>
        </div>
      </div>
      
      <div class="border-t pt-2">
        <div class="flex justify-between items-center text-xl font-bold">
          <span>Итого:</span>
          <span class="text-gray-900">{{ totalCost.toLocaleString() }} ₽</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const selectedService = ref('')
const selectedFacadeType = ref('')
const selectedThermoType = ref('')
const selectedRoofType = ref('')
const area = ref(0)
const totalCost = ref(0)
const pricePerSquareMeter = ref(0)

const canCalculate = computed(() => {
  if (!selectedService.value || area.value <= 0) return false
  
  switch (selectedService.value) {
    case 'facade':
      return !!selectedFacadeType.value
    case 'thermo':
      return !!selectedThermoType.value
    case 'roofing':
      return !!selectedRoofType.value
    default:
      return false
  }
})

const calculateTotal = () => {
  if (!canCalculate.value) return
  
  let price = 0
  
  switch (selectedService.value) {
    case 'facade':
      price = getFacadePrice(selectedFacadeType.value)
      break
    case 'thermo':
      price = getThermoPrice(selectedThermoType.value)
      break
    case 'roofing':
      price = getRoofPrice(selectedRoofType.value)
      break
  }
  
  pricePerSquareMeter.value = price
  totalCost.value = price * area.value
}

const getFacadePrice = (type) => {
  const prices = {
    vinyl: 1200,           // монтаж
    fibro: 3000,           // материал
    stone_paint: 2000 + 2300, // монтаж + материал
    amk: 1500 + 1100,      // монтаж + материал
    stucco: 2000,          // монтаж
    metal: 1500 + 900      // монтаж + материал
  }
  return prices[type] || 0
}

const getThermoPrice = (type) => {
  const prices = {
    costune: 1500 + 1700,  // монтаж + материал
    mineral: 2000          // монтаж + материал
  }
  return prices[type] || 0
}

const getRoofPrice = (type) => {
  const prices = {
    metal: 2000,
    profile: 2000,
    bitumen: 2000
  }
  return prices[type] || 0
}

const getServiceName = (service) => {
  const names = {
    facade: 'Фасадные работы',
    thermo: 'Термоизоляция',
    roofing: 'Кровельные работы'
  }
  return names[service] || ''
}

const getMaterialName = () => {
  if (selectedService.value === 'facade') {
    const names = {
      vinyl: 'Виниловый сайдинг (монтаж)',
      fibro: 'Японские фиброцементные панели KMEW',
      stone_paint: 'Жидкие каменные краски First',
      amk: 'Система АМК для фасада',
      stucco: 'Декоративная штукатурка короед',
      metal: 'Металический сайдинг'
    }
    return names[selectedFacadeType.value] || ''
  }
  
  if (selectedService.value === 'thermo') {
    const names = {
      costune: 'Термоизоляционные панели COSTUNE',
      mineral: 'Тепление фасадов минватой'
    }
    return names[selectedThermoType.value] || ''
  }
  
  if (selectedService.value === 'roofing') {
    const names = {
      metal: 'Металлочерепица',
      profile: 'Профнастил',
      bitumen: 'Битумная черепица'
    }
    return names[selectedRoofType.value] || ''
  }
  
  return ''
}
</script>