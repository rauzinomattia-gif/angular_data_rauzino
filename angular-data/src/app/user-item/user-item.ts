export class UserItem {
  name: string;          // <-- la proprietà name
  constructor() {
    this.name = 'Felipe';
    console.log('creato', this.name); // la imposta nel costruttore
  }
}
