// product.test.ts
import { Product, Cart, Movie } from "../app";


describe('Product', () => {
  test('should create a product with name and price', () => {
    const product = new Product('Test Product', 100);
    
    expect(product.name).toBe('Test Product');
    expect(product.price).toBe(100);
  });
});

describe('Cart', () => {
  let cart: Cart;

  beforeEach(() => {
    cart = new Cart();
  });

  test('should be initialized with empty items', () => {
    expect(cart.getItems()).toEqual([]);
    expect(cart.getItems()).toHaveLength(0);
  });

  test('should add item to cart', () => {
    const product = new Product('Test Product', 100);
    
    cart.addItem(product);
    
    const items = cart.getItems();
    expect(items).toHaveLength(1);
    expect(items[0]).toBe(product);
    expect(items[0].name).toBe('Test Product');
    expect(items[0].price).toBe(100);
  });

  test('should add multiple items to cart', () => {
    const product1 = new Product('Product 1', 100);
    const product2 = new Product('Product 2', 200);
    
    cart.addItem(product1);
    cart.addItem(product2);
    
    const items = cart.getItems();
    expect(items).toHaveLength(2);
    expect(items[0]).toBe(product1);
    expect(items[1]).toBe(product2);
  });

  test('should return items by reference, not copy', () => {
    const product = new Product('Test Product', 100);
    cart.addItem(product);
    
    const items = cart.getItems();
    items.push(new Product('Another Product', 300));
    
    // Original cart items should be modified since we got reference
    expect(cart.getItems()).toHaveLength(2);
  });
});

describe('Movie', () => {
  test('should create a movie with all properties', () => {
    const movie = new Movie(
      'Интерстеллар',
      500,
      'Interstellar',
      'Blu-ray',
      2014,
      'США, Великобритания',
      'Следующее поколение найдёт свой путь',
      'фантастика, драма, приключения',
      '169 мин. / 02:49'
    );

    // Inherited from Product
    expect(movie.name).toBe('Интерстеллар');
    expect(movie.price).toBe(500);
    
    // Movie specific properties
    expect(movie.originalTitle).toBe('Interstellar');
    expect(movie.format).toBe('Blu-ray');
    expect(movie.year).toBe(2014);
    expect(movie.country).toBe('США, Великобритания');
    expect(movie.slogan).toBe('Следующее поколение найдёт свой путь');
    expect(movie.genre).toBe('фантастика, драма, приключения');
    expect(movie.duration).toBe('169 мин. / 02:49');
  });

  test('should be instance of both Movie and Product', () => {
    const movie = new Movie(
      'Тест фильм',
      100,
      'Test Movie',
      'DVD',
      2020,
      'Россия',
      'Тестовый слоган',
      'комедия',
      '120 мин.'
    );

    expect(movie).toBeInstanceOf(Movie);
    expect(movie).toBeInstanceOf(Product);
  });

  test('should call displayInfo without errors', () => {
    const movie = new Movie(
      'Тест фильм',
      100,
      'Test Movie',
      'DVD',
      2020,
      'Россия',
      'Тестовый слоган',
      'комедия',
      '120 мин.'
    );

    // Mock console.log to test if it's called
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation();
    
    movie.displayInfo();
    
    // Check that console.log was called multiple times
    expect(consoleSpy).toHaveBeenCalled();
    
    // Restore original console.log
    consoleSpy.mockRestore();
  });

  test('displayInfo should output correct information', () => {
    const movie = new Movie(
      'Крепкий орешек',
      350,
      'Die Hard',
      '4K UHD',
      1988,
      'США',
      'Полицейский против террористов',
      'боевик, триллер',
      '132 мин. / 02:12'
    );

    const consoleSpy = jest.spyOn(console, 'log').mockImplementation();
    
    movie.displayInfo();
    
    // Check that specific information is logged
    expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining('Крепкий орешек'));
    expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining('4K UHD'));
    expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining('Die Hard'));
    expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining('1988'));
    expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining('США'));
    expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining('Полицейский против террористов'));
    expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining('боевик, триллер'));
    expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining('132 мин. / 02:12'));
    
    consoleSpy.mockRestore();
  });
});

describe('Integration tests', () => {
  test('should add Movie to Cart', () => {
    const cart = new Cart();
    const movie = new Movie(
      'Начало',
      400,
      'Inception',
      'Blu-ray',
      2010,
      'США, Великобритания',
      'Твой разум - место преступления',
      'фантастика, боевик, триллер',
      '148 мин. / 02:28'
    );

    cart.addItem(movie);
    
    const items = cart.getItems();
    expect(items).toHaveLength(1);
    expect(items[0]).toBe(movie);
    expect(items[0]).toBeInstanceOf(Movie);
    expect(items[0]).toBeInstanceOf(Product);
  });

  test('should handle mixed products in cart', () => {
    const cart = new Cart();
    const regularProduct = new Product('Книга', 200);
    const movie = new Movie(
      'Матрица',
      450,
      'The Matrix',
      'DVD',
      1999,
      'США',
      'Добро пожаловать в реальный мир',
      'фантастика, боевик',
      '136 мин. / 02:16'
    );

    cart.addItem(regularProduct);
    cart.addItem(movie);
    
    const items = cart.getItems();
    expect(items).toHaveLength(2);
    expect(items[0]).toBeInstanceOf(Product);
    expect(items[1]).toBeInstanceOf(Movie);
  });
});