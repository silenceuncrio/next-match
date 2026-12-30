import { Button } from "@heroui/react";
import { FaRegSmile } from "react-icons/fa";

export default function Home() {
  return (
    <div>
      <h1 className="text-3xl">Hello app!</h1>
      <Button>
        <FaRegSmile />
        Click me
      </Button>
    </div>
  );
}
