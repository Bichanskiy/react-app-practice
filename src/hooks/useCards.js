import {useMutation, useQuery, useQueryClient} from '@tanstack/react-query';
import {createCard, getAllCards, updateCardLocation} from "../service/CardService.js";

export const useCards = () => {
    return useQuery({
            queryKey: ["cards"],
            queryFn : getAllCards
        }
    )
}

export const useCreateCard = () => {
    const client = useQueryClient()

    return useMutation({
        mutationFn: ({title, weight}) => {
            return createCard(title, weight)
        }, onSuccess: () => {
            client.invalidateQueries({queryKey: ["cards"]})
        }
    })
}

export const useUpdateCardLocation = () => {
    const client = useQueryClient()

    return useMutation({
        mutationFn: ({id, newLocation}) => {
            return updateCardLocation(id, newLocation)
        }, onSuccess: () => {
            client.invalidateQueries(["cards"])
        }
    })
}
