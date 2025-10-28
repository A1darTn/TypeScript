// TODO: write your code here
export class Product {
    constructor(
        public name: string,
        public price: number
    ) {}
}

export class Cart {
    private items: Product[] = [];

    addItem(item: Product): void {
        this.items.push(item);
        console.log(`Товар "${item}" добавлен в корзину`);
    }

    getItems(): Product[] {
        return this.items;
    }
}

export class Movie extends Product {
    constructor(
        name: string,
        price: number,
        public originalTitle: string,
        public format: string,
        public year: number,
        public country: string,
        public slogan: string,
        public genre: string,
        public duration: string
    ) {
        super(name, price)
    }

    displayInfo(): void {
        console.log(`\n${this.name}`);
        console.log(`${this.format}`);
        console.log(`${this.originalTitle}\n`);
        
        console.log(`| год    | ${this.year}    |`);
        console.log(`| страна    | ${this.country}    |`);
        console.log(`| слоган    | ${this.slogan}    |`);
        console.log(`| жанр    | ${this.genre}    |`);
        console.log(`| время    | 💬 ${this.duration}    |`);
    }
}