import type { Core } from '@strapi/strapi';

export default {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   */
  register() {},

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   */
  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    try {
      // Check if we have any food items
      const existingFoods = await strapi.documents('api::food.food').findMany({
        limit: 1,
      });

      if (existingFoods.length === 0) {
        console.log('No food items found. Seeding database with demo foods...');

        const foodsData = [
          {
            title: "Classic Chicken Biryani",
            description: [{"type": "paragraph", "children": [{"type": "text", "text": "Fragrant long-grain basmati rice layered with juicy marinated chicken, exotic spices, and saffron."}]}],
            category: "Biryani",
            price: 220,
            quantity: 10
          },
          {
            title: "Mutton Kacchi Biryani",
            description: [{"type": "paragraph", "children": [{"type": "text", "text": "Traditional Kacchi Biryani with tender mutton cooked with uncooked rice and secret spices in a sealed pot."}]}],
            category: "Biryani",
            price: 380,
            quantity: 10
          },
          {
            title: "Beef Tehari",
            description: [{"type": "paragraph", "children": [{"type": "text", "text": "Spicy mustard oil cooked aromatic rice cooked with small pieces of tender beef."}]}],
            category: "Biryani",
            price: 240,
            quantity: 10
          },
          {
            title: "Hyderabadi Dum Biryani",
            description: [{"type": "paragraph", "children": [{"type": "text", "text": "Slow cooked chicken layered with basmati rice, mint, coriander, fried onions, and pure ghee."}]}],
            category: "Biryani",
            price: 280,
            quantity: 10
          },
          {
            title: "Classic Beef Burger",
            description: [{"type": "paragraph", "children": [{"type": "text", "text": "Juicy grilled beef patty topped with fresh lettuce, tomatoes, onions, pickles, and our signature sauce."}]}],
            category: "Burger",
            price: 180,
            quantity: 10
          },
          {
            title: "Double Cheese Chicken Burger",
            description: [{"type": "paragraph", "children": [{"type": "text", "text": "Two crispy chicken patties loaded with double cheddar cheese, lettuce, mayo, and toasted buns."}]}],
            category: "Burger",
            price: 240,
            quantity: 10
          },
          {
            title: "BBQ Smoked Bacon Burger",
            description: [{"type": "paragraph", "children": [{"type": "text", "text": "Flame-grilled beef patty, crispy beef bacon, melted cheese, onion rings, and smokey BBQ sauce."}]}],
            category: "Burger",
            price: 290,
            quantity: 10
          },
          {
            title: "Spicy Zinger Burger",
            description: [{"type": "paragraph", "children": [{"type": "text", "text": "Crispy fried chicken breast fillet coated in spicy breading, served with cool mayo and fresh lettuce."}]}],
            category: "Burger",
            price: 210,
            quantity: 10
          },
          {
            title: "Margherita Pizza",
            description: [{"type": "paragraph", "children": [{"type": "text", "text": "Classic Neapolitan pizza topped with rich tomato sauce, fresh mozzarella cheese, and fresh basil leaves."}]}],
            category: "Pizza",
            price: 450,
            quantity: 10
          },
          {
            title: "Spicy Chicken Pepperoni Pizza",
            description: [{"type": "paragraph", "children": [{"type": "text", "text": "Topped with spicy shredded chicken, chicken pepperoni slices, green bell peppers, and mozzarella."}]}],
            category: "Pizza",
            price: 580,
            quantity: 10
          },
          {
            title: "Smokey BBQ Beef Pizza",
            description: [{"type": "paragraph", "children": [{"type": "text", "text": "Loaded with seasoned ground beef, red onions, mushrooms, jalapenos, and a rich BBQ sauce swirl."}]}],
            category: "Pizza",
            price: 680,
            quantity: 10
          },
          {
            title: "Four Cheese Special Pizza",
            description: [{"type": "paragraph", "children": [{"type": "text", "text": "A cheese lover's dream: Mozzarella, Parmesan, Cheddar, and Blue cheese on a crispy crust."}]}],
            category: "Pizza",
            price: 620,
            quantity: 10
          },
          {
            title: "Beef Kala Bhuna",
            description: [{"type": "paragraph", "children": [{"type": "text", "text": "Traditional Chattagram style slow-fried beef curry cooked with special spices until dark and tender."}]}],
            category: "Beef",
            price: 320,
            quantity: 10
          },
          {
            title: "Sizzling Garlic Beef Steak",
            description: [{"type": "paragraph", "children": [{"type": "text", "text": "Tender beef sirloin steak marinated in garlic butter, served with sautéed vegetables."}]}],
            category: "Beef",
            price: 550,
            quantity: 10
          },
          {
            title: "Spicy Beef Masala Curry",
            description: [{"type": "paragraph", "children": [{"type": "text", "text": "Rich and spicy slow-cooked beef curry in a thick onion and tomato gravy."}]}],
            category: "Beef",
            price: 290,
            quantity: 10
          },
          {
            title: "Crispy French Fries",
            description: [{"type": "paragraph", "children": [{"type": "text", "text": "Golden-brown, crispy salted potato fries served with tomato ketchup."}]}],
            category: "Snacks",
            price: 100,
            quantity: 10
          },
          {
            title: "Hot Wings (6 Pcs)",
            description: [{"type": "paragraph", "children": [{"type": "text", "text": "Crispy fried chicken wings tossed in spicy Buffalo sauce, served with ranch dressing."}]}],
            category: "Snacks",
            price: 180,
            quantity: 10
          },
          {
            title: "Mozzarella Cheese Sticks",
            description: [{"type": "paragraph", "children": [{"type": "text", "text": "Breaded and deep-fried mozzarella sticks, served hot and stretchy with marinara sauce."}]}],
            category: "Snacks",
            price: 160,
            quantity: 10
          },
          {
            title: "Cold Coca Cola",
            description: [{"type": "paragraph", "children": [{"type": "text", "text": "Refreshing chilled carbonated soft drink."}]}],
            category: "Drinks",
            price: 35,
            quantity: 10
          },
          {
            title: "Thick Chocolate Milkshake",
            description: [{"type": "paragraph", "children": [{"type": "text", "text": "Creamy milkshake blended with premium chocolate ice cream, whole milk, and chocolate syrup."}]}],
            category: "Drinks",
            price: 130,
            quantity: 10
          },
          {
            title: "Fresh Mint Lemonade",
            description: [{"type": "paragraph", "children": [{"type": "text", "text": "Chilled freshly squeezed lemon juice blended with fresh mint leaves and ice."}]}],
            category: "Drinks",
            price: 80,
            quantity: 10
          }
        ];

        // Find existing media library files to attach
        const files = await strapi.documents('plugin::upload.file').findMany({
          limit: 3,
        });

        const image1 = files[0] ? { id: files[0].id } : null;
        const image2 = files[1] ? { id: files[1].id } : (files[0] ? { id: files[0].id } : null);
        const image3 = files[2] ? { id: files[2].id } : (files[0] ? { id: files[0].id } : null);

        for (const item of foodsData) {
          let selectedImage = null;
          if (item.category === 'Biryani' || item.category === 'Beef') {
            selectedImage = image1;
          } else if (item.category === 'Burger' || item.category === 'Snacks') {
            selectedImage = image2;
          } else {
            selectedImage = image3;
          }

          await strapi.documents('api::food.food').create({
            data: {
              title: item.title,
              description: item.description,
              category: item.category,
              price: item.price,
              quantity: item.quantity,
              image: selectedImage,
              status: 'published',
            },
          });
        }
        console.log('Database seeded successfully with 21 demo foods.');
      } else {
        console.log('Food items already exist. Skipping seed.');
      }

      // Check if we have any popular items
      const existingPopular = await strapi.documents('api::popular-item.popular-item').findMany({
        limit: 1,
      });

      if (existingPopular.length === 0) {
        console.log('No popular items found. Seeding database with popular items...');
        const popularData = [
          {
            title: "Classic Chicken Biryani",
            description: [{"type": "paragraph", "children": [{"type": "text", "text": "Fragrant long-grain basmati rice layered with juicy marinated chicken, exotic spices, and saffron."}]}],
            category: "Biryani",
            price: 220,
            quantity: 10
          },
          {
            title: "Double Cheese Chicken Burger",
            description: [{"type": "paragraph", "children": [{"type": "text", "text": "Two crispy chicken patties loaded with double cheddar cheese, lettuce, mayo, and toasted buns."}]}],
            category: "Burger",
            price: 240,
            quantity: 10
          },
          {
            title: "Spicy Chicken Pepperoni Pizza",
            description: [{"type": "paragraph", "children": [{"type": "text", "text": "Topped with spicy shredded chicken, chicken pepperoni slices, green bell peppers, and mozzarella."}]}],
            category: "Pizza",
            price: 580,
            quantity: 10
          },
          {
            title: "Beef Kala Bhuna",
            description: [{"type": "paragraph", "children": [{"type": "text", "text": "Traditional Chattagram style slow-fried beef curry cooked with special spices until dark and tender."}]}],
            category: "Beef",
            price: 320,
            quantity: 10
          }
        ];

        // Find existing media library files to attach
        const files = await strapi.documents('plugin::upload.file').findMany({
          limit: 3,
        });

        const image1 = files[0] ? { id: files[0].id } : null;
        const image2 = files[1] ? { id: files[1].id } : (files[0] ? { id: files[0].id } : null);
        const image3 = files[2] ? { id: files[2].id } : (files[0] ? { id: files[0].id } : null);

        for (const item of popularData) {
          let selectedImage = null;
          if (item.category === 'Biryani' || item.category === 'Beef') {
            selectedImage = image1;
          } else if (item.category === 'Burger' || item.category === 'Snacks') {
            selectedImage = image2;
          } else {
            selectedImage = image3;
          }

          await strapi.documents('api::popular-item.popular-item').create({
            data: {
              title: item.title,
              description: item.description,
              category: item.category,
              price: item.price,
              quantity: item.quantity,
              image: selectedImage,
              status: 'published',
            },
          });
        }
        console.log('Database seeded successfully with 4 popular items.');
      } else {
        console.log('Popular items already exist. Skipping seed.');
      }
    } catch (err) {
      console.error('Error seeding database:', err);
    }
  },
};
