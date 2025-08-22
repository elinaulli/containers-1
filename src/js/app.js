export default class Team {
    constructor() {
        this.members = new Set();
    }
    add(name) {
      this.members.forEach((item) =>{
        if(item === name){
          throw new Error('Такой персонаж уже есть');
        }       
      });
        this.members.add(name);
    }
    addAll(...names) {
      names.forEach((item) =>{
        this.members.add(item);
      });
    }
    toArray(){
      return Array.from(this.members);
    }
}