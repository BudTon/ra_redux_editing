import { NEW_DATA } from "./actions"

const newData = (number) => {
  // console.log(number, ' - number');
  
  return {
    type: NEW_DATA,
    payload: number,    
  }
}

export default newData;