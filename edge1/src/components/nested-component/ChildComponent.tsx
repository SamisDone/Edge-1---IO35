function ChildComponent() {
  return (
    <div style={{ marginLeft: '20px', padding: '10px', border: '1px solid gray' }}>
      <h5>This is a Child Component</h5>
      <p>Called and passed as a prop from HelloComponent</p>
    </div>
  )
}

export default ChildComponent
