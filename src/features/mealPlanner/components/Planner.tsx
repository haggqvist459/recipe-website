import { useEffect, useState } from "react"
import { Heading, IconButton, LoadingComponent } from "@/components/ui"
import { fetchMainIngredients, fetchCuisines } from "@/integrations/supabase/services"
import { setFilterList } from "@/features/filters"
import { handleError } from "@/errorHandling"
import { ButtonRow } from "@/features/filters"
import { useAppDispatch, useAppSelector } from "@/integrations/redux"
import { FilterOptionType } from "@/shared/types"
import { useNotification } from "@/contexts"
import { CircleMinus } from "@/components/icons"


const Planner = () => {

  const { showToast } = useNotification()
  const dispatch = useAppDispatch()
  const mainIngredientFilters = useAppSelector(state => state.filters.mainIngredientFilters)
  const cuisineFilters = useAppSelector(state => state.filters.cuisineFilters)

  const [plannerSetting, setPlannerSetting] = useState<'random' | 'custom'>('random')
  const [selectedMainIngredientFilters, setSelectedMainIngredientFilters] = useState<FilterOptionType[]>([])
  const [selectedCuisineFilters, setSelectedCuisineFilters] = useState<FilterOptionType[]>([])
  const [loading, setLoading] = useState(false)
  const [days, setDays] = useState(0)
  const [servings, setServing] = useState(0)

  useEffect(() => {

    const loadFilters = async () => {
      setLoading(true)
      try {
        const [typesResult, cuisinesResult] = await Promise.all([
          fetchMainIngredients(),
          fetchCuisines(),
        ])

        dispatch(setFilterList({ filterCategory: "mainIngredients", list: typesResult }))
        dispatch(setFilterList({ filterCategory: "cuisines", list: cuisinesResult }))

      } catch (error) {
        showToast(handleError(error), 'error')
      } finally {
        setLoading(false)
      }

    }

    if (mainIngredientFilters.length === 0 || cuisineFilters.length === 0) {
      loadFilters()
    }

  }, [])

  if (loading) return (
    <div className="w-full bg-marblewhite min-h-[80dvh] pt-5 px-5">
      <LoadingComponent />
    </div>)

  return (
    <div className="w-full space-y-5 bg-marblewhite min-h-[80dvh] overflow-y-auto pt-5 px-5">
      <Heading title="Meal Planning" headingType="main-heading" />
      <div className="flex justify-center items-center mt-5">Under construction</div>
    </div>
  )
}

export default Planner
