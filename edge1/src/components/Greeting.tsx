import type { ReactNode } from 'react';

interface GreetingProps {
  name: string;
  age: number;
  children?: ReactNode;
}

function Greeting(props: GreetingProps) {
  return (
    <div>
      <h2>Hello, {props.name}!</h2>
      <p>Age: {props.age}</p>
      {props.children && (
        <div>
          {props.children}
        </div>
      )}
    </div>
  );
}

export default Greeting;
