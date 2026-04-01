import { Injectable } from '@nestjs/common';
import { ProductsService } from './../products/products.service';
import { initialData } from './data/seed-data';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../auth/entities/user.entity';
import { Repository } from 'typeorm';

import * as bcrypt from 'bcrypt'


@Injectable()
export class SeedService {


  constructor(
    private readonly productsService: ProductsService,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) { }


  async runSeed() {

    await this.deleteTables()

    const firtsUser = await this.insertUsers()


    await this.insertNewProducts(firtsUser)

    return 'SEED EXECUTED SUCCESSFULLY';

  }


  private async deleteTables() {
    await this.productsService.deleteAllProducts();
    const queryBuilder = this.userRepository.createQueryBuilder();

    await queryBuilder
      .delete()
      .where({})
      .execute()

  }


  private async insertUsers() {
    const seedUsers = initialData.users;
    const users: User[] = [];

    // Hashear cada contraseña antes de crear la entidad
    seedUsers.forEach(user => {
      user.password = bcrypt.hashSync(user.password, 10);
      users.push(this.userRepository.create(user));
    });

    //  Guardar todos los usuarios y retornar el primero
    const dbUsers = await this.userRepository.save(users);
    return dbUsers[0];
  }



  private async insertNewProducts(user: User) {

    await this.productsService.deleteAllProducts();

    const products = initialData.products


    // Alternativa para seeds masivos (>1000 registros)
    for (const product of products) {
      await this.productsService.create(product, user);
    }

    return true;
  }
}
