import { sequelize } from '../models/index.js';
import { Product } from '../models/Product.js';
import { DeliveryOption } from '../models/DeliveryOption.js';

import { defaultProducts } from '../defaultData/defaultProducts.js';
import { defaultDeliveryOptions } from '../defaultData/defaultDeliveryOptions.js';

// Safety check: do not update a remote database.
const isUsingRDS =
  process.env.RDS_HOSTNAME &&
  process.env.RDS_USERNAME &&
  process.env.RDS_PASSWORD;

if (isUsingRDS) {
  console.error('RDS environment variables detected. This script only updates the local database.');
  process.exitCode = 1;
} else {
  try {
    await sequelize.authenticate();

    // Load existing database records.
    const existingProducts = await Product.findAll();
    const existingOptions = await DeliveryOption.findAll();

    const productMap = new Map(
      existingProducts.map(product => [product.id, product])
    );

    const optionMap = new Map(
      existingOptions.map(option => [option.id, option])
    );

    // Check that all expected records exist before updating anything.
    for (const productData of defaultProducts) {
      if (!productMap.has(productData.id)) {
        throw new Error(`Product not found: ${productData.id}`);
      }
    }

    for (const optionData of defaultDeliveryOptions) {
      if (!optionMap.has(optionData.id)) {
        throw new Error(`Delivery option not found: ${optionData.id}`);
      }
    }

    // Update product prices.
    for (const productData of defaultProducts) {
      const product = productMap.get(productData.id);
      product.priceCents = productData.priceCents;
      await product.save();
    }

    // Update delivery charges.
    for (const optionData of defaultDeliveryOptions) {
      const option = optionMap.get(optionData.id);
      option.priceCents = optionData.priceCents;
      await option.save();
    }

    console.log('Product prices and delivery charges updated successfully!');
  } catch (error) {
    console.error('Price update failed:', error);
    process.exitCode = 1;
  } finally {
    await sequelize.close();
  }
}
