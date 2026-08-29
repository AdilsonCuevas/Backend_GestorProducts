const { EntitySchema } = require('typeorm');

const Category = new EntitySchema({
    name: 'Category',

    tableName: 'categories',

    columns: {
        id: {
            type: 'int',
            primary: true,
            generated: true
        },

        name: {
            type: 'varchar',
            length: 100,
            unique: true
        },

        description: {
            type: 'text',
            nullable: true
        },

        createdAt: {
            type: 'timestamp',
            createDate: true
        },

        updatedAt: {
            type: 'timestamp',
            updateDate: true
        }
    },

    relations: {
        products: {
            type: 'one-to-many',
            target: 'Product',
            inverseSide: 'category'
        }
    }
});

module.exports = Category;