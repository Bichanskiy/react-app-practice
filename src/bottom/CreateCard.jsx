import {useState} from "react";
import {useCreateCard} from "../hooks/useCards.js";
import {AddButton, CreateCardBlock, Input} from "./CreateCardStyle.jsx";

export const CreateCard = () => {
    const [title, setTitle] = useState("");
    const [weight, setWeight] = useState("");

    const createCard = useCreateCard()

    const addCardButtonClick = () => {
        if (title.length <= 1 || weight.length < 1) {
            alert("Введите название и вес");
            return;
        }
        if (Number.isNaN(Number(weight))) {
            alert("Вес должен быть числом!")
            return;
        }
        createCard.mutate({title, weight});
        setTitle("");
        setWeight("");
    }

    return (
        <CreateCardBlock>
            <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Введите название"
            />
            <Input
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="Введите вес"
            />
            <AddButton onClick={addCardButtonClick}>
                Добавить карточку
            </AddButton>
        </CreateCardBlock>
    )
}