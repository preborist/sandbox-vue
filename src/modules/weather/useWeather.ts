import { computed, ref } from 'vue'
import { useMutation } from '@tanstack/vue-query'

import { geocodingApi, weatherApi } from '@/apis'
import toast from '@/lib/toast'
import { getAxiosErrorMessage } from '@/lib/utils/func'
import * as Types from '@/types'

interface WeatherData {
  temperature: number
  windspeed: number
  winddirection: number
  time: string
  city: string
  units: Types.GetByCoordinatesResponse['current_weather_units']
}

interface UseWeatherResult {
  weather: import('vue').Ref<WeatherData | null>
  loading: import('vue').ComputedRef<boolean>
  fetchWeatherByCoords: (latitude: number, longitude: number, city?: string) => Promise<void>
  handleSearch: (city: string) => Promise<void>
  handleGeoLocation: () => void
  clearWeather: () => void
}

export const useWeather = (): UseWeatherResult => {
  const weather = ref<WeatherData | null>(null)

  // Mutations
  const getByCoordinatesMt = useMutation({ mutationFn: weatherApi.getByCoordinates })
  const getByCityNameMt = useMutation({ mutationFn: geocodingApi.getByCityName })

  const loading = computed(
    () => getByCoordinatesMt.isPending.value || getByCityNameMt.isPending.value,
  )

  const clearWeather = () => {
    if (weather.value) weather.value = null
  }

  // 1. Fetch weather by coordinates
  const fetchWeatherByCoords = async (
    latitude: number,
    longitude: number,
    city: string = 'Current location',
  ): Promise<void> => {
    clearWeather() // Clear to show loading
    try {
      const response = await getByCoordinatesMt.mutateAsync({
        latitude,
        longitude,
        current_weather: true,
      })

      const {
        current_weather: { temperature, windspeed, winddirection, time },
        current_weather_units,
      } = response

      weather.value = {
        temperature,
        windspeed,
        winddirection,
        time,
        units: current_weather_units,
        city,
      }
    } catch (error) {
      toast.error(getAxiosErrorMessage(error) || 'Error fetching weather data')
    }
  }

  // 2. Search city and fetch weather (Geocoding)
  const handleSearch = async (city: string): Promise<void> => {
    if (!city.trim()) return

    try {
      const response = await getByCityNameMt.mutateAsync(city)
      const { results } = response

      if (!results || results.length === 0) {
        clearWeather()
        toast.error('City not found')
        return
      }

      const { latitude, longitude, name } = results[0]!
      await fetchWeatherByCoords(latitude, longitude, name)
    } catch (error) {
      toast.error(getAxiosErrorMessage(error) || 'Error searching city')
    }
  }

  // 3. Browser geolocation
  const handleGeoLocation = () => {
    if (!navigator.geolocation) {
      toast.error('Geolocation is not supported by your browser')
      return
    }
    clearWeather() // Clear to show loading

    navigator.geolocation.getCurrentPosition(
      (position) => {
        fetchWeatherByCoords(
          position.coords.latitude,
          position.coords.longitude,
          'Current location',
        )
      },
      () => toast.error('Geolocation access denied'),
      { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 },
    )
  }

  return { weather, loading, fetchWeatherByCoords, handleSearch, handleGeoLocation, clearWeather }
}
