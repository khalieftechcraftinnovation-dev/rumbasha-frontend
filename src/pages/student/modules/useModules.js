import useFetch from '@/hooks/useFetch'
import { loadModules } from '@/shared/student/modules'

/** Semua modul siswa dari backend (sudah terfilter jenjang akun, urut kurikulum). */
export default function useModules() {
  const { data, loading, error, refetch } = useFetch(loadModules, [])
  return {
    modules: data?.modules ?? [],
    access: data?.access ?? null,
    loading,
    error,
    refetch
  }
}
