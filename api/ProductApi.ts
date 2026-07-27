export class ProductApi {
  async searchProduct(keyword: string): Promise<string[]> {
    return [keyword];
  }
}
