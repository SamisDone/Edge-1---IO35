import HookUseState from "./HookUseState"
import NestedComponent from "./nested-component/NestedComponent"

function HelloComponent() {
  return (
    <div>
        <h1>Hello, People</h1>
        <NestedComponent />
        <HookUseState />
    </div>
  )
}

export default HelloComponent