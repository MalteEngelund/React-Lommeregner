import { useReducer, useState } from 'react'
import style from './Calculator.module.scss'
import { calcReducer } from '../../reducers/calcReducer'





export function CalculatorUI() {



  const [state, dispatch] = useReducer(calcReducer, 0)
  const [input, setInput] = useState('')

  const handleAdd = (value: number) => dispatch({ type: 'ADD', testo: value})
  const handleSubtract = (value: number) => dispatch({ type: 'SUBTRACT', testo: value})
  const handleMultiply = (value: number) => dispatch({ type: 'MULTIPLY', testo: value})
  const handleDivide = (value: number) => dispatch({type: 'DIVIDE', testo: value})
  const handleReset = () => dispatch({ type: 'RESET'})

  return(

  
  <div className={style.calcContainer}>
    <h2>{input !== '' ? input : state}</h2>
    
    <div className={style.actionB}>


      <button onClick={() => {
        if (input !== '') {
          const value = Number(input)

        if (state === 0) {
          dispatch({ type: 'SET', testo: value })
        } else {
          handleAdd(value)
        }

        setInput('')
        }
      }}>+</button>


      <button onClick={() => {
        if (input !== '') {
          const value = Number(input)

          if(state === 0) {
            dispatch({ type: 'SET', testo: value })
          } else {
          handleSubtract(value)
          }
          setInput('')
      }
      }}>-</button>
      <button onClick={() => {
        if (input !== '') {
          const value = Number(input)
          if (state === 0) {
            dispatch({ type: 'SET', testo: value})
          } else {
          handleMultiply(Number(input))
          }
          setInput('')
      }
      }}>*</button>


      <button onClick={() => {
        if (input !== '') {
          const value = Number(input)
          if (state === 0) {
            dispatch({ type: 'SET', testo: value})
          } else {
          handleDivide(value)
          }
          setInput('')
      }
      }}>/</button>




      <button onClick={() => {
          handleReset()
          setInput('')
        }}
      >C</button>


    </div>
    <div className={style.calcNumbers}>
      <button onClick={() => setInput(input + 1)}>1</button>
      <button onClick={() => setInput(input + 2)}>2</button>
      <button onClick={() => setInput(input + 3)}>3</button>
      <button onClick={() => setInput(input + 4)}>4</button>
      <button onClick={() => setInput(input + 5)}>5</button>
      <button onClick={() => setInput(input + 6)}>6</button>
      <button onClick={() => setInput(input + 7)}>7</button>
      <button onClick={() => setInput(input + 8)}>8</button>
      <button onClick={() => setInput(input + 9)}>9</button>
      <button onClick={() => setInput(input + 0)}>0</button>
    </div>
  </div>
  )
}