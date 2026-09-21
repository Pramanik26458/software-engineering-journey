import React,{createContext} from 'react'
export const PostContextData = createContext()  

const PostContext = (props) => {
  const postData ="basak"
  return (
    <PostContextData.Provider value={postData}>
      {props.children}
    
    </PostContextData.Provider>

  )
}

export default PostContext