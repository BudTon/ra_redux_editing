import { UP_DATA, SET_USER_VALUE } from "./actions"
// import { useDispatch } from "react-redux"

const upData = (subArray) => {
  // const dispatch = useDispatch();
  // // console.log(number, ' - number');
  // console.log(subArray);
  // dispatch({
    // type: SET_USER_VALUE,
    // payload: subArray[1].item,
  // })
  return {
    type: UP_DATA,
    payload: subArray,
  }
}

export default upData;