import ImagemLogin from "../../assets/img/ChatGPT Image 18 de abr. de 2026, 20_12_12 (1).png"

export default function Login(){
    return(
        <main className="w-[100%] flex justify-center h-[100vh] items-center bg-gradient-to-r from-[#6A1CF6] to-[#AC8EFF]">
        
        <article className="w-[700%] flex justify-center items-center">
            <section className="w-[50%]"><img src={ImagemLogin} alt="Carrinho de compra encima de note book" className="w-164 h-[80vh]"/></section>
          <section className="w-[30%] h-[60vh] border-2 border-[#ffffff8e] rounded-4xl bg-[#c7c6c649] text-left flex flex-col">
            <div>
                <form action="submiti" className="flex flex-col justify-center items-center">
                <label htmlFor="email" className="font-bold text-2xl ">Email</label>
                <div>

                <   input type="email" placeholder="Email" className="h-[5vh] border-b-2 border-[#5c005f]"/>
                </div>

                <button type="submit" className="w-[40%] h-[3vh] bg-[#65058b]">Acessar Eccomerce</button>
                </form>
            </div>
            </section>
        </article>
          

        </main>
    )
}