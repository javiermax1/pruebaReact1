import './style.css'
function Title(props) {
  console.log(props)
  return (
    <>
      <h1>{props.title}</h1>
      <h2>{props.subtitle}</h2>
    </>
  )
}
export default Title
