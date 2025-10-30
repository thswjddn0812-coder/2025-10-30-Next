import Link from "next/link";

const Header = () => {
  return (
    <div className="h-20 border flex">
      <h1 className="text-5xl mr-[300px]">
        <Link href={"/"}>손위키</Link>
      </h1>
      <ul className="flex gap-10  w-[60%] justify-between">
        <Link href={"/introduction"}>소개</Link>
        <Link href={"/portfolio"}>포트폴리오</Link>
        <Link href={"/Historydetails"}>이력사항</Link>
      </ul>
    </div>
  );
};

export default Header;
