import React from "react";

interface GreetingProps {
  message: string;
}

const Greeting: React.FC<GreetingProps> = ({ message }) => {
  return <p>{message}</p>;
};

export default Greeting;
