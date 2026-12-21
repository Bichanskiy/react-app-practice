import {Card} from "../model/Card.js";

const CARD_KEY = "cards"
export const getAllCards = () => {
    let cards = localStorage.getItem(CARD_KEY)
    if (cards == null) {
        return [] // получаем JSON строку, возвращем путой массив если она пустая
    }
    else {
        return JSON.parse(cards)
    }
}

export const createCard = (title, weight) => {
    let cardList = getAllCards()
    let card = new Card(title, weight)
    let newList = cardList.concat(card)
    localStorage.setItem(CARD_KEY, JSON.stringify(newList))
}

export const updateCardLocation = (id, newLocation) => {
    let cards = getAllCards()
    for (let i = 0; i < cards.length; i++) {
        if (cards[i].id !== id){
            continue
        }
        else {
            cards[i].location = newLocation
        }
    }
    localStorage.setItem(CARD_KEY, JSON.stringify(cards))
}