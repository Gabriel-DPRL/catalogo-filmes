export default function Selo({ lancamento }){
    if(!lancamento) return null;

    return <span className="filme-selo">Lancamento</span>
}