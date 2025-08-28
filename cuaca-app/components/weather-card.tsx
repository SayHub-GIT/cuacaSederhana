import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Cloud, Sun, CloudRain, CloudSnow, Wind, Droplets } from "lucide-react"

interface WeatherData {
  current: {
    temperature_2m: number
    relative_humidity_2m: number
    wind_speed_10m: number
    weather_code: number
  }
  current_units: {
    temperature_2m: string
    relative_humidity_2m: string
    wind_speed_10m: string
  }
}

interface WeatherCardProps {
  data: WeatherData
  city: string
  isCelsius: boolean
  isCompact?: boolean
}

const getWeatherIcon = (weatherCode: number) => {
  if (weatherCode === 0) return <Sun className="w-8 h-8 text-yellow-500" />
  if (weatherCode <= 3) return <Cloud className="w-8 h-8 text-gray-500" />
  if (weatherCode >= 51 && weatherCode <= 67) return <CloudRain className="w-8 h-8 text-blue-500" />
  if (weatherCode >= 71 && weatherCode <= 77) return <CloudSnow className="w-8 h-8 text-blue-200" />
  return <Cloud className="w-8 h-8 text-gray-500" />
}

const getWeatherDescription = (weatherCode: number) => {
  if (weatherCode === 0) return "Cerah"
  if (weatherCode === 1) return "Sebagian berawan"
  if (weatherCode === 2) return "Berawan sebagian"
  if (weatherCode === 3) return "Berawan"
  if (weatherCode >= 51 && weatherCode <= 55) return "Gerimis"
  if (weatherCode >= 56 && weatherCode <= 57) return "Gerimis beku"
  if (weatherCode >= 61 && weatherCode <= 65) return "Hujan"
  if (weatherCode >= 66 && weatherCode <= 67) return "Hujan beku"
  if (weatherCode >= 71 && weatherCode <= 75) return "Salju"
  if (weatherCode >= 77) return "Salju butiran"
  return "Tidak diketahui"
}

const convertTemp = (temp: number, toCelsius: boolean) => {
  if (toCelsius) {
    return Math.round(temp) // Already in Celsius
  } else {
    return Math.round((temp * 9) / 5 + 32) // Celsius to Fahrenheit
  }
}

export function WeatherCard({ data, city, isCelsius, isCompact = false }: WeatherCardProps) {
  const temp = convertTemp(data.current.temperature_2m, isCelsius)
  const unit = isCelsius ? "°C" : "°F"

  if (isCompact) {
    return (
      <Card className="w-full">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-lg">{city}</h3>
              <p className="text-2xl font-bold">
                {temp}
                {unit}
              </p>
            </div>
            <div className="text-right">
              {getWeatherIcon(data.current.weather_code)}
              <p className="text-sm text-muted-foreground capitalize mt-1">
                {getWeatherDescription(data.current.weather_code)}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl">{city}</CardTitle>
        <div className="flex items-center justify-center gap-4 mt-4">
          {getWeatherIcon(data.current.weather_code)}
          <div>
            <p className="text-4xl font-bold">
              {temp}
              {unit}
            </p>
          </div>
        </div>
        <Badge variant="secondary" className="mt-2 capitalize">
          {getWeatherDescription(data.current.weather_code)}
        </Badge>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2">
            <Wind className="w-4 h-4 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">Angin</p>
              <p className="font-semibold">
                {data.current.wind_speed_10m} {data.current_units.wind_speed_10m}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Droplets className="w-4 h-4 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">Kelembaban</p>
              <p className="font-semibold">
                {data.current.relative_humidity_2m}
                {data.current_units.relative_humidity_2m}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
