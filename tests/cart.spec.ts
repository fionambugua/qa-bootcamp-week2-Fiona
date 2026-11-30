import { test, expect } from "@playwright/test";

test("user can create a cart and add a product", async ({ request }) => {
  // 1. Get available products
  const productsResponse = await request.get(
    "https://api.practicesoftwaretesting.com/products",
  );

  expect(productsResponse.status()).toBe(200);

  const productsBody = await productsResponse.json();
  const productId = productsBody.data[0].id;

  // 2. Create a cart
  const createCartResponse = await request.post(
    "https://api.practicesoftwaretesting.com/carts",
  );

  expect(createCartResponse.status()).toBe(201);

  const cartBody = await createCartResponse.json();
  const cartId = cartBody.id;

  try {
    // 3. Add product to cart
    const addProductResponse = await request.post(
      `https://api.practicesoftwaretesting.com/carts/${cartId}`,
      {
        data: {
          product_id: productId,
          quantity: 1,
        },
      },
    );

    expect(addProductResponse.status()).toBe(200);

    // 4. Retrieve cart and verify product
    const cartResponse = await request.get(
      `https://api.practicesoftwaretesting.com/carts/${cartId}`,
    );

    expect(cartResponse.status()).toBe(200);

    const cartDetails = await cartResponse.json();

    console.log("Cart details:", cartDetails);

    expect(
      cartDetails.cart_items.some(
        (item: { product_id: string }) => item.product_id === productId,
      ),
    ).toBeTruthy();
  } finally {
    // 5. Clean up: delete the created cart
    const deleteCartResponse = await request.delete(
      `https://api.practicesoftwaretesting.com/carts/${cartId}`,
    );

    expect(deleteCartResponse.ok()).toBeTruthy();
  }
});
