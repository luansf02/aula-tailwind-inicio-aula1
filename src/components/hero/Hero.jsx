import React from 'react'

function Hero() {
  return (
    <section
    id='home'
    className="flex flex-col items-center justify-center text-center bg-gray-100 py-20 px-6">

        {/*Titulo principal*/}
        <h2 className='text-4xl md:text-6x1 font-bold mb-6'>
            Bem vindo à <span className="text-blue-600">Minha empresa</span>
        </h2>
        {/*Texto de apoio*/}
        <p className='text-lg text-gray-700 mb-8 max-w-2xL'>
           Oferecemos solução inovadoras para seu negócio, garantindo tecnologia de ponto, rapidez e confiabilidade. 
        </p>

        {/*Botão de ação*/}
        <div className="flex gap-4">
            <a
            href="#sobre"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-700 transition">

             Saiba mais   
            </a>
            <a
            href="#contato"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-700 transition">

             Contato   
            </a>

        </div>
    </section>
  )
}

export default Hero