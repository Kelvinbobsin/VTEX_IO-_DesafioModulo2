// import type { Context } from '@vtex/api'
import { json } from 'co-body'

export async function findPokemon(ctx: any, next: () => Promise<any>) {
  try {
    const { id } = (await json(ctx.req)) as { id?: number | string }

    // Validação: id deve existir e ser número
    const idNumber = Number(id)
    if (!id || isNaN(idNumber)) {
      ctx.status = 400
      ctx.body = { error: 'O campo id é obrigatório no body' }
      return
    }

    // Chama a PokeAPI pelo client
    const pokemon = await ctx.clients.pokemon.getPokemonById(idNumber)

    if (pokemon.height < 15) {
      ctx.status = 200
      ctx.body = {
        id: pokemon.id,
        name: pokemon.name,
        height: pokemon.height,
        weight: pokemon.weight,
      }
    } else {
      ctx.status = 400
      ctx.body = { error: 'Pokémon muito alto, não permitido' }
    }
  } catch (error) {
    ctx.status = 500
    ctx.body = { error: 'Erro ao buscar Pokémon' }
  }

  await next()
}
