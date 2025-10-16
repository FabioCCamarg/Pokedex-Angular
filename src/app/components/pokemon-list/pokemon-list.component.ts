import { Component } from '@angular/core';

@Component({
  selector: 'app-pokemon-list',
  standalone: false,
  templateUrl: './pokemon-list.component.html',
  styleUrl: './pokemon-list.component.sass'
})
export class PokemonListComponent {
  pokemons: string[] = ['Bulbasaur', 'Ivysaur', 'Venosaur', 'Charmander', ];
}
