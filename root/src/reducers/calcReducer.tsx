
export type calcAction =
  | { type: 'ADD'; testo: number }
  | { type: 'SUBTRACT'; testo: number }
  | { type: 'MULTIPLY'; testo: number }
  | { type: 'DIVIDE'; testo: number }
  | { type: 'RESET' }
  | { type: 'SET', testo: number}


export function calcReducer(state: number, action: calcAction) {
  switch (action.type) {
    case 'ADD':
      return state + action.testo;


    case 'SUBTRACT':
      return state - action.testo;


    case 'MULTIPLY':
      return state * action.testo;


    case 'DIVIDE':
      return state / action.testo;


    case 'RESET':
      return 0

      case 'SET':
        return action.testo
      

    default:
      return state
  }
}