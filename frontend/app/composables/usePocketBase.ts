import PocketBase from 'pocketbase'

let pb: PocketBase | null = null

export const usePocketBase = () => {
  const config = useRuntimeConfig()
  
  if (!pb) {
    pb = new PocketBase(config.public.pocketbaseUrl)
    pb.autoCancellation(false)
  }
  
  return pb
}

export const useAuth = () => {
  const pb = usePocketBase()
  
  const user = computed(() => pb.authStore.record)
  const isAuthenticated = computed(() => pb.authStore.isValid)
  
  const login = async (email: string, password: string) => {
    try {
      const authData = await pb.collection('users').authWithPassword(email, password)
      return { success: true, user: authData.record }
    } catch {
      return { success: false, error: 'Login fehlgeschlagen' }
    }
  }
  
  const logout = () => {
    pb.authStore.clear()
  }
  
  return {
    user,
    isAuthenticated,
    login,
    logout
  }
}
