import NestedComponent from "./nested-component/NestedComponent"

function HelloComponent() {
  return (
    <div>
        <h1>Hello, People</h1>
        <NestedComponent />
    </div>
  )
}

export default HelloComponent