import { computed } from "vue"

export function useAge() {
  const birthday = new Date('2005-05-21')
  const now = new Date()

  const age = computed(() => {
    let ageCalc = now.getFullYear() - birthday.getFullYear()
    const m = now.getMonth() - birthday.getMonth()
    if (m < 0 || (m === 0 && now.getDate() < birthday.getDate())) {
      ageCalc--
    }
    return ageCalc
  })

  return {
    age
  }
}
