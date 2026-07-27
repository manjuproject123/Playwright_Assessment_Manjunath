export class UserApi {
  async getUserByUsername(username: string): Promise<{ username: string; password: string }> {
    return { username, password: 'SuperSecretPassword!' };
  }
}
