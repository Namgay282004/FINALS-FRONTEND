import { Star, Users } from "lucide-react"

interface Ground {
  id: string
  name: string
  college: string
  location: string
  image: string
  rating: number
  reviews: number
  amenities: string[]
  available: boolean
}

export default function GroundCard({ ground }: { ground: Ground }) {
  return (
    <div className="bg-white rounded-xl overflow-hidden hover:shadow-lg transition">
      <div className="relative">
        <img src={ground.image || "/placeholder.svg"} alt={ground.name} className="w-full h-48 object-cover" />
        {!ground.available && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="text-white font-semibold">Currently Unavailable</span>
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="text-lg font-semibold text-foreground mb-1">{ground.name}</h3>
        <p className="text-sm text-muted-foreground mb-3">{ground.college}</p>

        <div className="flex items-center gap-2 mb-4">
          <Star className="w-4 h-4 fill-primary text-primary" />
          <span className="font-semibold text-foreground">{ground.rating}</span>
          <span className="text-sm text-muted-foreground">({ground.reviews})</span>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Capacity: 22 players</p>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground">
            <Users className="w-4 h-4" />
            <span className="text-sm">22</span>
          </div>
        </div>
      </div>
    </div>
  )
}
