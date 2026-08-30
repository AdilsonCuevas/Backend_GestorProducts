const { EntitySchema } = require('typeorm');

const Product = new EntitySchema({
    name: 'Product',

    tableName: 'products',

    columns: {
        id: {
            type: 'int',
            primary: true,
            generated: true
        },
        nombre: {
            type: 'varchar',
            length: 100
        },
        description: {
            type: 'text',
            nullable: true
        },
        code: {
            type: 'varchar',
            length: 50,
            unique: true
        },
        stock: {
            type: 'int',
            default: 0,
        },
        price: {
            type: 'decimal',
            precision: 10,
            scale: 2
        },
        isActive: {
            type: 'boolean',
            default: true
        },
        createdAt: {
            type: 'timestamp',
            createDate: true
        },

        updatedAt: {
            type: 'timestamp',
            updateDate: true
        },
    }, 
    relations: {
            category: {
                type: 'many-to-one',
                target: 'Category',
                joinColumn: {
                    name: 'category_id'
                },
                nullable: false,
                onDelete: 'RESTRICT'
            }
        }

});

module.exports = Product;