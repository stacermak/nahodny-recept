import { Recipe, MealType } from '../types';

export const initialRecipes: Recipe[] = [
    {
        id: '1',
        title: 'Klasické Boloňské Špagety',
        description: 'Bohatá a chutná masová omáčka podávaná na špagetách.',
        prepTime: 90,
        mealType: MealType.Večeře,
        ingredients: ['500g mletého hovězího', '1 cibule, nasekaná', '2 stroužky česneku, nasekané', '1 plechovka (800g) drcených rajčat', '1 plechovka (150g) rajčatového protlaku', '1/2 hrnku červeného vína', '1 lžička sušeného oregana', '500g špaget', 'Sůl a pepř podle chuti'],
        instructions: ['Ve velkém hrnci opečte mleté hovězí na středním ohni, dokud nezhnědne. Slijte přebytečný tuk.', 'Přidejte cibuli a česnek a vařte, dokud nezměknou.', 'Vmíchejte drcená rajčata, rajčatový protlak, červené víno a oregano. Osolte a opepřete.', 'Přiveďte k varu, poté snižte teplotu a nechte vařit alespoň 1 hodinu.', 'Uvařte špagety podle návodu na obalu. Podávejte omáčku přelitou přes těstoviny.'],
        imageUrl: 'https://picsum.photos/seed/bolognese/600/400'
    },
    {
        id: '2',
        title: 'Avokádový Toast s Vejcem',
        description: 'Jednoduchá, výživná a lahodná snídaně.',
        prepTime: 10,
        mealType: MealType.Snídaně,
        ingredients: ['2 plátky celozrnného chleba', '1 zralé avokádo', '2 velká vejce', '1 lžíce citronové šťávy', 'Vločky červené papriky, sůl a pepř podle chuti'],
        instructions: ['Opečte plátky chleba podle své chuti.', 'Rozmačkejte avokádo s citronovou šťávou, solí a pepřem.', 'Usmažte nebo uvařte vejce podle své preference.', 'Rozetřete rozmačkané avokádo na toasty, navrch položte vejce a posypte vločkami červené papriky.'],
        imageUrl: 'https://picsum.photos/seed/avocado/600/400'
    },
     {
        id: '3',
        title: 'Kuřecí Caesar Salát',
        description: 'Klasický salát s grilovaným kuřecím masem, římským salátem, krutony a Caesar dresinkem.',
        prepTime: 25,
        mealType: MealType.Oběd,
        ingredients: ['500g kuřecích prsou bez kůže a kostí', '1 hlávka římského salátu, nasekaná', '1 hrnek krutonů', '1/2 hrnku strouhaného parmazánu', 'Caesar dresink'],
        instructions: ['Osolte a opepřete kuřecí prsa a grilujte, dokud nejsou propečená. Nechte odpočinout a poté nakrájte na plátky.', 'Ve velké míse smíchejte nasekaný římský salát, krutony a parmazán.', 'Přidejte nakrájené kuře a přelijte Caesar dresinkem. Promíchejte a ihned podávejte.'],
        imageUrl: 'https://picsum.photos/seed/salad/600/400'
    }
];
