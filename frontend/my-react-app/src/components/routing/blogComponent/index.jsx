import {useEffect, useState} from "react"
import Blog from "../blog"   

const Routing = () => {
  const [value, setValue] = useState([])

  useEffect(() => {
    fetchedData()
  }, [])

  const fetchedData = async () => {
    const data = await fetch("https://apis.ccbp.in/blogs")
    const response = await data.json()
    setValue(response)
  }

  return (
    <div>
      {value.map(each => (
        <Blog blogDetails={each} key={each.id} />  
      ))}
    </div>
  )
}

export default Routing
