

//FUNÇÃO PRINCIPAL DO REACT QUE COMPILA A PÁGINA
function App() {

  return (
    //CONTAINER PRINCIPAL DA APLICAÇÃO 
    <>
      <div className="flex flex-col min-h-screen">
        {/*Barra de navegação no topo*/}
        <NavBar/>

        {/*Conteúdo principal(main) flex-grow faz ocupar o espaço entre o navbar e footer*/ }
        <main className="flex-grow"></main>
        <Hero/>
        {/*Rodapé no final da página*/}
        <Footer/>
      </div>
    </>
  )
}

export default App
