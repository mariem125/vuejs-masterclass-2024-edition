export const usePgeStore = defineStore('page-store', () => {
  const pageData = ref({
    title: '',
  })

  return {
    pageData,
  }
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(usePgeStore, import.meta.hot))
}
