function Navbar(){
    return(
        <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center shadow-md">
            {/*Logo da empresa*/}
            <h1 className="text-1 font-bold"></h1>
            {/*Links do menu de navegação*/}
            <ul className="flex gap-6">
                <li><a href="#home" className="hover:text-gray-200">Home</a></li>
                <li><a href="#sobre" className="hover:text-gray-200">Sobre</a></li>
                <li><a href="#contato" className="hover:text-gray-200">Contato</a></li>

            </ul>
        </nav>

    )
}

export default Navbar