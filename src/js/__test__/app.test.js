import Team from "../app.js"; 

test('checking padding a new character', ()=> {
    const newTeam = new Team();
    newTeam.add('daemon');
    expect(newTeam.toArray()).toEqual(['daemon']);
});

test('re-adding a new character', () => {
    const newTeam = new Team();
    newTeam.add('daemon');
    expect(()=> newTeam.add('daemon')).toThrow('Такой персонаж уже есть')
});

test('adding multiple characters', () => {
    const newTeam = new Team();
    newTeam.addAll('zombie', 'magician', 'undead');
    expect(newTeam.toArray()).toEqual(['zombie', 'magician', 'undead'])
});
