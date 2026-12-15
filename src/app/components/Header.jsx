import Image from "next/image";
import Link from "next/link";
export default function Header() {
    return (
        <header className="">
            <div className="">
                <Link Link href="/" className="" >
                    <Image
                        src="/img/logo.svg"
                        alt="Logo"
                        width={120}
                        height={40}
                    />
                </Link>
            </div>
        </header>
    );
}
