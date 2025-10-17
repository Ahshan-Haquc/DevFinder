import Image from "next/image";
import SearchBox from "./components/home/SearchBox";

export default function Home() {
  return (
    <div className="flex justify-center">
      <SearchBox/>
    </div>
  );
}
