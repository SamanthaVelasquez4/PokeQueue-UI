"use client"

import { Skeleton } from "@/components/ui/skeleton"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function PokemonTypeSelector({ pokemonTypes, selectedType, onTypeChange, loading, maxRecords, onMaxRecordsChange }) {
  return (
    <div className="w-full flex items-center gap-4">
      {loading ? (
        <Skeleton className="h-10 w-full" />
      ) : (
        <>
          <Select value={selectedType} onValueChange={onTypeChange}>
            <SelectTrigger>
              <SelectValue placeholder="Select a Pokémon type" />
            </SelectTrigger>
            <SelectContent>
              {pokemonTypes.map((type) => (
                <SelectItem key={type.name} value={type.name}>
                  <span className="capitalize">{type.name}</span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <input
            type="number"
            min="1"
            value={maxRecords}
            onChange={e => onMaxRecordsChange(e.target.value)}
            placeholder="Cantidad"
            className="h-9 min-w-[8rem] px-3 border rounded-md text-sm"
          />
        </>
      )}
    </div>
  )
}