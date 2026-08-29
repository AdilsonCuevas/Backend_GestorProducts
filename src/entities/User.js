const { EntitySchema } = require('typeorm');

const User = new EntitySchema({
    name: 'User',

    tableName: 'users',

    columns: {
        id: {
            type: 'int',
            primary: true,
            generated: true
        },

        LastName: {
            type: 'varchar',
            length: 100
        },

        FirstName: {
            type: 'varchar',
            length: 100
        },

        email: {
            type: 'varchar',
            length: 150,
            unique: true
        },

        phone: {
            type: 'int',
            length: 50,
            unique: true
        },

        nit: {
            type: 'int',
            length: 100,
            unique: true
        },

        password: {
            type: 'varchar',
            length: 255
        },

        createdAt: {
            type: 'timestamp',
            createDate: true
        },

        updatedAt: {
            type: 'timestamp',
            updateDate: true
        }
    }
});

module.exports = User;