import { BeforeInsert, BeforeUpdate, Column, Entity, ManyToMany, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { ProductImage } from "./product-image.entity";
import { User } from "../../auth/entities/user.entity";

import { ApiProperty } from "@nestjs/swagger";


@Entity({ name: 'products' })
export class Product {


    @ApiProperty({
        example: '48ebfefa-19f9-4538-b25a-65fe065019c4',
        description: 'Product ID',
        uniqueItems: true
    })
    @PrimaryGeneratedColumn('uuid')
    id: string

    @ApiProperty()
    @Column('text', {
        unique: true,
    })
    title: string;

    @ApiProperty()
    @Column('float', {
        default: 0,
    })
    price: number;


    @ApiProperty()
    @Column('text', {
        nullable: true,
    })
    description: string;

    @ApiProperty()
    @Column('text', {
        unique: true,
    })
    slug: string;

    @ApiProperty()
    @Column('int', {
        default: 0,
    })
    stock: number;

    @ApiProperty()
    @Column('text', {
        array: true,
    })
    sizes: string[];

    @ApiProperty()
    @Column('text')
    gender: string;

    @ApiProperty()
    @Column('text', {
        array: true,
        default: []
    })
    tags: string[];

    @OneToMany(
        () => ProductImage,
        (productImage) => productImage.product,
        { cascade: true, eager: true }
    )
    images?: ProductImage[];

    @ManyToOne(
        () => User,
        (user) => user.product,
        { eager: true }

    )
    user: User


    @BeforeInsert()
    checkSlugInsert() {
        if (!this.slug) {
            this.slug = this.title
        }

        this.formatSlug();
    }



    @BeforeUpdate()
    checkSlugUpdate() {

        this.slug = this.title;

        this.formatSlug();
    }


    private formatSlug() {
        this.slug = this.slug
            .toLowerCase()
            .trim()
            .replaceAll(' ', '_')
            .replaceAll("'", '')
            .normalize("NFD").replace(/[\u0300-\u036f]/g, ""); // Quita acentos
    }
}
