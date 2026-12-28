import Confete from "./confete";

async function getTotalConteudos() {
  try {
    const response = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1",
      { next: { revalidate: 60 }, signal: AbortSignal.timeout(5000) },
    );
    if (!response.ok) return null;

    const total = response.headers.get("x-pagination-total-rows");
    return total && Number(total).toLocaleString("pt-BR");
  } catch {
    return null;
  }
}

export default async function Home() {
  const total = await getTotalConteudos();

  return (
    <main
      style={{
        maxWidth: "40rem",
        margin: "0 auto",
        padding: "4rem 1rem",
        textAlign: "center",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <Confete />
      <h1>Home quebrada de proposito</h1>
      <p>
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto
      </p>
      <p>
        {total
          ? `${total} conteúdos publicados no TabNews`
          : "Não foi possível carregar o total de conteúdos agora."}
      </p>
      <a href="https://www.tabnews.com.br">Visitar o site oficial</a>
    </main>
  );
}
