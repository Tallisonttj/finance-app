

export const realFormated = (n:number) => {
    return Intl.NumberFormat('pt-BR', {
        style:'currency',
        currency:'BRL',
        currencyDisplay:'symbol'
    }).format(n)
}