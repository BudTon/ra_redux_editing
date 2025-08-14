import { CHANGE_DATA } from "./actions"

const changeData = (userId) => {
  return {
    type: CHANGE_DATA,
    payload: userId,
  }
}

export default changeData;