import PropTypes from 'prop-types'
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from 'react'

import { boxService } from '../services/boxService'

const initialState = {
  boxes: [],
  status: 'idle',
}

const boxReducer = (state, action) => {
  switch (action.type) {
    case 'LOAD_START':
      return { ...state, status: 'loading', error: undefined }
    case 'LOAD_SUCCESS':
      return { boxes: action.payload, status: 'ready' }
    case 'LOAD_ERROR':
      return { ...state, status: 'error', error: action.payload }
    case 'SAVE_START':
      return { ...state, status: 'saving', error: undefined }
    case 'SAVE_SUCCESS':
      return {
        boxes: [...state.boxes, action.payload],
        status: 'ready',
        error: undefined,
      }
    case 'SAVE_ERROR':
      return { ...state, status: 'error', error: action.payload }
    default:
      return state
  }
}

const BoxContext = createContext(undefined)

export const BoxProvider = ({ children }) => {
  const [state, dispatch] = useReducer(boxReducer, initialState)

  useEffect(() => {
    let mounted = true
    const load = async () => {
      dispatch({ type: 'LOAD_START' })
      try {
        const data = await boxService.fetchBoxes()
        if (mounted) {
          dispatch({ type: 'LOAD_SUCCESS', payload: data })
        }
      } catch (error) {
        if (mounted) {
          dispatch({
            type: 'LOAD_ERROR',
            payload: error instanceof Error ? error.message : 'Unknown error',
          })
        }
      }
    }

    load()
    return () => {
      mounted = false
    }
  }, [])

  const saveBox = useCallback(async (payload) => {
    dispatch({ type: 'SAVE_START' })
    try {
      const record = await boxService.saveBox(payload)
      dispatch({ type: 'SAVE_SUCCESS', payload: record })
    } catch (error) {
      dispatch({
        type: 'SAVE_ERROR',
        payload: error instanceof Error ? error.message : 'Unknown error',
      })
      throw error
    }
  }, [])

  const value = useMemo(
    () => ({
      boxes: state.boxes,
      status: state.status,
      error: state.error,
      isLoading: state.status === 'loading',
      isSaving: state.status === 'saving',
      saveBox,
    }),
    [state.boxes, state.error, state.status, saveBox],
  )

  return <BoxContext.Provider value={value}>{children}</BoxContext.Provider>
}

export const useBoxes = () => {
  const context = useContext(BoxContext)
  if (!context) {
    throw new Error('useBoxes must be used within a BoxProvider')
  }
  return context
}

BoxProvider.propTypes = {
  children: PropTypes.node.isRequired,
}

