'use strict';

function seedCategories() {
  return {
    up: async (queryInterface) => {
      await queryInterface.bulkInsert('Categories', [
        {
          name: 'Travel',
          description: 'Places and travel tips',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: 'Animals',
          description: 'All about animals',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: 'Technology',
          description: 'Tech, programming, and more',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ], {});
    },

    down: async (queryInterface) => {
      await queryInterface.bulkDelete('Categories', null, {});
    },
  };
}

module.exports = seedCategories();
