"use client"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search } from "lucide-react"

interface CitySearchProps {
  onSearch: (city: string) => void
  loading?: boolean
}

const AVAILABLE_CITIES = ["Jakarta", "London", "Tokyo", "New York", "Paris", "Sydney", "Singapore", "Bangkok"]

export function CitySearch({ onSearch, loading = false }: CitySearchProps) {
  const [selectedCity, setSelectedCity] = useState("")

  const handleCitySelect = (city: string) => {
    setSelectedCity(city)
    onSearch(city)
  }

  return (
    <div className="flex gap-2 w-full max-w-md mx-auto">
      <Select value={selectedCity} onValueChange={handleCitySelect} disabled={loading}>
        <SelectTrigger className="flex-1">
          <SelectValue placeholder="Pilih kota..." />
        </SelectTrigger>
        <SelectContent>
          {AVAILABLE_CITIES.map((city) => (
            <SelectItem key={city} value={city}>
              {city}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Button disabled={loading} variant="outline">
        <Search className="w-4 h-4" />
      </Button>
    </div>
  )
}
