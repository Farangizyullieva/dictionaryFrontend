import NavbarLink from "./navlinkComponent";

export default function Header() {
    return <>
        <div className="flex justify-center bg-[#FFFFFF]  w-full h-19 rounded-lg gap-5">
            <div className="flex items-center gap-5 text-[5E677A] ">
                <NavbarLink to="/home">Home</NavbarLink>
                <NavbarLink to="/dictionary">Dictionary</NavbarLink>
                <NavbarLink to="/categories">Categories</NavbarLink>
                <NavbarLink to="/vocabulary">My vocabulary</NavbarLink>
                <NavbarLink to="/games">Games</NavbarLink>
                <NavbarLink to="/about">About</NavbarLink>

            </div>





        </div>






    </>
}