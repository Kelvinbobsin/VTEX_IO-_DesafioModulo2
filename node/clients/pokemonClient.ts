import { ExternalClient, InstanceOptions, IOContext } from '@vtex/api'

export default class PokemonClient extends ExternalClient {
  constructor(context: IOContext, options?: InstanceOptions) {
    super('https://pokeapi.co/api/v2', context, options)
  }

  public async getPokemonById(id: number): Promise<any> {
    return this.http.get(`/pokemon/${id}`)
  }
}
